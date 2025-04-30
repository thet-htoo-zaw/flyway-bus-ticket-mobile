export interface PointsHistory {
    id?: number,
    user_id: number,
    ticket_id: number,
    points: number,
    date: string;
    type?: 'earned' | 'redeemed';
}
