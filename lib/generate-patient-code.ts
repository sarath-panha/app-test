import { prisma } from "@/lib/prisma";

export async function generatePatientCode(): Promise<string> {
  // Get the latest patient ordered by createdAt
  const latestPatient = await prisma.patient.findFirst({
    orderBy: {
      createdAt: "desc",
    },
    select: {
      patientCode: true,
    },
  });

  if (!latestPatient || !latestPatient.patientCode) {
    return "P-0001";
  }

  // Extract the number from the code (e.g., "P-0001" -> 1)
  const match = latestPatient.patientCode.match(/P-(\d+)/);

  if (!match) {
    return "P-0001";
  }

  const lastNumber = parseInt(match[1], 10);
  const nextNumber = lastNumber + 1;

  // Format with leading zeros (P-0001, P-0002, etc.)
  return `P-${nextNumber.toString().padStart(4, "0")}`;
}
