import { StyleSheet, Text, View } from 'react-native';
import StatusBadge from '../components/StatusBadge';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';

export default function WelcomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>TaskFlow</Text>
      <Text style={styles.subtitle}>Checkpoint 1: Estructura Base</Text>
      <StatusBadge label="Estructura base lista" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,                  // ocupa toda la pantalla
    backgroundColor: colors.background,
    alignItems: 'center',     // centrado horizontal (eje cruzado)
    justifyContent: 'center', // centrado vertical (eje principal = column)
    padding: spacing.lg,
  },
  title: {
    fontSize: 44,
    fontWeight: 'bold',
    color: colors.primary,
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 18,
    color: colors.textPrimary,
    marginTop: spacing.sm,
  },
});
