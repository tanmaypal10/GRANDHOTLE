import mongoose, { Schema, Document } from "mongoose";

export interface IMessage extends Document {
  user: mongoose.Types.ObjectId;
  sender: "guest" | "concierge";
  text: string;
  createdAt: Date;
  updatedAt: Date;
}

const MessageSchema = new Schema<IMessage>(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    sender: { type: String, enum: ["guest", "concierge"], required: true },
    text: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model<IMessage>("Message", MessageSchema);
