"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { toast } from "sonner";

interface DeletePatientDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  patientId: string;
  patientName: string;
}

export function DeletePatientDialog({
  open,
  onOpenChange,
  patientId,
  patientName,
}: DeletePatientDialogProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  async function handleDelete() {
    setIsLoading(true);

    try {
      const response = await fetch(`/api/patients/${patientId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete patient");
      }

      toast.success("អ្នកជំងឺត្រូវបានលុបដោយជោគជ័យ");
      onOpenChange(false);
      router.refresh();
    } catch (error) {
      console.error("Error deleting patient:", error);
      toast.error("មានបញ្ហាក្នុងការលុបអ្នកជំងឺ");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>តើអ្នកប្រាកដជាចង់លុបមែនទេ?</AlertDialogTitle>
          <AlertDialogDescription>
            សកម្មភាពនេះមិនអាចត្រឡប់វិញបានទេ។ វានឹងលុបអ្នកជំងឺ{" "}
            <span className="font-semibold">{patientName}</span>{" "}
            និងទិន្នន័យទាំងអស់ដែលពាក់ព័ន្ធជាអចិន្ត្រៃយ៍។
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isLoading}>បោះបង់</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleDelete}
            disabled={isLoading}
            className="bg-red-600 hover:bg-red-700"
          >
            {isLoading ? "កំពុងលុប..." : "លុប"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
