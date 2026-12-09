import { ErrorType } from "@/models/enums/errorType";
import type { GoogleSheet } from "@/models/googleSheet";
import type { GoogleSpreadsheet } from "@/models/googleSpreadSheet";
import { Asset } from "expo-asset";
import expenseTemplate from "../../assets/templates/expense-template.xlsx";
import { googleAuthService } from "./googleAuthService";

export const googleSheetService = {
  async fetchSheets(spreadsheetId: string): Promise<GoogleSheet[]> {
    const tokens = await googleAuthService.getTokens();

    if (!tokens.accessToken) {
      const error = new Error("No Google Access Token available");
      error.name = ErrorType.NO_GOOGLE_ACCESS_TOKEN;
      throw error;
    }

    const response = await fetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}?fields=sheets.properties`,
      {
        headers: {
          Authorization: `Bearer ${tokens.accessToken}`,
          "Content-Type": "application/json",
        },
      },
    );

    if (response.status === 401) {
      const error = new Error("Google access token is invalid or revoked");
      error.name = ErrorType.TOKEN_REVOKED;
      throw error;
    }

    if (!response.ok) {
      const errorText = await response.text();
      const error = new Error("Failed to fetch sheets", { cause: errorText });
      error.name = ErrorType.FAILED_TO_FETCH_SHEETS;
      throw error;
    }

    const data = await response.json();
    return data.sheets || [];
  },

  async fetchSpreadsheets(): Promise<GoogleSpreadsheet[]> {
    const tokens = await googleAuthService.getTokens();

    if (!tokens.accessToken) {
      const error = new Error("No Google Access Token available");
      error.name = ErrorType.NO_GOOGLE_ACCESS_TOKEN;
      throw error;
    }

    const response = await fetch(
      "https://www.googleapis.com/drive/v3/files?" +
        new URLSearchParams({
          q: "mimeType='application/vnd.google-apps.spreadsheet' and trashed=false",
          orderBy: "modifiedTime desc",
          fields: "files(id,name,modifiedTime)",
          pageSize: "50",
        }),
      {
        headers: {
          Authorization: `Bearer ${tokens.accessToken}`,
          "Content-Type": "application/json",
        },
      },
    );

    if (response.status === 401) {
      const error = new Error("Google access token is invalid or revoked");
      error.name = ErrorType.TOKEN_REVOKED;
      throw error;
    }

    if (!response.ok) {
      const errorText = await response.text();
      const error = new Error("Failed to fetch sheets", { cause: errorText });
      error.name = ErrorType.FAILED_TO_FETCH_SHEETS;
      throw error;
    }

    const data = await response.json();
    return data.files || [];
  },

  async createExpenseSpreadsheetFromTemplate(): Promise<GoogleSpreadsheet> {
    const tokens = await googleAuthService.getTokens();

    if (!tokens.accessToken) {
      const error = new Error("No Google Access Token available");
      error.name = ErrorType.NO_GOOGLE_ACCESS_TOKEN;
      throw error;
    }

    const templateAsset = Asset.fromModule(expenseTemplate);
    await templateAsset.downloadAsync();

    if (!templateAsset.localUri) {
      const error = new Error("Could not load the expense sheet template");
      error.name = ErrorType.FAILED_TO_CREATE_SPREADSHEET;
      throw error;
    }

    const templateResponse = await fetch(templateAsset.localUri);
    if (!templateResponse.ok) {
      const error = new Error("Could not read the expense sheet template");
      error.name = ErrorType.FAILED_TO_CREATE_SPREADSHEET;
      throw error;
    }

    const templateBlob = await templateResponse.blob();
    const boundary = `sheet-snap-${Date.now()}`;
    const body = new Blob(
      [
        `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify(
          {
            name: "Sheet Snap Expenses",
            mimeType: "application/vnd.google-apps.spreadsheet",
          },
        )}\r\n--${boundary}\r\nContent-Type: application/vnd.openxmlformats-officedocument.spreadsheetml.sheet\r\n\r\n`,
        templateBlob,
        `\r\n--${boundary}--`,
      ],
      { type: `multipart/related; boundary=${boundary}` },
    );

    const response = await fetch(
      "https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,modifiedTime",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${tokens.accessToken}`,
          "Content-Type": `multipart/related; boundary=${boundary}`,
        },
        body,
      },
    );

    if (response.status === 401) {
      const error = new Error("Google access token is invalid or revoked");
      error.name = ErrorType.TOKEN_REVOKED;
      throw error;
    }

    if (!response.ok) {
      const errorText = await response.text();
      const error = new Error("Failed to create expense spreadsheet", {
        cause: errorText,
      });
      error.name = ErrorType.FAILED_TO_CREATE_SPREADSHEET;
      throw error;
    }

    const spreadsheet = await response.json();
    if (!spreadsheet.id) {
      const error = new Error(
        "Google Drive did not return the new spreadsheet",
      );
      error.name = ErrorType.FAILED_TO_CREATE_SPREADSHEET;
      throw error;
    }

    return {
      id: spreadsheet.id,
      name: spreadsheet.name,
      modifiedTime: spreadsheet.modifiedTime ?? new Date().toISOString(),
    };
  },

  async appendToSheet(
    spreadsheetId: string,
    sheetName: string,
    values: (string | number)[][],
  ): Promise<void> {
    const tokens = await googleAuthService.getTokens();

    if (!tokens.accessToken) {
      const error = new Error("No Google Access Token available");
      error.name = ErrorType.NO_GOOGLE_ACCESS_TOKEN;
      throw error;
    }

    const response = await fetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${sheetName}!A:F:append?valueInputOption=USER_ENTERED`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${tokens.accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          values,
        }),
      },
    );

    if (response.status === 401) {
      const error = new Error("Google access token is invalid or revoked");
      error.name = ErrorType.TOKEN_REVOKED;
      throw error;
    }

    if (!response.ok) {
      const errorText = await response.text();
      const error = new Error("Failed to append to sheet", {
        cause: errorText,
      });
      error.name = ErrorType.FAILED_TO_APPEND_TO_SHEET;
      throw error;
    }
  },
};
