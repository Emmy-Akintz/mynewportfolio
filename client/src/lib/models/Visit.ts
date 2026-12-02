import { Schema, models, model } from 'mongoose'
import type { ProfileId } from '@/lib/themes'

export type VisitDoc = {
  type: 'site' | 'profile'
  profile?: ProfileId
  sessionId?: string
  createdAt: Date
}

const VisitSchema = new Schema<VisitDoc>(
  {
    type: { type: String, enum: ['site', 'profile'], required: true, index: true },
    profile: { type: String, enum: ['software', 'music', 'podcast'], required: false, index: true },
    sessionId: { type: String, required: false, index: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
)

// One site visit per session
VisitSchema.index(
  { type: 1, sessionId: 1 },
  {
    unique: true,
    partialFilterExpression: { type: 'site', sessionId: { $type: 'string' } },
    name: 'unique_site_per_session',
  }
)

// One visit per profile per session (software + music + podcast can all count)
VisitSchema.index(
  { type: 1, profile: 1, sessionId: 1 },
  {
    unique: true,
    partialFilterExpression: { type: 'profile', sessionId: { $type: 'string' } },
    name: 'unique_profile_per_session',
  }
)

export const Visit = models.Visit || model<VisitDoc>('Visit', VisitSchema)
