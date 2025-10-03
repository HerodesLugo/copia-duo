"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Table, Row } from "@tanstack/react-table";

/**
 * Hook genérico para copiar texto al portapapeles.
 * Devuelve una función `copy` y estado de copia.
 */
export function useClipboard(options?: { resetDelay?: number }) {
  const { resetDelay = 1500 } = options || {};
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const timeoutRef = useRef<number | null>(null);

  const clear = useCallback(() => {
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    setCopied(false);
  }, []);

  const copy = useCallback(
    async (text: string) => {
      if (typeof window === "undefined") return false; // SSR safe
      setError(null);
      try {
        if (navigator?.clipboard?.writeText) {
          await navigator.clipboard.writeText(text);
        } else {
          // Fallback (insecure contexts / older browsers)
          const textarea = document.createElement("textarea");
          textarea.value = text;
          textarea.style.position = "fixed";
          textarea.style.opacity = "0";
          document.body.appendChild(textarea);
          textarea.select();
          document.execCommand("copy");
          document.body.removeChild(textarea);
        }
        setCopied(true);
        if (resetDelay > 0) {
          if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
          timeoutRef.current = window.setTimeout(() => setCopied(false), resetDelay);
        }
        return true;
      } catch (e) {
        const err = e instanceof Error ? e : new Error("Copy failed");
        setError(err);
        return false;
      }
    },
    [resetDelay]
  );

  useEffect(() => () => { if (timeoutRef.current) window.clearTimeout(timeoutRef.current); }, []);

  return { copy, copied, error, clear };
}

/** Serializador por defecto de un objeto plano */
function defaultSerialize(record: Record<string, any>): string {
  return Object.entries(record)
    .map(([k, v]) => `${k}: ${v ?? ""}`)
    .join("\n");
}

export interface UseCopyRowOptions<TData> {
  serializer?: (original: TData) => string;
  resetDelay?: number; // tiempo para limpiar el estado de fila copiada
}

/**
 * Hook especializado para tablas de @tanstack/react-table.
 * Permite copiar una fila (por id o Row object) usando un serializador configurable.
 */
export default function useCopyToClipboard<TData>(
  table: Table<TData>,
  options?: UseCopyRowOptions<TData>
) {
  const { serializer, resetDelay = 1500 } = options || {};
  const { copy, copied } = useClipboard({ resetDelay });
  const [copiedRowId, setCopiedRowId] = useState<string | null>(null);

  const resolveRow = useCallback(
    (rowOrId: string | Row<TData>): Row<TData> | undefined => {
      if (typeof rowOrId !== "string") return rowOrId;
      return table.getRowModel().rows.find((r) => r.id === rowOrId);
    },
    [table]
  );

  const copyRowToClipboard = useCallback(
    async (rowOrId: string | Row<TData>) => {
      const row = resolveRow(rowOrId);
      if (!row) return false;
      const original = row.original as TData & Record<string, any>;
      const text = serializer ? serializer(original) : defaultSerialize(original);
      const ok = await copy(text);
      if (ok) setCopiedRowId(row.id);
      return ok;
    },
    [copy, resolveRow, serializer]
  );

  // Limpiar copiedRowId cuando se reinicia 'copied' (tras resetDelay)
  useEffect(() => {
    if (!copied && copiedRowId) setCopiedRowId(null);
  }, [copied, copiedRowId]);

  return {
    copyRowToClipboard,
    copiedRowId,
    isRowCopied: (rowId: string) => copiedRowId === rowId,
    copied, // estado general de copia (true por ventana de tiempo)
  };
}

