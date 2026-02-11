import { ColorScheme } from "@/hooks/useTheme";
import { StyleSheet } from "react-native";

export const createHomeStyles = (colors: ColorScheme) => {
    const styles = StyleSheet.create({
        container: {
            flex: 1,
        },
        safeArea: {
            flex: 1,
        },
        loadingContainer: {
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
        },
        loadingText: {
            marginTop: 20,
            fontSize: 18,
            fontWeight: "500",
            color: colors.text,
        },
        header: {
            paddingHorizontal: 20,
            paddingVertical: 20,
            paddingBottom: 16,
        },
        titleContainer: {
            flexDirection: "row",
            alignItems: "center",
            marginBottom: 16,
        },
        iconContainer: {
            width: 48,
            height: 48,
            borderRadius: 14,
            justifyContent: "center",
            alignItems: "center",
            marginRight: 12,
        },
        titleTextContainer: {
            flex: 1,
        },
        title: {
            fontSize: 28,
            fontWeight: "700",
            letterSpacing: -0.5,
            marginBottom: 2,
            color: colors.text,
        },
        subtitle: {
            fontSize: 15,
            fontWeight: "500",
            color: colors.textMuted,
        },
        progressContainer: {
            marginTop: 4,
        },
        progressBarContainer: {
            flexDirection: "row",
            alignItems: "center",
            gap: 12,
        },
        progressBar: {
            flex: 1,
            height: 8,
            borderRadius: 4,
            overflow: "hidden",
            backgroundColor: colors.border,
        },
        progressFill: {
            height: "100%",
            borderRadius: 4,
        },
        progressText: {
            fontSize: 14,
            fontWeight: "700",
            minWidth: 36,
            textAlign: "right",
            color: colors.success,
        },
        inputSection: {
            paddingHorizontal: 20,
            paddingBottom: 8,
        },
        inputWrapper: {
            flexDirection: "row",
            alignItems: "flex-end",
            gap: 12,
        },
        input: {
            flex: 1,
            borderWidth: 1.5,
            borderRadius: 16,
            paddingHorizontal: 16,
            paddingVertical: 12,
            fontSize: 16,
            maxHeight: 100,
            fontWeight: "500",
            backgroundColor: colors.backgrounds.input,
            borderColor: colors.border,
            color: colors.text,
        },
        inputFocused: {
            borderColor: colors.primary,
        },
        addButton: {
            width: 48,
            height: 48,
            borderRadius: 24,
            justifyContent: "center",
            alignItems: "center",
        },
        addButtonDisabled: {
            opacity: 0.5,
        },
        todoList: {
            flex: 1,
        },
        todoListContent: {
            paddingHorizontal: 20,
            paddingBottom: 120,
        },
        emptyListContainer: {
            flexGrow: 1,
            justifyContent: "center",
        },
        todoItemWrapper: {
            marginVertical: 8,
        },
        todoItem: {
            flexDirection: "row",
            alignItems: "flex-start",
            padding: 16,
            borderRadius: 16,
            shadowColor: "#000",
            shadowOffset: {
                width: 0,
                height: 2,
            },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 4,
        },
        checkbox: {
            marginRight: 12,
            marginTop: 0,
        },
        checkboxInner: {
            width: 24,
            height: 24,
            borderRadius: 12,
            borderWidth: 1.5,
            justifyContent: "center",
            alignItems: "center",
        },
        todoTextContainer: {
            flex: 1,
        },
        todoText: {
            fontSize: 16,
            lineHeight: 22,
            fontWeight: "500",
            marginBottom: 12,
            color: colors.text,
        },
        todoActions: {
            flexDirection: "row",
            gap: 8,
        },
        actionButton: {
            width: 36,
            height: 36,
            borderRadius: 18,
            justifyContent: "center",
            alignItems: "center",
        },
        editContainer: {
            flex: 1,
        },
        editInput: {
            borderWidth: 1.5,
            borderRadius: 12,
            paddingHorizontal: 12,
            paddingVertical: 8,
            fontSize: 16,
            fontWeight: "500",
            marginBottom: 12,
            backgroundColor: colors.backgrounds.editInput,
            borderColor: colors.primary,
            color: colors.text,
        },
        editButtons: {
            flexDirection: "row",
            gap: 8,
        },
        editButton: {
            flexDirection: "row",
            alignItems: "center",
            gap: 6,
            paddingHorizontal: 12,
            paddingVertical: 8,
            borderRadius: 10,
        },
        editButtonText: {
            color: "#ffffff",
            fontSize: 13,
            fontWeight: "600",
        },
        emptyContainer: {
            alignItems: "center",
            justifyContent: "center",
            paddingVertical: 60,
        },
        emptyIconContainer: {
            width: 100,
            height: 100,
            borderRadius: 50,
            justifyContent: "center",
            alignItems: "center",
            marginBottom: 16,
        },
        emptyText: {
            fontSize: 20,
            fontWeight: "700",
            marginBottom: 4,
            color: colors.text,
        },
        emptySubtext: {
            fontSize: 15,
            textAlign: "center",
            paddingHorizontal: 32,
            lineHeight: 20,
            color: colors.textMuted,
        },
        tabContainer: {
            flexDirection: 'row',
            justifyContent: 'space-around',
            paddingVertical: 8,
            borderBottomWidth: 1,
            borderBottomColor: colors.border,
            backgroundColor: 'transparent',
            marginBottom: 8,
        },
        tabButton: {
            paddingVertical: 6,
            paddingHorizontal: 12,
            borderRadius: 16,
        },
        tabButtonActive: {
            backgroundColor: colors.primary,
        },
        tabText: {
            fontSize: 14,
            fontWeight: '600',
            color: colors.textMuted,
        },
        tabTextActive: {
            color: 'white',
        },
        pageContainer: {
            flex: 1,
        },
    });

    return styles;
};