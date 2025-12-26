/**
 * App Navigation
 * Bottom Tab Navigation with 5 tabs
 */

import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {NavigationContainer} from '@react-navigation/native';
import {colors, typography} from '../theme';

// Screens
import {HomeScreen} from '../screens/HomeScreen';
import {ShoppingListScreen} from '../screens/ShoppingListScreen';
import {AddItemScreen} from '../screens/AddItemScreen';
import {HistoryScreen} from '../screens/HistoryScreen';
import {ProfileScreen} from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

export const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: colors.black,
          tabBarInactiveTintColor: colors.grey500,
          tabBarLabelStyle: typography.labelMedium,
          tabBarStyle: {
            borderTopWidth: 1,
            borderTopColor: colors.divider,
            paddingTop: 8,
            paddingBottom: 8,
            height: 60,
          },
          headerStyle: {
            borderBottomWidth: 1,
            borderBottomColor: colors.divider,
          },
          headerTitleStyle: typography.titleLarge,
        }}>
        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{
            tabBarIcon: ({focused}) => <TabIcon icon="🏠" focused={focused} />,
            headerShown: false,
          }}
        />
        <Tab.Screen
          name="List"
          component={ShoppingListScreen}
          options={{
            tabBarIcon: ({focused}) => <TabIcon icon="📝" focused={focused} />,
          }}
        />
        <Tab.Screen
          name="Add"
          component={AddItemScreen}
          options={{
            tabBarIcon: ({focused}) => <TabIcon icon="➕" focused={focused} />,
          }}
        />
        <Tab.Screen
          name="History"
          component={HistoryScreen}
          options={{
            tabBarIcon: ({focused}) => <TabIcon icon="📦" focused={focused} />,
          }}
        />
        <Tab.Screen
          name="Profile"
          component={ProfileScreen}
          options={{
            tabBarIcon: ({focused}) => <TabIcon icon="👤" focused={focused} />,
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

const TabIcon: React.FC<{icon: string; focused: boolean}> = ({
  icon,
  focused,
}) => {
  return (
    <span style={{fontSize: 24, opacity: focused ? 1 : 0.6}}>{icon}</span>
  );
};
