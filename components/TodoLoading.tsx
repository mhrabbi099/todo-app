import useTheme, { ColorScheme } from "@/hooks/useTheme";
import React from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

export default function TodoLoading() {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={colors.primary} />
      <Text style={styles.text}>Loading...</Text>
    </View>
  );
}

const createStyles = (colors: ColorScheme) => {
  return StyleSheet.create({
    container: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
    },
    text: {
      marginTop: 10,
      fontSize: 18,
      fontWeight: "500",
      color: colors.text,
    },
  });
};
