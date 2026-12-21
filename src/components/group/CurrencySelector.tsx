import { CURRENCIES } from "@/constants/currencies";
import { GLOBAL_STYLES } from "@/constants/global-styles";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import CurrencyPickerModal from "./CurrencyPickerModal";

interface Props {
  value: string;
  onChange: (currencyCode: string) => void;
}

export default function CurrencySelector({ value, onChange }: Props) {
  const [visible, setVisible] = useState(false);

  const selectedCurrency = CURRENCIES.find(({ code }) => code === value);

  function handleSelect(code: string) {
    onChange(code);
    setVisible(false);
  }

  return (
    <>
      <View style={styles.fieldContainer}>
        <Text style={styles.fieldLabel}>Default currency</Text>
        <TouchableOpacity
          style={styles.selectButton}
          onPress={() => setVisible(true)}
        >
          {selectedCurrency ? (
            <>
              <Text style={styles.selectedFlag}>{selectedCurrency.flag}</Text>
              <Text style={styles.selectedCode}>{selectedCurrency.code}</Text>
            </>
          ) : (
            <Text style={styles.placeholder}>Choose currency</Text>
          )}
          <MaterialCommunityIcons
            name="chevron-down"
            size={22}
            color={GLOBAL_STYLES.colors.textSubtle}
            style={styles.selectChevron}
          />
        </TouchableOpacity>
      </View>

      <CurrencyPickerModal
        visible={visible}
        value={value}
        onClose={() => setVisible(false)}
        onSelect={handleSelect}
      />
    </>
  );
}

const styles = StyleSheet.create({
  fieldContainer: {
    marginBottom: 20,
  },
  fieldLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: GLOBAL_STYLES.colors.textSubtle,
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  selectButton: {
    minHeight: 50,
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: GLOBAL_STYLES.colors.inputBorder,
    backgroundColor: GLOBAL_STYLES.colors.inputBackground,
    paddingHorizontal: 14,
  },
  selectedFlag: {
    fontSize: 20,
    marginRight: 10,
  },
  selectedCode: {
    fontSize: 13,
    fontWeight: "700",
    color: GLOBAL_STYLES.colors.textInk,
  },
  selectChevron: {
    marginLeft: "auto",
  },
  placeholder: {
    flex: 1,
    fontSize: 16,
    color: GLOBAL_STYLES.colors.placeholderText,
  },
});
