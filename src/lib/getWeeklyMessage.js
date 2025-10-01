import WeeklyMessageModel from "@/models/WeeklyMessageModel";
import { connectDB } from "./db";

export async function getWeeklyMessage() {
  await connectDB();

  // Get today's date range
  const today = new Date();
  today.setHours(0, 0, 0, 0); // Start of day
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1); // Start of next day

  // Try to find today's message
  let message = await WeeklyMessageModel.findOne({
    publishDate: { $gte: today, $lt: tomorrow }
  })
    .sort({ publishDate: -1 })
    .lean();

  // Fallback to latest created one if no message for today
  if (!message) {
    message = await WeeklyMessageModel.findOne()
      .sort({ createdAt: -1 })
      .lean();
  }

  return message;
}
