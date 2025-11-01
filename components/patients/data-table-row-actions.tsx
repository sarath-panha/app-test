"use client";

import { DotsHorizontalIcon } from "@radix-ui/react-icons";
import { Row } from "@tanstack/react-table";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { useState } from "react";
import { patientSchema } from "@/lib/data/schema";
import { PatientFormDialog } from "./patient-form-dialog";
import { DeletePatientDialog } from "./delete-patient-dialog";

interface DataTableRowActionsProps<TData> {
  row: Row<TData>;
}

export function DataTableRowActions<TData>({
  row,
}: DataTableRowActionsProps<TData>) {
  const patient = patientSchema.parse(row.original);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            className="flex h-8 w-8 p-0 data-[state=open]:bg-muted"
          >
            <DotsHorizontalIcon className="h-4 w-4" />
            <span className="sr-only">បើកម៉ឺនុយ</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-[160px]">
          <DropdownMenuItem onClick={() => setShowEditDialog(true)}>
            កែប្រែ
          </DropdownMenuItem>
          <DropdownMenuItem>មើលព័ត៌មានលម្អិត</DropdownMenuItem>
          <DropdownMenuItem>ចម្លងលេខសម្គាល់</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={() => setShowDeleteDialog(true)}
            className="text-red-600"
          >
            លុប
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <PatientFormDialog
        open={showEditDialog}
        onOpenChange={setShowEditDialog}
        patient={patient}
      />

      <DeletePatientDialog
        open={showDeleteDialog}
        onOpenChange={setShowDeleteDialog}
        patientId={patient.id}
        patientName={patient.name}
      />
    </>
  );
}
