import mongoose, { Schema, Document } from 'mongoose';

export interface IFeedback extends Document {
    customerName: string;
    email: string;
    message: string;
    rating: number;
}

const FeedbackSchema: Schema = new Schema({
    customerName: { type: String, required: true },
    email: { type: String, required: true },
    message: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 }
}, { timestamps: true });

export default mongoose.model<IFeedback>('Feedback', FeedbackSchema);
