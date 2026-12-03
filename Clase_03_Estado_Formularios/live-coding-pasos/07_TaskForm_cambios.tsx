  // ★ debajo de los useState: ¿el usuario ya pasó por el campo?
  const [touchedTitle, setTouchedTitle] = useState(false);
  const [touchedDescription, setTouchedDescription] = useState(false);

  // ★ estado DERIVADO: se recalcula en cada render (no es useState)
  const titleError = touchedTitle && title.trim().length < 5;
  const descriptionError = touchedDescription && description.trim().length < 10;

  // ★ handleAddTask completo: agregá las líneas marcadas
  const handleAddTask = () => {
    setTouchedTitle(true); // ★ al intentar guardar, mostramos todos los errores
    setTouchedDescription(true); // ★
    if (title.trim().length < 5 || description.trim().length < 10) return; // ★ valores, no titleError

    const task: Task = {
      title: title.trim(),
      description: description.trim(),
      category,
      createdAt: new Date(),
    };

    console.log('Tarea creada:', task);
    Alert.alert('Éxito', 'Tarea capturada localmente');

    setTitle('');
    setDescription('');
    setCategory('Trabajo');
    setTouchedTitle(false); // ★ el reset también limpia los "tocados"
    setTouchedDescription(false); // ★
  };

      {/* ★ input del título: onBlur + estilo de error + mensaje */}
      <TextInput
        value={title}
        onChangeText={setTitle}
        onBlur={() => setTouchedTitle(true)}
        placeholder="Ej: Estudiar useState"
        style={[styles.input, titleError && styles.inputError]}
      />
      {titleError && <Text style={styles.error}>El título debe tener al menos 5 caracteres.</Text>}

      {/* ★ lo mismo en la descripción */}
      <TextInput
        value={description}
        onChangeText={setDescription}
        onBlur={() => setTouchedDescription(true)}
        placeholder="¿Qué hay que hacer?"
        multiline
        style={[styles.input, styles.multiline, descriptionError && styles.inputError]}
      />
      {descriptionError && (
        <Text style={styles.error}>La descripción debe tener al menos 10 caracteres.</Text>
      )}

  // ★ estilos nuevos
  inputError: { borderColor: COLORS.dangerText },
  error: { color: COLORS.dangerText, fontSize: 13, marginTop: 4 },
