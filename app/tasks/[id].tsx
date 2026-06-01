import { View, Text, StyleSheet, ScrollView, ActivityIndicator } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Task } from "../../src/types/task";
import { getTaskById, updateTaskStatus, deleteTask } from "../../src/services/tasks.services";
import AppButton from "../../src/components/AppButton";
import EmptyState from "../../src/components/EmptyState";
import { colors, spacing, radius, fontSize } from "../../src/constants/theme";

export default function TaskDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    loadTask();
  }, [id]);

  async function loadTask() {
    try {
      setLoading(true);
      const data = await getTaskById(id);
      if (!data) setError(true);
      else setTask(data);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  async function handleComplete() {
    if (!task) return;
    setActionLoading(true);
    await updateTaskStatus(task.id, "completada");
    setTask((prev) => prev ? { ...prev, status: "completada" } : prev);
    setActionLoading(false);
  }

  async function handleDelete() {
    if (!task) return;
    setActionLoading(true);
    await deleteTask(task.id);
    setActionLoading(false);
    router.replace("/tasks");
  }

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (error || !task) {
    return <EmptyState type="error" message="No se encontró la tarea." />;
  }

  const priorityColor =
    task.priority === "alta" ? colors.priorityHigh :
    task.priority === "media" ? colors.priorityMedium :
    colors.priorityLow;

  const priorityBg =
    task.priority === "alta" ? "#FEE2E2" :
    task.priority === "media" ? "#FEF3C7" :
    "#DCFCE7";

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <AppButton
        label="← Volver"
        onPress={() => router.back()}
        variant="secondary"
      />

      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.taskTitle}>{task.title}</Text>
          <View style={[styles.badge, { backgroundColor: priorityBg }]}>
            <Text style={[styles.badgeText, { color: priorityColor }]}>
              {task.priority}
            </Text>
          </View>
        </View>

        <View style={styles.tag}>
          <Text style={styles.tagText}>{task.subject}</Text>
        </View>

        <View style={styles.divider} />

        <Text style={styles.sectionLabel}>DESCRIPCIÓN</Text>
        <Text style={styles.description}>
          {task.description || "Sin descripción."}
        </Text>

        <View style={styles.infoRow}>
          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>VENCIMIENTO</Text>
            <Text style={styles.infoValue}>{task.dueDate}</Text>
          </View>
          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>ESTADO</Text>
            <Text style={[
              styles.infoValue,
              { color: task.status === "completada" ? colors.priorityLow : colors.priorityMedium }
            ]}>
              {task.status}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.divider} />
      <Text style={styles.sectionLabel}>ACCIONES</Text>

      {task.status !== "completada" && (
        <AppButton
          label="Marcar como completada"
          onPress={handleComplete}
          variant="primary"
          loading={actionLoading}
        />
      )}

      {task.status === "completada" && (
        <View style={styles.completedBanner}>
          <Text style={styles.completedText}>✓ Tarea completada</Text>
        </View>
      )}

      <View style={{ height: spacing.md }} />

      <AppButton
        label="Eliminar tarea"
        onPress={handleDelete}
        variant="danger"
        loading={actionLoading}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
    paddingTop: spacing.xxl + spacing.lg,
    gap: spacing.md,
  },
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.background,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 0.5,
    borderColor: colors.border,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: spacing.sm,
  },
  taskTitle: {
    fontSize: fontSize.lg,
    fontWeight: "600",
    color: colors.textPrimary,
    flex: 1,
    marginRight: spacing.sm,
  },
  badge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radius.full,
  },
  badgeText: {
    fontSize: fontSize.xs,
    fontWeight: "600",
    textTransform: "capitalize",
  },
  tag: {
    backgroundColor: "#EEF2FF",
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radius.full,
    alignSelf: "flex-start",
    marginBottom: spacing.md,
  },
  tagText: {
    fontSize: fontSize.xs,
    color: colors.secondary,
    fontWeight: "500",
  },
  divider: {
    height: 0.5,
    backgroundColor: colors.border,
    marginVertical: spacing.md,
  },
  sectionLabel: {
    fontSize: fontSize.xs,
    color: colors.textHint,
    marginBottom: spacing.sm,
    letterSpacing: 0.5,
  },
  description: {
    fontSize: fontSize.md,
    color: colors.textSecondary,
    lineHeight: 22,
  },
  infoRow: {
    flexDirection: "row",
    gap: spacing.md,
    marginTop: spacing.md,
  },
  infoCard: {
    flex: 1,
    backgroundColor: colors.background,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  infoLabel: {
    fontSize: fontSize.xs,
    color: colors.textHint,
    marginBottom: spacing.xs,
  },
  infoValue: {
    fontSize: fontSize.sm,
    color: colors.textPrimary,
    fontWeight: "500",
    textTransform: "capitalize",
  },
  completedBanner: {
    backgroundColor: "#DCFCE7",
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 0.5,
    borderColor: "#86EFAC",
    alignItems: "center",
  },
  completedText: {
    fontSize: fontSize.sm,
    color: colors.success,
    fontWeight: "500",
  },
});