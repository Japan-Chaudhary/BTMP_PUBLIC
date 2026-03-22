import mongoose, { Schema, Model, Document } from 'mongoose';

export interface IBusQRCode extends Document {
  routeId: mongoose.Types.ObjectId;
  routeName: string;
  routeNumber: string;
  qrData: string;
  qrImageDataUrl: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const busQRCodeSchema = new Schema<IBusQRCode>(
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
    routeNumber: {
      type: String,
      required: true,
    },
    qrData: {
      type: String,
      required: true,
      unique: true,
    },
    qrImageDataUrl: {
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

const BusQRCode: Model<IBusQRCode> =
  mongoose.models.BusQRCode || mongoose.model<IBusQRCode>('BusQRCode', busQRCodeSchema);

export default BusQRCode;
