import mongoose, { Schema, Document } from "mongoose";

export interface IAmenityBooking extends Document {
  user: mongoose.Types.ObjectId;
  amenityName: string;
  bookingDate: Date;
  timeSlot: string;
  guests: number;
  price: number;
  createdAt: Date;
  updatedAt: Date;
}

const AmenityBookingSchema = new Schema<IAmenityBooking>(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    amenityName: { type: String, required: true },
    bookingDate: { type: Date, required: true },
    timeSlot: { type: String, required: true },
    guests: { type: Number, required: true, default: 1 },
    price: { type: Number, required: true, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model<IAmenityBooking>("AmenityBooking", AmenityBookingSchema);
