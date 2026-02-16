// lib/mongodb/models/BusPass.ts
import mongoose, { Schema, Model, Document } from 'mongoose';

export interface IBusPass extends Document {
  studentId: mongoose.Types.ObjectId;
  passNumber: string;
  passType: 'semester' | 'annual' | 'monthly';
  validFrom: Date;
  validUntil: Date;
  status: 'active' | 'expired' | 'suspended';
  routeAccess: string; // 'all' or specific route IDs
  qrCode?: string;
  issueDate: Date;
  lastUsed?: Date;
  totalTrips: number;
  createdAt: Date;
  updatedAt: Date;
}

const busPassSchema = new Schema<IBusPass>(
  {
    studentId: {
      type: Schema.Types.ObjectId,
      ref: 'Student',
      required: true,
    },
    passNumber: {
      type: String,
      required: true,
      unique: true,
    },
    passType: {
      type: String,
      enum: ['semester', 'annual', 'monthly'],
      default: 'semester',
    },
    validFrom: {
      type: Date,
      required: true,
    },
    validUntil: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: ['active', 'expired', 'suspended'],
      default: 'active',
    },
    routeAccess: {
      type: String,
      default: 'all',
    },
    qrCode: String,
    issueDate: {
      type: Date,
      default: Date.now,
    },
    lastUsed: Date,
    totalTrips: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Auto-update status based on validity
busPassSchema.pre('save', async function(this: IBusPass) {
  if (this.validUntil < new Date()) {
    this.status = 'expired';
  }
});

const BusPass: Model<IBusPass> =
  mongoose.models.BusPass || mongoose.model<IBusPass>('BusPass', busPassSchema);

export default BusPass;