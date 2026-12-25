import { ErrorType } from "@/models/enums/errorType";
import { SpreadsheetSheetSelection } from "@/models/spreadsheetSheetSelection";
import { toSpreadsheetSheetSelection } from "@/utils/sheetUtils";
import { supabase } from "./supabaseAuthService";

export const spreadsheetService = {
  async save(
    userId: string | undefined,
    groupId: string | undefined,
    sheetSelection: SpreadsheetSheetSelection,
  ): Promise<SpreadsheetSheetSelection> {
    if (!userId || !groupId) {
      const error = new Error("A current user and group are required");
      error.name = ErrorType.MISSING_USER_OR_GROUP;
      throw error;
    }

    const { error } = await supabase
      .from("spreadsheet_sheet_selections")
      .upsert({
        user_id: userId,
        group_id: groupId,
        spreadsheet_id: sheetSelection.spreadsheet.id,
        spreadsheet_name: sheetSelection.spreadsheet.name,
        spreadsheet_modified_time: sheetSelection.spreadsheet.modifiedTime,
        sheet_id: sheetSelection.sheet.properties.sheetId,
        sheet_title: sheetSelection.sheet.properties.title,
        sheet_index: sheetSelection.sheet.properties.index,
      })
      .select("user_id")
      .single();

    if (error) {
      const customError = new Error("Failed to create sheet selection", {
        cause: error,
      });
      customError.name = ErrorType.FAILED_TO_CREATE_SHEET_SELECTION;
      throw customError;
    }

    return sheetSelection;
  },

  async getCurrent(
    userId: string | undefined,
    groupId: string | undefined,
  ): Promise<SpreadsheetSheetSelection | null> {
    if (!userId || !groupId) {
      const error = new Error("A current user and group are required");
      error.name = ErrorType.MISSING_USER_OR_GROUP;
      throw error;
    }

    const { data, error } = await supabase
      .from("spreadsheet_sheet_selections")
      .select(
        "spreadsheet_id, spreadsheet_name, spreadsheet_modified_time, sheet_id, sheet_title, sheet_index",
      )
      .eq("user_id", userId)
      .eq("group_id", groupId)
      .maybeSingle();

    if (error) {
      const customError = new Error("Failed to fetch spreadsheet selection", {
        cause: error,
      });
      customError.name = ErrorType.FAILED_TO_FETCH_SHEET_SELECTION;
      throw customError;
    }

    return data ? toSpreadsheetSheetSelection(data) : null;
  },
};
