"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { DataTableColumnHeader } from "./data-table-column-header";
import { DataTableRowActions } from "./data-table-row-actions";
import { differenceInYears, format } from "date-fns";
import { Patient } from "@/lib/data/schema";

export const columns: ColumnDef<Patient>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="ជ្រើសរើសទាំងអស់"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="ជ្រើសរើសជួរ"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "patientCode", // ✅ Changed from "id" to "patientCode"
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="លេខកូដ" />
    ),
    cell: ({ row }) => (
      <div className="w-[80px] font-mono font-medium">
        {row.getValue("patientCode")}
      </div>
    ),
    enableSorting: true,
    enableHiding: false,
  },
  {
    accessorKey: "name",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="ឈ្មោះអ្នកជំងឺ" />
    ),
    cell: ({ row }) => {
      return (
        <div className="flex space-x-2">
          <span className="max-w-[500px] truncate font-medium">
            {row.getValue("name")}
          </span>
        </div>
      );
    },
  },
  {
    accessorKey: "dateOfBirth",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="អាយុ" />
    ),
    cell: ({ row }) => {
      const dob = row.getValue("dateOfBirth") as Date;
      const age = differenceInYears(new Date(), new Date(dob));
      return <div className="w-[80px]">{age} ឆ្នាំ</div>;
    },
  },
  {
    accessorKey: "gender",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="ភេទ" />
    ),
    cell: ({ row }) => {
      return (
        <div className="flex w-[100px] items-center">
          <span>{row.getValue("gender")}</span>
        </div>
      );
    },
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id));
    },
  },
  {
    accessorKey: "phone",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="លេខទូរស័ព្ទ" />
    ),
    cell: ({ row }) => {
      return <div className="w-[120px]">{row.getValue("phone")}</div>;
    },
  },
  {
    accessorKey: "category",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="ប្រភេទ" />
    ),
    cell: ({ row }) => {
      const category = row.getValue("category") as string;
      const variant =
        category === "VIP"
          ? "default"
          : category === "ថ្មី"
            ? "secondary"
            : "outline";

      return (
        <div className="flex w-[100px] items-center">
          <Badge variant={variant}>{category}</Badge>
        </div>
      );
    },
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id));
    },
  },
  {
    accessorKey: "dentist",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="ទន្តពេទ្យ" />
    ),
    cell: ({ row }) => {
      const dentist = row.getValue("dentist") as { name: string } | null;
      return (
        <div className="w-[150px]">
          {dentist?.name || <span className="text-muted-foreground">-</span>}
        </div>
      );
    },
  },
  {
    accessorKey: "lastVisited",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="ចូលមើលចុងក្រោយ" />
    ),
    cell: ({ row }) => {
      const date = row.getValue("lastVisited") as Date | null;
      return (
        <div className="w-[130px]">
          {date ? (
            format(new Date(date), "dd/MM/yyyy")
          ) : (
            <span className="text-muted-foreground">-</span>
          )}
        </div>
      );
    },
  },
  {
    accessorKey: "status",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="ស្ថានភាព" />
    ),
    cell: ({ row }) => {
      const status = row.getValue("status") as string;
      const variant =
        status === "សកម្ម"
          ? "default"
          : status === "រង់ចាំ"
            ? "secondary"
            : "outline";

      return (
        <div className="flex w-[100px] items-center">
          <Badge variant={variant}>{status}</Badge>
        </div>
      );
    },
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id));
    },
  },
  {
    id: "actions",
    cell: ({ row }) => <DataTableRowActions row={row} />,
  },
];
