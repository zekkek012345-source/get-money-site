import { Tabs } from 'expo-router';
import { Platform, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppDataContext } from '../../context/AppDataContext';
import { colors } from '../../lib/theme';

function TabIcon({ label, focused }: { label: string; focused: boolean }) {
  return (
    <Text
      style={{
        fontSize: 16,
        lineHeight: 18,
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
  const insets = useSafeAreaInsets();

  // Safari (не PWA) часто дає inset=0, але підрізає низ — додаємо запас на web.
  const bottomPad =
    Platform.OS === 'web' ? Math.max(insets.bottom, 10) + 6 : Math.max(insets.bottom, 8);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        sceneStyle: {
          backgroundColor: colors.bg,
        },
        tabBarStyle: {
          backgroundColor: colors.tab,
          borderTopColor: colors.line,
          borderTopWidth: 1,
          height: undefined,
          minHeight: 52 + bottomPad,
          paddingTop: 6,
          paddingBottom: bottomPad,
          paddingHorizontal: 4,
        },
        tabBarItemStyle: {
          paddingVertical: 2,
        },
        tabBarIconStyle: {
          marginBottom: 0,
        },
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.muted,
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
          marginBottom: 2,
          lineHeight: 14,
        },
        tabBarHideOnKeyboard: true,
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
