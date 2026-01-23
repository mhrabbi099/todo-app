import { api } from "@/convex/_generated/api";
import { Doc, Id } from "@/convex/_generated/dataModel";
import useTheme, { ColorScheme } from "@/hooks/useTheme";
import { Ionicons } from "@expo/vector-icons";
import { useMutation, useQuery } from "convex/react";
import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import EmptyState from "./EmptyState";
import TodoLoading from "./TodoLoading";

type ITodo = Doc<"todos">;

export default function TodoList() {
  const { colors } = useTheme();
  const [toggleLoading, setToggleLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [actionId, setActionId] = useState("");
  const todos = useQuery(api.todos.getTodos);
  const toggleTodo = useMutation(api.todos.toggleTodo);
  const deleteTodo = useMutation(api.todos.deleteTodo);

  const styles = createStyles(colors);
  const isLoading = todos === undefined;

  const handleDeleteTodo = async (id: Id<"todos">) => {
    setDeleteLoading(true);
    setActionId(id);

    try {
      Alert.alert("Delete Todo", "Are you sure you want to delete this todo?", [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          onPress: () => deleteTodo({ id }),
          style: "destructive",
        },
      ]);
      setDeleteLoading(false);
      setActionId("");
    } catch (error) {
      console.log("Failed to delete todo", error);
      Alert.alert("Error", "Failed to delete todo");
      setDeleteLoading(false);
      setActionId("");
    }
  };

  if (isLoading) {
    return <TodoLoading />;
  }

  const renderTodo = ({ item }: { item: ITodo }) => {
    const isActive = item.isCompleted;

    const handleToggleTodo = async (id: Id<"todos">) => {
      setToggleLoading(true);
      setActionId(id);

      try {
        await toggleTodo({ id });
        setToggleLoading(false);
        setActionId("");
      } catch (error) {
        console.log("Failed to toggle todo", error);
        Alert.alert("Error", "Failed to toggle todo");
        setToggleLoading(false);
        setActionId("");
      }
    };

    return (
      <View style={styles.todoItemWrapper}>
        <LinearGradient
          colors={colors.gradients.surface}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.todoItem}
        >
          <TouchableOpacity
            activeOpacity={0.7}
            style={styles.checkbox}
            onPress={() => handleToggleTodo(item._id)}
            disabled={toggleLoading}
          >
            <LinearGradient
              colors={
                isActive ? colors.gradients.success : colors.gradients.muted
              }
              style={[
                styles.checkboxInner,
                {
                  borderColor: isActive ? "transparent" : colors.border,
                },
              ]}
            >
              {toggleLoading && actionId === item._id ? (
                <ActivityIndicator size={18} color="#fff" />
              ) : (
                isActive && <Ionicons name="checkmark" size={18} color="#fff" />
              )}
            </LinearGradient>
          </TouchableOpacity>
          <View>
            <Text
              style={[
                styles.todoText,
                isActive && {
                  textDecorationLine: "line-through",
                  color: colors.textMuted,
                  opacity: 0.7,
                },
              ]}
            >
              {item.text}
            </Text>

            <View style={styles.todoActions}>
              <TouchableOpacity activeOpacity={0.8}>
                <LinearGradient
                  colors={colors.gradients.warning}
                  style={styles.actionButton}
                >
                  <Ionicons size={16} name="pencil" color="#fff" />
                </LinearGradient>
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => handleDeleteTodo(item._id)}
              >
                <LinearGradient
                  colors={colors.gradients.danger}
                  style={styles.actionButton}
                >
                  {deleteLoading && actionId === item._id ? (
                    <ActivityIndicator size={24} color="#fff" />
                  ) : (
                    <Ionicons size={16} name="trash" color="#fff" />
                  )}
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        </LinearGradient>
      </View>
    );
  };

  return (
    <FlatList
      data={todos}
      renderItem={renderTodo}
      keyExtractor={(item) => item._id}
      style={styles.todoListContent}
      showsVerticalScrollIndicator={false}
      ListEmptyComponent={<EmptyState />}
    />
  );
}

const createStyles = (colors: ColorScheme) => {
  return StyleSheet.create({
    todoListContent: {
      paddingHorizontal: 24,
      paddingBottom: 100,
    },
    todoItemWrapper: {
      marginVertical: 12,
    },
    todoItem: {
      flexDirection: "row",
      alignItems: "flex-start",
      padding: 20,
      borderRadius: 20,
      //  iOS Shadow
      shadowColor: "#000",
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      //  Android Shadow
      elevation: 8,
    },
    checkbox: {
      marginRight: 16,
      marginTop: 2,
    },
    checkboxInner: {
      width: 32,
      height: 32,
      borderRadius: 16,
      borderWidth: 2,
      justifyContent: "center",
      alignItems: "center",
    },
    todoText: {
      fontSize: 17,
      lineHeight: 24,
      fontWeight: "500",
      marginBottom: 16,
      color: colors.text,
    },
    todoActions: {
      flexDirection: "row",
      gap: 10,
    },
    actionButton: {
      width: 40,
      height: 40,
      borderRadius: 30,
      justifyContent: "center",
      alignItems: "center",
    },
  });
};
