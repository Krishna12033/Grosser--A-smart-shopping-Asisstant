/**
 * Purchase History Screen
 * Read-only list of past purchases
 */

import React from 'react';
import {View, Text, StyleSheet, FlatList} from 'react-native';
import {colors, typography, spacing, borderRadius} from '../theme';

interface PurchaseHistoryItem {
  id: string;
  itemName: string;
  category: 'grocery' | 'household' | 'cosmetics';
  quantity?: string;
  purchasedAt: Date;
  purchasedBy?: string;
}

const categoryIcons = {
  grocery: '🛒',
  household: '🏠',
  cosmetics: '💄',
};

export const HistoryScreen: React.FC = () => {
  // Mock data - would come from API/state
  const history: PurchaseHistoryItem[] = [
    {
      id: '1',
      itemName: 'Milk',
      category: 'grocery',
      quantity: '2 bottles',
      purchasedAt: new Date('2025-01-19'),
      purchasedBy: 'Sarah',
    },
    {
      id: '2',
      itemName: 'Shampoo',
      category: 'cosmetics',
      quantity: '1 bottle',
      purchasedAt: new Date('2025-01-12'),
    },
    {
      id: '3',
      itemName: 'Paper Towels',
      category: 'household',
      purchasedAt: new Date('2025-01-12'),
      purchasedBy: 'Alex',
    },
    {
      id: '4',
      itemName: 'Bread',
      category: 'grocery',
      purchasedAt: new Date('2025-01-05'),
    },
    {
      id: '5',
      itemName: 'Eggs',
      category: 'grocery',
      quantity: '1 dozen',
      purchasedAt: new Date('2024-12-29'),
    },
  ];

  const formatDate = (date: Date): string => {
    const now = new Date();
    const diffInDays = Math.floor(
      (now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24),
    );

    if (diffInDays === 0) return 'Today';
    if (diffInDays === 1) return 'Yesterday';
    if (diffInDays < 7) return `${diffInDays} days ago`;
    if (diffInDays < 30) {
      const weeks = Math.floor(diffInDays / 7);
      return `${weeks} ${weeks === 1 ? 'week' : 'weeks'} ago`;
    }
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined,
    });
  };

  const renderItem = ({item}: {item: PurchaseHistoryItem}) => (
    <View style={styles.item}>
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>{categoryIcons[item.category]}</Text>
      </View>
      <View style={styles.itemContent}>
        <Text style={styles.itemName}>{item.itemName}</Text>
        <View style={styles.itemMeta}>
          {item.quantity && (
            <Text style={styles.metaText}>{item.quantity}</Text>
          )}
          {item.purchasedBy && (
            <>
              {item.quantity && <Text style={styles.metaSeparator}>•</Text>}
              <Text style={styles.metaText}>Bought by {item.purchasedBy}</Text>
            </>
          )}
        </View>
      </View>
      <Text style={styles.date}>{formatDate(item.purchasedAt)}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Purchase History</Text>
        <Text style={styles.subtitle}>
          Track your shopping patterns over time
        </Text>
      </View>

      {/* List */}
      {history.length > 0 ? (
        <FlatList
          data={history}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
        />
      ) : (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>📦</Text>
          <Text style={styles.emptyTitle}>No Purchase History</Text>
          <Text style={styles.emptyMessage}>
            Your purchase history will appear here after you complete your first
            shopping trip
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  title: {
    ...typography.headlineSmall,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  subtitle: {
    ...typography.bodyMedium,
    color: colors.text.secondary,
  },
  listContent: {
    padding: spacing.md,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.md,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  icon: {
    fontSize: 20,
  },
  itemContent: {
    flex: 1,
  },
  itemName: {
    ...typography.bodyLarge,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  itemMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaText: {
    ...typography.bodySmall,
    color: colors.text.secondary,
  },
  metaSeparator: {
    ...typography.bodySmall,
    color: colors.text.secondary,
    marginHorizontal: spacing.xs,
  },
  date: {
    ...typography.labelMedium,
    color: colors.text.secondary,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: spacing.md,
  },
  emptyTitle: {
    ...typography.titleLarge,
    color: colors.text.primary,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  emptyMessage: {
    ...typography.bodyMedium,
    color: colors.text.secondary,
    textAlign: 'center',
    maxWidth: 280,
  },
});
