// lib/mongodb/models/Bus.ts
import mongoose, { Schema, Model, Document } from 'mongoose';

export interface IBus extends Document {
  busNumber: string;
  routeId: mongoose.Types.ObjectId;
  routeName: string;
  nextStop: string;
  status: 'active' | 'inactive' | 'maintenance';
  estimatedTime: string;
  capacity: number;
  currentPassengers?: number;
  driverId?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const busSchema = new Schema<IBus>(
  {
    busNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    routeId: {
      type: Schema.Types.ObjectId,
      ref: 'Route',
      required: true,
    },
    routeName: {
      type: String,
      required: true,
    },
    nextStop: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ['active', 'inactive', 'maintenance'],
      default: 'active',
    },
    estimatedTime: {
      type: String,
      required: true,
    },
    capacity: {
      type: Number,
      required: true,
      default: 50,
    },
    currentPassengers: {
      type: Number,
      default: 0,
    },
    driverId: {
      type: Schema.Types.ObjectId,
      ref: 'Driver',
    },
  },
  {
    timestamps: true,
  }
);

const Bus: Model<IBus> =
  mongoose.models.Bus || mongoose.model<IBus>('Bus', busSchema);

export default Bus;