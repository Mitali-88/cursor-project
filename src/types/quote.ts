export type VehicleType = "auto" | "rv";

export interface QuoteRequest {
  vehicleType: VehicleType;
  year: number;
  value: number;
}

export interface QuoteBreakdown {
  baseRate: number;
  ageDiscount: number;
  valueCharge: number;
}

export interface QuoteResponse {
  premium: number;
  breakdown: QuoteBreakdown;
}

export interface PaymentPlan {
  id: string;
  name: string;
  frequency: string;
  multiplier: number;
}
