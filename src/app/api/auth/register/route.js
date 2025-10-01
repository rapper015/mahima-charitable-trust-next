import { verifyTokenOrThrow } from '@/lib/authMiddleware';
import { connectDB } from '@/lib/db';
import { userSchema } from '@/lib/validation';
import UserModel from '@/models/UserModel';
import bcrypt from 'bcryptjs';

export async function POST(req) {
  verifyTokenOrThrow()
  await connectDB();

  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ message: 'Invalid JSON body' }, { status: 400 });
  }

  const validation = userSchema.safeParse(body);

  if (!validation.success) {
    const fieldErrors = validation.error.format();

    // Collect all field error messages
    const allErrors = Object.entries(fieldErrors)
      .filter(([key]) => key !== '_errors')
      .map(([key, val]) => `${key}: ${val?._errors?.[0] || 'Invalid input'}`);

    const combinedMessage = `Validation Error: ${allErrors.join(', ')}`;

    return Response.json({ message: combinedMessage }, { status: 400 });
  }

  const { userName, password } = validation.data;

  const existingUser = await UserModel.findOne({ userName });
  if (existingUser) {
    return Response.json({ message: 'User already exists' }, { status: 400 });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  await UserModel.create({ userName, password: hashedPassword });

  return Response.json({ message: 'User registered' }, { status: 201 });
}
