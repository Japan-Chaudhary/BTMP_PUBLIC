// lib/mongodb/models/Payment.ts
import mongoose, { Schema, Model, Document } from 'mongoose';

export interface IPayment extends Document {
    studentId: mongoose.Types.ObjectId;
    passId?: mongoose.Types.ObjectId;
    amount: number;
    currency: string;
    paymentMethod: 'cash' | 'upi' | 'card' | 'online';
    status: 'pending' | 'completed' | 'failed' | 'refunded';
    transactionId?: string;
    receiptNumber: string;
    description?: string;
    paidAt?: Date;
    createdAt: Date;
    updatedAt: Date;
}

const paymentSchema = new Schema<IPayment>(
    {
        studentId: {
            type: Schema.Types.ObjectId,
            ref: 'Student',
            required: true,
        },
        passId: {
            type: Schema.Types.ObjectId,
            ref: 'BusPass',
        },
        amount: {
            type: Number,
            required: true,
            min: 0,
        },
        currency: {
            type: String,
            default: 'INR',
        },
        paymentMethod: {
            type: String,
            enum: ['cash', 'upi', 'card', 'online'],
            required: true,
        },
        status: {
            type: String,
            enum: ['pending', 'completed', 'failed', 'refunded'],
            default: 'pending',
        },
        transactionId: {
            type: String,
            trim: true,
        },
        receiptNumber: {
            type: String,
            required: true,
            unique: true,
            trim: true,
        },
        description: {
            type: String,
            trim: true,
        },
        paidAt: {
            type: Date,
        },
    },
    {
        timestamps: true,
    }
);

// Auto-set paidAt when status becomes 'completed'
paymentSchema.pre('save', function (this: IPayment) {
    if (this.isModified('status') && this.status === 'completed' && !this.paidAt) {
        this.paidAt = new Date();
    }
});

const Payment: Model<IPayment> =
    mongoose.models.Payment || mongoose.model<IPayment>('Payment', paymentSchema);

export default Payment;
