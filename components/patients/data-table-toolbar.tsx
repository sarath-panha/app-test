"use client";

import { Cross2Icon } from "@radix-ui/react-icons";
import { Table } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PlusCircle } from "lucide-react";
import { useState } from "react";
import { DataTableFacetedFilter } from "./data-table-faceted-filter";
import { categories, genders, statuses } from "@/lib/data/schema";
import { DataTableViewOptions } from "./data-table-view-options";
import { PatientFormDialog } from "./patient-form-dialog";

interface DataTableToolbarProps<TData> {
  table: Table<TData>;
}

export function DataTableToolbar<TData>({
  table,
}: DataTableToolbarProps<TData>) {
  const isFiltered = table.getState().columnFilters.length > 0;
  const [showNewPatientDialog, setShowNewPatientDialog] = useState(false);

  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-1 items-center space-x-2">
        <Input
          placeholder="ស្វែងរកអ្នកជំងឺ..."
          value={(table.getColumn("name")?.getFilterValue() as string) ?? ""}
          onChange={(event) =>
            table.getColumn("name")?.setFilterValue(event.target.value)
          }
          className="h-8 w-[150px] lg:w-[250px]"
        />
        {table.getColumn("status") && (
          <DataTableFacetedFilter
            column={table.getColumn("status")}
            title="ស្ថានភាព"
            options={statuses}
          />
        )}
        {table.getColumn("category") && (
          <DataTableFacetedFilter
            column={table.getColumn("category")}
            title="ប្រភេទ"
            options={categories}
          />
        )}
        {table.getColumn("gender") && (
          <DataTableFacetedFilter
            column={table.getColumn("gender")}
            title="ភេទ"
            options={genders}
          />
        )}
        {isFiltered && (
          <Button
            variant="ghost"
            onClick={() => table.resetColumnFilters()}
            className="h-8 px-2 lg:px-3"
          >
            កំណត់ឡើងវិញ
            <Cross2Icon className="ml-2 h-4 w-4" />
          </Button>
        )}
      </div>
      <div className="flex items-center space-x-2">
        <Button
          variant="outline"
          size="sm"
          className="h-8"
          onClick={() => setShowNewPatientDialog(true)}
        >
          <PlusCircle className="mr-2 h-4 w-4" />
          បង្កើតអ្នកជំងឺថ្មី
        </Button>
        <DataTableViewOptions table={table} />
      </div>

      <PatientFormDialog
        open={showNewPatientDialog}
        onOpenChange={setShowNewPatientDialog}
      />
    </div>
  );
}
