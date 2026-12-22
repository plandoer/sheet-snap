import { CURRENCIES } from "@/constants/currencies";
import { GLOBAL_STYLES } from "@/constants/global-styles";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";
import CurrencyPickerModal from "./CurrencyPickerModal";

interface Props {
  value: string;
  onChange: (currencyCode: string) => void;
  disabled?: boolean;
  backgroundColor?: string;
  fieldContainerStyle?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
  selectButtonStyle?: StyleProp<ViewStyle>;
  selectedCodeStyle?: StyleProp<TextStyle>;
  placeholderStyle?: StyleProp<TextStyle>;
}

export default function CurrencySelector({
  value,
  onChange,
  disabled = false,
  backgroundColor = GLOBAL_STYLES.colors.inputBackground,
  fieldContainerStyle,
  labelStyle,
  selectButtonStyle,
  selectedCodeStyle,
  placeholderStyle,
}: Props) {
  const [visible, setVisible] = useState(false);

  const selectedCurrency = CURRENCIES.find(({ code }) => code === value);

  function handleSelect(code: string) {
    onChange(code);
    setVisible(false);
  }

  return (
    <>
      <View style={[styles.fieldContainer, fieldContainerStyle]}>
        <Text style={[styles.fieldLabel, labelStyle]}>Default currency</Text>
        <TouchableOpacity
          style={[
            styles.selectButton,
            { backgroundColor },
            selectButtonStyle,
            disabled && styles.selectButtonDisabled,
          ]}
          disabled={disabled}
          accessibilityRole="button"
          accessibilityState={{ disabled }}
          onPress={() => setVisible(true)}
        >
          {selectedCurrency ? (
            <>
              <Text style={styles.selectedFlag}>{selectedCurrency.flag}</Text>
              <Text style={[styles.selectedCode, selectedCodeStyle]}>
                {selectedCurrency.code}
              </Text>
            </>
          ) : (
            <Text style={[styles.placeholder, placeholderStyle]}>
              Choose currency
            </Text>
          )}
          {!disabled && (
            <MaterialCommunityIcons
              name="chevron-down"
              size={22}
              color={GLOBAL_STYLES.colors.textSubtle}
              style={styles.selectChevron}
            />
          )}
        </TouchableOpacity>
      </View>

      {!disabled && (
        <CurrencyPickerModal
          visible={visible}
          value={value}
          onClose={() => setVisible(false)}
          onSelect={handleSelect}
        />
      )}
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
    paddingHorizontal: 14,
  },
  selectButtonDisabled: {
    opacity: 0.7,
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
