import { ErrorType } from "@/models/enums/errorType";
import { Person } from "@/models/person";
import { TablesInsert } from "@/models/supabase/database.types";
import { toPerson } from "@/utils/personUtils";
import { supabase } from "./supabaseAuthService";

export const personService = {
  async create(name: string, groupId: string | undefined): Promise<Person> {
    if (!groupId) {
      const error = new Error("Group ID is required to create a person");
      error.name = ErrorType.NO_CURRENT_GROUP;
      throw error;
    }

    const trimmedName = name.trim();
    if (!trimmedName) {
      const customError = new Error("Person name is required");
      customError.name = ErrorType.FAILED_TO_CREATE_PERSON;
      throw customError;
    }

    const { data: personRow, error } = await supabase.rpc(
      "create_person_with_expense_shares",
      { p_group_id: groupId, p_name: trimmedName },
    );

    if (error || !personRow) {
      const customError = new Error("Failed to create person", {
        cause: error,
      });
      customError.name = ErrorType.FAILED_TO_CREATE_PERSON;
      throw customError;
    }

    return toPerson(personRow);
  },

  async getAllByGroupId(groupId: string | undefined): Promise<Person[]> {
    if (!groupId) {
      const error = new Error("Group ID is required to fetch persons");
      error.name = ErrorType.NO_CURRENT_GROUP;
      throw error;
    }

    const { data: personRows, error } = await supabase
      .from("persons")
      .select("*")
      .eq("group_id", groupId)
      .order("created_at", { ascending: true });

    if (error) {
      const customError = new Error(
        `Failed to fetch persons for group ${groupId}`,
        { cause: error },
      );
      customError.name = ErrorType.FAILED_TO_FETCH_PERSONS;
      throw customError;
    }

    return personRows.map(toPerson);
  },

  async update(
    id: string,
    name: string,
    groupId: string | undefined,
  ): Promise<Person> {
    if (!groupId) {
      const error = new Error("Group ID is required to update a person");
      error.name = ErrorType.NO_CURRENT_GROUP;
      throw error;
    }
    const trimmedName = name.trim();
    if (!trimmedName) {
      const customError = new Error("Person name is required");
      customError.name = ErrorType.FAILED_TO_UPDATE_PERSON;
      throw customError;
    }

    const payload: Partial<TablesInsert<"persons">> = {
      name: trimmedName,
    };

    const { data: personRow, error } = await supabase
      .from("persons")
      .update(payload)
      .eq("id", id)
      .eq("group_id", groupId)
      .select("*")
      .single();

    if (error || !personRow) {
      const customError = new Error("Failed to update person", {
        cause: error,
      });
      customError.name = ErrorType.FAILED_TO_UPDATE_PERSON;
      throw customError;
    }

    return toPerson(personRow);
  },

  async delete(id: string, groupId: string | undefined): Promise<void> {
    if (!groupId) {
      const error = new Error("Group ID is required to delete a person");
      error.name = ErrorType.NO_CURRENT_GROUP;
      throw error;
    }
    const [paidBy, shares] = await Promise.all([
      supabase
        .from("expenses")
        .select("id", { count: "exact", head: true })
        .eq("paid_by", id),
      supabase
        .from("each_shares")
        .select("id", { count: "exact", head: true })
        .eq("person_id", id),
    ]);

    if (paidBy.error || shares.error) {
      const customError = new Error("Failed to delete person", {
        cause: paidBy.error ?? shares.error,
      });
      customError.name = ErrorType.FAILED_TO_DELETE_PERSON;
      throw customError;
    }

    if (paidBy.count || shares.count) {
      const inUseError = new Error("Person is used in existing expenses");
      inUseError.name = ErrorType.PERSON_IN_USE;
      throw inUseError;
    }

    const { error } = await supabase
      .from("persons")
      .delete()
      .eq("id", id)
      .eq("group_id", groupId);

    if (error?.code === "23503") {
      const inUseError = new Error("Person is used in existing expenses");
      inUseError.name = ErrorType.PERSON_IN_USE;
      throw inUseError;
    }

    if (error) {
      const customError = new Error("Failed to delete person", {
        cause: error,
      });
      customError.name = ErrorType.FAILED_TO_DELETE_PERSON;
      throw customError;
    }
  },
};
