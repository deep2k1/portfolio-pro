import mongoose, { Document, Schema } from 'mongoose'

export interface IContact extends Document {
  name: string
  email: string
  message: string
  ipAddress?: string
  readStatus: boolean
  createdAt: Date
  updatedAt: Date
}

const contactSchema = new Schema<IContact>(
  {
    name:       { type: String, required: true, trim: true, maxlength: 100 },
    email:      { type: String, required: true, trim: true, lowercase: true },
    message:    { type: String, required: true, maxlength: 1000 },
    ipAddress:  { type: String },
    readStatus: { type: Boolean, default: false },
  },
  { timestamps: true }
)

export default mongoose.model<IContact>('Contact', contactSchema)
