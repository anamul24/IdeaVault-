import mongoose, { Schema } from "mongoose";

const CommentSchema = new Schema(
  {
    ideaId: { type: Schema.Types.ObjectId, ref: "Idea", required: true },
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    userName: { type: String, required: true },
    userPhoto: { type: String },
    text: { type: String, required: true },
  },
  {
    timestamps: true,
  },
);

export const Comment =
  mongoose.models.Comment || mongoose.model("Comment", CommentSchema);
