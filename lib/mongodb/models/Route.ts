import mongoose, { Schema, Model, Document } from 'mongoose';

export interface IRoute extends Document {
  routeNumber: string;
  routeName: string;
  description: string;
  color: string;
  stops: string[];
  startTime: string;
  endTime: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const routeSchema = new Schema<IRoute>(
  {
    routeNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    routeName: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    color: {
      type: String,
      default: '#6366f1',
    },
    stops: [{
      type: String,
      required: true,
    }],
    startTime: {
      type: String,
      required: true,
    },
    endTime: {
      type: String,
      required: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Route: Model<IRoute> =
  mongoose.models.Route || mongoose.model<IRoute>('Route', routeSchema);

export default Route;