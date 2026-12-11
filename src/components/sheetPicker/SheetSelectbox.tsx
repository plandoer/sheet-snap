import { GLOBAL_STYLES } from "@/constants/global-styles";
import { useCurrentSpreadsheetSheetSelection } from "@/hooks/useSpreadsheetSheetSelection";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface Props {
  onPress: () => void;
}

export default function SheetSelectbox({ onPress }: Props) {
  const { data: selectedSheet, isPending } =
    useCurrentSpreadsheetSheetSelection();

  const spreadsheetName = selectedSheet?.spreadsheet?.name;
  const sheetName = selectedSheet?.sheet?.properties?.title;

  const sheetTitle = selectedSheet
    ? `${spreadsheetName} - ${sheetName}`
    : "Select a Google Sheet";

  let content = null;

  if (isPending) {
    content = <View style={styles.sheetSkeleton} />;
  } else {
    content = (
      <>
        <Text style={styles.headerTitle}>{sheetTitle}</Text>
        <MaterialCommunityIcons
          name="chevron-down"
          size={20}
          color={GLOBAL_STYLES.colors.textMedium}
          style={styles.chevronIcon}
        />
      </>
    );
  }

  return (
    <TouchableOpacity
      style={styles.sheetSelector}
      onPress={onPress}
      activeOpacity={0.7}
      disabled={isPending}
    >
      {content}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  sheetSelector: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: 50,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: "500",
    color: GLOBAL_STYLES.colors.textPrimary,
    marginRight: 4,
  },
  sheetSkeleton: {
    width: 180,
    height: 14,
    borderRadius: 999,
    backgroundColor: GLOBAL_STYLES.colors.neutralBackground,
  },
  chevronIcon: {
    marginTop: 2,
  },
});
