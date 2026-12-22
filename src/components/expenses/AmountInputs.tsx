import { GLOBAL_STYLES } from "@/constants/global-styles";
import { SubAmount } from "@/models/subAmount";
import getTotalAmount from "@/utils/calculateUtils";
import { Ionicons } from "@expo/vector-icons";
import React, { useRef } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { FormInput } from "../expenseForm/FormInput";
import SubAmountSheet, { SubAmountSheetRef } from "./SubAmountSheet";

interface Props {
  amount: string;
  subAmounts: SubAmount[];
  currency: string;
  errorMessage?: string;
  onAmountChange: (value: string) => void;
  onSubAmountsChange: (subAmounts: SubAmount[]) => void;
}

export default function AmountInputs({
  amount,
  subAmounts,
  currency,
  errorMessage,
  onAmountChange,
  onSubAmountsChange,
}: Props) {
  const bottomSheetRef = useRef<SubAmountSheetRef | null>(null);
  const hasSubAmounts = subAmounts.length > 0;

  const totalAmount = getTotalAmount(subAmounts);

  function openSubAmountDialog() {
    bottomSheetRef.current?.present();
  }

  function handleAdd(amount: string, reason: string) {
    const subAmount = new SubAmount();
    subAmount.id = Date.now().toString(); // While saved we will get real id from DB, this is just for UI purpose
    subAmount.amount = amount;
    subAmount.reason = reason;

    const newSubAmounts = [...subAmounts, subAmount];
    onSubAmountsChange(newSubAmounts);
    onAmountChange(getTotalAmount(newSubAmounts));
  }

  function handleRemove(id: string) {
    const newSubAmounts = subAmounts.filter((subAmount) => subAmount.id !== id);
    onSubAmountsChange(newSubAmounts);
    if (newSubAmounts.length === 0) {
      onAmountChange("");
    } else {
      onAmountChange(getTotalAmount(newSubAmounts));
    }
  }

  return (
    <View style={styles.container}>
      {/* Main amount row */}
      <View style={styles.amountRow}>
        <View style={styles.amountInputWrapper}>
          {/* Amount Input */}
          <FormInput
            errorMessage={errorMessage}
            value={hasSubAmounts ? totalAmount : amount}
            setValue={onAmountChange}
            label={hasSubAmounts ? "Total Amount" : "Amount"}
            placeholder="Enter amount"
            keyboardType="numeric"
            maxLength={10}
            disabled={hasSubAmounts}
          />
        </View>

        {/* Add sub amount button */}
        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.breakdownButton}
          onPress={openSubAmountDialog}
          accessibilityRole="button"
          accessibilityLabel="Break down amount"
        >
          <Ionicons name="add" size={20} color={GLOBAL_STYLES.colors.white} />
          <Text style={styles.breakdownButtonText}>Break down</Text>
        </TouchableOpacity>
      </View>

      {/* Sub amounts list */}
      {hasSubAmounts && (
        <View style={styles.subAmountsList}>
          {subAmounts.map((subAmount, index) => {
            const isLast = index === subAmounts.length - 1;
            return (
              <View key={subAmount.id} style={styles.subAmountRow}>
                {/* Tree branch */}
                <View style={styles.treeBranchWrapper}>
                  <View
                    style={[
                      styles.treeVertical,
                      isLast && styles.treeVerticalHalf,
                    ]}
                  />
                  <View style={styles.treeHorizontal} />
                </View>

                {/* Content */}
                <View style={styles.subAmountContent}>
                  {/* Sub Amount */}
                  <Text style={styles.subAmountReason} numberOfLines={1}>
                    {subAmount.reason || `Item ${index + 1}`}
                  </Text>

                  {/* Sub Amount Value */}
                  <Text style={styles.subAmountValue}>
                    {(parseFloat(subAmount.amount) || 0).toLocaleString()}{" "}
                    {currency}
                  </Text>
                </View>

                {/* Remove */}
                <Pressable
                  style={({ pressed }) => [
                    styles.removeButton,
                    pressed && { opacity: 0.6 },
                  ]}
                  onPress={() => handleRemove(subAmount.id)}
                  accessibilityRole="button"
                  accessibilityLabel="Remove sub amount"
                >
                  <Ionicons
                    name="trash"
                    size={18}
                    color={GLOBAL_STYLES.colors.danger}
                  />
                </Pressable>
              </View>
            );
          })}
        </View>
      )}

      <SubAmountSheet ref={bottomSheetRef} onAdd={handleAdd} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 0,
  },
  amountRow: {
    flexDirection: "row",
    alignItems: "flex-end",
  },
  amountInputWrapper: {
    flex: 1,
    marginRight: 12,
  },
  breakdownButton: {
    height: 44,
    flexDirection: "row",
    borderRadius: 8,
    backgroundColor: GLOBAL_STYLES.colors.primary,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 12,
    gap: 8,
    marginBottom: 24,
  },
  breakdownButtonText: {
    color: GLOBAL_STYLES.colors.white,
    fontSize: 14,
    fontWeight: "600",
  },
  subAmountsList: {
    marginTop: -12,
    marginBottom: 8,
    paddingLeft: 16,
  },
  subAmountRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  treeBranchWrapper: {
    width: 24,
    alignSelf: "stretch",
    marginRight: 8,
  },
  treeVertical: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 2,
    backgroundColor: GLOBAL_STYLES.colors.lightBorder,
  },
  treeVerticalHalf: {
    bottom: "50%",
  },
  treeHorizontal: {
    position: "absolute",
    left: 0,
    top: "50%",
    width: 18,
    height: 2,
    backgroundColor: GLOBAL_STYLES.colors.lightBorder,
  },
  subAmountContent: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: GLOBAL_STYLES.colors.disableBackground,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginRight: 8,
  },
  subAmountReason: {
    flex: 1,
    fontSize: 14,
    color: GLOBAL_STYLES.colors.textDark,
    fontWeight: "500",
    marginRight: 8,
  },
  subAmountValue: {
    fontSize: 14,
    color: GLOBAL_STYLES.colors.textSubtle,
    fontWeight: "500",
  },
  removeButton: {
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
  },
});
