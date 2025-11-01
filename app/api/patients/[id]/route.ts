import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { patientFormSchema } from "@/lib/data/schema";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params; // ✅ Await params

    const patient = await prisma.patient.findUnique({
      where: { id },
      include: {
        dentist: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    if (!patient) {
      return NextResponse.json({ error: "រកមិនឃើញអ្នកជំងឺ" }, { status: 404 });
    }

    return NextResponse.json(patient);
  } catch (error) {
    console.error("Error fetching patient:", error);
    return NextResponse.json(
      { error: "មានបញ្ហាក្នុងការទាញយកទិន្នន័យ" },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params; // ✅ Await params
    const json = await request.json();

    console.log("📝 Updating patient:", id);
    console.log("📋 Data:", json);

    const validatedData = patientFormSchema.parse({
      ...json,
      dateOfBirth: new Date(json.dateOfBirth),
      lastVisited: json.lastVisited ? new Date(json.lastVisited) : null,
    });

    const patient = await prisma.patient.update({
      where: { id },
      data: {
        ...validatedData,
        dentistId: validatedData.dentistId || null,
        email: validatedData.email || null,
        address: validatedData.address || null,
        notes: validatedData.notes || null,
      },
      include: {
        dentist: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    console.log("✅ Patient updated successfully");
    return NextResponse.json(patient);
  } catch (error) {
    console.error("❌ Error updating patient:", error);
    return NextResponse.json(
      {
        error: "មានបញ្ហាក្នុងការកែប្រែអ្នកជំងឺ",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params; // ✅ Await params

    console.log("🗑️ Deleting patient:", id);

    await prisma.patient.delete({
      where: { id },
    });

    console.log("✅ Patient deleted successfully");
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("❌ Error deleting patient:", error);
    return NextResponse.json(
      {
        error: "មានបញ្ហាក្នុងការលុបអ្នកជំងឺ",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
