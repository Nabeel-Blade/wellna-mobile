// src/components/ui/CategoryChip.tsx
import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { colors, radii, spacing, typography } from "../../theme/tokens";

interface CategoryChipProps {
  label: string;
  active?: boolean;
  onPress?: () => void;
}

export const CategoryChip: React.FC<CategoryChipProps> = ({
  label,
  active,
  onPress,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={[styles.chip, active && styles.chipActive]}
    >
      <Text style={[styles.label, active && styles.labelActive]}>{label}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  chip: {
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: colors.borderSoft,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    marginRight: spacing.sm,
    backgroundColor: colors.white,
  },
  chipActive: {
    backgroundColor: colors.teal,
    borderColor: colors.teal,
  },
  label: {
    fontSize: typography.small,
    color: colors.textSecondary,
  },
  labelActive: {
    color: colors.white,
    fontWeight: "600",
  },
});
