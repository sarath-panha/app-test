import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    console.log("🔍 Fetching dentists...");

    const dentists = await prisma.dentist.findMany({
      select: {
        id: true,
        name: true,
        specialty: true,
      },
      orderBy: {
        name: "asc",
      },
    });

    console.log("✅ Found dentists:", dentists.length);
    console.log("📋 Dentists data:", JSON.stringify(dentists, null, 2));

    return NextResponse.json(dentists);
  } catch (error) {
    console.error("❌ Error fetching dentists:", error);
    return NextResponse.json(
      {
        error: "មានបញ្ហាក្នុងការទាញយកទិន្នន័យ",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
