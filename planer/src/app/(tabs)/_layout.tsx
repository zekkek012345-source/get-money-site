import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import { useAppDataContext } from '../../context/AppDataContext';
import { colors } from '../../lib/theme';

function TabIcon({ label, focused }: { label: string; focused: boolean }) {
  return (
    <Text
      style={{
        fontSize: 18,
        opacity: focused ? 1 : 0.55,
        color: focused ? colors.accentMint : colors.muted,
      }}
    >
      {label}
    </Text>
  );
}

export default function TabsLayout() {
  const { t } = useAppDataContext();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.tab,
          borderTopColor: colors.line,
          borderTopWidth: 1,
          height: 64,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.muted,
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: t('tabTasks'),
          tabBarIcon: ({ focused }) => <TabIcon label="✓" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="expenses"
        options={{
          title: t('tabExpenses'),
          tabBarIcon: ({ focused }) => <TabIcon label="₴" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="diary"
        options={{
          title: t('tabDiary'),
          tabBarIcon: ({ focused }) => <TabIcon label="✎" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="more"
        options={{
          title: t('tabMore'),
          tabBarIcon: ({ focused }) => <TabIcon label="☰" focused={focused} />,
        }}
      />
    </Tabs>
  );
}
