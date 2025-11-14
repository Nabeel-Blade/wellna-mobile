// src/screens/LoginScreen.tsx
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";
import { colors, radii, spacing, typography } from "../theme/tokens";
import { TextField } from "../components/ui/TextField";
import { Button } from "../components/ui/Button";

type Props = NativeStackScreenProps<RootStackParamList, "Login">;

export const LoginScreen: React.FC<Props> = ({ navigation }) => {
  const handleLogin = () => {
    // later: call auth API, validate, handle errors
    navigation.replace("MainTabs");
  };

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        bounces={false}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.hero}>
          <View style={styles.logoBox}>
            <Text style={styles.logoIcon}>✦</Text>
          </View>
          <Text style={styles.appName}>Wellna</Text>
          <Text style={styles.tagline}>Premium wellness, smarter prices</Text>
          <Text style={styles.subTagline}>
            Save up to 50% on wellness services
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Welcome Back</Text>

          <TextField
            label="Email"
            placeholder="Enter your email"
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <TextField
            label="Password"
            placeholder="Enter your password"
            secureTextEntry
          />

          <View style={styles.forgotWrapper}>
            <Text style={styles.forgotText}>Forgot password?</Text>
          </View>

          <Button label="Login" onPress={handleLogin} />

          <View style={styles.footerRow}>
            <Text style={styles.footerText}>Don&apos;t have an account? </Text>
            <Text style={styles.footerLink}>Sign Up</Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.teal,
  },
  container: {
    flexGrow: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: 80,
    paddingBottom: spacing["2xl"],
  },
  hero: {
    alignItems: "center",
    marginBottom: spacing["3xl"],
  },
  logoBox: {
    width: 96,
    height: 96,
    borderRadius: radii.lg,
    backgroundColor: "rgba(255,255,255,0.16)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: spacing.lg,
  },
  logoIcon: {
    fontSize: 40,
    color: colors.white,
  },
  appName: {
    fontSize: typography.h1,
    fontWeight: "700",
    color: colors.white,
    marginBottom: spacing.sm,
  },
  tagline: {
    fontSize: typography.body,
    color: "#E5E7EB",
    marginBottom: spacing.xs,
  },
  subTagline: {
    fontSize: typography.small,
    color: "#E5E7EB",
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: radii.xl,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing["2xl"],
    elevation: 10,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 16,
  },
  cardTitle: {
    fontSize: typography.h3,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: spacing["2xl"],
  },
  forgotWrapper: {
    alignItems: "flex-end",
    marginBottom: spacing.lg,
  },
  forgotText: {
    fontSize: typography.small,
    color: colors.tealDark,
  },
  footerRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: spacing.md,
  },
  footerText: {
    fontSize: typography.small,
    color: colors.textSecondary,
  },
  footerLink: {
    fontSize: typography.small,
    color: colors.tealDark,
    fontWeight: "500",
  },
});
