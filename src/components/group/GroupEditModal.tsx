import { DEFAULT_CURRENCY } from "@/constants/currencies";
import { GLOBAL_STYLES } from "@/constants/global-styles";
import { useGroupContext } from "@/context/GroupContext";
import { useUser } from "@/context/UserContext";
import {
  useDeleteGroup,
  useRemoveGroupMember,
  useUpdateGroup,
  useUpdateGroupAndExpenseCurrencies,
} from "@/hooks/useGroup";
import { Group } from "@/models/group";
import { User } from "@/models/user";
import { getErrorInfo } from "@/utils/errorUtils";
import { buildInvitationLink } from "@/utils/groupUtils";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import IconButton from "../IconButton";
import LoadingOverlay from "../LoadingOverlay";
import { FormInput } from "../expenseForm/FormInput";
import CurrencySelector from "./CurrencySelector";
import GroupMemberCard from "./GroupMemberCard";

interface Props {
  group: Group;
  visible: boolean;
  onClose: () => void;
}

export default function GroupEditModal({ group, visible, onClose }: Props) {
  const [groupName, setGroupName] = useState("");
  const [defaultCurrency, setDefaultCurrency] = useState(DEFAULT_CURRENCY);
  const [members, setMembers] = useState<User[]>([]);

  const { user } = useUser();
  const { currentGroup, initCurrentGroup, updateAndPersistCurrentGroup } =
    useGroupContext();

  const { mutateAsync: updateGroupAsync, isPending: isSavingGroup } =
    useUpdateGroup();

  const {
    mutateAsync: updateGroupAndExpenseCurrenciesAsync,
    isPending: isSavingCurrency,
  } = useUpdateGroupAndExpenseCurrencies();

  const isSaving = isSavingGroup || isSavingCurrency;

  const { mutateAsync: deleteGroupAsync } = useDeleteGroup();

  const { mutateAsync: removeMemberAsync, isPending: isRemovingMember } =
    useRemoveGroupMember();

  const isOwner = user?.id === group.owner.id;
  const currencyChanged = defaultCurrency !== group.defaultCurrency;

  async function handleSave() {
    try {
      if (currencyChanged) {
        await updateGroupAndExpenseCurrenciesAsync({
          id: group.id,
          name: groupName,
          defaultCurrency,
        });
      } else {
        await updateGroupAsync({
          id: group.id,
          name: groupName,
          defaultCurrency,
        });
      }

      updateCurrentGroupIfCurrent();

      onClose();
    } catch (error) {
      const errorInfo = getErrorInfo(error);
      Alert.alert(errorInfo.title, errorInfo.message);
    }
  }

  function updateCurrentGroupIfCurrent() {
    if (group.id === currentGroup?.id) {
      updateAndPersistCurrentGroup({
        ...group,
        name: groupName,
        defaultCurrency,
      });
    }
  }

  async function handleDeleteGroup() {
    try {
      await deleteGroupAsync(group.id);
      if (group.id === currentGroup?.id) {
        initCurrentGroup();
      }
      onClose();
    } catch (error) {
      const errorInfo = getErrorInfo(error);
      Alert.alert(errorInfo.title, errorInfo.message);
    }
  }

  function showDeleteGroupConfirmation() {
    Alert.alert(
      "Delete Expense Group",
      "Are you sure you want to delete this expense group? This action cannot be undone.",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          onPress: () => void handleDeleteGroup(),
          style: "destructive",
        },
      ],
      { cancelable: true },
    );
  }

  async function handleRemoveMember(id: string) {
    try {
      await removeMemberAsync({ groupId: group.id, userId: id });
      setMembers((current) => current.filter((member) => member.id !== id));
    } catch (error) {
      const errorInfo = getErrorInfo(error);
      Alert.alert(errorInfo.title, errorInfo.message);
    }
  }

  function showRemoveMemberConfirmation(member: User) {
    Alert.alert(
      "Remove Member",
      `Are you sure you want to remove ${member.name} from this group?`,
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Remove",
          onPress: () => void handleRemoveMember(member.id),
          style: "destructive",
        },
      ],
      { cancelable: true },
    );
  }

  async function handleShareInvitationLink() {
    if (!group.invitationToken) return;

    const invitationLink = buildInvitationLink(
      group.name,
      group.invitationToken,
    );

    try {
      await Share.share({
        message: `Join my expense group "${group.name}" on Sheet Snap: ${invitationLink}`,
      });
    } catch (error) {
      const errorInfo = getErrorInfo(error);
      Alert.alert(errorInfo.title, errorInfo.message);
    }
  }

  function handleClose() {
    setGroupName(group.name);
    setDefaultCurrency(group.defaultCurrency ?? DEFAULT_CURRENCY);
    setMembers(group.members);
    onClose();
  }

  useEffect(() => {
    if (!visible) return;

    setGroupName(group.name);
    setDefaultCurrency(group.defaultCurrency ?? DEFAULT_CURRENCY);
    setMembers(group.members);
  }, [visible, group]);

  return (
    <Modal animationType="slide" visible={visible} onRequestClose={handleClose}>
      <SafeAreaView style={styles.container}>
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>
              {isOwner ? "Edit Expense Group" : "Expense Group"}
            </Text>
            <View style={styles.headerButtons}>
              {isOwner && (
                <IconButton
                  name="trash"
                  color="danger"
                  onPress={showDeleteGroupConfirmation}
                />
              )}
              <IconButton name="close" color="black" onPress={handleClose} />
            </View>
          </View>

          <ScrollView
            style={styles.flex}
            contentContainerStyle={styles.content}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {/* Group Name Field */}
            <FormInput
              label="Group Name"
              placeholder="e.g. Family"
              value={groupName}
              disabled={!isOwner}
              setValue={setGroupName}
              maxLength={50}
            />

            {/* Owner */}
            <Text style={styles.sectionLabel}>Owner</Text>
            <GroupMemberCard member={group.owner} />

            {/* Default Currency Selector */}
            <View style={styles.currencySelectorContainer}>
              <CurrencySelector
                value={defaultCurrency}
                onChange={setDefaultCurrency}
                disabled={!isOwner}
                backgroundColor={GLOBAL_STYLES.colors.backgroundColor}
                fieldContainerStyle={
                  currencyChanged && styles.currencySelectorFieldWithNotice
                }
                labelStyle={styles.currencySelectorLabel}
                selectButtonStyle={styles.currencySelectorButton}
                selectedCodeStyle={styles.currencySelectorValue}
              />
              {currencyChanged && (
                <View style={styles.currencyChangedNotice}>
                  <Ionicons
                    name="information-circle"
                    size={20}
                    color={GLOBAL_STYLES.colors.accentBlue}
                  />
                  <Text style={styles.currencyChangedNoticeText}>
                    This changes the currency for all group expenses.
                  </Text>
                </View>
              )}
            </View>

            {/* Members List */}
            <Text style={styles.membersSectionLabel}>Members</Text>
            {members.length === 0 ? (
              <View style={styles.emptyMembers}>
                <Ionicons
                  name="people-outline"
                  size={28}
                  color={GLOBAL_STYLES.colors.textMedium}
                />
                <Text style={styles.emptyMembersTitle}>No members yet</Text>
                <Text style={styles.emptyMembersSubtitle}>
                  Invite people to split expenses with this group.
                </Text>
              </View>
            ) : (
              <View style={styles.membersList}>
                {members.map((member) => (
                  <GroupMemberCard
                    key={member.id}
                    member={member}
                    handleRemoveMember={
                      isOwner
                        ? () => showRemoveMemberConfirmation(member)
                        : undefined
                    }
                  />
                ))}
              </View>
            )}
          </ScrollView>

          {isOwner && (
            <View style={styles.footer}>
              {/* Invite Others Button */}
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Invite others"
                disabled={!group.invitationToken}
                onPress={handleShareInvitationLink}
                style={({ pressed }) => [
                  styles.inviteButton,
                  pressed && styles.inviteButtonPressed,
                  !group.invitationToken && styles.inviteButtonDisabled,
                ]}
              >
                <Ionicons
                  name="share-outline"
                  size={20}
                  color={GLOBAL_STYLES.colors.primary}
                />
                <Text style={styles.inviteButtonText}>Invite Others</Text>
              </Pressable>

              {/* Save Button */}
              <TouchableOpacity
                activeOpacity={0.85}
                style={styles.saveButton}
                accessibilityRole="button"
                accessibilityLabel="Save expense group"
                disabled={isSaving}
                onPress={handleSave}
              >
                <Text style={styles.saveButtonText}>Save</Text>
              </TouchableOpacity>
            </View>
          )}
        </KeyboardAvoidingView>
      </SafeAreaView>
      <LoadingOverlay visible={isSaving || isRemovingMember} />
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: GLOBAL_STYLES.colors.screenBackground,
  },
  flex: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: GLOBAL_STYLES.colors.textDark,
  },
  headerButtons: {
    flexDirection: "row",
    gap: 1,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 24,
  },
  sectionLabel: {
    fontSize: 16,
    fontWeight: "500",
    color: GLOBAL_STYLES.colors.textPrimary,
    marginBottom: 8,
  },
  currencySelectorContainer: {
    marginTop: 20,
  },
  currencySelectorFieldWithNotice: {
    marginBottom: 0,
  },
  currencySelectorLabel: {
    fontSize: 16,
    fontWeight: "500",
    color: GLOBAL_STYLES.colors.textPrimary,
    letterSpacing: 0,
  },
  currencySelectorButton: {
    minHeight: 48,
    borderRadius: 8,
    borderColor: GLOBAL_STYLES.colors.borderColor,
    paddingHorizontal: 16,
  },
  currencySelectorValue: {
    fontSize: 16,
    fontWeight: "400",
    color: GLOBAL_STYLES.colors.textPrimary,
  },
  currencyChangedNotice: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: GLOBAL_STYLES.colors.surfaceMuted,
    borderWidth: 1,
    borderColor: GLOBAL_STYLES.colors.neutralBorder,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginTop: 6,
  },
  currencyChangedNoticeText: {
    flex: 1,
    marginLeft: 8,
    fontSize: 13,
    lineHeight: 18,
    color: GLOBAL_STYLES.colors.textSubtle,
  },
  membersSectionLabel: {
    fontSize: 16,
    fontWeight: "500",
    color: GLOBAL_STYLES.colors.textPrimary,
    marginTop: 24,
    marginBottom: 8,
  },
  inviteButton: {
    minHeight: 50,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderWidth: 1,
    borderColor: GLOBAL_STYLES.colors.primary,
    borderRadius: 12,
    marginBottom: 10,
  },
  inviteButtonPressed: {
    opacity: 0.6,
  },
  inviteButtonDisabled: {
    borderColor: GLOBAL_STYLES.colors.disabledButton,
    opacity: 0.6,
  },
  inviteButtonText: {
    color: GLOBAL_STYLES.colors.primary,
    fontSize: 16,
    fontWeight: "600",
  },
  membersList: {
    gap: 10,
  },
  emptyMembers: {
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    paddingVertical: 28,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: GLOBAL_STYLES.colors.divider,
    backgroundColor: GLOBAL_STYLES.colors.neutralBackground,
  },
  emptyMembersTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: GLOBAL_STYLES.colors.textPrimary,
    marginTop: 6,
  },
  emptyMembersSubtitle: {
    fontSize: 13,
    color: GLOBAL_STYLES.colors.textSecondary,
    textAlign: "center",
  },

  footer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  saveButton: {
    backgroundColor: GLOBAL_STYLES.colors.primary,
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  saveButtonText: {
    color: GLOBAL_STYLES.colors.white,
    fontSize: 16,
    fontWeight: "700",
  },
});
