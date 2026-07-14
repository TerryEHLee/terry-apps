import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '@/shared/theme/colors';

export default function GoalsScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.wrap}>
        <Text style={styles.title}>목표</Text>
        <Text style={styles.sub}>도메인별 목표 (이직 · 코테 · 바프 · 창업 · 묵상 · 독서 · 업무)</Text>
        <Text style={styles.body}>
          마감형 프로젝트 + 반복형 습관을 도메인별로.{'\n'}버퍼(넉넉히 미리 달성)와 크기/우선순위도 여기서 — 곧 만들어요.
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
