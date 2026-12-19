import mongoose, { Schema, Document } from "mongoose";

export interface IRoomServiceItem {
  name: string;
  price: number;
  quantity: number;
}

export interface IRoomServiceOrder extends Document {
  user: mongoose.Types.ObjectId;
  items: IRoomServiceItem[];
  status: "pending" | "delivered";
  totalPrice: number;
  createdAt: Date;
  updatedAt: Date;
}

const RoomServiceOrderSchema = new Schema<IRoomServiceOrder>(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    items: [
      {
        name: { type: String, required: true },
        price: { type: Number, required: true },
        quantity: { type: Number, required: true, default: 1 },
      },
    ],
    status: { type: String, enum: ["pending", "delivered"], default: "pending" },
    totalPrice: { type: Number, required: true },
  },
  { timestamps: true }
);

export default mongoose.model<IRoomServiceOrder>("RoomServiceOrder", RoomServiceOrderSchema);
