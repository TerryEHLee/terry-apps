import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '@/shared/theme/colors';

export default function PlanScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.wrap}>
        <Text style={styles.title}>계획</Text>
        <Text style={styles.sub}>인생 → 년 → 월 → 주 → 일 캐스케이드</Text>
        <Text style={styles.body}>
          큰 목표를 시간 지평별로 펼치고, 오늘 할 일까지 이어주는 화면.{'\n'}이 앱의 진짜 승부처 — 곧 만들어요.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  wrap: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { color: colors.text, fontSize: 28, fontWeight: '800' },
  sub: { color: colors.accent, fontSize: 15, fontWeight: '700', marginTop: 8 },
  body: { color: colors.muted, fontSize: 15, marginTop: 16, lineHeight: 22 },
});
