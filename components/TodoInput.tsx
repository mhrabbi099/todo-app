import { api } from "@/convex/_generated/api";
import useTheme, { ColorScheme } from "@/hooks/useTheme";
import { Ionicons } from "@expo/vector-icons";
import { useMutation } from "convex/react";
import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function TodoInput() {
  const { colors } = useTheme();
  const styles = createStyles(colors);
  const [newTodo, setNewTodo] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const addTodo = useMutation(api.todos.addTodo);

  const handleAddTodo = async () => {
    const text = newTodo.trim();

    if (text) {
      setIsLoading(true);

      try {
        await addTodo({ text });
        setNewTodo("");
        setIsLoading(false);
      } catch (error) {
        console.log("Error adding a todo", error);
        Alert.alert("Error", "Failed to add todo");
        setIsLoading(false);
      }
    }
  };

  return (
    <View style={styles.inputSection}>
      <View style={styles.inputWrapper}>
        <TextInput
          style={styles.input}
          placeholder="What needs to be done?"
          placeholderTextColor={colors.textMuted}
          value={newTodo}
          onChangeText={setNewTodo}
          onSubmitEditing={handleAddTodo}
        />

        <TouchableOpacity
          onPress={handleAddTodo}
          activeOpacity={0.8}
          disabled={!newTodo.trim() || isLoading}
        >
          <LinearGradient
            colors={
              newTodo.trim() ? colors.gradients.primary : colors.gradients.muted
            }
            style={[
              styles.addButton,
              !newTodo.trim() && styles.addButtonDisabled,
            ]}
          >
            {isLoading ? (
              <ActivityIndicator size={24} color="#fff" />
            ) : (
              <Ionicons name="add" size={24} color="#fff" />
            )}
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const createStyles = (colors: ColorScheme) => {
  return StyleSheet.create({
    inputSection: {
      paddingHorizontal: 24,
      paddingBottom: 12,
    },
    inputWrapper: {
      flexDirection: "row",
      alignItems: "center",
      gap: 16,
    },
    input: {
      flex: 1,
      maxHeight: 120,
      borderWidth: 2,
      borderRadius: 20,
      paddingHorizontal: 20,
      paddingVertical: 16,
      fontSize: 17,
      fontWeight: "500",
      color: colors.text,
      backgroundColor: colors.backgrounds.input,
      borderColor: colors.border,
    },
    addButton: {
      width: 56,
      height: 56,
      borderRadius: 50,
      justifyContent: "center",
      alignItems: "center",
    },
    addButtonDisabled: {
      opacity: 0.5,
    },
  });
};

/*
    inputFocused: {
      borderColor: colors.primary,
    },
    addButtonDisabled: {
      opacity: 0.5,
    },
*/
