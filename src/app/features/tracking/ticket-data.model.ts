import { TicketStatus } from "src/app/core/models/status.enum";

export interface TicketData {
        id?: number;
        user_id?: number;
        route_id: number,
        name?: string,
        phone?: string,
        bus_id: number;
        seat_number: number;
        status: TicketStatus;
        booking_time: string;
        from_Terminal_Name: string,
        to_Terminal_Name: string
}
