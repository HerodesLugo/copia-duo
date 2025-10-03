"use client";
import { Fragment, useEffect, useState } from "react";
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getFacetedRowModel,
  getFacetedUniqueValues,
  SortingState,
  useReactTable,
  ColumnDef,
} from "@tanstack/react-table";
import {
  DataTableToolbar,
  DataTablePagination,
  DataTableViewOptions,
} from "@/components/data-table";
import { Tabs, TabsList, TabsTrigger } from "@workspace/ui/components/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@workspace/ui/components/table";
import { Button } from "@workspace/ui/components/button";
import { cn } from "@workspace/ui/lib/utils";
import { Users } from "lucide-react";
import { useTableUrlState } from "@/hooks/use-table-url-state";
import { PersonRow } from "./types";
import { data } from "./data";
import useCopyToClipboard from "@/hooks/useCopyToClipboard";

declare module "@tanstack/react-table" {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface ColumnMeta<TData, TValue> {
    className: string;
  }
}

const columns: ColumnDef<PersonRow>[] = [
  {
    accessorKey: "name",
    header: "Name",
    cell: (info: any) => info.getValue() ?? "-",
    meta: { className: "min-w-[120px]" },
  },
  {
    accessorKey: "firstSurname",
    header: "First Surname",
    cell: (info: any) => info.getValue() ?? "-",
    meta: { className: "min-w-[120px]" },
  },
  {
    accessorKey: "secondSurname",
    header: "Second Surname",
    cell: (info: any) => info.getValue() ?? "-",
    meta: { className: "min-w-[120px]" },
  },
  {
    accessorKey: "dni",
    header: "ID",
    cell: (info: any) => info.getValue() ?? "-",
    meta: { className: "min-w-[110px]" },
  },
  {
    accessorKey: "postalCode",
    header: "Postal Code",
    cell: (info: any) => info.getValue() ?? "-",
    meta: { className: "min-w-[100px]" },
  },
  {
    accessorKey: "birthDate",
    header: "Date of Birth",
    cell: (info: any) => {
      const val = info.getValue();
      if (!val) return "-";
      const d = new Date(val);
      return isNaN(d.getTime()) ? val : d.toLocaleDateString();
    },
    meta: { className: "min-w-[120px]" },
  },
  // Actions column: View and Copy
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }: any) => null,
    meta: { className: "w-[14.28%] text-right" },
  },
];
export default function SearchCTable() {
  const [columnVisibility, setColumnVisibility] = useState({});
  const [sorting, setSorting] = useState<SortingState>([]);
  const [expandedRows, setExpandedRows] = useState<Record<string, boolean>>({});

  const {
    columnFilters,
    onColumnFiltersChange,
    pagination,
    onPaginationChange,
    ensurePageInRange,
  } = useTableUrlState({
    search: {},
    navigate: () => {},
    pagination: { defaultPage: 1, defaultPageSize: 10 },
    globalFilter: { enabled: false },
    columnFilters: [{ columnId: "name", searchKey: "name", type: "string" }],
  });

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      columnVisibility,
      columnFilters,
      pagination,
    },
    onColumnFiltersChange,
    onPaginationChange,
    onSortingChange: setSorting,
    onColumnVisibilityChange: setColumnVisibility,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
  });

  // Hook to copy rows (after having the table instance)
  const { copyRowToClipboard, copiedRowId, isRowCopied } = useCopyToClipboard<PersonRow>(table);

  useEffect(() => {
    ensurePageInRange(table.getPageCount());
  }, [table, ensurePageInRange]);

  const toggleRow = (id: string) => {
    setExpandedRows((prev) => ({ ...prev, [id]: !prev[id] }));
  };


  return (
    <div className="space-y-4 my-10">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-4 flex-wrap">          
          <div className="flex items-center gap-3">
            <div className="text-xs font-medium text-muted-foreground">
              Results per page
            </div>
            <Tabs
              value={String(table.getState().pagination.pageSize)}
              onValueChange={(val) => {
                const size = parseInt(val, 10);
                table.setPageSize(size);
              }}
            >
              <TabsList>
                {[10, 25, 50].map((size) => (
                  <TabsTrigger key={size} value={String(size)}>
                    {size}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>
        </div>
      </div>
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
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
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
                              className={cn(
                                cell.column.columnDef.meta?.className ??
                                  " flex justify-end",
                                "py-2 px-3"
                              )}
                            >
                              <Button
                                type="button"
                                variant="secondary"
                                onClick={() => toggleRow(row.id)}
                                className="mr-2.5"
                                aria-expanded={isExpanded}
                                aria-controls={`details-${row.id}`}
                              >
                                <Users
                                  className=" h-4 w-4"
                                  aria-hidden="true"
                                />
                                {isExpanded ? "Family" : "Family"}
                              </Button>
                              <Button
                                type="button"
                                variant="outline"
                                onClick={() => copyRowToClipboard(row.id)}
                                aria-label={`Copy row ${row.id}`}
                              >
                                {isRowCopied(row.id) ? "Copied" : "Copy"}
                              </Button>
                            </TableCell>
                          );
                        }
                        return (
                          <TableCell
                            key={cell.id}
                            className={cn(
                              cell.column.columnDef.meta?.className ?? "w-full",
                              "py-2 px-3"
                            )}
                          >
                            {flexRender(
                              cell.column.columnDef.cell,
                              cell.getContext()
                            )}
                          </TableCell>
                        );
                      })}
                    </TableRow>

                    {isExpanded && (
                      <TableRow id={`details-${row.id}`} className="">
                        <TableCell
                          colSpan={table.getVisibleLeafColumns().length}
                          className="p-4"
                        >
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            <div>
                              <strong>Second Surname:</strong>{" "}
                              {row.original.secondSurname ?? "-"}
                            </div>
                            <div>
                              <strong>Postal Code:</strong>{" "}
                              {row.original.postalCode ?? "-"}
                            </div>
                            <div>
                              <strong>Date of Birth:</strong>{" "}
                              {row.original.birthDate
                                ? isNaN(
                                    new Date(row.original.birthDate).getTime()
                                  )
                                  ? row.original.birthDate
                                  : new Date(
                                      row.original.birthDate
                                    ).toLocaleDateString()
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
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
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
