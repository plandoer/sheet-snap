import { CURRENCIES } from "@/constants/currencies";
import { GLOBAL_STYLES } from "@/constants/global-styles";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import IconButton from "../IconButton";

interface Props {
  visible: boolean;
  value: string;
  onClose: () => void;
  onSelect: (currencyCode: string) => void;
}

export default function CurrencyPickerModal({
  visible,
  value,
  onClose,
  onSelect,
}: Props) {
  const [searchValue, setSearchValue] = useState("");
  const selectedCurrency = CURRENCIES.find(({ code }) => code === value);

  const query = searchValue.trim().toLowerCase();
  const options = CURRENCIES.filter(
    ({ country, code }) =>
      country.toLowerCase().includes(query) ||
      code.toLowerCase().includes(query),
  );

  function handleClose() {
    setSearchValue("");
    onClose();
  }

  function handleSelect(code: string) {
    onSelect(code);
    setSearchValue("");
  }

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={handleClose}
    >
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Choose currency</Text>
          <IconButton name="close" color="gray" onPress={handleClose} />
        </View>
        <View style={styles.searchContainer}>
          <MaterialCommunityIcons
            name="magnify"
            size={21}
            color={GLOBAL_STYLES.colors.textSubtle}
          />

          {/* Search input field */}
          <TextInput
            style={styles.searchInput}
            value={searchValue}
            onChangeText={setSearchValue}
            placeholder="Search country or code"
            placeholderTextColor={GLOBAL_STYLES.colors.placeholderText}
            autoCapitalize="characters"
            autoCorrect={false}
            accessibilityLabel="Search countries and currency codes"
          />

          {/* Clear search button */}
          {searchValue.length > 0 && (
            <Pressable
              onPress={() => setSearchValue("")}
              accessibilityRole="button"
              accessibilityLabel="Clear search"
              hitSlop={8}
            >
              <MaterialCommunityIcons
                name="close-circle"
                size={19}
                color={GLOBAL_STYLES.colors.textMuted}
              />
            </Pressable>
          )}
        </View>
        <FlatList
          data={options}
          keyExtractor={(option) => String(option.id)}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.listContent}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No matching currencies</Text>
          }
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.optionRow,
                item === selectedCurrency && styles.selectedOptionRow,
              ]}
              onPress={() => handleSelect(item.code)}
              accessibilityRole="button"
              accessibilityLabel={`${item.country}, ${item.code}`}
              accessibilityState={{ selected: item === selectedCurrency }}
            >
              <Text style={styles.optionFlag}>{item.flag}</Text>
              <Text style={styles.optionCountry}>{item.country}</Text>
              <Text style={styles.optionCode}>{item.code}</Text>
              {item === selectedCurrency && (
                <MaterialCommunityIcons
                  name="check"
                  size={20}
                  color={GLOBAL_STYLES.colors.primary}
                  style={styles.selectedCheck}
                />
              )}
            </TouchableOpacity>
          )}
        />
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: GLOBAL_STYLES.colors.white,
  },
  header: {
    minHeight: 68,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: GLOBAL_STYLES.colors.textInk,
  },
  searchContainer: {
    minHeight: 48,
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    marginHorizontal: 16,
    marginTop: 4,
    marginBottom: 10,
    paddingHorizontal: 13,
    borderWidth: 1,
    borderColor: GLOBAL_STYLES.colors.inputBorder,
    borderRadius: 8,
    backgroundColor: GLOBAL_STYLES.colors.inputBackground,
  },
  searchInput: {
    flex: 1,
    minHeight: 46,
    paddingVertical: 0,
    color: GLOBAL_STYLES.colors.textInk,
    fontSize: 16,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 28,
  },
  optionRow: {
    minHeight: 56,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  selectedOptionRow: {
    backgroundColor: GLOBAL_STYLES.colors.inputBackground,
  },
  optionFlag: {
    width: 42,
    fontSize: 21,
  },
  optionCountry: {
    flex: 1,
    fontSize: 15,
    color: GLOBAL_STYLES.colors.textInk,
  },
  optionCode: {
    minWidth: 42,
    marginLeft: 8,
    textAlign: "right",
    fontSize: 14,
    fontWeight: "600",
    color: GLOBAL_STYLES.colors.textSubtle,
  },
  selectedCheck: {
    marginLeft: 8,
  },
  separator: {
    height: 1,
    backgroundColor: GLOBAL_STYLES.colors.divider,
  },
  emptyText: {
    padding: 20,
    textAlign: "center",
    color: GLOBAL_STYLES.colors.textSubtle,
  },
});
