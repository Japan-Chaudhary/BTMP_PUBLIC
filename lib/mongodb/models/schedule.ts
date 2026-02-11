// lib/mongodb/models/Schedule.ts
import mongoose, { Schema, Model, Document } from 'mongoose';

export interface ISchedule extends Document {
  routeId: mongoose.Types.ObjectId;
  routeName: string;
  busId: mongoose.Types.ObjectId;
  departureTime: Date;
  arrivalTime: Date;
  stopsDescription: string;
  status: 'on time' | 'delayed' | 'cancelled';
  dayOfWeek: string[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const scheduleSchema = new Schema<ISchedule>(
  {
    routeId: {
      type: Schema.Types.ObjectId,
      ref: 'Route',
      required: true,
    },
    routeName: {
      type: String,
      required: true,
    },
    busId: {
      type: Schema.Types.ObjectId,
      ref: 'Bus',
      required: true,
    },
    departureTime: {
      type: Date,
      required: true,
    },
    arrivalTime: {
      type: Date,
      required: true,
    },
    stopsDescription: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ['on time', 'delayed', 'cancelled'],
      default: 'on time',
    },
    dayOfWeek: [{
      type: String,
      enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    }],
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Schedule: Model<ISchedule> =
  mongoose.models.Schedule || mongoose.model<ISchedule>('Schedule', scheduleSchema);

export default Schedule;