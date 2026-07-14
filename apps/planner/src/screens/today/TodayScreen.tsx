import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, domainColors } from '@/shared/theme/colors';

type TodayItem = {
  id: string;
  time: string;
  slot: string;
  title: string;
  domain: string;
  kind: 'habit' | 'task';
  nudge?: string;
};

// TODO: 실제 데이터로 교체 (지금은 유저 삶 기반 목업)
const TODAY: TodayItem[] = [
  { id: '1', time: '07:00', slot: '아침', title: '말씀 묵상 10분', domain: '묵상', kind: 'habit' },
  { id: '2', time: '10:00', slot: '오전', title: 'PR 리뷰 · 컨펌', domain: '업무', kind: 'task' },
  { id: '3', time: '14:00', slot: '오후', title: '코테 1문제', domain: '코테', kind: 'task' },
  {
    id: '4',
    time: '19:30',
    slot: '저녁',
    title: '하체 운동 (바프)',
    domain: '운동',
    kind: 'habit',
    nudge: '이틀 쉬었어요 — 오늘은 가볍게라도 🙂',
  },
  { id: '5', time: '22:00', slot: '자기 전', title: '독서 30p', domain: '독서', kind: 'habit' },
];

const DAYS = ['일', '월', '화', '수', '목', '금', '토'];

function greeting(hour: number) {
  if (hour < 6) return '늦은 밤이에요';
  if (hour < 12) return '좋은 아침이에요';
  if (hour < 18) return '오후도 힘내요';
  return '오늘 하루 수고했어요';
}

export default function TodayScreen() {
  const [done, setDone] = useState<Record<string, boolean>>({});
  const now = useMemo(() => new Date(), []);
  const doneCount = Object.values(done).filter(Boolean).length;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.date}>
          {now.getMonth() + 1}월 {now.getDate()}일 ({DAYS[now.getDay()]})
        </Text>
        <Text style={styles.hello}>{greeting(now.getHours())} 👋</Text>
        <Text style={styles.sub}>
          오늘 {TODAY.length}개 중 <Text style={styles.subStrong}>{doneCount}개</Text> 완료. 딱 지금 것만 하면 돼요.
        </Text>

        <View style={styles.list}>
          {TODAY.map((item) => {
            const isDone = !!done[item.id];
            const color = domainColors[item.domain] ?? colors.accent;
            return (
              <Pressable
                key={item.id}
                onPress={() => setDone((d) => ({ ...d, [item.id]: !d[item.id] }))}
                style={({ pressed }) => [styles.card, pressed && styles.cardPressed, isDone && styles.cardDone]}
              >
                <View style={styles.timeCol}>
                  <Text style={styles.slot}>{item.slot}</Text>
                  <Text style={styles.time}>{item.time}</Text>
                </View>
                <View style={[styles.dot, { backgroundColor: color }]} />
                <View style={styles.body}>
                  <Text style={[styles.title, isDone && styles.titleDone]}>{item.title}</Text>
                  <Text style={styles.meta}>
                    {item.kind === 'habit' ? '반복 습관' : '마감형'} · {item.domain}
                  </Text>
                  {item.nudge && !isDone ? <Text style={styles.nudge}>{item.nudge}</Text> : null}
                </View>
                <View style={[styles.check, isDone && styles.checkDone]}>
                  {isDone ? <Text style={styles.checkMark}>✓</Text> : null}
                </View>
              </Pressable>
            );
          })}
        </View>

        <Text style={styles.footer}>연예인 몸이 아니라, 3달 전의 나보다.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  scroll: { padding: 20, paddingBottom: 40 },
  date: { color: colors.muted, fontSize: 14, fontWeight: '600' },
  hello: { color: colors.text, fontSize: 28, fontWeight: '800', marginTop: 4 },
  sub: { color: colors.muted, fontSize: 15, marginTop: 8, lineHeight: 21 },
  subStrong: { color: colors.accent, fontWeight: '800' },
  list: { marginTop: 22, gap: 12 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardPressed: { opacity: 0.7 },
  cardDone: { backgroundColor: '#F6F3EE' },
  timeCol: { width: 52 },
  slot: { color: colors.muted, fontSize: 11, fontWeight: '600' },
  time: { color: colors.text, fontSize: 13, fontWeight: '700', marginTop: 2 },
  dot: { width: 8, height: 8, borderRadius: 4, marginHorizontal: 12 },
  body: { flex: 1 },
  title: { color: colors.text, fontSize: 16, fontWeight: '700' },
  titleDone: { color: colors.muted, textDecorationLine: 'line-through' },
  meta: { color: colors.muted, fontSize: 12, marginTop: 3 },
  nudge: { color: colors.accent, fontSize: 12.5, marginTop: 6, fontWeight: '600' },
  check: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
  },
  checkDone: { backgroundColor: colors.success, borderColor: colors.success },
  checkMark: { color: '#fff', fontSize: 15, fontWeight: '900' },
  footer: { color: colors.muted, fontSize: 13, textAlign: 'center', marginTop: 32, fontStyle: 'italic' },
});
