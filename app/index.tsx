import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { useRouter, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { getTasks } from "../src/services/tasks.services";
import { colors, spacing, radius, fontSize } from "../src/constants/theme";

export default function HomeScreen() {
  const router = useRouter();
  const [pending, setPending] = useState(0);
  const [completed, setCompleted] = useState(0);

  useFocusEffect(
    useCallback(() => {
      loadCounts();
    }, [])
  );

  async function loadCounts() {
    const tasks = await getTasks();
    setPending(tasks.filter((t) => t.status === "pendiente").length);
    setCompleted(tasks.filter((t) => t.status === "completada").length);
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.appName}>StudyFlow</Text>
        <Text style={styles.appTagline}>Organizá tu estudio</Text>
      </View>

      <View style={styles.summaryRow}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryNumber}>{pending}</Text>
          <Text style={styles.summaryLabel}>Pendientes</Text>
        </View>
        <View style={styles.summaryCard}>
          <Text style={[styles.summaryNumber, { color: colors.priorityLow }]}>{completed}</Text>
          <Text style={styles.summaryLabel}>Completadas</Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.accessCard}
        onPress={() => router.push("/tasks")}
      >
        <View style={styles.accessLeft}>
          <Text style={styles.accessTitle}>Ver mis tareas</Text>
          <Text style={styles.accessSub}>Listado completo</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color={colors.primary} />
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.accessCard, styles.accessCardOutline]}
        onPress={() => router.push("/tasks/form")}
      >
        <View style={styles.accessLeft}>
          <Text style={[styles.accessTitle, { color: colors.textPrimary }]}>Nueva tarea</Text>
          <Text style={styles.accessSub}>Agregar al plan</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color={colors.textHint} />
      </TouchableOpacity>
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
  header: {
    backgroundColor: colors.primary,
    borderRadius: radius.lg,
    padding: spacing.xl,
  },
  appName: {
    fontSize: fontSize.xxl,
    fontWeight: "700",
    color: colors.surface,
    marginBottom: spacing.xs,
  },
  appTagline: {
    fontSize: fontSize.sm,
    color: "rgba(255,255,255,0.75)",
  },
  summaryRow: {
    flexDirection: "row",
    gap: spacing.md,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.lg,
    alignItems: "center",
    borderWidth: 0.5,
    borderColor: colors.border,
  },
  summaryNumber: {
    fontSize: fontSize.xxl,
    fontWeight: "700",
    color: colors.primary,
  },
  summaryLabel: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  accessCard: {
    backgroundColor: "#EFF6FF",
    borderRadius: radius.lg,
    padding: spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 0.5,
    borderColor: "#BFDBFE",
  },
  accessCardOutline: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
  },
  accessLeft: {
    flex: 1,
  },
  accessTitle: {
    fontSize: fontSize.md,
    fontWeight: "500",
    color: colors.primary,
    marginBottom: 2,
  },
  accessSub: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
  },
});