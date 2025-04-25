import { TicketStatus } from "./status.enum";

export interface Ticket {
    id?: number;
    user_id?: number;
    route_id: number,
    name?: string,
    phone?: string,
    bus_id: number;
    seat_number: number;
    status: TicketStatus;
    booking_time: string;
    point_earned?: number;
    point_redeemed?: number;
    is_point_booking?: boolean;
}