import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { useTaskForm } from "../../src/hooks/useTaskForm";
import { saveTask } from "../../src/services/tasks.services";
import AppButton from "../../src/components/AppButton";
import { colors, spacing, radius, fontSize } from "../../src/constants/theme";
import { Priority } from "../../src/types/task";

const PRIORITIES: Priority[] = ["baja", "media", "alta"];

export default function TaskFormScreen() {
  const router = useRouter();
  const { form, errors, loading, success, handleChange, handleSubmit } = useTaskForm();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <AppButton
        label="← Cancelar"
        onPress={() => router.back()}
        variant="secondary"
      />

      <Text style={styles.title}>Nueva tarea</Text>

      {success && (
        <View style={styles.successBanner}>
          <Text style={styles.successText}>✓ Tarea guardada correctamente</Text>
        </View>
      )}

      <View style={styles.field}>
        <Text style={styles.label}>
          Título <Text style={styles.required}>*</Text>
        </Text>
        <TextInput
          style={[styles.input, errors.title && styles.inputError]}
          placeholder="Ej: Estudiar para el parcial..."
          placeholderTextColor={colors.textHint}
          value={form.title}
          onChangeText={(v) => handleChange("title", v)}
        />
        {errors.title && <Text style={styles.errorText}>{errors.title}</Text>}
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>
          Materia <Text style={styles.required}>*</Text>
        </Text>
        <TextInput
          style={[styles.input, errors.subject && styles.inputError]}
          placeholder="Ej: Algoritmos, Redes..."
          placeholderTextColor={colors.textHint}
          value={form.subject}
          onChangeText={(v) => handleChange("subject", v)}
        />
        {errors.subject && <Text style={styles.errorText}>{errors.subject}</Text>}
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>
          Fecha de vencimiento <Text style={styles.required}>*</Text>
        </Text>
        <TextInput
          style={[styles.input, errors.dueDate && styles.inputError]}
          placeholder="DD/MM/AAAA (Ej: 30/06/2025)"
          placeholderTextColor={colors.textHint}
          value={form.dueDate}
          onChangeText={(v) => handleChange("dueDate", v)}
          keyboardType="numeric"
        />
        {errors.dueDate && <Text style={styles.errorText}>{errors.dueDate}</Text>}
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Prioridad</Text>
        <View style={styles.chipRow}>
          {PRIORITIES.map((p) => (
            <TouchableOpacity
              key={p}
              style={[styles.chip, form.priority === p && styles.chipSelected]}
              onPress={() => handleChange("priority", p)}
            >
              <Text style={[styles.chipText, form.priority === p && styles.chipTextSelected]}>
                {p}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Descripción</Text>
        <TextInput
          style={[styles.input, styles.inputMultiline]}
          placeholder="Opcional..."
          placeholderTextColor={colors.textHint}
          value={form.description}
          onChangeText={(v) => handleChange("description", v)}
          multiline
          numberOfLines={4}
        />
      </View>

      <AppButton
        label="Guardar tarea"
        onPress={() => handleSubmit(saveTask)}
        loading={loading}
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
  title: {
    fontSize: fontSize.xl,
    fontWeight: "700",
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  successBanner: {
    backgroundColor: "#DCFCE7",
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 0.5,
    borderColor: "#86EFAC",
  },
  successText: {
    fontSize: fontSize.sm,
    color: colors.success,
    fontWeight: "500",
  },
  field: {
    gap: spacing.xs,
  },
  label: {
    fontSize: fontSize.sm,
    fontWeight: "500",
    color: colors.textSecondary,
  },
  required: {
    color: colors.priorityHigh,
  },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 0.5,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.md,
    fontSize: fontSize.md,
    color: colors.textPrimary,
  },
  inputMultiline: {
    height: 100,
    textAlignVertical: "top",
  },
  inputError: {
    borderColor: colors.priorityHigh,
  },
  errorText: {
    fontSize: fontSize.xs,
    color: colors.priorityHigh,
  },
  chipRow: {
    flexDirection: "row",
    gap: spacing.sm,
  },
  chip: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    borderWidth: 0.5,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  chipSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  chipText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    textTransform: "capitalize",
  },
  chipTextSelected: {
    color: colors.surface,
    fontWeight: "500",
  },
});