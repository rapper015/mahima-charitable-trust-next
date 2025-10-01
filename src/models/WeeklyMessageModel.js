import mongoose from 'mongoose';

const WeeklyMessageSchema = new mongoose.Schema(
  {
    scripture: {
      type: String,
      required: true,
      trim: true,
    },
    passageReference: {
      type: String,
      required: true,
      trim: true,
    },
    sermonBody: {
      type: String,
      required: true,
      trim: true,
    },
    prayerPoint: {
      type: String,
      required: true,
      trim: true,
    },
     publishDate: {
      type:Date,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.WeeklyMessage ||
  mongoose.model('WeeklyMessage', WeeklyMessageSchema);
