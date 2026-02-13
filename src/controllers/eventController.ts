import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import Event from '../models/Event';
import { AuthRequest } from '../middleware/auth';

export const createEvent = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ success: false, errors: errors.array() });
      return;
    }

    const { title, description, category, location, date, endDate, reminderTime } = req.body;
    const userId = req.user!._id;

    const event = await Event.create({
      userId,
      title,
      description,
      category,
      location,
      date: new Date(date),
      endDate: endDate ? new Date(endDate) : undefined,
      reminderTime: reminderTime ? new Date(reminderTime) : undefined,
      status: 'Pending',
    });

    res.status(201).json({
      success: true,
      event,
    });
  } catch (error) {
    next(error);
  }
};

export const getEvents = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = req.user!._id;
    const { category, status, startDate, endDate } = req.query;

    const query: any = { userId };

    if (category) {
      query.category = category;
    }

    if (status) {
      query.status = status;
    }

    if (startDate || endDate) {
      query.date = {};
      if (startDate) {
        query.date.$gte = new Date(startDate as string);
      }
      if (endDate) {
        query.date.$lte = new Date(endDate as string);
      }
    }

    const events = await Event.find(query).sort({ date: 1 });

    res.status(200).json({
      success: true,
      count: events.length,
      events,
    });
  } catch (error) {
    next(error);
  }
};

export const getEventById = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user!._id;

    const event = await Event.findOne({ _id: id, userId });

    if (!event) {
      res.status(404).json({ success: false, message: 'Event not found' });
      return;
    }

    res.status(200).json({
      success: true,
      event,
    });
  } catch (error) {
    next(error);
  }
};

export const updateEvent = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ success: false, errors: errors.array() });
      return;
    }

    const { id } = req.params;
    const userId = req.user!._id;
    const { title, description, category, location, date, endDate, reminderTime, status } = req.body;

    const event = await Event.findOne({ _id: id, userId });

    if (!event) {
      res.status(404).json({ success: false, message: 'Event not found' });
      return;
    }

    if (title) event.title = title;
    if (description !== undefined) event.description = description;
    if (category) event.category = category;
    if (location !== undefined) event.location = location;
    if (date) event.date = new Date(date);
    if (endDate) event.endDate = new Date(endDate);
    if (reminderTime !== undefined) event.reminderTime = reminderTime ? new Date(reminderTime) : undefined;
    if (status) event.status = status;

    await event.save();

    res.status(200).json({
      success: true,
      event,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteEvent = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user!._id;

    const event = await Event.findOne({ _id: id, userId });

    if (!event) {
      res.status(404).json({ success: false, message: 'Event not found' });
      return;
    }

    await Event.deleteOne({ _id: id, userId });

    res.status(200).json({
      success: true,
      message: 'Event deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
