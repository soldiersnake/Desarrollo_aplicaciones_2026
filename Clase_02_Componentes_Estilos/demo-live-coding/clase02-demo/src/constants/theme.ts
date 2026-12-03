// 📝 NOTA PROFE: esto es un "design token" casero. Si mañana cambia el color de marca,
// se toca UN archivo y cambia toda la app. Va en /constants y NO en /assets:
// assets es para binarios (imágenes, fuentes); la configuración y la lógica van en src.
// (En el repo de la otra comisión estaba "mediumlateblue": typo de "mediumslateblue";
//  un nombre de color inválido no rompe la app, simplemente no pinta. Usamos hex para evitarlo.)

export const COLORS = {
  primary: '#7B68EE',   // mediumslateblue
  background: '#F5F5F5',
  card: '#FFFFFF',
  text: '#1A1A1A',
  textLight: '#6B7280',
  border: '#E5E7EB',
  success: '#D1FAE5',
  successText: '#065F46',
  danger: '#FEE2E2',
  dangerText: '#991B1B',
};

// 📝 Escala de espaciados: evita "números mágicos" (13, 17, 22…) sueltos por la app.
export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
};

export const RADIUS = {
  sm: 8,
  md: 16,
  pill: 999,
};
