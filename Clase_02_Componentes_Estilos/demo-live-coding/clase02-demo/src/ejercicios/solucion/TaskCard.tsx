import { StyleSheet, Text, View } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../../constants/theme';

// SOLUCIÓN Ej. 1 (+ desafío Ej. 3: variante "status")
type Status = 'pendiente' | 'en-curso' | 'hecha';

type Props = {
  title: string;
  dueLabel: string;
  status?: Status; // 📝 desafío: variante visual controlada por una prop
};

const STATUS_LABEL: Record<Status, string> = {
  pendiente: 'Pendiente',
  'en-curso': 'En curso',
  hecha: 'Hecha',
};

export function TaskCard({ title, dueLabel, status = 'pendiente' }: Props) {
  return (
    <View style={[styles.card, status === 'hecha' && styles.cardDone]}>
      <View style={styles.row}>
        <Text style={[styles.title, status === 'hecha' && styles.titleDone]}>{title}</Text>
        <View style={[styles.badge, styles[status]]}>
          <Text style={styles.badgeText}>{STATUS_LABEL[status]}</Text>
        </View>
      </View>
      <Text style={styles.due}>Vence: {dueLabel}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    padding: SPACING.md,
    borderRadius: RADIUS.md,
    marginBottom: SPACING.sm + 4,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  cardDone: { opacity: 0.6 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: SPACING.sm },
  title: { flex: 1, fontSize: 17, fontWeight: '600', color: COLORS.text },
  titleDone: { textDecorationLine: 'line-through' },
  due: { fontSize: 13, color: COLORS.textLight, marginTop: SPACING.xs },
  badge: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: RADIUS.pill },
  badgeText: { fontSize: 12, fontWeight: '600', color: COLORS.text },
  // 📝 claves con el mismo nombre que el status → styles[status] elige la variante
  pendiente: { backgroundColor: '#FEF3C7' },
  'en-curso': { backgroundColor: '#DBEAFE' },
  hecha: { backgroundColor: COLORS.success },
});
