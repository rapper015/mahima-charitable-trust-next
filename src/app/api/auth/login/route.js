
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';
import { userSchema } from '@/lib/validation';
import UserModel from '@/models/UserModel';
import { connectDB } from '@/lib/db';

export async function POST(req) {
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
    const allErrors = Object.entries(fieldErrors)
      .filter(([key]) => key !== '_errors')
      .map(([key, val]) => `${key}: ${val?._errors?.[0] || 'Invalid input'}`);

    const combinedMessage = `Validation Error: ${allErrors.join(', ')}`;

    return Response.json({ message: combinedMessage }, { status: 400 });
  }

  const { userName, password } = validation.data;

  const user = await UserModel.findOne({ userName });
  if (!user) {
    return Response.json({ message: 'User name not found' }, { status: 401 });
  }

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) {
    return Response.json({ message: 'Password is incorrect' }, { status: 401 });
  }

  const token = jwt.sign(
    { id: user._id, userName },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );

  cookies().set('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60,
    path: '/',
  });

  return Response.json({ message: 'Login successful' }, { status: 200 });
}
