import { createSettingsStyles } from "@/assets/styles/settings.styles";
import useTheme from "@/hooks/useTheme";
import { useAuth, useUser } from "@clerk/clerk-expo";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Alert, Image, Text, TouchableOpacity, View } from "react-native";

const UserProfile = () => {
    const { colors } = useTheme();
    const settingsStyles = createSettingsStyles(colors);
    const { user } = useUser();
    const { signOut } = useAuth();

    const handleSignOut = () => {
        Alert.alert(
            "Sign Out",
            "Are you sure you want to sign out?",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Sign Out",
                    style: "destructive", // Note: Red color only shows on iOS
                    onPress: async () => {
                        await signOut();
                    }
                }
            ]
        )
    }

    if (!user) return null;

    return (
        <LinearGradient colors={colors.gradients.surface} style={settingsStyles.section}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Image
                    source={{ uri: user.imageUrl }}
                    style={{ width: 60, height: 60, borderRadius: 30, marginRight: 16 }}
                />
                <View style={{ flex: 1, marginRight: 12 }}>
                    <Text style={{ fontSize: 20, fontWeight: '700', color: colors.text }}>
                        {user.fullName || "User"}
                    </Text>
                    <Text style={{ fontSize: 14, color: colors.textMuted }}>
                        {user.primaryEmailAddress?.emailAddress}
                    </Text>
                </View>

                <TouchableOpacity
                    onPress={handleSignOut}
                    activeOpacity={0.7}
                >
                    <LinearGradient colors={colors.gradients.danger} style={[settingsStyles.actionIcon, { marginRight: 0 }]}>
                        <Ionicons name="log-out-outline" size={20} color="#ffffff" />
                    </LinearGradient>
                </TouchableOpacity>
            </View>
        </LinearGradient>
    )
}

export default UserProfile;
