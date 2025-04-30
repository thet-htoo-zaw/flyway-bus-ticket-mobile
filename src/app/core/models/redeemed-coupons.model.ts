export interface RedeemedCoupons {
    id?: number,
    user_id: number,
    coupon_id: number,
    title: string,
    description: string,
    required_points: number,
    redeemedAt: string,
    used?: boolean
}
