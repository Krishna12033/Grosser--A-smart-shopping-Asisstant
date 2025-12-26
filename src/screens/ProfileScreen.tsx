/**
 * Profile Screen
 * Account settings, preferences, and legal information
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import {colors, typography, spacing, borderRadius} from '../theme';

interface MenuSection {
  title?: string;
  items: MenuItem[];
}

interface MenuItem {
  id: string;
  label: string;
  icon?: string;
  type?: 'navigation' | 'toggle' | 'action';
  value?: boolean;
  destructive?: boolean;
  onPress?: () => void;
}

export const ProfileScreen: React.FC = () => {
  const menuSections: MenuSection[] = [
    {
      title: 'Account',
      items: [
        {
          id: 'account-info',
          label: 'Account Information',
          icon: '👤',
          type: 'navigation',
        },
        {
          id: 'shopping-day',
          label: 'Shopping Day Settings',
          icon: '📅',
          type: 'navigation',
        },
      ],
    },
    {
      title: 'Notifications',
      items: [
        {
          id: 'notifications',
          label: 'Notification Settings',
          icon: '🔔',
          type: 'navigation',
        },
      ],
    },
    {
      title: 'Family',
      items: [
        {
          id: 'family-sharing',
          label: 'Family Sharing',
          icon: '👥',
          type: 'navigation',
        },
      ],
    },
    {
      title: 'Legal',
      items: [
        {
          id: 'privacy',
          label: 'Privacy Policy',
          icon: '🔒',
          type: 'navigation',
        },
        {
          id: 'terms',
          label: 'Terms of Service',
          icon: '📄',
          type: 'navigation',
        },
      ],
    },
    {
      items: [
        {
          id: 'logout',
          label: 'Logout',
          icon: '🚪',
          type: 'action',
          onPress: () => {
            Alert.alert('Logout', 'Are you sure you want to logout?', [
              {text: 'Cancel', style: 'cancel'},
              {text: 'Logout', style: 'destructive'},
            ]);
          },
        },
        {
          id: 'delete-account',
          label: 'Delete Account',
          icon: '⚠️',
          type: 'action',
          destructive: true,
          onPress: () => {
            Alert.alert(
              'Delete Account',
              'This will permanently delete your account and all data. This action cannot be undone.',
              [
                {text: 'Cancel', style: 'cancel'},
                {text: 'Delete', style: 'destructive'},
              ],
            );
          },
        },
      ],
    },
  ];

  const renderMenuItem = (item: MenuItem) => (
    <TouchableOpacity
      key={item.id}
      style={styles.menuItem}
      onPress={item.onPress}
      activeOpacity={0.7}>
      {item.icon && <Text style={styles.menuIcon}>{item.icon}</Text>}
      <Text
        style={[
          styles.menuLabel,
          item.destructive && styles.menuLabelDestructive,
        ]}>
        {item.label}
      </Text>
      {item.type === 'navigation' && (
        <Text style={styles.chevron}>›</Text>
      )}
    </TouchableOpacity>
  );

  const renderSection = (section: MenuSection, index: number) => (
    <View key={index} style={styles.section}>
      {section.title && (
        <Text style={styles.sectionTitle}>{section.title}</Text>
      )}
      <View style={styles.menuCard}>
        {section.items.map((item, itemIndex) => (
          <React.Fragment key={item.id}>
            {renderMenuItem(item)}
            {itemIndex < section.items.length - 1 && (
              <View style={styles.divider} />
            )}
          </React.Fragment>
        ))}
      </View>
    </View>
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>JD</Text>
        </View>
        <Text style={styles.name}>John Doe</Text>
        <Text style={styles.email}>john.doe@example.com</Text>
      </View>

      {/* Menu Sections */}
      {menuSections.map(renderSection)}

      {/* App Version */}
      <Text style={styles.version}>Grosser v1.0.0</Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingBottom: spacing.xl,
  },
  header: {
    alignItems: 'center',
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  avatarText: {
    ...typography.headlineMedium,
    color: colors.white,
  },
  name: {
    ...typography.titleLarge,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  email: {
    ...typography.bodyMedium,
    color: colors.text.secondary,
  },
  section: {
    marginTop: spacing.lg,
    paddingHorizontal: spacing.md,
  },
  sectionTitle: {
    ...typography.labelMedium,
    color: colors.text.secondary,
    marginBottom: spacing.sm,
    marginLeft: spacing.sm,
    textTransform: 'uppercase',
  },
  menuCard: {
    backgroundColor: colors.background,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.background,
  },
  menuIcon: {
    fontSize: 20,
    marginRight: spacing.md,
  },
  menuLabel: {
    ...typography.bodyLarge,
    color: colors.text.primary,
    flex: 1,
  },
  menuLabelDestructive: {
    color: colors.error,
  },
  chevron: {
    ...typography.headlineMedium,
    color: colors.text.disabled,
  },
  divider: {
    height: 1,
    backgroundColor: colors.divider,
    marginLeft: spacing.md + 20 + spacing.md, // Align with text
  },
  version: {
    ...typography.labelSmall,
    color: colors.text.disabled,
    textAlign: 'center',
    marginTop: spacing.xl,
  },
});
