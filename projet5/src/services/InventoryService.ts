import {TicketModel, TicketType} from '../models';

export class InventoryService{
    async getAvailableTicketsByType(eventId: string): Promise<[TicketType, number][]>{
        const result = await TicketModel.aggregate([
            {$match: {event: eventId, status: 'available'}},
            {$group: {_id: '$type', count: {$sum: 1}}}
        ]);

        return result.map(r => [r._id, r.count] as [TicketType, number]);
    }
}