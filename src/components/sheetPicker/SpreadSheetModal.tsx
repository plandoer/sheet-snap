import { GLOBAL_STYLES } from "@/constants/global-styles";
import { GoogleSpreadsheet } from "@/models/googleSpreadSheet";
import { BottomSheetModalProvider } from "@gorhom/bottom-sheet";
import { Modal, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import IconButton from "../IconButton";
import ExpenseSheetCreator from "./ExpenseSheetCreator";
import SpreadSheetItems from "./SpreadSheetItems";

interface Props {
  visible: boolean;
  isLoading: boolean;
  spreadsheets: GoogleSpreadsheet[];
  onClose: () => void;
  onComplete: () => void;
  onClick: (spreadsheet: GoogleSpreadsheet) => void;
}

export default function SpreadSheetModal({
  visible,
  isLoading,
  spreadsheets,
  onClose,
  onComplete,
  onClick,
}: Props) {
  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <BottomSheetModalProvider>
        <SafeAreaView style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Select a Google Sheet</Text>
            <IconButton name="close" color="black" onPress={onClose} />
          </View>

          <ExpenseSheetCreator onComplete={onComplete} />

          <SpreadSheetItems
            spreadsheets={spreadsheets}
            isLoading={isLoading}
            onClick={onClick}
          />
        </SafeAreaView>
      </BottomSheetModalProvider>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: GLOBAL_STYLES.colors.screenBackground,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: GLOBAL_STYLES.colors.screenBackground,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: GLOBAL_STYLES.colors.textDark,
  },
});
