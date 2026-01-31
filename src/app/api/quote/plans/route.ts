import { NextResponse } from "next/server";
import type { PaymentPlan } from "@/types/quote";

const PLANS: PaymentPlan[] = [
  { id: "monthly", name: "Monthly", frequency: "monthly", multiplier: 1.05 },
  { id: "quarterly", name: "Quarterly", frequency: "quarterly", multiplier: 1.02 },
  { id: "annually", name: "Annually", frequency: "annually", multiplier: 1.0 },
];

export async function GET() {
  try {
    return NextResponse.json(PLANS);
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch payment plans" },
      { status: 500 }
    );
  }
}
