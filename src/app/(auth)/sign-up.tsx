import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

import { spacing } from "@/components/theme";
import { AuthCard, Button, Field, Screen, textStyles } from "@/components/ui";

export default function SignUpScreen() {
  return (
    <Screen scroll contentStyle={styles.content}>
      <AuthCard
        eyebrow="Join Gourmet Map"
        title="Create your account"
        subtitle="Save Instagram recommendations, review extracted details, and contribute to public rankings."
      >
        <Field placeholder="Full name" />
        <Field placeholder="Email address" autoCapitalize="none" keyboardType="email-address" />
        <Field placeholder="Password" secureTextEntry />
        <Button label="Create Account" />
        <Link href="/(auth)/magic-link" style={textStyles.link}>
          Prefer a passwordless magic link?
        </Link>
      </AuthCard>

      <View style={styles.inlineLinks}>
        <Text style={textStyles.body}>Already have an account?</Text>
        <Link href="/(auth)/log-in" style={textStyles.link}>
          Log in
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
  },
});
