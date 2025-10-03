"use client"
import { Fragment, useEffect, useState } from "react"
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  SortingState,
  useReactTable,
} from "@tanstack/react-table"
import {  DataTablePagination, DataTableViewOptions } from "@/components/data-table"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@workspace/ui/components/table"
import { Button } from "@workspace/ui/components/button"
import { cn } from "@workspace/ui/lib/utils"

// Mocked data
const data = [
  { id: 1, username: "user1", updatedAt: "2025-09-30" },
  { id: 2, username: "user2", updatedAt: "2025-09-29" },
  { id: 3, username: "user3", updatedAt: "2025-09-28" },
]

const columns = [
  {
    accessorKey: "updatedAt",
    header: "Updated At",
    cell: (info: any) => {
      const val = info.getValue();
      if (!val) return "-";
      const d = new Date(val);
      return isNaN(d.getTime()) ? val : d.toLocaleDateString();
    },
    meta: { className: "min-w-[140px]" },
  },
  {
    accessorKey: "username",
    header: "Username",
    cell: (info: any) => (
      <span className="font-medium">{info.getValue()}</span>
    ),
    meta: { className: "min-w-[160px]" },
  },
  // Actions: View more and Copy
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }: any) => null,
    meta: { className: "w-[18%] text-right" },
  },
];

export default function TelegramTable() {
  const [columnVisibility, setColumnVisibility] = useState({})
  const [sorting, setSorting] = useState<SortingState>([])
  const [expandedRows, setExpandedRows] = useState<Record<string, boolean>>({})
  const [copiedRowId, setCopiedRowId] = useState<string | null>(null)
  const [isLoading , setIsLoading] = useState(true)

  useEffect(()=>{
    setIsLoading(false)
  },[])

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
  })

  const toggleRow = (id: string) => {
    setExpandedRows((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const copyRowToClipboard = async (rowId: string) => {
    const row = table.getRowModel().rows.find((r) => r.id === rowId)
    if (!row) return
    const original = row.original as Record<string, any>
    const text = `username: ${original.username}\nupdatedAt: ${original.updatedAt}`
    try {
      await navigator.clipboard.writeText(text)
      setCopiedRowId(rowId)
      setTimeout(() => setCopiedRowId(null), 1500)
    } catch (e) {
      console.error("No se pudo copiar", e)
    }
  }
  if(isLoading) return <div>Loading...</div>
  return (
    <div className="space-y-4">
      
      <div className="overflow-hidden rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    colSpan={header.colSpan}
                    className={cn("bg-gray-100 dark:bg-black", header.column.columnDef.meta?.className ?? "")}
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(header.column.columnDef.header, header.getContext())}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.length ? (
              table.getRowModel().rows.map((row) => {
                const isExpanded = !!expandedRows[row.id]
                return (
                  <Fragment key={row.id}>
                    <TableRow key={row.id} className="">
                      {row.getVisibleCells().map((cell) => {
                        if (cell.column.id === "actions") {
                          return (
                            <TableCell
                              key={cell.id}
                              className={cn(cell.column.columnDef.meta?.className ?? " flex justify-end", "py-2 px-3")}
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
                          )
                        }
                        return (
                          <TableCell key={cell.id} className={cn(cell.column.columnDef.meta?.className ?? "w-full", "py-2 px-3")}>
                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                          </TableCell>
                        )
                      })}
                    </TableRow>

                    {isExpanded && (
                      <TableRow id={`details-${row.id}`} className="">
                        <TableCell colSpan={table.getVisibleLeafColumns().length} className="p-4">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            <div>
                              <strong>Current username:</strong> {row.original.username ?? "-"}
                            </div>
                            <div>
                              <strong>Updated at:</strong> {row.original.updatedAt ?? "-"}
                            </div>
                            <div className="md:col-span-2">
                              <strong>ID:</strong> {row.original.id}
                            </div>
                          </div>
                        </TableCell>
                      </TableRow>
                    )}
                  </Fragment>
                )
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
  )
}
