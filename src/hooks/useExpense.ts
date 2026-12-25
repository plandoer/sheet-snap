import { useGroupContext } from "@/context/GroupContext";
import { useUser } from "@/context/UserContext";
import { Expense } from "@/models/expense";
import { expenseService } from "@/services/expenseService";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useInvalidateExpenses } from "./useInvalidate";

export function useCreateExpense() {
  const { user } = useUser();
  const { currentGroup } = useGroupContext();
  const invalidateExpenses = useInvalidateExpenses();

  return useMutation({
    mutationFn: (expense: Expense) =>
      expenseService.create(expense, currentGroup?.id, user?.id),
    onSuccess: invalidateExpenses,
  });
}

export function useExpensesByCurrentGroup() {
  const { user } = useUser();
  const { currentGroup } = useGroupContext();

  return useQuery({
    enabled: !!currentGroup?.id && !!user,
    queryKey: ["expenses", currentGroup?.id, user?.id],
    queryFn: () => expenseService.getAllByGroupId(currentGroup?.id),
  });
}

export function useExpenseHistoryByCurrentGroup() {
  const { user } = useUser();
  const { currentGroup } = useGroupContext();

  return useQuery({
    enabled: !!currentGroup?.id && !!user,
    queryKey: ["expenses", "history", currentGroup?.id, user?.id],
    queryFn: () => expenseService.getAllHistoryByGroupId(currentGroup?.id),
  });
}

export function useNonExcludedExpensesByCurrentGroup() {
  const { user } = useUser();
  const { currentGroup } = useGroupContext();

  return useQuery({
    enabled: !!currentGroup?.id && !!user,
    queryKey: ["expenses", "nonExcluded", currentGroup?.id, user?.id],
    queryFn: () => expenseService.getAllNotExcludedByGroupId(currentGroup?.id),
  });
}

export function useExpenseById(id?: string) {
  const { user } = useUser();

  return useQuery({
    enabled: !!id && !!user,
    queryKey: ["expenses", id, user?.id],
    queryFn: () => expenseService.getById(id!),
  });
}

export function useUpdateExpense() {
  const { user } = useUser();
  const { currentGroup } = useGroupContext();
  const invalidateExpenses = useInvalidateExpenses();

  return useMutation({
    mutationFn: ({ id, expense }: { id: string; expense: Expense }) =>
      expenseService.update(id, expense, user?.id, currentGroup?.id),
    onSuccess: invalidateExpenses,
  });
}

export function useArchiveExpenses() {
  const { currentGroup } = useGroupContext();
  const invalidateExpenses = useInvalidateExpenses();

  return useMutation({
    mutationFn: () => expenseService.archiveAllByGroupId(currentGroup?.id),
    onSuccess: invalidateExpenses,
  });
}

export function useDeleteExpense() {
  const invalidateExpenses = useInvalidateExpenses();

  return useMutation({
    mutationFn: (id: string) => expenseService.delete(id),
    onSuccess: invalidateExpenses,
  });
}
