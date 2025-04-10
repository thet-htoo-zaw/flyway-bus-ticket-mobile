export interface Ticket {
    id?: number,
    user_id: string | null,
    route_id: string,
    name: string,
    phone: string,
    bus_id: number,
    seat_number: number,
    status: string,
    booking_time: string,
    confirmed_by_staff: boolean
}
