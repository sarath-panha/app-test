import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting seed...");

  // Create a clinic first
  const clinic = await prisma.clinic.upsert({
    where: { id: "default-clinic" },
    update: {},
    create: {
      id: "default-clinic",
      name: "គ្លីនិកធ្មេញសុខភាព",
    },
  });

  console.log("✅ Created clinic:", clinic.name);

  // Create dentists
  const dentists = [
    {
      id: "dentist-1",
      name: "Dr. សុខ វីរៈ",
      specialty: "ទន្តពេទ្យទូទៅ",
      clinicId: clinic.id,
    },
    {
      id: "dentist-2",
      name: "Dr. ចន្ទ្រា សុភា",
      specialty: "ជំនាញធ្មេញកុមារ",
      clinicId: clinic.id,
    },
    {
      id: "dentist-3",
      name: "Dr. ពិសិដ្ឋ រដ្ឋា",
      specialty: "ព្យាបាលឫស",
      clinicId: clinic.id,
    },
    {
      id: "dentist-4",
      name: "Dr. សុវណ្ណា ចន្ទនី",
      specialty: "កែសម្ផស្ស",
      clinicId: clinic.id,
    },
  ];

  for (const dentist of dentists) {
    const created = await prisma.dentist.upsert({
      where: { id: dentist.id },
      update: {},
      create: dentist,
    });
    console.log("✅ Created dentist:", created.name);
  }

  // Create sample patients with patient codes
  const patients = [
    {
      patientCode: "P-0001",
      name: "កញ្ញា ចន្ទា",
      dateOfBirth: new Date("1990-05-15"),
      gender: "ស្រី",
      phone: "012 345 678",
      email: "chanda@example.com",
      address: "ភ្នំពេញ, កម្ពុជា",
      category: "VIP",
      status: "សកម្ម",
      clinicId: clinic.id,
      dentistId: "dentist-1",
      lastVisited: new Date(),
      notes: "អ្នកជំងឺធម្មតា",
    },
    {
      patientCode: "P-0002",
      name: "លោក សុភា",
      dateOfBirth: new Date("1985-08-22"),
      gender: "ប្រុស",
      phone: "012 987 654",
      email: "sopheap@example.com",
      address: "សៀមរាប, កម្ពុជា",
      category: "ធម្មតា",
      status: "សកម្ម",
      clinicId: clinic.id,
      dentistId: "dentist-2",
      lastVisited: new Date("2024-10-15"),
    },
    {
      patientCode: "P-0003",
      name: "កញ្ញា សុវណ្ណ",
      dateOfBirth: new Date("1995-03-10"),
      gender: "ស្រី",
      phone: "015 123 456",
      address: "កំពត, កម្ពុជា",
      category: "ថ្មី",
      status: "រង់ចាំ",
      clinicId: clinic.id,
      notes: "អ្នកជំងឺថ្មី",
    },
  ];

  for (const patient of patients) {
    const created = await prisma.patient.create({
      data: patient,
    });
    console.log("✅ Created patient:", created.patientCode, "-", created.name);
  }

  console.log("✅ Seed completed successfully!");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
