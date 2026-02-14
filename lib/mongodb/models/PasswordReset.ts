import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IPasswordReset extends Document {
  email: string;
  otp: string;
  expiresAt: Date;
  isUsed: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface IPasswordResetModel extends Model<IPasswordReset> {
  generateOTP(): string;
  createResetRequest(email: string): Promise<IPasswordReset>;
  verifyOTP(email: string, otp: string): Promise<IPasswordReset | null>;
}

const PasswordResetSchema = new Schema<IPasswordReset>({
  email: {
    type: String,
    required: true,
    lowercase: true,
    trim: true,
    index: true
  },
  otp: {
    type: String,
    required: true,
    length: 6
  },
  expiresAt: {
    type: Date,
    required: true,
    default: () => new Date(Date.now() + 10 * 60 * 1000) // 10 minutes
  },
  isUsed: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Index for cleanup of expired tokens
PasswordResetSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

// Static method to generate OTP
PasswordResetSchema.statics.generateOTP = function() {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// Static method to create password reset request
PasswordResetSchema.statics.createResetRequest = async function(email: string) {
  // Mark any existing unused requests for this email as used
  await this.updateMany(
    { email, isUsed: false },
    { isUsed: true }
  );

  // Generate new OTP
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  
  // Create new reset request
  const resetRequest = new this({
    email,
    otp,
    expiresAt: new Date(Date.now() + 10 * 60 * 1000) // 10 minutes
  });

  return await resetRequest.save();
};

// Static method to verify OTP
PasswordResetSchema.statics.verifyOTP = async function(email: string, otp: string) {
  const resetRequest = await this.findOne({
    email,
    otp,
    isUsed: false,
    expiresAt: { $gt: new Date() }
  });

  if (!resetRequest) {
    return null;
  }

  // Mark as used
  resetRequest.isUsed = true;
  await resetRequest.save();

  return resetRequest;
};

export const PasswordReset = (mongoose.models.PasswordReset as IPasswordResetModel) || 
  mongoose.model<IPasswordReset, IPasswordResetModel>('PasswordReset', PasswordResetSchema);
