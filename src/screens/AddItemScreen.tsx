/**
 * Add Item Screen
 * Form to add new shopping items
 */

import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {colors, typography, spacing, borderRadius} from '../theme';

type Category = 'grocery' | 'household' | 'cosmetics' | 'other';

interface CategoryOption {
  value: Category;
  label: string;
  icon: string;
}

const categories: CategoryOption[] = [
  {value: 'grocery', label: 'Grocery', icon: '🛒'},
  {value: 'household', label: 'Household', icon: '🏠'},
  {value: 'cosmetics', label: 'Cosmetics', icon: '💄'},
  {value: 'other', label: 'Other', icon: '📦'},
];

export const AddItemScreen: React.FC = () => {
  const [itemName, setItemName] = useState('');
  const [category, setCategory] = useState<Category>('grocery');
  const [quantity, setQuantity] = useState('');

  const handleAddItem = () => {
    // Would send to API
    console.log('Add item:', {itemName, category, quantity});
    // Reset form
    setItemName('');
    setQuantity('');
    setCategory('grocery');
  };

  const isValid = itemName.trim().length > 0;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Add Item</Text>
          <Text style={styles.subtitle}>
            Add a new item to your shopping list
          </Text>
        </View>

        {/* Item Name Input */}
        <View style={styles.field}>
          <Text style={styles.label}>Item Name *</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., Milk, Bread, Shampoo"
            placeholderTextColor={colors.text.disabled}
            value={itemName}
            onChangeText={setItemName}
            autoFocus
          />
        </View>

        {/* Category Selector */}
        <View style={styles.field}>
          <Text style={styles.label}>Category *</Text>
          <View style={styles.categoryButtons}>
            {categories.map(cat => (
              <TouchableOpacity
                key={cat.value}
                style={[
                  styles.categoryButton,
                  category === cat.value && styles.categoryButtonActive,
                ]}
                onPress={() => setCategory(cat.value)}
                activeOpacity={0.7}>
                <Text style={styles.categoryIcon}>{cat.icon}</Text>
                <Text
                  style={[
                    styles.categoryLabel,
                    category === cat.value && styles.categoryLabelActive,
                  ]}>
                  {cat.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Quantity Input */}
        <View style={styles.field}>
          <Text style={styles.label}>Quantity (Optional)</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., 2 bottles, 500g, 1 dozen"
            placeholderTextColor={colors.text.disabled}
            value={quantity}
            onChangeText={setQuantity}
          />
        </View>

        {/* Add Button */}
        <TouchableOpacity
          style={[styles.addButton, !isValid && styles.addButtonDisabled]}
          onPress={handleAddItem}
          disabled={!isValid}
          activeOpacity={0.8}>
          <Text style={styles.addButtonText}>Add Item</Text>
        </TouchableOpacity>

        {/* Quick Suggestions */}
        <View style={styles.suggestions}>
          <Text style={styles.suggestionsTitle}>Quick Add</Text>
          <View style={styles.suggestionTags}>
            {['Milk', 'Bread', 'Eggs', 'Shampoo'].map(suggestion => (
              <TouchableOpacity
                key={suggestion}
                style={styles.suggestionTag}
                onPress={() => setItemName(suggestion)}
                activeOpacity={0.7}>
                <Text style={styles.suggestionText}>{suggestion}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.md,
  },
  header: {
    marginBottom: spacing.lg,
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
  field: {
    marginBottom: spacing.lg,
  },
  label: {
    ...typography.labelLarge,
    color: colors.text.primary,
    marginBottom: spacing.sm,
  },
  input: {
    ...typography.bodyLarge,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    color: colors.text.primary,
  },
  categoryButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.background,
  },
  categoryButtonActive: {
    backgroundColor: colors.black,
    borderColor: colors.black,
  },
  categoryIcon: {
    fontSize: 20,
    marginRight: spacing.xs,
  },
  categoryLabel: {
    ...typography.labelLarge,
    color: colors.text.primary,
  },
  categoryLabelActive: {
    color: colors.white,
  },
  addButton: {
    backgroundColor: colors.green,
    borderRadius: borderRadius.md,
    paddingVertical: spacing.md,
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  addButtonDisabled: {
    backgroundColor: colors.grey300,
  },
  addButtonText: {
    ...typography.titleMedium,
    color: colors.white,
  },
  suggestions: {
    marginTop: spacing.md,
  },
  suggestionsTitle: {
    ...typography.labelMedium,
    color: colors.text.secondary,
    marginBottom: spacing.sm,
    textTransform: 'uppercase',
  },
  suggestionTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  suggestionTag: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  suggestionText: {
    ...typography.bodyMedium,
    color: colors.text.primary,
  },
});
