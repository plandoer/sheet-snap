import { GLOBAL_STYLES } from "@/constants/global-styles";
import { useGroupContext } from "@/context/GroupContext";
import { Group } from "@/models/group";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import GroupEditModal from "./GroupEditModal";
import GroupsModal from "./GroupsModal";

export default function GroupPicker() {
  const { currentGroup, isPending } = useGroupContext();

  const [selectedGroup, setSelectedGroup] = useState<Group | null>(null);
  const [showGroupsModal, setShowGroupsModal] = useState(false);
  const [showGroupEditModal, setShowGroupEditModal] = useState(false);

  function handleEditGroup(group: Group) {
    setSelectedGroup(group);
    setShowGroupsModal(false);
    setShowGroupEditModal(true);
  }

  return (
    <>
      {/* Current Group Button */}
      <TouchableOpacity
        activeOpacity={0.7}
        style={styles.container}
        onPress={() => setShowGroupsModal(true)}
      >
        {isPending && <View style={styles.skeleton} />}
        {!isPending && (
          <Text style={styles.label}>{currentGroup?.name ?? "No Group"}</Text>
        )}
        <Ionicons
          name="chevron-down"
          size={28}
          color={GLOBAL_STYLES.colors.textMedium}
        />
      </TouchableOpacity>

      {/* Groups Modal */}
      <GroupsModal
        visible={showGroupsModal}
        onClose={() => setShowGroupsModal(false)}
        onEdit={handleEditGroup}
      />

      {/* Group Edit Modal */}
      {selectedGroup && (
        <GroupEditModal
          group={selectedGroup}
          visible={showGroupEditModal}
          onClose={() => setShowGroupEditModal(false)}
        />
      )}
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    marginLeft: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  label: {
    color: GLOBAL_STYLES.colors.textStrong,
    fontSize: 18,
  },
  skeleton: {
    width: 96,
    height: 14,
    borderRadius: 999,
    backgroundColor: GLOBAL_STYLES.colors.neutralBackground,
  },
});
