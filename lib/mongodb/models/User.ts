import mongoose, { Schema, Model, Document } from 'mongoose';
import bcrypt from 'bcryptjs';

export interface IUser extends Document {
  email: string;
  password: string;
  role: 'student' | 'admin' ;
  emailVerified: boolean;
  isActive: boolean; // ← ADDED
  lastLogin?: Date; // ← ADDED
  emailVerificationToken?: string;
  emailVerificationExpires?: Date;
  resetPasswordToken?: string;
  resetPasswordExpires?: Date;
  createdAt: Date;
  updatedAt: Date;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

const userSchema = new Schema<IUser>(
  {
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email'],
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [8, 'Password must be at least 8 characters'],
    },
    role: {
      type: String,
      enum: ['student', 'admin', 'driver', 'transport_staff'],
      required: true,
    },
    emailVerified: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true, // ← ADDED: Users are active by default
    },
    lastLogin: {
      type: Date, // ← ADDED: Track last login time
    },
    emailVerificationToken: String,
    emailVerificationExpires: Date,
    resetPasswordToken: String,
    resetPasswordExpires: Date,
  },
  {
    timestamps: true,
  }
);

// Hash password before saving - Fixed: removed next parameter
userSchema.pre('save', async function () {
  if (!this.isModified('password')) return;
  
  console.log(' Hash Debug - Hashing password for user:', this.email);
  console.log(' Hash Debug - Original password length:', this.password.length);
  
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
  
  console.log(' Hash Debug - Hashed password length:', this.password.length);
  console.log(' Hash Debug - Hashing completed successfully');
});

// Compare password method
userSchema.methods.comparePassword = async function (candidatePassword: string): Promise<boolean> {
  console.log('🔐 Password Debug - Comparing password for user:', this.email);
  console.log('🔐 Password Debug - Candidate password length:', candidatePassword.length);
  console.log('🔐 Password Debug - Stored password hash exists:', !!this.password);
  console.log('🔐 Password Debug - Stored hash length:', this.password?.length);
  
  try {
    const result = await bcrypt.compare(candidatePassword, this.password);
    console.log('🔐 Password Debug - Bcrypt comparison result:', result);
    return result;
  } catch (error) {
    console.error('🔐 Password Debug - Bcrypt comparison error:', error);
    return false;
  }
};

const User: Model<IUser> =
  mongoose.models.User || mongoose.model<IUser>('User', userSchema);

export default User;