import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { generatePatientCode } from "@/lib/generate-patient-code";
import { patientFormSchema } from "@/lib/data/schema";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const page = parseInt(searchParams.get("page") || "1");
    const pageSize = parseInt(searchParams.get("pageSize") || "10");
    const search = searchParams.get("search") || "";
    const status = searchParams.get("status");
    const category = searchParams.get("category");
    const gender = searchParams.get("gender");

    const skip = (page - 1) * pageSize;

    // Build where clause
    const where: any = {};

    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { phone: { contains: search, mode: "insensitive" } },
        { email: { contains: search, mode: "insensitive" } },
        { patientCode: { contains: search, mode: "insensitive" } }, // ✅ Search by patient code too
      ];
    }

    if (status) {
      where.status = status;
    }

    if (category) {
      where.category = category;
    }

    if (gender) {
      where.gender = gender;
    }

    // Get patients with pagination
    const [patients, total] = await Promise.all([
      prisma.patient.findMany({
        where,
        include: {
          dentist: {
            select: {
              id: true,
              name: true,
            },
          },
        },
        skip,
        take: pageSize,
        orderBy: {
          createdAt: "desc",
        },
      }),
      prisma.patient.count({ where }),
    ]);

    return NextResponse.json({
      patients,
      pagination: {
        page,
        pageSize,
        total,
        totalPages: Math.ceil(total / pageSize),
      },
    });
  } catch (error) {
    console.error("Error fetching patients:", error);
    return NextResponse.json(
      { error: "មានបញ្ហាក្នុងការទាញយកទិន្នន័យ" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const json = await request.json();

    console.log("📝 Creating new patient");
    console.log("📋 Data received:", json);

    // Get or create clinic
    let clinic = await prisma.clinic.findFirst();

    if (!clinic) {
      console.log("⚠️ No clinic found, creating default clinic...");
      clinic = await prisma.clinic.create({
        data: {
          name: "គ្លីនិករបស់ខ្ញុំ",
        },
      });
      console.log("✅ Default clinic created:", clinic.id);
    }

    // Validate data
    const validatedData = patientFormSchema.parse({
      ...json,
      dateOfBirth: new Date(json.dateOfBirth),
      lastVisited: json.lastVisited ? new Date(json.lastVisited) : null,
    });

    console.log("✅ Data validated");

    // ✅ Generate patient code
    const patientCode = await generatePatientCode();
    console.log("🔢 Generated patient code:", patientCode);

    // Create patient
    const patient = await prisma.patient.create({
      data: {
        ...validatedData,
        patientCode, // ✅ Add patient code
        clinicId: clinic.id,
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

    console.log("✅ Patient created successfully:", patient.patientCode);
    return NextResponse.json(patient, { status: 201 });
  } catch (error) {
    console.error("❌ Error creating patient:", error);

    if (error instanceof Error) {
      return NextResponse.json(
        {
          error: "មានបញ្ហាក្នុងការបង្កើតអ្នកជំងឺ",
          details: error.message,
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { error: "មានបញ្ហាក្នុងការបង្កើតអ្នកជំងឺ" },
      { status: 500 }
    );
  }
}
