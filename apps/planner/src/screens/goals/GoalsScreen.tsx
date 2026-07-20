import { useLiveQuery } from 'drizzle-orm/expo-sqlite';
import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { addGoal, goalsQuery, removeGoal, toggleGoalDone } from '@/entities/goal/goalRepo';
import { colors, domainColors } from '@/shared/theme/colors';

const DOMAINS = ['바프', '코테', '창업', '묵상', '독서', '업무', '이직', '돈관리'];

export default function GoalsScreen() {
  const { data } = useLiveQuery(goalsQuery());
  const goals = data ?? [];

  const [title, setTitle] = useState('');
  const [domain, setDomain] = useState(DOMAINS[0]);
  const [type, setType] = useState<'project' | 'habit'>('project');

  const submit = () => {
    const t = title.trim();
    if (!t) return;
    addGoal({ title: t, domain, type });
    setTitle('');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <FlatList
        data={goals}
        keyExtractor={(g) => String(g.id)}
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={
          <View>
            <Text style={styles.title}>목표</Text>
            <Text style={styles.sub}>도메인 · 타입을 정해 목표를 추가하세요</Text>

            <View style={styles.form}>
              <TextInput
                value={title}
                onChangeText={setTitle}
                placeholder="예: 3개월 바프 / 코테 200문제"
                placeholderTextColor={colors.muted}
                style={styles.input}
                onSubmitEditing={submit}
                returnKeyType="done"
              />
              <View style={styles.chips}>
                {DOMAINS.map((d) => {
                  const on = d === domain;
                  const c = domainColors[d] ?? colors.accent;
                  return (
                    <Pressable
                      key={d}
                      onPress={() => setDomain(d)}
                      style={[styles.chip, on && { backgroundColor: c, borderColor: c }]}
                    >
                      <Text style={[styles.chipText, on && styles.chipTextOn]}>{d}</Text>
                    </Pressable>
                  );
                })}
              </View>
              <View style={styles.typeRow}>
                {(['project', 'habit'] as const).map((tp) => {
                  const on = tp === type;
                  return (
                    <Pressable key={tp} onPress={() => setType(tp)} style={[styles.typeBtn, on && styles.typeBtnOn]}>
                      <Text style={[styles.typeText, on && styles.typeTextOn]}>
                        {tp === 'project' ? '마감형' : '반복형'}
                      </Text>
                    </Pressable>
                  );
                })}
                <Pressable onPress={submit} style={styles.addBtn}>
                  <Text style={styles.addText}>추가</Text>
                </Pressable>
              </View>
            </View>

            <Text style={styles.listLabel}>내 목표 {goals.length}개</Text>
          </View>
        }
        ListEmptyComponent={<Text style={styles.empty}>아직 목표가 없어요. 위에서 하나 추가해봐요 🙂</Text>}
        renderItem={({ item }) => {
          const done = item.status === 'done';
          const c = domainColors[item.domain] ?? colors.accent;
          return (
            <View style={[styles.card, done && styles.cardDone]}>
              <Pressable
                onPress={() => toggleGoalDone(item.id, !done)}
                style={[styles.check, done && styles.checkOn]}
                hitSlop={6}
              >
                {done ? <Text style={styles.checkMark}>✓</Text> : null}
              </Pressable>
              <View style={styles.cardBody}>
                <Text style={[styles.goalTitle, done && styles.goalTitleDone]}>{item.title}</Text>
                <View style={styles.metaRow}>
                  <View style={[styles.dot, { backgroundColor: c }]} />
                  <Text style={styles.meta}>
                    {item.domain} · {item.type === 'habit' ? '반복형' : '마감형'}
                  </Text>
                </View>
              </View>
              <Pressable onPress={() => removeGoal(item.id)} hitSlop={8}>
                <Text style={styles.del}>✕</Text>
              </Pressable>
            </View>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  list: { padding: 20, paddingBottom: 40, gap: 10 },
  title: { color: colors.text, fontSize: 28, fontWeight: '800' },
  sub: { color: colors.muted, fontSize: 14, marginTop: 6 },
  form: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    marginTop: 16,
    gap: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 15,
    color: colors.text,
    backgroundColor: colors.bg,
  },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  chipText: { color: colors.muted, fontSize: 13, fontWeight: '600' },
  chipTextOn: { color: '#fff' },
  typeRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  typeBtn: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  typeBtnOn: { backgroundColor: colors.accentSoft, borderColor: colors.accent },
  typeText: { color: colors.muted, fontSize: 13, fontWeight: '700' },
  typeTextOn: { color: colors.accent },
  addBtn: {
    marginLeft: 'auto',
    backgroundColor: colors.accent,
    borderRadius: 10,
    paddingHorizontal: 18,
    paddingVertical: 9,
  },
  addText: { color: '#fff', fontWeight: '800', fontSize: 14 },
  listLabel: { color: colors.muted, fontSize: 13, fontWeight: '700', marginTop: 22, marginBottom: 4 },
  empty: { color: colors.muted, fontSize: 14, textAlign: 'center', marginTop: 24 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
  },
  cardDone: { backgroundColor: '#F6F3EE' },
  cardBody: { flex: 1, marginLeft: 12 },
  goalTitle: { color: colors.text, fontSize: 16, fontWeight: '700' },
  goalTitleDone: { color: colors.muted, textDecorationLine: 'line-through' },
  metaRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4, gap: 6 },
  dot: { width: 7, height: 7, borderRadius: 4 },
  meta: { color: colors.muted, fontSize: 12 },
  check: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkOn: { backgroundColor: colors.success, borderColor: colors.success },
  checkMark: { color: '#fff', fontSize: 15, fontWeight: '900' },
  del: { color: colors.muted, fontSize: 16, fontWeight: '700', paddingLeft: 6 },
});
