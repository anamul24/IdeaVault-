import mongoose, { Schema } from "mongoose";

const IdeaSchema = new Schema(
  {
    title: { type: String, required: true },
    shortDescription: { type: String, required: true },
    detailedDescription: { type: String, required: true },
    category: { type: String, required: true },
    tags: [{ type: String }],
    imageUrl: { type: String },
    estimatedBudget: { type: String },
    targetAudience: { type: String },
    problemStatement: { type: String, required: true },
    proposedSolution: { type: String, required: true },
    creatorId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    creatorName: { type: String, required: true },
    creatorPhoto: { type: String },
  },
  {
    timestamps: true,
  },
);

export const Idea = mongoose.models.Idea || mongoose.model("Idea", IdeaSchema);
