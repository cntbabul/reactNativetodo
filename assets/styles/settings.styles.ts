import { ColorScheme } from "@/hooks/useTheme";
import { StyleSheet } from "react-native";

export const createSettingsStyles = (colors: ColorScheme) => {
    const styles = StyleSheet.create({
        container: {
            flex: 1,
        },
        safeArea: {
            flex: 1,
        },
        header: {
            paddingHorizontal: 20,
            paddingVertical: 20,
            paddingBottom: 16,
        },
        titleContainer: {
            flexDirection: "row",
            alignItems: "center",
        },
        iconContainer: {
            width: 48,
            height: 48,
            borderRadius: 14,
            justifyContent: "center",
            alignItems: "center",
            marginRight: 12,
        },
        title: {
            fontSize: 28,
            fontWeight: "700",
            letterSpacing: -0.5,
            color: colors.text,
        },
        scrollView: {
            flex: 1,
        },
        content: {
            paddingHorizontal: 20,
            gap: 16,
            paddingBottom: 120,
        },
        section: {
            borderRadius: 16,
            padding: 20,
            shadowColor: "#000",
            shadowOffset: {
                width: 0,
                height: 2,
            },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 4,
        },
        sectionTitle: {
            fontSize: 18,
            fontWeight: "700",
            marginBottom: 16,
            letterSpacing: -0.5,
            color: colors.text,
        },
        sectionTitleDanger: {
            fontSize: 18,
            fontWeight: "700",
            marginBottom: 16,
            letterSpacing: -0.5,
            color: colors.danger,
        },
        statsContainer: {
            gap: 12,
        },
        statCard: {
            flexDirection: "row",
            alignItems: "center",
            padding: 16,
            borderRadius: 12,
            borderLeftWidth: 4,
        },
        statIconContainer: {
            marginRight: 12,
        },
        statIcon: {
            width: 36,
            height: 36,
            borderRadius: 18,
            justifyContent: "center",
            alignItems: "center",
        },
        statNumber: {
            fontSize: 24,
            fontWeight: "800",
            letterSpacing: -0.5,
            color: colors.text,
        },
        statLabel: {
            fontSize: 13,
            fontWeight: "600",
            marginTop: 2,
            color: colors.textMuted,
        },
        settingItem: {
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            paddingVertical: 16,
            borderBottomWidth: 1,
            borderBottomColor: colors.border,
        },
        settingLeft: {
            flexDirection: "row",
            alignItems: "center",
            flex: 1,
        },
        settingIcon: {
            width: 32,
            height: 32,
            borderRadius: 8,
            justifyContent: "center",
            alignItems: "center",
            marginRight: 12,
        },
        settingText: {
            fontSize: 16,
            fontWeight: "600",
            color: colors.text,
        },
        actionButton: {
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            paddingVertical: 16,
            borderBottomWidth: 1,
            borderBottomColor: colors.border,
        },
        actionLeft: {
            flexDirection: "row",
            alignItems: "center",
            flex: 1,
        },
        actionIcon: {
            width: 32,
            height: 32,
            borderRadius: 8,
            justifyContent: "center",
            alignItems: "center",
            marginRight: 12,
        },
        actionText: {
            fontSize: 16,
            fontWeight: "600",
            color: colors.text,
        },
        actionTextDanger: {
            fontSize: 16,
            fontWeight: "600",
            color: colors.danger,
        },
    });

    return styles;
};