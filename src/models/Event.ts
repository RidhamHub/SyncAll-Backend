import mongoose, { Document, Schema } from 'mongoose';

export interface IEvent extends Document {
  userId: mongoose.Types.ObjectId;
  title: string;
  description?: string;
  category: 'School' | 'Work' | 'Personal';
  location?: string;
  date: Date;
  endDate?: Date;
  reminderTime?: Date;
  status: 'Pending' | 'Completed';
  createdAt: Date;
}

const EventSchema: Schema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User ID is required'],
  },
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
  },
  description: {
    type: String,
    trim: true,
  },
  category: {
    type: String,
    enum: ['School', 'Work', 'Personal'],
    required: [true, 'Category is required'],
  },
  location: {
    type: String,
    trim: true,
  },
  date: {
    type: Date,
    required: [true, 'Date is required'],
  },
  endDate: {
    type: Date,
  },
  reminderTime: {
    type: Date,
  },
  status: {
    type: String,
    enum: ['Pending', 'Completed'],
    default: 'Pending',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model<IEvent>('Event', EventSchema);
