import { api } from "@/convex/_generated/api";
import useTheme, { ColorScheme } from "@/hooks/useTheme";
import { Ionicons } from "@expo/vector-icons";
import { useQuery } from "convex/react";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function Header() {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  const todos = useQuery(api.todos.getTodos);

  const completedCount = todos?.length
    ? todos.filter((todo) => todo?.isCompleted).length
    : 0;
  const totalCount = todos?.length ?? 0;
  const progressPercentage = Math.round(
    totalCount > 0 ? (completedCount / totalCount) * 100 : 0,
  );

  return (
    <View style={styles.container}>
      <View style={styles.titleContainer}>
        <LinearGradient
          colors={colors.gradients.primary}
          style={styles.iconContainer}
        >
          <Ionicons name="flash-outline" size={28} color="#fff" />
        </LinearGradient>

        <View style={styles.titleTextContainer}>
          <Text style={styles.title}>Today&apos;s Tasks</Text>
          <Text style={styles.subTitle}>
            {completedCount} of {totalCount} completed
          </Text>
        </View>
      </View>

      <View style={styles.progressContainer}>
        <View style={styles.progressBarContainer}>
          <View style={styles.progressBar}>
            <LinearGradient
              style={[styles.progressFill, { width: `${progressPercentage}%` }]}
              colors={colors.gradients.success}
            />
          </View>
          <Text style={styles.progressText}>{progressPercentage}%</Text>
        </View>
      </View>
    </View>
  );
}

const createStyles = (colors: ColorScheme) => {
  return StyleSheet.create({
    container: { paddingHorizontal: 24, paddingVertical: 32 },
    titleContainer: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: 20,
    },
    iconContainer: {
      width: 56,
      height: 56,
      borderRadius: 16,
      justifyContent: "center",
      alignItems: "center",
      marginRight: 16,
    },
    titleTextContainer: { flex: 1 },
    title: {
      fontSize: 32,
      fontWeight: "700",
      letterSpacing: -1,
      marginBlock: 4,
      color: colors.text,
    },
    subTitle: {
      fontSize: 17,
      fontWeight: "500",
      color: colors.textMuted,
    },
    progressContainer: {
      marginTop: 8,
    },
    progressBarContainer: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
    },
    progressBar: {
      flex: 1,
      height: 12,
      backgroundColor: colors.border,
      borderRadius: 6,
      overflow: "hidden",
    },
    progressFill: {
      height: "100%",
      borderRadius: 6,
    },
    progressText: {
      fontSize: 16,
      fontWeight: "700",
      minWidth: 40,
      textAlign: "right",
      color: colors.success,
    },
  });
};
