"use client";
import { Fragment, useEffect,  useState } from "react";
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  SortingState,
  PaginationState,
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
import { SNUSBASE_DATA } from "./data";
import useCopyToClipboard from "@/hooks/useCopyToClipboard";

const data = Array.from({ length: 64 }, (_, i) => {
  const original = SNUSBASE_DATA[i % SNUSBASE_DATA.length]!; // sabemos que existe porque el módulo es >0
  const createdTime = Date.parse(original.created || new Date().toISOString());
  return {
    ...original,
    id: `${original.id}-p${i}`,
    username: `${original.username}${i}`,
    email: original.email?.includes("@")
      ? original.email.replace("@", `+${i}@`)
      : `${original.email}+${i}`,
    created: new Date(createdTime + i * 86400000).toISOString(),
  };
});

const columns = [
  {
    accessorKey: "username",
    header: "Username",
    cell: (info: any) => info.getValue() ?? "-",
    meta: { className: "w-[20%]" },
  },
  {
    accessorKey: "email",
    header: "Email",
    cell: (info: any) => info.getValue() ?? "-",
    meta: { className: "w-[25%]" },
  },
  {
    accessorKey: "name",
    header: "Name",
    cell: (info: any) => info.getValue() ?? "-",
    meta: { className: "w-[20%]" },
  },
  {
    accessorKey: "_domain",
    header: "Domain",
    cell: (info: any) => info.getValue() ?? "-",
    meta: { className: "w-[15%]" },
  },
  {
    accessorKey: "id",
    header: "ID",
    cell: (info: any) => info.getValue() ?? "-",
    meta: { className: "w-[10%]" },
  },
  {
    accessorKey: "created",
    header: "Created",
    cell: (info: any) =>
      info.getValue()
        ? new Date(info.getValue() as string).toLocaleString()
        : "-",
    meta: { className: "w-[20%]" },
  },
  {
    accessorKey: "language",
    header: "Language",
    cell: (info: any) => (info.getValue() ? String(info.getValue()) : "-"),
    meta: { className: "w-[10%]" },
  },
  // Columna de acciones: Ver y Copiar (muestra/usa campos: username, email, name, _domain, id, created, language)
  {
    id: "actions",
    header: "Actions",
    cell: () => {
      // render real en el componente para poder usar estados locales
      return null;
    },
    meta: { className: "w-36 text-right" },
  },
];

export default function SnusbaseTable() {
  const [columnVisibility, setColumnVisibility] = useState({});
  const [sorting, setSorting] = useState<SortingState>([]);
  const [expandedRows, setExpandedRows] = useState<Record<string, boolean>>({});
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(false);
  }, []);

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      columnVisibility,
      pagination,
    },
    onSortingChange: setSorting,
    onColumnVisibilityChange: setColumnVisibility,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  const toggleRow = (id: string) => {
    setExpandedRows((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const { copyRowToClipboard, copiedRowId, isRowCopied } = useCopyToClipboard(table);
  

  if (isLoading) return <></>;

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
                                  " flex justify-end"
                              )}
                            >
                              <Button
                                type="button"
                                onClick={() => toggleRow(row.id)}
                                className="mr-2.5"
                                aria-expanded={isExpanded}
                                aria-controls={`details-${row.id}`}
                              >
                                {isExpanded ? "hide" : "View"}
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
                            className={cn(
                              cell.column.columnDef.meta?.className ?? "w-full"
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

                    {/* {isExpanded && (
                      <TableRow id={`details-${row.id}`} className="">
                        <TableCell
                          colSpan={table.getVisibleLeafColumns().length}
                          className="p-4"
                        >   
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            <div>
                              <strong>Nombre:</strong>{" "}
                              {row.original.name ?? "-"}
                            </div>
                            <div>
                              <strong>Usuario:</strong>{" "}
                              {row.original.username ?? "-"}
                            </div>
                            <div>
                              <strong>Email:</strong>{" "}
                              {row.original.email ?? "-"}
                            </div>
                            <div>
                              <strong>Dominio:</strong>{" "}
                              {row.original._domain ?? "-"}
                            </div>
                            <div>
                              <strong>ID:</strong> {row.original.id ?? "-"}
                            </div>
                            <div>
                              <strong>Creado:</strong>{" "}
                              {row.original.created
                                ? new Date(
                                    row.original.created
                                  ).toLocaleString()
                                : "-"}
                            </div>
                            <div>
                              <strong>Idioma:</strong>{" "}
                              {row.original.language ?? "-"}
                            </div>
                            <div className="md:col-span-2">
                              <strong>Segundo Apellido:</strong>{" "}
                              {row.original.secondSurname ?? "-"}
                            </div>
                            <div className="md:col-span-2">
                              <strong>Descripción:</strong>{" "}
                              {row.original.description ?? "-"}
                            </div>
                          </div>
                        </TableCell>
                      </TableRow>
                    )} */}
                  </Fragment>
                );
              })
            ) : (
              <TableRow>
                <TableCell
                  colSpan={table.getVisibleLeafColumns().length}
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
