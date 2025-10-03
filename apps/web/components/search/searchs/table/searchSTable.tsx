"use client";
import { Fragment, useState } from "react";
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  SortingState,
  useReactTable,
} from "@tanstack/react-table";
import {
  DataTablePagination,
  DataTableViewOptions,
} from "@/components/data-table";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@workspace/ui/components/table";
import { cn } from "@workspace/ui/lib/utils";
import { Button } from "@workspace/ui/components/button";
import { data } from "./data";
import useCopyToClipboard from "@/hooks/useCopyToClipboard";

// Actions column: View and Copy
const columns = [
  {
    accessorKey: "name",
    header: "Name",
    cell: (info: any) => info.getValue() ?? "-",
    meta: { className: "w-[20%]" },
  },
  {
    accessorKey: "firstSurname",
    header: "Last Name",
    cell: (info: any) => info.getValue() ?? "-",
    meta: { className: "w-[20%]" },
  },
  {
    accessorKey: "dni",
    header: "DNI",
    cell: (info: any) => info.getValue() ?? "-",
    meta: { className: "w-[20%]" },
  },
  {
    accessorKey: "phone",
    header: "Phone",
    cell: (info: any) => info.getValue() ?? "-",
    meta: { className: "w-[20%]" },
  },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }: any) => {
      // placeholder — the actual render is done in the component to use local state
      return null;
    },
    meta: { className: "w-36 text-right" },
  },
];

export default function SearchSTable() {
  const [columnVisibility, setColumnVisibility] = useState({});
  const [sorting, setSorting] = useState<SortingState>([]);
  const [expandedRows, setExpandedRows] = useState<Record<string, boolean>>({});

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      columnVisibility,
    },
    onSortingChange: setSorting,
    onColumnVisibilityChange: setColumnVisibility,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  const toggleRow = (id: string) => {
    setExpandedRows((prev) => ({ ...prev, [id]: !prev[id] }));
  };

   const { copyRowToClipboard, copiedRowId, isRowCopied } = useCopyToClipboard(table);
 

  return (
    <div className="space-y-4 my-10">
      <div className="overflow-hidden rounded-md border">
        <Table className="table-fixed w-full">
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    colSpan={header.colSpan}
                    className={cn(
                      "bg-gray-100 dark:bg-black",
                      header.column.columnDef.meta?.className ?? ""
                    )}
                  >
                    {header.isPlaceholder
                      ? null
                      : header.id === "actions"
                      ? // actions header
                        flexRender(header.column.columnDef.header, header.getContext())
                      : flexRender(header.column.columnDef.header, header.getContext())}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.length ? (
              table.getRowModel().rows.map((row) => {
                const isExpanded = !!expandedRows[row.id];
                        return (
                    <Fragment key={row.id}>
                      <TableRow>
                      {row.getVisibleCells().map((cell) => {
                        if (cell.column.id === "actions") {
                          return (
                            <TableCell
                              key={cell.id}
                              className={cn(cell.column.columnDef.meta?.className ?? " flex justify-end")}
                            >
                              <Button
                                type="button"
                                onClick={() => toggleRow(row.id)}
                                className="mr-2.5"
                                aria-expanded={isExpanded}
                                aria-controls={`details-${row.id}`}
                              >
                                {isExpanded ? "Hide" : "View"}
                              </Button>
                              <Button
                                type="button"
                                variant="outline"
                                onClick={() => copyRowToClipboard(row.id)}
                                aria-label={`Copy row ${row.id}`}
                              >
                                {copiedRowId === row.id ? "Copied" : "Copy"}
                              </Button>
                            </TableCell>
                          );
                        }
                        return (
                          <TableCell
                            key={cell.id}
                            className={cn(cell.column.columnDef.meta?.className ?? "w-full")}
                          >
                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                          </TableCell>
                        );
                      })}
                    </TableRow>

                    {isExpanded && (
                      <TableRow id={`details-${row.id}`} className="">
                        <TableCell colSpan={table.getVisibleLeafColumns().length} className="p-4">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            <div>
                              <strong>Second Last Name:</strong>{" "}
                              {row.original.secondSurname ?? "-"}
                            </div>
                            <div>
                              <strong>Username:</strong> {row.original.username ?? "-"}
                            </div>
                            <div>
                              <strong>Email:</strong> {row.original.email ?? "-"}
                            </div>
                            <div>
                              <strong>Postal Code:</strong> {row.original.postalCode ?? "-"}
                            </div>
                            <div>
                              <strong>Date of Birth:</strong>{" "}
                              {row.original.birthDate
                                ? new Date(row.original.birthDate).toLocaleDateString()
                                : "-"}
                            </div>
                            <div className="md:col-span-2">
                              <strong>Description:</strong>{" "}
                              {row.original.description ?? "-"}
                            </div>
                          </div>
                        </TableCell>
                      </TableRow>
                    )}
                  </Fragment>
                );
              })
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-between">
        <DataTablePagination table={table} />
        <DataTableViewOptions table={table} />
      </div>
    </div>
  );
}
