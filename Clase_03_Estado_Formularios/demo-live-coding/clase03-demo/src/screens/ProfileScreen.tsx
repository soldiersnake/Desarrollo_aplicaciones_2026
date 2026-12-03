import { StyleSheet, Text, View } from 'react-native';
import { ProfileCard } from '../components/ProfileCard';
import { COLORS, SPACING } from '../constants/theme';

// 📝 NOTA PROFE: la SCREEN orquesta: decide QUÉ datos mostrar.
// La CARD solo sabe CÓMO dibujarlos. Hoy los datos están acá "de prueba";
// en el Módulo 7 van a venir de Firebase y la card no va a cambiar ni una línea.
export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mi Perfil</Text>

      <ProfileCard
        name="Ana Gómez"
        role="Desarrolladora Mobile"
        image="https://i.pravatar.cc/150?img=47"
      />
      <ProfileCard
        name="Carlos Ruiz"
        role="Diseñador UI"
        image="https://i.pravatar.cc/150?img=12"
        isActive={false}
      />
      <ProfileCard
        name="Lucía Fernández"
        role="Product Manager"
        image="https://i.pravatar.cc/150?img=32"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: SPACING.lg - 4,
    paddingTop: 60, // 📝 provisorio para el notch; en la Clase 5 lo resolvemos con SafeAreaView
  },
  title: { fontSize: 26, fontWeight: 'bold', color: COLORS.text, marginBottom: SPACING.lg - 4 },
});
