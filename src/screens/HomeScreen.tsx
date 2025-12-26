/**
 * Home Screen
 * Shows next shopping day and smart reminder cards
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import {colors, typography, spacing, borderRadius} from '../theme';

interface SmartCard {
  id: string;
  type: 'shopping_day' | 'prediction' | 'summary';
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const HomeScreen: React.FC = () => {
  // Mock data - would come from API/state
  const nextShoppingDay = 'Saturday';
  const daysUntilShopping = 1;

  const smartCards: SmartCard[] = [
    {
      id: '1',
      type: 'shopping_day',
      title: 'Shopping Day Tomorrow',
      message: `Your shopping day is scheduled for ${nextShoppingDay}`,
      actionLabel: 'View List',
    },
    {
      id: '2',
      type: 'prediction',
      title: 'Items Running Low',
      message: 'Milk and shampoo may run out soon',
      actionLabel: 'Add to List',
    },
    {
      id: '3',
      type: 'summary',
      title: 'Weekend Summary',
      message: '12 items on your list, 8 purchased last week',
    },
  ];

  const renderSmartCard = (card: SmartCard) => (
    <View key={card.id} style={styles.card}>
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle}>{card.title}</Text>
        <Text style={styles.cardMessage}>{card.message}</Text>
      </View>
      {card.actionLabel && (
        <TouchableOpacity
          style={styles.cardAction}
          onPress={card.onAction}
          activeOpacity={0.7}>
          <Text style={styles.cardActionText}>{card.actionLabel}</Text>
        </TouchableOpacity>
      )}
    </View>
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.greeting}>Good morning</Text>
        <Text style={styles.title}>Your Shopping Assistant</Text>
      </View>

      {/* Next Shopping Day */}
      <View style={styles.shoppingDayCard}>
        <Text style={styles.shoppingDayLabel}>Next Shopping Day</Text>
        <Text style={styles.shoppingDayValue}>{nextShoppingDay}</Text>
        <Text style={styles.shoppingDaySubtext}>
          {daysUntilShopping === 0
            ? 'Today'
            : daysUntilShopping === 1
            ? 'Tomorrow'
            : `In ${daysUntilShopping} days`}
        </Text>
      </View>

      {/* Smart Cards */}
      <View style={styles.cardsSection}>
        <Text style={styles.sectionTitle}>Smart Reminders</Text>
        {smartCards.map(renderSmartCard)}
      </View>

      {/* Quick Actions */}
      <View style={styles.quickActions}>
        <TouchableOpacity style={styles.quickActionButton} activeOpacity={0.7}>
          <Text style={styles.quickActionText}>📝 Add Item</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.quickActionButton} activeOpacity={0.7}>
          <Text style={styles.quickActionText}>🛒 View List</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.md,
    paddingBottom: spacing.xl,
  },
  header: {
    marginBottom: spacing.lg,
  },
  greeting: {
    ...typography.bodyMedium,
    color: colors.text.secondary,
    marginBottom: spacing.xs,
  },
  title: {
    ...typography.headlineMedium,
    color: colors.text.primary,
  },
  shoppingDayCard: {
    backgroundColor: colors.black,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  shoppingDayLabel: {
    ...typography.labelMedium,
    color: colors.grey400,
    marginBottom: spacing.xs,
    textTransform: 'uppercase',
  },
  shoppingDayValue: {
    ...typography.displaySmall,
    color: colors.white,
    marginBottom: spacing.xs,
  },
  shoppingDaySubtext: {
    ...typography.bodyMedium,
    color: colors.grey300,
  },
  cardsSection: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    ...typography.titleMedium,
    color: colors.text.primary,
    marginBottom: spacing.md,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardContent: {
    marginBottom: spacing.sm,
  },
  cardTitle: {
    ...typography.titleSmall,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  cardMessage: {
    ...typography.bodyMedium,
    color: colors.text.secondary,
  },
  cardAction: {
    alignSelf: 'flex-start',
  },
  cardActionText: {
    ...typography.labelLarge,
    color: colors.green,
  },
  quickActions: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  quickActionButton: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  quickActionText: {
    ...typography.titleSmall,
    color: colors.text.primary,
  },
});
