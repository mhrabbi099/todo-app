import useTheme from "@/src/hooks/useTheme";
import { scale } from "@/src/utils/scale";
import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import React from "react";

export default function TabLayout() {
  const { colors } = useTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.text,
        tabBarStyle: {
          backgroundColor: colors.card,
          paddingTop: scale(12),
          paddingBottom: scale(12),
          borderColor: colors.border,
          height: scale(80),
        },
        tabBarLabelStyle: {
          fontSize: scale(14),
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <Ionicons name="home" color={color} size={scale(24)} />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: "Settings",
          tabBarIcon: ({ color }) => (
            <Ionicons name="settings" color={color} size={scale(24)} />
          ),
        }}
      />
    </Tabs>
  );
}
