export interface Route {
    id: number;
    from_terminal_id: number;
    to_terminal_id: number;
    departure_time: string;
    arrival_time: string;
    
    ticket_price: number;
    bus_id: number;
}
