// src/components/deals/DealCard.tsx
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
} from "react-native";
import { colors, radii, spacing, typography } from "../../theme/tokens";
import { Button } from "../ui/Button";
import { Ionicons } from "@expo/vector-icons";

export interface Deal {
  id: string;
  title: string;
  venue: string;
  rating: number;
  reviews: number;
  distanceKm: number;
  durationMin: number;
  originalPrice: number;
  discountedPrice: number;
  discountPercent: number;
  imageUrl: string;
  nextSlots: string[];
}

interface DealCardProps {
  deal: Deal;
  onPress?: () => void;
  onBook?: () => void;
}

export const DealCard: React.FC<DealCardProps> = ({ deal, onPress, onBook }) => {
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      style={styles.card}
    >
      <View style={styles.imageWrapper}>
        <Image
          source={{ uri: deal.imageUrl }}
          style={styles.image}
          resizeMode="cover"
        />
        <View style={styles.discountBadge}>
          <Text style={styles.discountText}>{deal.discountPercent}% OFF</Text>
        </View>
      </View>

      <View style={styles.body}>
        <Text style={styles.title} numberOfLines={1}>
          {deal.title}
        </Text>
        <Text style={styles.venue} numberOfLines={1}>
          {deal.venue}
        </Text>

        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <Ionicons
              name="star"
              size={14}
              color={colors.accentYellow}
              style={styles.metaIcon}
            />
            <Text style={styles.metaText}>
              {deal.rating.toFixed(1)} ({deal.reviews})
            </Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons
              name="location-outline"
              size={14}
              color={colors.textSecondary}
              style={styles.metaIcon}
            />
            <Text style={styles.metaText}>{deal.distanceKm.toFixed(1)} km</Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons
              name="time-outline"
              size={14}
              color={colors.textSecondary}
              style={styles.metaIcon}
            />
            <Text style={styles.metaText}>{deal.durationMin} min</Text>
          </View>
        </View>

        <View style={styles.priceRow}>
          <View style={styles.priceBlock}>
            <Text style={styles.originalPrice}>${deal.originalPrice}</Text>
            <Text style={styles.discountedPrice}>${deal.discountedPrice}</Text>
          </View>
          <Button
            label="Book Now"
            variant="secondary"
            onPress={onBook}
            style={styles.bookButton}
            labelStyle={styles.bookButtonLabel}
          />
        </View>

        <View style={styles.slotRow}>
          {deal.nextSlots.slice(0, 3).map((slot) => (
            <View key={slot} style={styles.slotChip}>
              <Text style={styles.slotText}>{slot}</Text>
            </View>
          ))}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: radii.lg,
    backgroundColor: colors.white,
    overflow: "hidden",
    marginBottom: spacing.lg,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 8,
  },
  imageWrapper: {
    position: "relative",
    height: 180,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  discountBadge: {
    position: "absolute",
    top: spacing.md,
    right: spacing.md,
    backgroundColor: colors.teal,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  discountText: {
    color: colors.white,
    fontSize: typography.small,
    fontWeight: "600",
  },
  body: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
  },
  title: {
    fontSize: typography.h3,
    fontWeight: "600",
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  venue: {
    fontSize: typography.small,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  metaRow: {
    flexDirection: "row",
    marginBottom: spacing.sm,
    flexWrap: "wrap",
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: spacing.lg,
    marginBottom: spacing.xs,
  },
  metaIcon: {
    marginRight: 4,
  },
  metaText: {
    fontSize: typography.small,
    color: colors.textSecondary,
  },
  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.sm,
  },
  priceBlock: {
    flexDirection: "row",
    alignItems: "baseline",
  },
  originalPrice: {
    fontSize: typography.small,
    color: colors.textMuted,
    textDecorationLine: "line-through",
    marginRight: spacing.sm,
  },
  discountedPrice: {
    fontSize: typography.h3,
    fontWeight: "700",
    color: colors.tealDark,
  },
  bookButton: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  bookButtonLabel: {
    fontSize: typography.small,
  },
  slotRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: spacing.sm,
  },
  slotChip: {
    borderRadius: radii.pill,
    backgroundColor: colors.tealSoft,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    marginRight: spacing.sm,
    marginBottom: spacing.sm,
  },
  slotText: {
    fontSize: typography.small,
    color: colors.tealDark,
    fontWeight: "500",
  },
});
