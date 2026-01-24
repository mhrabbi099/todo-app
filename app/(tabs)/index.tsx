import useTheme from "@/src/hooks/useTheme";
import React from "react";
import { StatusBar, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Home() {
  const { colors, barStyle, toggleTheme } = useTheme();

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <StatusBar barStyle={barStyle} />
      <SafeAreaView style={{ flex: 1 }}>
        <Text>Home</Text>
        <TouchableOpacity onPress={toggleTheme}>
          <Text style={{ color: colors.text }}>Toggle</Text>
        </TouchableOpacity>
      </SafeAreaView>
    </View>
  );
}
