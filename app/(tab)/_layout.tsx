import useTheme from "@/hooks/useTheme";
import { Ionicons } from "@expo/vector-icons";
import { Tabs } from 'expo-router';
import { useSafeAreaInsets } from "react-native-safe-area-context";

const TabsLayout = () => {
    const { colors } = useTheme();
    const insets = useSafeAreaInsets();

    return (
        <Tabs screenOptions={{
            tabBarActiveTintColor: colors.primary,
            tabBarInactiveTintColor: colors.textMuted,
            tabBarStyle: {
                backgroundColor: colors.bg,
                borderTopWidth: 1,
                borderTopColor: colors.border,
                height: 70 + (insets.bottom || 20),
                paddingBottom: insets.bottom || 20,
                paddingTop: 10
            },
            tabBarLabelStyle: {
                fontSize: 16,
                fontWeight: "400"
            },
            headerShown: false,
        }}>

            <Tabs.Screen
                name='index'
                options={{
                    title: 'Todos',
                    tabBarIcon: ({ color, size }) => <Ionicons name='bookmarks-outline' size={size} color={color} />
                }} />
            <Tabs.Screen
                name='settings'
                options={{
                    title: 'Settings',
                    tabBarIcon: ({ color, size }) => <Ionicons name='settings-outline' size={size} color={color} />

                }} />
        </Tabs >
    )
}

export default TabsLayout