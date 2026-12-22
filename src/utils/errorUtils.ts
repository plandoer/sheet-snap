import { ErrorType } from "@/models/enums/errorType";
import { ErrorInfo } from "@/models/errorInfo";

export function getErrorInfo(error: unknown): ErrorInfo {
  if (error instanceof Error) {
    switch (error.name) {
      case ErrorType.SIGN_IN_CANCELLED:
        return {
          title: "👋 Hey",
          message: "Please sign in to continue using the app.",
        };
      case ErrorType.PLAY_SERVICES_UNAVAILABLE:
        return {
          title: "Google Play Services Unavailable",
          message:
            "Google Play Services are not available or outdated. Please update or install Google Play Services and try again.",
        };
      case ErrorType.GOOGLE_SIGN_IN_FAILED:
      case ErrorType.SUPABASE_SIGN_IN_FAILED:
        return {
          title: "Sign-in Failed",
          message:
            "We couldn't sign you in. Please check your connection and try again.",
        };
      case ErrorType.FAILED_TO_GET_CURRENT_USER:
        return {
          title: "Failed to Get Current User",
          message:
            "We couldn't retrieve your account information. Please try signing in again.",
        };
      case ErrorType.INVALID_FORM_DATA:
        return {
          title: "Invalid Form Data",
          message: "Please fill in all required fields before submitting.",
        };
      case ErrorType.NO_SHEET_SELECTED:
        return {
          title: "No Sheet Selected",
          message: "Please select a Google Sheet to save your data.",
        };
      case ErrorType.NO_GOOGLE_ACCESS_TOKEN:
        return {
          title: "No Google Access Token",
          message:
            "We couldn't access your Google account. Please try signing in again.",
        };
      case ErrorType.FAILED_TO_FETCH_SHEETS:
        return {
          title: "Failed to Retrieve Sheets",
          message:
            "We couldn't retrieve your Google Sheets. Please check your connection and try again.",
        };
      case ErrorType.FAILED_TO_APPEND_TO_SHEET:
        return {
          title: "Failed to Save Data",
          message:
            "We couldn't save your data to the Google Sheet. Please check your connection and try again.",
        };
      case ErrorType.FAILED_TO_CREATE_EXPENSE:
        return {
          title: "Failed to Create Expense",
          message: "We couldn't create your expense. Please try again.",
        };
      case ErrorType.FAILED_TO_ARCHIVE_EXPENSES:
        return {
          title: "Failed to Archive Expenses",
          message: "We couldn't archive your expenses. Please try again.",
        };
      case ErrorType.EACH_SHARES_REQUIRED:
        return {
          title: "Each Share Required",
          message:
            "Each share can't be empty. Add at least one person with an amount.",
        };
      case ErrorType.FAILED_TO_FETCH_EXPENSES:
        return {
          title: "Failed to Fetch Expenses",
          message:
            "We couldn't retrieve your expenses. Please check your connection and try again.",
        };
      case ErrorType.FAILED_TO_FETCH_EXPENSE_BY_ID:
        return {
          title: "Failed to Load Expense",
          message: "We couldn't load this expense. Please try again.",
        };
      case ErrorType.FAILED_TO_UPDATE_EXPENSE:
        return {
          title: "Failed to Update Expense",
          message: "We couldn't save your changes. Please try again.",
        };
      case ErrorType.FAILED_TO_DELETE_EXPENSE:
        return {
          title: "Failed to Delete Expense",
          message: "We couldn't delete this expense. Please try again.",
        };
      case ErrorType.FAILED_TO_CREATE_SUB_AMOUNTS:
        return {
          title: "Failed to Create Sub Amounts",
          message:
            "We couldn't save the sub amounts for your expense. Please try again.",
        };
      case ErrorType.FAILED_TO_FETCH_PERSONS:
        return {
          title: "Failed to Fetch Persons",
          message:
            "We couldn't retrieve persons. Please check your connection and try again.",
        };
      case ErrorType.FAILED_TO_CREATE_PERSON:
        return {
          title: "Failed to Create Person",
          message: "We couldn't add this person. Please try again.",
        };
      case ErrorType.FAILED_TO_UPDATE_PERSON:
        return {
          title: "Failed to Update Person",
          message: "We couldn't update this person. Please try again.",
        };
      case ErrorType.PERSON_IN_USE:
        return {
          title: "Person In Use",
          message:
            "This person is used in existing expenses. Delete those expenses first.",
        };
      case ErrorType.FAILED_TO_DELETE_PERSON:
        return {
          title: "Failed to Delete Person",
          message: "We couldn't delete this person. Please try again.",
        };
      case ErrorType.FAILED_TO_FETCH_CATEGORIES:
        return {
          title: "Failed to Fetch Categories",
          message:
            "We couldn't retrieve categories. Please check your connection and try again.",
        };
      case ErrorType.FAILED_TO_CREATE_CATEGORY:
        return {
          title: "Failed to Create Category",
          message: "We couldn't add this category. Please try again.",
        };
      case ErrorType.FAILED_TO_UPDATE_CATEGORY:
        return {
          title: "Failed to Update Category",
          message: "We couldn't update this category. Please try again.",
        };
      case ErrorType.CATEGORY_IN_USE:
        return {
          title: "Category In Use",
          message:
            "This category is used in existing expenses. Delete those expenses first.",
        };
      case ErrorType.FAILED_TO_DELETE_CATEGORY:
        return {
          title: "Failed to Delete Category",
          message: "We couldn't delete this category. Please try again.",
        };
      case ErrorType.SUBMISSION_IN_PROGRESS:
        return {
          title: "Submission in Progress",
          message:
            "Your previous submission is still being processed. Please wait a moment before trying again.",
        };
      case ErrorType.SIGN_OUT_FAILED:
        return {
          title: "Sign Out Failed",
          message:
            "We couldn't sign you out. Please check your connection and try again.",
        };
      case ErrorType.TOKEN_REVOKED:
        return {
          title: "Session Expired",
          message:
            "Your Google session has expired or been revoked. Please sign in again to continue.",
        };
      case ErrorType.NETWORK_ERROR:
        return {
          title: "Network Error",
          message: "Please check your internet connection and try again.",
        };
      case ErrorType.FAILED_TO_FETCH_EXPENSE_GROUPS:
        return {
          title: "Failed to Fetch Groups",
          message:
            "We couldn't retrieve your groups. Please check your connection and try again.",
        };
      case ErrorType.FAILED_TO_CREATE_EXPENSE_GROUP:
        return {
          title: "Failed to Create Group",
          message: "We couldn't create this group. Please try again.",
        };
      case ErrorType.FAILED_TO_UPDATE_EXPENSE_GROUP:
        return {
          title: "Failed to Update Group",
          message: "We couldn't update this group. Please try again.",
        };
      case ErrorType.FAILED_TO_DELETE_EXPENSE_GROUP:
        return {
          title: "Failed to Delete Group",
          message: "We couldn't delete this group. Please try again.",
        };
      case ErrorType.CANNOT_DELETE_LAST_EXPENSE_GROUP:
        return {
          title: "Can't Delete Last Group",
          message: "You must belong to at least one group.",
        };
      case ErrorType.FAILED_TO_MANAGE_EXPENSE_GROUP_MEMBERS:
        return {
          title: "Failed to Manage Members",
          message:
            "We couldn't manage the members of this group. Please check your connection and try again.",
        };
      case ErrorType.FAILED_TO_FETCH_PROFILES:
        return {
          title: "Failed to Fetch Profiles",
          message:
            "We couldn't retrieve user profiles. Please check your connection and try again.",
        };
      case ErrorType.FAILED_TO_JOIN_EXPENSE_GROUP:
        return {
          title: "Failed to Join Group",
          message: "We couldn't add you to this group. Please try again.",
        };
      case ErrorType.NO_CURRENT_GROUP:
        return {
          title: "No Current Group",
          message: "Please select a group before performing this action.",
        };
      case ErrorType.NO_EXPENSES_TO_EXPORT:
        return {
          title: "No Expenses to Export",
          message:
            "There are no expenses to export. Please add some expenses and try again.",
        };
      case ErrorType.FAILED_TO_FETCH_SHEET_SELECTION:
        return {
          title: "Failed to Fetch Sheet Selection",
          message:
            "We couldn't retrieve the selected sheet. Please check your connection and try again.",
        };
      case ErrorType.FAILED_TO_CREATE_SHEET_SELECTION:
        return {
          title: "Failed to Create Sheet Selection",
          message: "We couldn't create the sheet selection. Please try again.",
        };
      case ErrorType.FAILED_TO_CREATE_SPREADSHEET:
        return {
          title: "Failed to Create Expense Sheet",
          message:
            "We couldn't create the expense sheet in Google Drive. Please try again.",
        };
      case ErrorType.DRIVE_ACCESS_DENIED:
        return {
          title: "Google Drive Access Required",
          message:
            "Allow Google Drive access to create an expense sheet from the template.",
        };
      case ErrorType.FAILED_TO_UPDATE_EXPENSES_CURRENCY:
        return {
          title: "Failed to Update Expenses Currency",
          message:
            "We couldn't update the currency for all expenses. Please check your connection and try again.",
        };
      default:
        return {
          title: "Internal Error",
          message:
            error.message || "An unexpected error occurred. Please try again.",
        };
    }
  }

  return {
    title: "Internal Error",
    message: "An unexpected error occurred. Please try again.",
  };
}
