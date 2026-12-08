import { queryOptions } from "@tanstack/react-query";
import { notFound } from "@tanstack/react-router";
import { getColumn, getColumns, type ColumnFilter } from "./api";

export const columnsQuery = (filter: ColumnFilter = {}) => queryOptions({
  queryKey: ["columns", filter],
  queryFn: () => getColumns(filter),
});
export const columnQuery = (slug: string) => queryOptions({
  queryKey: ["column", slug],
  queryFn: async () => {
    const column = await getColumn(slug);
    if (!column) throw notFound();
    const all = await getColumns({ sort: "oldest" });
    const index = all.findIndex((item) => item.id === column.id);
    return { column, previous: all[index - 1] ?? null, next: all[index + 1] ?? null };
  },
});
