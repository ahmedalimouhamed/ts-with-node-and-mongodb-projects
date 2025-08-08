import {EventModel, Event} from '../models';

export class EventService{
    async createEvent(eventData: Partial<Event>): Promise<Event>{
        const event = await EventModel.create(eventData);
        return event;
    }

    async getEvents(filter?: Partial<Event>): Promise<Event[]>{
        if(!filter) return await EventModel.find();
        const events = await EventModel.find(filter);
        return events;
    }

    async getEventById(id: string): Promise<Event | null>{
        const event = await EventModel.findById(id);
        return event;
    }

    async updateEvent(id: string, eventData: Partial<Event>): Promise<Event | null>{
        const event = await EventModel.findByIdAndUpdate(id, eventData, {new: true});
        return event;
    }

    async deleteEvent(id: string): Promise<Event | null>{
        const event = await EventModel.findByIdAndDelete(id);
        return event;
    }
}