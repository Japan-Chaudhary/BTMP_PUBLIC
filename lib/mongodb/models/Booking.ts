// lib/mongodb/models/Booking.ts
import mongoose, { Schema, Model, Document } from 'mongoose';

export interface IBooking extends Document {
    bookingNumber: string;
    passengerName: string;
    passengerPhone: string;
    route: string;
    busNumber: string;
    date: string;
    time: string;
    seats: number;
    amount: number;
    paymentStatus: 'paid' | 'pending' | 'refunded';
    bookingStatus: 'confirmed' | 'pending' | 'cancelled' | 'completed';
    createdAt: Date;
    updatedAt: Date;
}

const bookingSchema = new Schema<IBooking>(
    {
        bookingNumber: {
            type: String,
            required: true,
            unique: true,
            trim: true,
        },
        passengerName: {
            type: String,
            required: true,
            trim: true,
        },
        passengerPhone: {
            type: String,
            trim: true,
            default: '',
        },
        route: {
            type: String,
            required: true,
            trim: true,
        },
        busNumber: {
            type: String,
            trim: true,
            default: '',
        },
        date: {
            type: String,
            required: true,
        },
        time: {
            type: String,
            default: '',
        },
        seats: {
            type: Number,
            required: true,
            min: 1,
            default: 1,
        },
        amount: {
            type: Number,
            required: true,
            min: 0,
        },
        paymentStatus: {
            type: String,
            enum: ['paid', 'pending', 'refunded'],
            default: 'pending',
        },
        bookingStatus: {
            type: String,
            enum: ['confirmed', 'pending', 'cancelled', 'completed'],
            default: 'pending',
        },
    },
    {
        timestamps: true,
    }
);

// Auto-generate booking number before validation if not set
bookingSchema.pre('validate', function (this: IBooking) {
    if (!this.bookingNumber) {
        const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
        const rand = Math.floor(Math.random() * 9000) + 1000;
        this.bookingNumber = `BK-${dateStr}-${rand}`;
    }
});

const Booking: Model<IBooking> =
    mongoose.models.Booking || mongoose.model<IBooking>('Booking', bookingSchema);

export default Booking;
