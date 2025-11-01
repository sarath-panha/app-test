import { Suspense } from "react";
import { prisma } from "@/lib/prisma";
import { Skeleton } from "@/components/ui/skeleton";
import { DataTable } from "@/components/patients/data-table";
import { columns } from "@/components/patients/columns";

async function getPatients() {
  try {
    const patients = await prisma.patient.findMany({
      include: {
        dentist: {
          select: {
            id: true,
            name: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return patients;
  } catch (error) {
    console.error("Error fetching patients:", error);
    return [];
  }
}

export default async function PatientsPage() {
  const patients = await getPatients();

  return (
    <div className="h-full flex-1 flex-col space-y-8 p-8 md:flex">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">អ្នកជំងឺ</h2>
          <p className="text-muted-foreground">
            គ្រប់គ្រងអ្នកជំងឺរបស់អ្នកនៅទីនេះ។
          </p>
        </div>
      </div>
      <Suspense fallback={<TableSkeleton />}>
        <DataTable data={patients} columns={columns} />
      </Suspense>
    </div>
  );
}

function TableSkeleton() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Skeleton className="h-8 w-[250px]" />
        <div className="flex items-center space-x-2">
          <Skeleton className="h-8 w-[150px]" />
          <Skeleton className="h-8 w-[100px]" />
        </div>
      </div>
      <div className="rounded-md border">
        <div className="p-4 space-y-3">
          {Array.from({ length: 10 }).map((_, i) => (
            <Skeleton key={i} className="h-12 w-full" />
          ))}
        </div>
      </div>
    </div>
  );
}
