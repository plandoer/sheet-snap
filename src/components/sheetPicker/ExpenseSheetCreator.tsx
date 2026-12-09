import { GLOBAL_STYLES } from "@/constants/global-styles";
import { useUpdateSpreadsheetSheetSelection } from "@/hooks/useSpreadsheetSheetSelection";
import { ErrorType } from "@/models/enums/errorType";
import { googleAuthService } from "@/services/googleAuthService";
import { googleSheetService } from "@/services/googleSheetService";
import { getErrorInfo } from "@/utils/errorUtils";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetView,
} from "@gorhom/bottom-sheet";
import { useRef, useState } from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import IconButton from "../IconButton";
import LoadingOverlay from "../LoadingOverlay";

interface Props {
  onComplete: () => void;
}

export default function ExpenseSheetCreator({ onComplete }: Props) {
  const bottomSheetRef = useRef<BottomSheetModal | null>(null);

  const [isRequestingPermission, setIsRequestingPermission] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const { mutateAsync: saveSheetSelection } =
    useUpdateSpreadsheetSheetSelection();

  async function handleRequestPermission() {
    if (isRequestingPermission) return;

    setIsRequestingPermission(true);
    closeBottomSheet();

    try {
      await googleAuthService.requestDriveFileAccess();
      setIsCreating(true);

      const spreadsheet =
        await googleSheetService.createExpenseSpreadsheetFromTemplate();
      const sheets = await googleSheetService.fetchSheets(spreadsheet.id);
      const firstSheet = sheets[0];

      if (!firstSheet) {
        const error = new Error("The new spreadsheet has no worksheets");
        error.name = ErrorType.FAILED_TO_CREATE_SPREADSHEET;
        throw error;
      }

      await saveSheetSelection({ spreadsheet, sheet: firstSheet });
      onComplete();
    } catch (error) {
      const errorInfo = getErrorInfo(error);
      Alert.alert(errorInfo.title, errorInfo.message);
      console.error("Failed to create expense spreadsheet", error);
    } finally {
      setIsRequestingPermission(false);
      setIsCreating(false);
    }
  }

  function openBottomSheet() {
    bottomSheetRef.current?.present();
  }

  function closeBottomSheet() {
    bottomSheetRef.current?.dismiss();
  }

  function renderBackdrop(props: any) {
    return (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
      />
    );
  }

  return (
    <>
      <TouchableOpacity
        style={styles.createButton}
        onPress={openBottomSheet}
        activeOpacity={0.8}
      >
        <MaterialCommunityIcons
          name="file-plus-outline"
          size={22}
          color={GLOBAL_STYLES.colors.white}
        />
        <View style={styles.createButtonText}>
          <Text style={styles.createButtonTitle}>Create expense sheet</Text>
          <Text style={styles.createButtonSubtitle}>
            Use the Sheet Snap template
          </Text>
        </View>
      </TouchableOpacity>

      <BottomSheetModal
        ref={bottomSheetRef}
        backdropComponent={renderBackdrop}
        handleIndicatorStyle={styles.handleIndicator}
        backgroundStyle={styles.sheetBackground}
      >
        <BottomSheetView style={styles.sheetContent}>
          <View style={styles.sheetHeader}>
            <Text style={styles.sheetTitle}>Create an expense sheet</Text>
            <IconButton name="close" color="gray" onPress={closeBottomSheet} />
          </View>

          <View style={styles.permissionInfo}>
            <MaterialCommunityIcons
              name="google-drive"
              size={24}
              color={GLOBAL_STYLES.colors.primary}
            />
            <Text style={styles.permissionText}>
              Sheet Snap will create a new expense spreadsheet in your Google
              Drive. Google will ask you to allow access to files created by
              this app.
            </Text>
          </View>

          <TouchableOpacity
            style={styles.permissionButton}
            onPress={handleRequestPermission}
            disabled={isRequestingPermission}
            activeOpacity={0.8}
          >
            <Text style={styles.permissionButtonText}>
              Allow access and create sheet
            </Text>
          </TouchableOpacity>
        </BottomSheetView>
      </BottomSheetModal>

      <LoadingOverlay
        visible={isCreating}
        message="Creating your expense sheet, please wait..."
      />
    </>
  );
}

const styles = StyleSheet.create({
  createButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginHorizontal: 20,
    marginBottom: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 8,
    backgroundColor: GLOBAL_STYLES.colors.primary,
  },
  createButtonText: {
    flex: 1,
  },
  createButtonTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: GLOBAL_STYLES.colors.white,
  },
  createButtonSubtitle: {
    marginTop: 2,
    fontSize: 13,
    color: GLOBAL_STYLES.colors.white,
  },
  handleIndicator: {
    backgroundColor: GLOBAL_STYLES.colors.dividerLight,
    width: 40,
  },
  sheetBackground: {
    backgroundColor: GLOBAL_STYLES.colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  sheetContent: {
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 36,
    backgroundColor: GLOBAL_STYLES.colors.white,
  },
  sheetHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sheetTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: GLOBAL_STYLES.colors.textDark,
  },
  permissionInfo: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    marginTop: 20,
  },
  permissionText: {
    flex: 1,
    fontSize: 15,
    lineHeight: 22,
    color: GLOBAL_STYLES.colors.textSecondary,
  },
  permissionButton: {
    alignItems: "center",
    marginTop: 24,
    paddingVertical: 14,
    borderRadius: 8,
    backgroundColor: GLOBAL_STYLES.colors.primary,
  },
  permissionButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: GLOBAL_STYLES.colors.white,
  },
});
