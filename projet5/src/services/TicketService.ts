import { Ref } from '@typegoose/typegoose';
import {TicketModel, Ticket, TicketStatus, EventModel, Event} from '../models';

export class TicketService{
    async createTicket(eventId: string, ticketData: Partial<Ticket>){
        const event = await EventModel.findById(eventId);

        if(!event) throw new Error('Event not found');

        const ticket = await TicketModel.create({
            ...ticketData,
            event: event._id as Ref<Event>
        })

        await EventModel.findByIdAndUpdate(event._id, {
            $push: {tickets: ticket._id},
            $inc: {availableSeats: -1}
        })

        return ticket;
    }

    async reserveTicket(ticketId: string):Promise<Ticket>{
        const ticket = await TicketModel.findByIdAndUpdate(
            ticketId,
            {status: TicketStatus.RESERVED},
            {new: true}
        )

        if(!ticket) throw new Error('Ticket not found');

        return ticket;
    }
}