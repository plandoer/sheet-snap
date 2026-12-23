import { useUser } from "@/context/UserContext";
import { groupService } from "@/services/groupService";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useInvalidateExpenses } from "./useExpense";

export function useCreateGroup() {
  const invalidateGroups = useInvalidateGroups();
  return useMutation({
    mutationFn: ({
      name,
      defaultCurrency,
    }: {
      name: string;
      defaultCurrency: string;
    }) => groupService.create(name, defaultCurrency),
    onSuccess: invalidateGroups,
  });
}

export function useGroups() {
  const { user } = useUser();
  return useQuery({
    enabled: !!user,
    queryKey: ["groups", user?.id],
    queryFn: () => groupService.getAll(),
  });
}

export function useUpdateGroup() {
  const invalidateGroups = useInvalidateGroups();
  return useMutation({
    mutationFn: ({
      id,
      name,
      defaultCurrency,
    }: {
      id: string;
      name: string;
      defaultCurrency: string;
    }) => groupService.update(id, name, defaultCurrency),
    onSuccess: invalidateGroups,
  });
}

export function useUpdateGroupAndExpenseCurrencies() {
  const invalidateGroups = useInvalidateGroups();
  const invalidateExpenses = useInvalidateExpenses();

  return useMutation({
    mutationFn: ({
      id,
      name,
      defaultCurrency,
    }: {
      id: string;
      name: string;
      defaultCurrency: string;
    }) =>
      groupService.updateGroupAndAllExpensesCurrency(id, name, defaultCurrency),
    onSuccess: () => Promise.all([invalidateGroups(), invalidateExpenses()]),
  });
}

export function useJoinGroup() {
  const invalidateGroups = useInvalidateGroups();
  return useMutation({
    mutationFn: (token: string) => groupService.joinByInvitationToken(token),
    onSuccess: invalidateGroups,
  });
}

export function useRemoveGroupMember() {
  const invalidateGroups = useInvalidateGroups();
  return useMutation({
    mutationFn: ({ groupId, userId }: { groupId: string; userId: string }) =>
      groupService.removeMember(groupId, userId),
    onSuccess: invalidateGroups,
  });
}

export function useDeleteGroup() {
  const invalidateGroups = useInvalidateGroups();
  return useMutation({
    mutationFn: (id: string) => groupService.delete(id),
    onSuccess: invalidateGroups,
  });
}

export function useInvalidateGroups() {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: ["groups"] });
}
