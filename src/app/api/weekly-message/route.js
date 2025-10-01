import { verifyTokenOrThrow } from '@/lib/authMiddleware';
import { connectDB } from '@/lib/db';
import { weeklyMessageSchema } from '@/lib/validation';
import WeeklyMessageModel from '@/models/WeeklyMessageModel';
import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    const body = await req.json();

    const parsed = weeklyMessageSchema.safeParse(body);
    if (!parsed.success) {
      const errorMessage = parsed.error.errors[0].message;
      return NextResponse.json({ message: errorMessage }, { status: 400 });
    }

    await connectDB();

    const message = await WeeklyMessageModel.create(parsed.data);

    return NextResponse.json({ success: true, message }, { status: 201 });
  } catch (error) {
    console.error('[WEEKLY_MSG_POST]', error);
    return NextResponse.json({ message: 'Server Error' }, { status: 500 });
  }
}

export async function GET(req) {
  try {
    verifyTokenOrThrow()
    await connectDB();

    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const skip = (page - 1) * limit;

    const search = searchParams.get('search')?.trim();
    const id = searchParams.get('id');
    const publishedOnly = searchParams.get('publishedOnly') === 'true';
    const now = new Date();

    // 📌 Return single message by ID if 'id' is passed
    if (id) {
      const message = await WeeklyMessageModel.findById(id);
      if (!message) {
        return NextResponse.json({ message: 'Message not found' }, { status: 404 });
      }
      return NextResponse.json({ success: true, data: message }, { status: 200 });
    }

    // 🔍 Build dynamic query
    const query = {
      ...(publishedOnly && { publishDate: { $lte: now } }),
      ...(search && {
        $or: [
          { scripture: { $regex: search, $options: 'i' } },
          { passageReference: { $regex: search, $options: 'i' } },
          { sermonBody: { $regex: search, $options: 'i' } },
          { prayerPoint: { $regex: search, $options: 'i' } },
        ],
      }),
    };

    const totalMessages = await WeeklyMessageModel.countDocuments(query);
    const messages = await WeeklyMessageModel.find(query)
      .sort({ publishDate: -1 })
      .skip(skip)
      .limit(limit);

    return NextResponse.json(
      {
        success: true,
        data: messages,
        totalPages: Math.ceil(totalMessages / limit),
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('[WEEKLY_MSG_GET]', error);
    return NextResponse.json({ message: 'Server Error' }, { status: 500 });
  }
}

export async function DELETE(req) {
  try {
    verifyTokenOrThrow()
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ message: 'Message ID is required' }, { status: 400 });
    }

    await connectDB();

    const deleted = await WeeklyMessageModel.findByIdAndDelete(id);

    if (!deleted) {
      return NextResponse.json({ message: 'Message not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: 'Message deleted' }, { status: 200 });
  } catch (error) {
    console.error('[WEEKLY_MSG_DELETE]', error);
    return NextResponse.json({ message: 'Server Error' }, { status: 500 });
  }
}
