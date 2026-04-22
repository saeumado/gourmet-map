import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

import { spacing } from "@/components/theme";
import { AuthCard, Button, Field, Screen, textStyles } from "@/components/ui";

export default function MagicLinkScreen() {
  return (
    <Screen scroll contentStyle={styles.content}>
      <AuthCard
        eyebrow="Passwordless"
        title="Send a magic link"
        subtitle="Enter your email and we’ll wire up the actual delivery flow in a later phase."
      >
        <Field placeholder="Email address" autoCapitalize="none" keyboardType="email-address" />
        <Button label="Email Me a Link" />
      </AuthCard>

      <View style={styles.inlineLinks}>
        <Link href="/(auth)/log-in" style={textStyles.link}>
          Back to log in
        </Link>
        <Text style={textStyles.body}>•</Text>
        <Link href="/(auth)/sign-up" style={textStyles.link}>
          Need an account?
        </Link>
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
    alignItems: "center",
  },
});
