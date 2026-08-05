import * as React from "react";

import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from "@/components/ui/table";

export interface InfoTableRow {
  label: string;
  value: React.ReactNode;
}

interface InfoTableProps {
  rows: InfoTableRow[];
  className?: string;
}

export function InfoTable({ rows, className }: InfoTableProps) {
  return (
    <div className={className}>
      <Table>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.label}>
              <TableCell className="w-40 font-medium text-muted-foreground">
                {row.label}
              </TableCell>
              <TableCell>{row.value ?? "-"}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
