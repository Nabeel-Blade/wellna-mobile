// src/components/ui/TextField.tsx
import React from "react";
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  TextInputProps,
} from "react-native";
import { colors, radii, spacing, typography } from "../../theme/tokens";

interface TextFieldProps extends TextInputProps {
  label?: string;
  error?: string;
}

export const TextField: React.FC<TextFieldProps> = ({
  label,
  error,
  style,
  ...inputProps
}) => {
  return (
    <View style={styles.wrapper}>
      {label && <Text style={styles.label}>{label}</Text>}
      <TextInput
        style={[styles.input, style]}
        placeholderTextColor={colors.textMuted}
        {...inputProps}
      />
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: spacing.md,
  },
  label: {
    fontSize: typography.small,
    fontWeight: "500",
    marginBottom: spacing.xs,
  },
  input: {
    borderRadius: radii.pill,
    backgroundColor: "#F3F4F6",
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    fontSize: typography.body,
    color: colors.textPrimary,
  },
  error: {
    marginTop: spacing.xs,
    fontSize: typography.small,
    color: colors.danger,
  },
});
