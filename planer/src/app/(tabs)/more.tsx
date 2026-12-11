import Constants from 'expo-constants';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card, Chip, Muted, Subtitle, Title } from '../../components/ui';
import { useAppDataContext } from '../../context/AppDataContext';
import { LOCALE_OPTIONS } from '../../lib/i18n';
import { colors } from '../../lib/theme';
import type { AppLocale } from '../../lib/types';

export default function MoreScreen() {
  const { data, loading, locale, t, setLocale } = useAppDataContext();

  const version =
    Constants.expoConfig?.version ??
    Constants.nativeAppVersion ??
    '1.0.0';
  const build =
    Constants.nativeBuildVersion ??
    Constants.expoConfig?.ios?.buildNumber ??
    Constants.expoConfig?.android?.versionCode?.toString() ??
    'web';
  const appName = Constants.expoConfig?.name ?? 'ДеньПлан';

  if (loading || !data) {
    return (
      <SafeAreaView style={styles.safe}>
        <Muted>{t('loading')}</Muted>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View>
          <Title>{t('moreTitle')}</Title>
          <Subtitle>{t('moreSubtitle')}</Subtitle>
        </View>

        <Card style={styles.block}>
          <Text style={styles.sectionTitle}>{t('overviewTitle')}</Text>
          <Text style={styles.body}>{t('overviewIntro')}</Text>
          <View style={styles.bulletList}>
            <Text style={styles.bullet}>• {t('overviewTasks')}</Text>
            <Text style={styles.bullet}>• {t('overviewExpenses')}</Text>
            <Text style={styles.bullet}>• {t('overviewDiary')}</Text>
            <Text style={styles.bullet}>• {t('overviewOffline')}</Text>
          </View>
        </Card>

        <Card style={styles.block}>
          <Text style={styles.sectionTitle}>{t('settingsTitle')}</Text>
          <Text style={styles.fieldLabel}>{t('settingsLanguage')}</Text>
          <View style={styles.chips}>
            {LOCALE_OPTIONS.map((option) => (
              <Chip
                key={option.id}
                label={t(option.labelKey)}
                active={locale === option.id}
                onPress={() => void setLocale(option.id as AppLocale)}
              />
            ))}
          </View>
          <Muted>{t('settingsHint')}</Muted>
        </Card>

        <Card style={styles.block}>
          <Text style={styles.sectionTitle}>{t('versionTitle')}</Text>
          <InfoRow label={t('appNameLabel')} value={appName} />
          <InfoRow label={t('versionLabel')} value={version} />
          <InfoRow label={t('buildLabel')} value={String(build)} />
          <InfoRow label={t('platformLabel')} value={Platform.OS} />
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  content: {
    padding: 16,
    paddingBottom: 28,
    gap: 14,
  },
  block: {
    gap: 12,
  },
  sectionTitle: {
    color: colors.ink,
    fontSize: 17,
    fontWeight: '700',
  },
  body: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 22,
  },
  bulletList: {
    gap: 8,
  },
  bullet: {
    color: colors.ink,
    fontSize: 15,
    lineHeight: 22,
  },
  fieldLabel: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: '600',
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  infoLabel: {
    color: colors.muted,
    fontSize: 15,
    fontWeight: '600',
  },
  infoValue: {
    color: colors.accentMint,
    fontSize: 15,
    fontWeight: '700',
  },
});
