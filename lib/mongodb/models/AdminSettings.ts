// lib/mongodb/models/AdminSettings.ts
// Singleton document for global admin/organisation settings.
// Only ever one record in the collection; we use findOneAndUpdate({ }, ..., { upsert: true }).

import mongoose, { Schema, Model, Document } from 'mongoose';

export interface IAdminSettings extends Document {
    organizationName: string;
    currentSemester: string;
    adminEmail: string;
    adminPhone: string;
    address: string;
    timezone: string;
    language: string;
    dateFormat: string;
    currency: string;
    notifications: {
        emailNotifications: boolean;
        smsNotifications: boolean;
        pushNotifications: boolean;
        bookingAlerts: boolean;
        maintenanceAlerts: boolean;
        paymentAlerts: boolean;
        systemUpdates: boolean;
    };
    security: {
        twoFactorAuth: boolean;
        sessionTimeout: number;
        passwordExpiry: number;
        loginAttempts: number;
        ipWhitelist: boolean;
    };
    appearance: {
        theme: string;
        primaryColor: string;
        fontSize: string;
        compactMode: boolean;
        animationsEnabled: boolean;
    };
    updatedAt: Date;
}

const adminSettingsSchema = new Schema<IAdminSettings>(
    {
        organizationName: { type: String, default: 'Campus Transport Services' },
        currentSemester: { type: String, default: 'Spring 2026' },
        adminEmail: { type: String, default: 'admin@transport.edu' },
        adminPhone: { type: String, default: '+91 98765 43210' },
        address: { type: String, default: 'Main Campus, University Road, City - 380001' },
        timezone: { type: String, default: 'Asia/Kolkata' },
        language: { type: String, default: 'English' },
        dateFormat: { type: String, default: 'DD/MM/YYYY' },
        currency: { type: String, default: 'INR' },
        notifications: {
            emailNotifications: { type: Boolean, default: true },
            smsNotifications: { type: Boolean, default: true },
            pushNotifications: { type: Boolean, default: false },
            bookingAlerts: { type: Boolean, default: true },
            maintenanceAlerts: { type: Boolean, default: true },
            paymentAlerts: { type: Boolean, default: true },
            systemUpdates: { type: Boolean, default: false },
        },
        security: {
            twoFactorAuth: { type: Boolean, default: false },
            sessionTimeout: { type: Number, default: 30 },
            passwordExpiry: { type: Number, default: 90 },
            loginAttempts: { type: Number, default: 5 },
            ipWhitelist: { type: Boolean, default: false },
        },
        appearance: {
            theme: { type: String, default: 'dark' },
            primaryColor: { type: String, default: '#6366f1' },
            fontSize: { type: String, default: 'medium' },
            compactMode: { type: Boolean, default: false },
            animationsEnabled: { type: Boolean, default: true },
        },
    },
    { timestamps: true }
);

const AdminSettings: Model<IAdminSettings> =
    mongoose.models.AdminSettings ||
    mongoose.model<IAdminSettings>('AdminSettings', adminSettingsSchema);

export default AdminSettings;
