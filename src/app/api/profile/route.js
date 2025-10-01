// app/api/profile/route.ts
import { NextResponse } from 'next/server';
import { verifyTokenOrThrow } from '@/lib/authMiddleware';
import { connectDB } from '@/lib/db';
import UserModel from '@/models/UserModel';

export async function GET() {
  try {
    const { user } = verifyTokenOrThrow(); // Gives you { id, userName }

    // OPTIONAL: Fetch full user data if needed
    await connectDB();
    const dbUser = await UserModel.findById(user.id).select('-password');

    if (!dbUser) {
      return NextResponse.json({ message: 'User not found' }, { status: 404 });
    }

    return NextResponse.json({ user: dbUser });
  } catch (error) {
    return new NextResponse(error.message || 'Unauthorized', { status: error.status || 401 });
  }
}
