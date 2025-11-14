// src/screens/HomeScreen.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
} from "react-native";
import { colors, radii, spacing, typography } from "../theme/tokens";
import { CategoryChip } from "../components/ui/CategoryChip";
import { demoDeals } from "../lib/deals";
import { DealCard } from "../components/deals/DealCard";

const CATEGORIES = ["All", "Hair", "Nails", "Massage", "Recovery"];

export const HomeScreen: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  // later: filter deals by category
  const visibleDeals = demoDeals;

  return (
    <ScrollView
      style={styles.root}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Header / hero */}
      <View style={styles.header}>
        <View>
          <Text style={styles.appName}>Wellna</Text>
          <Text style={styles.locationText}>Sydney ▾</Text>
        </View>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>🙂</Text>
        </View>
      </View>

      {/* Search */}
      <View style={styles.searchWrapper}>
        <TextInput
          style={styles.searchInput}
          placeholder="Find services..."
          placeholderTextColor={colors.textMuted}
        />
      </View>

      {/* Categories */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoriesRow}
      >
        {CATEGORIES.map((cat) => (
          <CategoryChip
            key={cat}
            label={cat}
            active={cat === activeCategory}
            onPress={() => setActiveCategory(cat)}
          />
        ))}
      </ScrollView>

      {/* Deals title row */}
      <View style={styles.dealsHeader}>
        <Text style={styles.dealsTitle}>
          {visibleDeals.length} deals available
        </Text>
        <Text style={styles.dealsSort}>Discount % ▾</Text>
      </View>

      {/* Deals list */}
      <View>
        {visibleDeals.map((deal) => (
          <DealCard
            key={deal.id}
            deal={deal}
            onBook={() => {
              // later: navigate to booking flow
            }}
          />
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  contentContainer: {
    paddingBottom: spacing["3xl"],
  },
  header: {
    backgroundColor: colors.teal,
    paddingTop: 56,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing["2xl"],
    borderBottomLeftRadius: radii.xl,
    borderBottomRightRadius: radii.xl,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  appName: {
    fontSize: 24,
    fontWeight: "700",
    color: colors.white,
  },
  locationText: {
    marginTop: spacing.xs,
    fontSize: typography.body,
    color: "#E5E7EB",
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: radii.pill,
    backgroundColor: "rgba(255,255,255,0.25)",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontSize: 18,
  },
  searchWrapper: {
    marginTop: -24,
    paddingHorizontal: spacing.lg,
  },
  searchInput: {
    borderRadius: radii.pill,
    backgroundColor: colors.white,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    fontSize: typography.body,
    color: colors.textPrimary,
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
  },
  categoriesRow: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing["2xl"],
    paddingBottom: spacing.md,
  },
  dealsHeader: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  dealsTitle: {
    fontSize: typography.body,
    fontWeight: "500",
    color: colors.textPrimary,
  },
  dealsSort: {
    fontSize: typography.small,
    color: colors.textSecondary,
  },
});
