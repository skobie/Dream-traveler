import mongoose, { Schema, Document, Model } from "mongoose";

export interface IUser extends Document {
    email: string;
    name: string;
    password?: string; // Optional if using OAuth
    bio?: string;
    avatar?: string;
    archetype?: string;
    trips: mongoose.Types.ObjectId[];
    createdAt: Date;
    updatedAt: Date;
}

const UserSchema: Schema = new Schema(
    {
        email: {
            type: String,
            required: [true, "Please provide an email"],
            unique: true,
            trim: true,
            lowercase: true,
        },
        name: {
            type: String,
            required: [true, "Please provide a name"],
            trim: true,
            maxlength: [50, "Name cannot be more than 50 characters"],
        },
        password: {
            type: String,
            required: false, // Make optional for OAuth flow, required for credentials
            select: false, // Don't return password by default
        },
        bio: {
            type: String,
            maxlength: [160, "Bio cannot be more than 160 characters"],
            default: "Every dollar saved is a mile traveled.",
        },
        avatar: {
            type: String,
            default: "", // Default avatar handled by UI
        },
        archetype: {
            type: String,
            enum: ["Adventurer", "Planner", "Budgeteer", "Relaxer", "Researcher", ""],
            default: "",
        },
        trips: [
            {
                type: Schema.Types.ObjectId,
                ref: "Trip",
            },
        ],
    },
    {
        timestamps: true,
    }
);

// Check if model is already compiled to prevent overwrite error during hot reloading
const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>("User", UserSchema);

export default User;
