import { View, Text, StyleSheet } from "react-native";
import { colors, spacing, fontSize } from "../constants/theme";

interface Props {
  type: "empty" | "error";
  message?: string;
}

export default function EmptyState({ type, message }: Props) {
  const icon = type === "error" ? "✕" : "📭";
  const defaultMessage =
    type === "error" ? "Ocurrió un error al cargar los datos." : "No hay tareas todavía.";

  return (
    <View style={styles.container}>
      <Text style={styles.icon}>{icon}</Text>
      <Text style={styles.message}>{message || defaultMessage}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.xxl,
  },
  icon: {
    fontSize: 40,
    marginBottom: spacing.lg,
  },
  message: {
    fontSize: fontSize.md,
    color: colors.textSecondary,
    textAlign: "center",
    lineHeight: 22,
  },
});