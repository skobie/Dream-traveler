import mongoose, { Schema, Document, Model } from "mongoose";

export interface ITrip extends Document {
    title: string;
    location: string;
    date: string;
    status: "planning" | "upcoming" | "past";
    invitedFriends: string[]; // Keeping as array of strings for MVP (could involve User ObjectIds later)
    budget: number;
    description?: string;
    img?: string;
    owner: mongoose.Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
}

const TripSchema: Schema = new Schema(
    {
        title: {
            type: String,
            required: [true, "Please provide a trip title"],
            trim: true,
            maxlength: [100, "Title cannot be more than 100 characters"],
        },
        location: {
            type: String,
            required: [true, "Please provide a location"],
            trim: true,
        },
        date: {
            type: String, // Storing as string "Dec 2026" per format requirements, or ISO date
            required: [true, "Please provide a date"],
        },
        status: {
            type: String,
            enum: ["planning", "upcoming", "past"],
            default: "planning",
        },
        invitedFriends: {
            type: [String], // Array of friend IDs or emails
            default: [],
        },
        budget: {
            type: Number,
            default: 0,
        },
        description: {
            type: String,
            maxlength: [500, "Description cannot be more than 500 characters"],
        },
        img: {
            type: String,
            default: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800", // Default travel image
        },
        owner: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

// Check if model is already compiled to prevent overwrite error during hot reloading
const Trip: Model<ITrip> = mongoose.models.Trip || mongoose.model<ITrip>("Trip", TripSchema);

export default Trip;
