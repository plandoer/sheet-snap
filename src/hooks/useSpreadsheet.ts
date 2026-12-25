import { useGroupContext } from "@/context/GroupContext";
import { useUser } from "@/context/UserContext";
import { useInvalidateSpreadsheet } from "@/hooks/useInvalidate";
import { SpreadsheetSheetSelection } from "@/models/spreadsheetSheetSelection";
import { spreadsheetService } from "@/services/spreadsheetService";
import { useMutation, useQuery } from "@tanstack/react-query";

export function useSaveSpreadsheet() {
  const { user } = useUser();
  const { currentGroup } = useGroupContext();
  const invalidateSpreadsheet = useInvalidateSpreadsheet();

  return useMutation({
    mutationFn: (sheetSelection: SpreadsheetSheetSelection) =>
      spreadsheetService.save(user?.id, currentGroup?.id, sheetSelection),
    onSuccess: invalidateSpreadsheet,
  });
}

export function useCurrentSpreadsheet() {
  const { user } = useUser();
  const { currentGroup } = useGroupContext();

  return useQuery({
    enabled: !!currentGroup?.id && !!user,
    queryKey: ["spreadsheet", currentGroup?.id, user?.id],
    queryFn: () => spreadsheetService.getCurrent(user?.id, currentGroup?.id),
  });
}
