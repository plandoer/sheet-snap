import { useQueryClient } from "@tanstack/react-query";

export function useInvalidateExpenses() {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: ["expenses"] });
}

export function useInvalidateCategories() {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: ["categories"] });
}

export function useInvalidateGroups() {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: ["groups"] });
}

export function useInvalidatePersons() {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: ["persons"] });
}

export function useInvalidateSpreadsheet() {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: ["spreadsheet"] });
}
