import { SpreadsheetSheetSelection } from "@/models/spreadsheetSheetSelection";

type SelectionRow = Pick<
  import("@/models/supabase/database.types").Tables<"spreadsheet_sheet_selections">,
  | "spreadsheet_id"
  | "spreadsheet_name"
  | "spreadsheet_modified_time"
  | "sheet_id"
  | "sheet_title"
  | "sheet_index"
>;

export function toSpreadsheetSheetSelection(
  row: SelectionRow,
): SpreadsheetSheetSelection {
  return {
    spreadsheet: {
      id: row.spreadsheet_id,
      name: row.spreadsheet_name,
      modifiedTime: row.spreadsheet_modified_time,
    },
    sheet: {
      properties: {
        sheetId: row.sheet_id,
        title: row.sheet_title,
        index: row.sheet_index,
      },
    },
  };
}
