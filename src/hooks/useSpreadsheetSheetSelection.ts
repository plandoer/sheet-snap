import { useGroupContext } from "@/context/GroupContext";
import { useUser } from "@/context/UserContext";
import { SpreadsheetSheetSelection } from "@/models/spreadsheetSheetSelection";
import { spreadsheetSheetSelectionService } from "@/services/spreadsheetSheetSelectionService";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useCurrentSpreadsheetSheetSelection() {
  const { user } = useUser();
  const { currentGroup } = useGroupContext();
  const groupId = currentGroup?.id ?? "";

  return useQuery({
    enabled: !!groupId && !!user,
    queryKey: ["spreadsheetSheetSelection", groupId, user?.id],
    queryFn: () => spreadsheetSheetSelectionService.getCurrent(groupId),
  });
}

export function useUpdateSpreadsheetSheetSelection() {
  const { user } = useUser();
  const { currentGroup } = useGroupContext();
  const queryClient = useQueryClient();
  const groupId = currentGroup?.id ?? "";

  return useMutation({
    mutationFn: (sheetSelection: SpreadsheetSheetSelection) => {
      if (!groupId || !user) {
        throw new Error("A current user and group are required");
      }
      return spreadsheetSheetSelectionService.save(groupId, sheetSelection);
    },
    onSuccess: (sheetSelection: SpreadsheetSheetSelection) => {
      if (groupId && user) {
        queryClient.setQueryData(
          ["spreadsheetSheetSelection", groupId, user.id],
          sheetSelection,
        );
      }
    },
  });
}
