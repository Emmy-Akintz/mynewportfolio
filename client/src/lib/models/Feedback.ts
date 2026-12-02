import { Schema, models, model } from 'mongoose'

export type FeedbackDoc = {
  projectSlug: string
  name: string
  email: string
  message: string
  createdAt: Date
}

const FeedbackSchema = new Schema<FeedbackDoc>(
  {
    projectSlug: { type: String, required: true, index: true },
    name: { type: String, required: true, trim: true, maxlength: 80 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 120 },
    message: { type: String, required: true, trim: true, maxlength: 2000 },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
)

export const Feedback = models.Feedback || model<FeedbackDoc>('Feedback', FeedbackSchema)
