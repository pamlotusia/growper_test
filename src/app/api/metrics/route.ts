import { NextResponse } from "next/server";
import mockData from "@/data/mock-data.json";

export async function GET() {
  return NextResponse.json(mockData);
}

