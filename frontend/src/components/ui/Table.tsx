import type { ReactNode } from "react";

type TableColumn<T> = {
  key: keyof T;
  header: string;
  render?: (row: T) => ReactNode;
};

type TableProps<T extends { [key: string]: unknown }> = {
  columns: TableColumn<T>[];
  data: T[];
  rowKey: (row: T) => string;
};

export function Table<T extends { [key: string]: unknown }>({ columns, data, rowKey }: TableProps<T>) {
  return (
    <div className="overflow-x-auto rounded-[var(--radius-md)] border border-[var(--border-default)] bg-[var(--surface-content)]">
      <table className="min-w-full text-left text-sm">
        <thead className="bg-[var(--surface-muted)] text-[var(--text-muted)]">
          <tr>
            {columns.map((column) => (
              <th key={String(column.key)} className="px-4 py-3 font-semibold">
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--border-default)] text-[var(--text-primary)]">
          {data.map((row) => (
            <tr key={rowKey(row)}>
              {columns.map((column) => (
                <td key={String(column.key)} className="px-4 py-3">
                  {column.render ? column.render(row) : (row[column.key] as ReactNode)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
