import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Task } from "../types/task";
import { colors, spacing, radius, fontSize } from "../constants/theme";

interface Props {
  task: Task;
  onPress: () => void;
}

export default function TaskCard({ task, onPress }: Props) {
  const priorityColor =
    task.priority === "alta" ? colors.priorityHigh :
    task.priority === "media" ? colors.priorityMedium :
    colors.priorityLow;

  const priorityBg =
    task.priority === "alta" ? "#FEE2E2" :
    task.priority === "media" ? "#FEF3C7" :
    "#DCFCE7";

  return (
    <TouchableOpacity onPress={onPress} style={styles.card}>
      <View style={[styles.priorityBar, { backgroundColor: priorityColor }]} />
      <View style={styles.content}>
        <View style={styles.header}>
          <Text
            style={[styles.title, task.status === "completada" && styles.titleDone]}
            numberOfLines={1}
          >
            {task.title}
          </Text>
          <View style={[styles.badge, { backgroundColor: priorityBg }]}>
            <Text style={[styles.badgeText, { color: priorityColor }]}>
              {task.priority}
            </Text>
          </View>
        </View>
        <View style={styles.footer}>
          <View style={styles.tag}>
            <Text style={styles.tagText}>{task.subject}</Text>
          </View>
          <Text style={styles.date}>{task.dueDate}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    flexDirection: "row",
    marginBottom: spacing.md,
    borderWidth: 0.5,
    borderColor: colors.border,
    overflow: "hidden",
  },
  priorityBar: {
    width: 4,
  },
  content: {
    flex: 1,
    padding: spacing.md,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: spacing.sm,
  },
  title: {
    fontSize: fontSize.md,
    fontWeight: "500",
    color: colors.textPrimary,
    flex: 1,
    marginRight: spacing.sm,
  },
  titleDone: {
    textDecorationLine: "line-through",
    color: colors.textHint,
  },
  badge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.full,
  },
  badgeText: {
    fontSize: fontSize.xs,
    fontWeight: "600",
    textTransform: "capitalize",
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  tag: {
    backgroundColor: "#EEF2FF",
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.full,
  },
  tagText: {
    fontSize: fontSize.xs,
    color: colors.secondary,
    fontWeight: "500",
  },
  date: {
    fontSize: fontSize.xs,
    color: colors.textHint,
  },
});