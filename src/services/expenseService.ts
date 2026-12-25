import { ErrorType } from "@/models/enums/errorType";
import { Expense } from "@/models/expense";
import { isEachSharesError, toExpense } from "@/utils/expenseUtils";
import { supabase } from "./supabaseAuthService";

export const expenseService = {
  async create(
    expense: Expense,
    groupId: string | undefined,
    userId: string | undefined,
  ): Promise<void> {
    if (!userId || !groupId) {
      const error = new Error("A current user and group are required");
      error.name = ErrorType.MISSING_USER_OR_GROUP;
      throw error;
    }

    const { data: expenseRow, error } = await supabase
      .rpc("create_expense_with_sub_amounts", {
        p_user_id: userId,
        p_group_id: groupId,
        p_date: expense.date.toISOString(),
        p_amount: expense.amount,
        p_reason: expense.reason,
        p_note: expense.note,
        p_category_id: expense.category.id,
        p_currency: expense.currency,
        p_paid_by: expense.paidBy.id,
        p_excluded: expense.excluded,
        p_sub_amounts: expense.subAmounts.map((s) => ({
          amount: s.amount,
          reason: s.reason,
        })),
        p_each_shares: expense.eachShares.map((share) => ({
          person_id: share.person.id,
          amount: share.amount,
        })),
        p_is_active: expense.isActive,
      })
      .single();

    if (error || !expenseRow) {
      const customError = new Error("Failed to create expense", {
        cause: error,
      });
      customError.name = isEachSharesError(error)
        ? ErrorType.EACH_SHARES_REQUIRED
        : ErrorType.FAILED_TO_CREATE_EXPENSE;
      throw customError;
    }
  },

  async getAllByGroupId(groupId: string | undefined): Promise<Expense[]> {
    if (!groupId) {
      const error = new Error("Group ID is required to fetch expenses");
      error.name = ErrorType.NO_CURRENT_GROUP;
      throw error;
    }

    const { data: expenseRows, error } = await supabase
      .from("expenses")
      .select(
        "*, paid_by_person:persons!expenses_paid_by_group_fkey(*), category:categories!expenses_category_group_fkey(*), sub_amounts(*), each_shares(*, person:persons!each_shares_person_id_fkey(*))",
      )
      .eq("group_id", groupId)
      .eq("is_active", true)
      .order("date", { ascending: false });

    if (error) {
      const customError = new Error(
        `Failed to fetch expenses for group ${groupId}`,
        {
          cause: error,
        },
      );
      customError.name = ErrorType.FAILED_TO_FETCH_EXPENSES;
      throw customError;
    }

    return expenseRows.map(toExpense);
  },

  async getAllHistoryByGroupId(
    groupId: string | undefined,
  ): Promise<Expense[]> {
    if (!groupId) {
      const error = new Error("Group ID is required to fetch expense history");
      error.name = ErrorType.NO_CURRENT_GROUP;
      throw error;
    }

    const { data: expenseRows, error } = await supabase
      .from("expenses")
      .select(
        "*, paid_by_person:persons!expenses_paid_by_group_fkey(*), category:categories!expenses_category_group_fkey(*), sub_amounts(*), each_shares(*, person:persons!each_shares_person_id_fkey(*))",
      )
      .eq("group_id", groupId)
      .eq("is_active", false)
      .order("date", { ascending: false });

    if (error) {
      const customError = new Error(
        `Failed to fetch expense history for group ${groupId}`,
        { cause: error },
      );
      customError.name = ErrorType.FAILED_TO_FETCH_EXPENSES;
      throw customError;
    }

    return expenseRows.map(toExpense);
  },

  async getAllNotExcludedByGroupId(
    groupId: string | undefined,
  ): Promise<Expense[]> {
    if (!groupId) {
      const error = new Error("Group ID is required to fetch expense history");
      error.name = ErrorType.NO_CURRENT_GROUP;
      throw error;
    }

    const { data: expenseRows, error } = await supabase
      .from("expenses")
      .select(
        "*, paid_by_person:persons!expenses_paid_by_group_fkey(*), category:categories!expenses_category_group_fkey(*), sub_amounts(*), each_shares(*, person:persons!each_shares_person_id_fkey(*))",
      )
      .eq("excluded", false)
      .eq("is_active", true)
      .eq("group_id", groupId)
      .order("date", { ascending: false });

    if (error) {
      const customError = new Error(
        `Failed to fetch non-excluded expenses for group ${groupId}`,
        {
          cause: error,
        },
      );
      customError.name = ErrorType.FAILED_TO_FETCH_EXPENSES;
      throw customError;
    }

    return expenseRows.map(toExpense);
  },

  async getById(id: string): Promise<Expense> {
    const { data: expenseRow, error } = await supabase
      .from("expenses")
      .select(
        "*, paid_by_person:persons!expenses_paid_by_group_fkey(*), category:categories!expenses_category_group_fkey(*), sub_amounts(*), each_shares(*, person:persons!each_shares_person_id_fkey(*))",
      )
      .eq("id", id)
      .eq("is_active", true)
      .single();

    if (error || !expenseRow) {
      const customError = new Error("Failed to fetch expense by id", {
        cause: error,
      });
      customError.name = ErrorType.FAILED_TO_FETCH_EXPENSE_BY_ID;
      throw customError;
    }

    return toExpense(expenseRow);
  },

  async update(
    id: string,
    expense: Expense,
    userId: string | undefined,
    groupId: string | undefined,
  ): Promise<void> {
    if (!userId || !groupId) {
      const error = new Error("A current user and group are required");
      error.name = ErrorType.MISSING_USER_OR_GROUP;
      throw error;
    }

    const { data: expenseRow, error } = await supabase
      .rpc("update_expense_with_sub_amounts", {
        p_user_id: userId,
        p_group_id: groupId,
        p_expense_id: id,
        p_date: expense.date.toISOString(),
        p_amount: expense.amount,
        p_reason: expense.reason,
        p_note: expense.note,
        p_category_id: expense.category.id,
        p_currency: expense.currency,
        p_paid_by: expense.paidBy.id,
        p_excluded: expense.excluded,
        p_sub_amounts: expense.subAmounts.map((s) => ({
          amount: s.amount,
          reason: s.reason,
        })),
        p_each_shares: expense.eachShares.map((share) => ({
          person_id: share.person.id,
          amount: share.amount,
        })),
        p_is_active: expense.isActive,
      })
      .single();

    if (error || !expenseRow) {
      const customError = new Error("Failed to update expense", {
        cause: error,
      });
      customError.name = isEachSharesError(error)
        ? ErrorType.EACH_SHARES_REQUIRED
        : ErrorType.FAILED_TO_UPDATE_EXPENSE;
      throw customError;
    }
  },

  async archiveAllByGroupId(groupId: string | undefined): Promise<void> {
    if (!groupId) {
      const error = new Error("Group ID is required to archive expenses");
      error.name = ErrorType.NO_CURRENT_GROUP;
      throw error;
    }

    const { error } = await supabase
      .from("expenses")
      .update({ is_active: false })
      .eq("group_id", groupId);

    if (error) {
      const customError = new Error("Failed to archive all expenses by group", {
        cause: error,
      });
      customError.name = ErrorType.FAILED_TO_ARCHIVE_EXPENSES;
      throw customError;
    }
  },

  async delete(id: string): Promise<void> {
    const { error } = await supabase.from("expenses").delete().eq("id", id);

    if (error) {
      const customError = new Error("Failed to delete expense", {
        cause: error,
      });
      customError.name = ErrorType.FAILED_TO_DELETE_EXPENSE;
      throw customError;
    }
  },
};
