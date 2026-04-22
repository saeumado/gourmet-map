import { Link, router } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

import { colors, spacing } from "@/components/theme";
import { AuthCard, Button, Field, Screen, textStyles } from "@/components/ui";

export default function LogInScreen() {
  return (
    <Screen scroll contentStyle={styles.content}>
      <AuthCard
        eyebrow="Welcome back"
        title="Log in to your map"
        subtitle="Access your saved finds, review conversions, and keep your collection synced across devices."
      >
        <Field placeholder="Email address" autoCapitalize="none" keyboardType="email-address" />
        <Field placeholder="Password" secureTextEntry />
        <Button label="Log In" />
        <Link href="/(auth)/magic-link" style={textStyles.link}>
          Send me a magic link instead
        </Link>
      </AuthCard>

      <View style={styles.inlineLinks}>
        <Text style={textStyles.body}>No account yet?</Text>
        <Link href="/(auth)/sign-up" style={textStyles.link}>
          Create one
        </Link>
      </View>

      <View style={styles.previewCard}>
        <Text style={styles.previewTitle}>App preview</Text>
        <Text style={textStyles.body}>
          Authentication is UI-only for Phase 1, so this shortcut opens the tab shell without creating a session.
        </Text>
        <Button label="Enter the app preview" variant="secondary" onPress={() => router.push("/(tabs)/home")} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    justifyContent: "center",
    gap: spacing.xl,
  },
  inlineLinks: {
    flexDirection: "row",
    justifyContent: "center",
    gap: spacing.sm,
  },
  previewCard: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 24,
    padding: spacing.xl,
    gap: spacing.md,
  },
  previewTitle: {
    color: colors.text,
    fontSize: 18,
    lineHeight: 24,
    fontWeight: "600",
  },
});
