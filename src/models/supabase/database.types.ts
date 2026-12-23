export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  graphql_public: {
    Tables: {
      [_ in never]: never;
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      graphql: {
        Args: {
          extensions?: Json;
          operationName?: string;
          query?: string;
          variables?: Json;
        };
        Returns: Json;
      };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
  public: {
    Tables: {
      categories: {
        Row: {
          created_at: string;
          group_id: string;
          id: string;
          name: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          group_id: string;
          id?: string;
          name: string;
        };
        Update: {
          created_at?: string;
          group_id?: string;
          id?: string;
          name?: string;
        };
        Relationships: [
          {
            foreignKeyName: "categories_group_id_fkey";
            columns: ["group_id"];
            isOneToOne: false;
            referencedRelation: "groups";
            referencedColumns: ["id"];
          },
        ];
      };
      each_shares: {
        Row: {
          amount: string;
          expense_id: string;
          id: string;
          person_id: string;
        };
        ComputedFields: never;
        Insert: {
          amount: string;
          expense_id: string;
          id?: string;
          person_id: string;
        };
        Update: {
          amount?: string;
          expense_id?: string;
          id?: string;
          person_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "each_shares_expense_id_fkey";
            columns: ["expense_id"];
            isOneToOne: false;
            referencedRelation: "expenses";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "each_shares_person_id_fkey";
            columns: ["person_id"];
            isOneToOne: false;
            referencedRelation: "persons";
            referencedColumns: ["id"];
          },
        ];
      };
      expenses: {
        Row: {
          amount: string;
          category_id: string;
          created_at: string;
          currency: string;
          date: string;
          excluded: boolean;
          group_id: string;
          id: string;
          is_active: boolean;
          note: string | null;
          paid_by: string;
          reason: string | null;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          amount: string;
          category_id: string;
          created_at?: string;
          currency?: string;
          date: string;
          excluded?: boolean;
          group_id: string;
          id?: string;
          is_active?: boolean;
          note?: string | null;
          paid_by: string;
          reason?: string | null;
          user_id: string;
        };
        Update: {
          amount?: string;
          category_id?: string;
          created_at?: string;
          currency?: string;
          date?: string;
          excluded?: boolean;
          group_id?: string;
          id?: string;
          is_active?: boolean;
          note?: string | null;
          paid_by?: string;
          reason?: string | null;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "expenses_category_group_fkey";
            columns: ["category_id", "group_id"];
            isOneToOne: false;
            referencedRelation: "categories";
            referencedColumns: ["id", "group_id"];
          },
          {
            foreignKeyName: "expenses_group_id_fkey";
            columns: ["group_id"];
            isOneToOne: false;
            referencedRelation: "groups";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "expenses_paid_by_group_fkey";
            columns: ["paid_by", "group_id"];
            isOneToOne: false;
            referencedRelation: "persons";
            referencedColumns: ["id", "group_id"];
          },
        ];
      };
      group_members: {
        Row: {
          group_id: string;
          id: string;
          joined_at: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          group_id: string;
          id?: string;
          joined_at?: string;
          user_id: string;
        };
        Update: {
          group_id?: string;
          id?: string;
          joined_at?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "group_members_group_id_fkey";
            columns: ["group_id"];
            isOneToOne: false;
            referencedRelation: "groups";
            referencedColumns: ["id"];
          },
        ];
      };
      groups: {
        Row: {
          created_at: string;
          default_currency: string | null;
          id: string;
          invitation_token: string | null;
          name: string;
          owner_id: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          default_currency?: string | null;
          id?: string;
          invitation_token?: string | null;
          name: string;
          owner_id: string;
        };
        Update: {
          created_at?: string;
          default_currency?: string | null;
          id?: string;
          invitation_token?: string | null;
          name?: string;
          owner_id?: string;
        };
        Relationships: [];
      };
      persons: {
        Row: {
          created_at: string;
          group_id: string;
          id: string;
          name: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          group_id: string;
          id?: string;
          name: string;
        };
        Update: {
          created_at?: string;
          group_id?: string;
          id?: string;
          name?: string;
        };
        Relationships: [
          {
            foreignKeyName: "persons_group_id_fkey";
            columns: ["group_id"];
            isOneToOne: false;
            referencedRelation: "groups";
            referencedColumns: ["id"];
          },
        ];
      };
      profiles: {
        Row: {
          email: string | null;
          id: string;
          name: string | null;
          photo: string | null;
        };
        ComputedFields: never;
        Insert: {
          email?: string | null;
          id: string;
          name?: string | null;
          photo?: string | null;
        };
        Update: {
          email?: string | null;
          id?: string;
          name?: string | null;
          photo?: string | null;
        };
        Relationships: [];
      };
      spreadsheet_sheet_selections: {
        Row: {
          group_id: string;
          sheet_id: number;
          sheet_index: number;
          sheet_title: string;
          spreadsheet_id: string;
          spreadsheet_modified_time: string;
          spreadsheet_name: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          group_id: string;
          sheet_id: number;
          sheet_index: number;
          sheet_title: string;
          spreadsheet_id: string;
          spreadsheet_modified_time: string;
          spreadsheet_name: string;
          user_id: string;
        };
        Update: {
          group_id?: string;
          sheet_id?: number;
          sheet_index?: number;
          sheet_title?: string;
          spreadsheet_id?: string;
          spreadsheet_modified_time?: string;
          spreadsheet_name?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "spreadsheet_sheet_selections_group_member_fkey";
            columns: ["group_id", "user_id"];
            isOneToOne: false;
            referencedRelation: "group_members";
            referencedColumns: ["group_id", "user_id"];
          },
        ];
      };
      sub_amounts: {
        Row: {
          amount: string;
          expense_id: string;
          id: string;
          reason: string | null;
        };
        ComputedFields: never;
        Insert: {
          amount: string;
          expense_id: string;
          id?: string;
          reason?: string | null;
        };
        Update: {
          amount?: string;
          expense_id?: string;
          id?: string;
          reason?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "sub_amounts_expense_id_fkey";
            columns: ["expense_id"];
            isOneToOne: false;
            referencedRelation: "expenses";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      create_expense_with_sub_amounts: {
        Args: {
          p_amount: string;
          p_category_id: string;
          p_currency: string;
          p_date: string;
          p_each_shares: Json;
          p_excluded: boolean;
          p_group_id: string;
          p_is_active?: boolean;
          p_note: string;
          p_paid_by: string;
          p_reason: string;
          p_sub_amounts: Json;
          p_user_id: string;
        };
        Returns: Json;
      };
      create_person_with_expense_shares: {
        Args: { p_group_id: string; p_name: string };
        Returns: {
          created_at: string;
          group_id: string;
          id: string;
          name: string;
        };
        SetofOptions: {
          from: "*";
          to: "persons";
          isOneToOne: true;
          isSetofReturn: false;
        };
      };
      delete_group: { Args: { p_group_id: string }; Returns: undefined };
      get_group_by_invitation_token: {
        Args: { p_token: string };
        Returns: {
          id: string;
          name: string;
        }[];
      };
      get_or_create_group_invitation_token: {
        Args: { p_group_id: string };
        Returns: string;
      };
      is_group_member: {
        Args: { p_group_id: string; p_user_id?: string };
        Returns: boolean;
      };
      join_group_by_invitation_token: {
        Args: { p_token: string };
        Returns: {
          id: string;
          name: string;
        }[];
      };
      update_expense_with_sub_amounts: {
        Args: {
          p_amount: string;
          p_category_id: string;
          p_currency: string;
          p_date: string;
          p_each_shares: Json;
          p_excluded: boolean;
          p_expense_id: string;
          p_group_id: string;
          p_is_active?: boolean;
          p_note: string;
          p_paid_by: string;
          p_reason: string;
          p_sub_amounts: Json;
          p_user_id: string;
        };
        Returns: Json;
      };
      update_group_and_all_expenses_currency: {
        Args: {
          p_default_currency: string;
          p_group_id: string;
          p_name: string;
        };
        Returns: undefined;
      };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<
  keyof Database,
  "public"
>];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {},
  },
} as const;
