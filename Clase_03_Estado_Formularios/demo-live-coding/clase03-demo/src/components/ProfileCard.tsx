import { Image, StyleSheet, Text, View } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../constants/theme';

// 📝 NOTA PROFE: "type Props" es el CONTRATO del componente: qué datos necesita para dibujarse.
// En JS sería lo mismo sin tipos: function ProfileCard({ name, role, image, isActive }).
// El "?" vuelve opcional la prop → la pantalla no está obligada a pasarla.
type Props = {
  name: string;
  role: string;
  image: string;
  isActive?: boolean;
};

// 📝 Export NOMBRADO para componentes (autocompletado + no lo podés importar con otro nombre).
// Las screens, en cambio, suelen ir con export default (lo vamos a aprovechar en React Navigation).
export function ProfileCard({ name, role, image, isActive = true }: Props) {
  // ↑ "= true" es el valor por defecto si la prop no llega.
  return (
    <View style={styles.card}>
      {/* 📝 Imagen REMOTA: sin width/height NO se ve (en la web se autoajusta, acá no). */}
      <Image source={{ uri: image }} style={styles.avatar} />

      <View style={styles.info}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.role}>{role}</Text>

        {/* 📝 Composición de estilos: array [base, variante]. Gana el ÚLTIMO que define la propiedad.
            Es el reemplazo de los className condicionales de la web. */}
        <View style={[styles.badge, isActive ? styles.active : styles.inactive]}>
          <Text style={[styles.badgeText, isActive ? styles.activeText : styles.inactiveText]}>
            {isActive ? 'Activo' : 'Inactivo'}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row', // 📝 imagen al lado del texto (el default en RN es 'column')
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.sm + 4,
    borderWidth: 1,
    borderColor: COLORS.border,
    // 📝 Sombras: iOS usa shadow*, Android usa elevation. Hay que poner las dos.
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32, // 📝 la mitad del tamaño = círculo
    backgroundColor: COLORS.border, // se ve gris mientras carga
  },
  info: {
    marginLeft: SPACING.md,
    flex: 1, // 📝 ocupa el espacio restante: el texto largo hace wrap en vez de salirse
  },
  name: { fontSize: 18, fontWeight: 'bold', color: COLORS.text },
  role: { fontSize: 14, color: COLORS.textLight, marginTop: 2 },
  badge: {
    alignSelf: 'flex-start', // 📝 sin esto, el badge se estira a todo el ancho (no hay inline-block)
    marginTop: SPACING.sm,
    paddingHorizontal: 10,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.pill,
  },
  badgeText: { fontSize: 12, fontWeight: '600' },
  active: { backgroundColor: COLORS.success },
  inactive: { backgroundColor: COLORS.danger },
  // 📝 El color se pone en el Text: un View NO le hereda el color a sus textos.
  activeText: { color: COLORS.successText },
  inactiveText: { color: COLORS.dangerText },
});
