/**
 * Shopping List Screen
 * Displays checklist of items grouped by category
 */

import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  SectionList,
  TouchableOpacity,
} from 'react-native';
import {colors, typography, spacing, borderRadius} from '../theme';

interface ShoppingItem {
  id: string;
  name: string;
  category: 'grocery' | 'household' | 'cosmetics';
  quantity?: string;
  isChecked: boolean;
  addedBy?: string;
}

interface ItemSection {
  title: string;
  data: ShoppingItem[];
  icon: string;
}

export const ShoppingListScreen: React.FC = () => {
  // Mock data - would come from API/state
  const [sections, setSections] = useState<ItemSection[]>([
    {
      title: 'Grocery',
      icon: '🛒',
      data: [
        {
          id: '1',
          name: 'Milk',
          category: 'grocery',
          quantity: '2 bottles',
          isChecked: false,
          addedBy: 'Sarah',
        },
        {
          id: '2',
          name: 'Bread',
          category: 'grocery',
          isChecked: false,
        },
        {
          id: '3',
          name: 'Eggs',
          category: 'grocery',
          quantity: '1 dozen',
          isChecked: true,
        },
      ],
    },
    {
      title: 'Household',
      icon: '🏠',
      data: [
        {
          id: '4',
          name: 'Paper Towels',
          category: 'household',
          isChecked: false,
          addedBy: 'Alex',
        },
        {
          id: '5',
          name: 'Dish Soap',
          category: 'household',
          isChecked: false,
        },
      ],
    },
    {
      title: 'Cosmetics',
      icon: '💄',
      data: [
        {
          id: '6',
          name: 'Shampoo',
          category: 'cosmetics',
          quantity: '1 bottle',
          isChecked: false,
        },
      ],
    },
  ]);

  const toggleItem = (itemId: string) => {
    setSections(prevSections =>
      prevSections.map(section => ({
        ...section,
        data: section.data.map(item =>
          item.id === itemId ? {...item, isChecked: !item.isChecked} : item,
        ),
      })),
    );
  };

  const renderItem = ({item}: {item: ShoppingItem}) => (
    <TouchableOpacity
      style={styles.item}
      onPress={() => toggleItem(item.id)}
      activeOpacity={0.7}>
      <View style={styles.checkbox}>
        {item.isChecked && <View style={styles.checkboxChecked} />}
      </View>
      <View style={styles.itemContent}>
        <Text
          style={[
            styles.itemName,
            item.isChecked && styles.itemNameChecked,
          ]}>
          {item.name}
        </Text>
        {item.quantity && (
          <Text style={styles.itemQuantity}>{item.quantity}</Text>
        )}
        {item.addedBy && (
          <Text style={styles.itemAttribution}>Added by {item.addedBy}</Text>
        )}
      </View>
    </TouchableOpacity>
  );

  const renderSectionHeader = ({
    section,
  }: {
    section: ItemSection;
  }) => (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionIcon}>{section.icon}</Text>
      <Text style={styles.sectionTitle}>{section.title}</Text>
      <Text style={styles.sectionCount}>
        {section.data.filter(item => !item.isChecked).length}
      </Text>
    </View>
  );

  const checkedCount = sections.reduce(
    (acc, section) => acc + section.data.filter(item => item.isChecked).length,
    0,
  );
  const totalCount = sections.reduce(
    (acc, section) => acc + section.data.length,
    0,
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Shopping List</Text>
        <Text style={styles.subtitle}>
          {checkedCount} of {totalCount} items
        </Text>
      </View>

      {/* List */}
      <SectionList
        sections={sections}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        contentContainerStyle={styles.listContent}
        stickySectionHeadersEnabled={false}
      />

      {/* Finish Shopping Button */}
      {checkedCount > 0 && (
        <View style={styles.footer}>
          <TouchableOpacity style={styles.finishButton} activeOpacity={0.8}>
            <Text style={styles.finishButtonText}>Finish Shopping</Text>
          </TouchableOpacity>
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
    paddingBottom: spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  sectionIcon: {
    fontSize: 24,
    marginRight: spacing.sm,
  },
  sectionTitle: {
    ...typography.titleMedium,
    color: colors.text.primary,
    flex: 1,
  },
  sectionCount: {
    ...typography.labelMedium,
    color: colors.text.secondary,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: borderRadius.sm,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    backgroundColor: colors.background,
    borderRadius: borderRadius.md,
    marginBottom: spacing.sm,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: borderRadius.sm,
    borderWidth: 2,
    borderColor: colors.grey400,
    marginRight: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    width: 14,
    height: 14,
    borderRadius: 2,
    backgroundColor: colors.green,
  },
  itemContent: {
    flex: 1,
  },
  itemName: {
    ...typography.bodyLarge,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  itemNameChecked: {
    textDecorationLine: 'line-through',
    color: colors.text.secondary,
  },
  itemQuantity: {
    ...typography.bodySmall,
    color: colors.text.secondary,
    marginBottom: spacing.xs,
  },
  itemAttribution: {
    ...typography.labelSmall,
    color: colors.text.secondary,
  },
  footer: {
    padding: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    backgroundColor: colors.background,
  },
  finishButton: {
    backgroundColor: colors.black,
    borderRadius: borderRadius.md,
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  finishButtonText: {
    ...typography.titleMedium,
    color: colors.white,
  },
});
