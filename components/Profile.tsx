import { createSettingsStyles } from "@/assets/styles/settings.styles";
import UserProfile from "@/components/UserProfile";
import useTheme from "@/hooks/useTheme";
import { LinearGradient } from "expo-linear-gradient";
import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const ProfileScreen = () => {
    const { colors } = useTheme();
    const settingStyles = createSettingsStyles(colors);

    return (
        <LinearGradient colors={colors.gradients.background} style={settingStyles.container}>
            <SafeAreaView style={settingStyles.safeArea} edges={['top', 'left', 'right']}>


                {/* body  */}
                <ScrollView style={settingStyles.scrollView} contentContainerStyle={settingStyles.content} showsVerticalScrollIndicator={false}>
                    <UserProfile />
                    {/* Placeholder for future profile-specific settings or stats */}
                </ScrollView>
            </SafeAreaView>
        </LinearGradient>
    );
}

export default ProfileScreen;
