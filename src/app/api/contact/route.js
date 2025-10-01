import { NextResponse } from 'next/server';
import { contactSchema } from '@/lib/validation';
import { connectDB } from '@/lib/db';
import ContactModel from '@/models/ContactModel';
import { verifyTokenOrThrow } from '@/lib/authMiddleware';



export async function POST(req) {
  try {
    await connectDB();
    const body = await req.json();

    // Validate with Zod
    const result = contactSchema.safeParse(body);
    if (!result.success) {
      const errors = result.error.format();
      return NextResponse.json({ message: 'Validation failed', errors }, { status: 400 });
    }

    const { name, email, phone, message } = result.data;

    const contact = await ContactModel.create({
      name,
      email,
      phone,
      message,
    });

    return NextResponse.json({ success: true});
  } catch (err) {
    return NextResponse.json({ message: err.message || 'Server Error' }, { status: 500 });
  }
}

export async function GET(req) {
  try { 
    verifyTokenOrThrow()
    await connectDB();

    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    const search = searchParams.get('search')?.trim() || '';
    const page = parseInt(searchParams.get('page') || '1', 10);
    const limit = 10;
    const skip = (page - 1) * limit;

    if (id) {
      const contact = await ContactModel.findById(id);
      if (!contact) {
        return NextResponse.json({ message: 'Contact not found' }, { status: 404 });
      }
      return NextResponse.json({ success: true, contact });
    }

    const searchQuery = search
      ? {
          $or: [
            { name: { $regex: search, $options: 'i' } },
            { email: { $regex: search, $options: 'i' } },
            { phone: { $regex: search, $options: 'i' } },
            { message: { $regex: search, $options: 'i' } },
          ],
        }
      : {};

    const [contacts, total] = await Promise.all([
      ContactModel.find(searchQuery).sort({ createdAt: -1 }).skip(skip).limit(limit),
      ContactModel.countDocuments(searchQuery),
    ]);

    return NextResponse.json({
      success: true,
      data:contacts,
      totalPages: Math.ceil(total / limit),
    });
  } catch (err) {
    return NextResponse.json({ message: err.message || 'Server Error' }, { status: 500 });
  }
}

export async function DELETE(req) {
  try {
    verifyTokenOrThrow()
    await connectDB();
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ message: "ID is required" }, { status: 400 });
    }

    const deleted = await ContactModel.findByIdAndDelete(id);

    if (!deleted) {
      return NextResponse.json({ message: "Contact not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: "Contact deleted successfully" });
  } catch (err) {
    return NextResponse.json({ message: err.message || "Server Error" }, { status: 500 });
  }
}

