import ExpenseForm from "@/components/expenseForm/ExpenseForm";
import ExpenseFormHeader from "@/components/expenseForm/ExpenseFormHeader";
import { GLOBAL_STYLES } from "@/constants/global-styles";
import { useCurrentSpreadsheet } from "@/hooks/useSpreadsheet";
import { Expense } from "@/models/expense";
import { getErrorInfo } from "@/utils/errorUtils";
import { handleAppendToSheet } from "@/utils/formUtils";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Alert } from "react-native";

export default function QuickAddScreen() {
  const { data: selectedSheet } = useCurrentSpreadsheet();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formKey, setFormKey] = useState(0);

  async function handleSubmit(expense: Expense) {
    try {
      setIsSubmitting(true);

      await handleAppendToSheet([expense], selectedSheet);
      resetForm();

      Alert.alert("Success", "Data saved to Google Sheet successfully!");
    } catch (error) {
      const errorInfo = getErrorInfo(error);
      Alert.alert(errorInfo.title, errorInfo.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  function resetForm() {
    setFormKey((key) => key + 1);
  }

  return (
    <>
      <ExpenseFormHeader />
      <ExpenseForm
        key={formKey}
        showSheetPicker={true}
        showExcludeToggle={false}
        isSubmitting={isSubmitting}
        onSubmit={handleSubmit}
        submitButtonLabel="Push to Google Sheet"
        submitButtonIcon={
          <Ionicons
            name="cloud-upload-outline"
            size={24}
            color={GLOBAL_STYLES.colors.white}
          />
        }
      />
    </>
  );
}
