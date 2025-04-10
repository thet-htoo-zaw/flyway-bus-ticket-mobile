export interface SeatMap {
    id: number;
    bus_id: number;
    route_id: number;
    seats_taken: number[];  
    available_seats: number;
}
