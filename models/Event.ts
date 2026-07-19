import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    date: {
        type: Date,
        required: true,
    },
    location: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        default: '',
    },
    category: {
        type: String,
        enum: ['Music', 'Food', 'Culture', 'Sports', 'Art', 'Festival', 'Nightlife', 'Other'],
        default: 'Other',
    },
    imageUrl: {
        type: String,
        default: '',
    },
    price: {
        type: String,
        default: 'Free',
    },
    sourceUrl: {
        type: String,
        default: '',
    },
}, {
    timestamps: true,
});

// Create unique index on name + date to prevent duplicates
eventSchema.index({ name: 1, date: 1 }, { unique: true });

const Event = mongoose.models.Event || mongoose.model('Event', eventSchema);

export default Event;
