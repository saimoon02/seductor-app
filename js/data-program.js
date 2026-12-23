/* Programa completo de Seductor:
 * - 7 preguntas de diagnóstico
 * - 30 días de transformación (6 etapas x 5 días)
 * - 6 módulos de la Academia (24 lecciones)
 * - Manual de citas (4 pestañas)
 * - 18 misiones reales (3 niveles)
 */
window.SEDUCTOR_PROGRAM = {
  diagnosticQuestions: [
    {
      id: "q1",
      dimension: "soltura",
      title: "Entras a una reunión donde conoces a una sola persona. ¿Qué haces?",
      options: [
        { text: "Busco una excusa para irme pronto.", score: 1 },
        { text: "Me quedo pegado al teléfono junto a mi conocido.", score: 2 },
        { text: "Saludo a un par de personas si me las presentan.", score: 3 },
        { text: "Me presento por mi cuenta y abro charla con naturalidad.", score: 4 }
      ]
    },
    {
      id: "q2",
      dimension: "rechazo",
      title: "Alguien que te gusta te dice que no. ¿Qué pasa después?",
      options: [
        { text: "Me afecta durante semanas y dudo de mí.", score: 1 },
        { text: "Me cierro unos días y repaso qué hice mal.", score: 2 },
        { text: "Me molesta un rato, pero lo acepto y sigo.", score: 3 },
        { text: "Agradezco la claridad y sigo tranquilo con mi día.", score: 4 }
      ]
    },
    {
      id: "q3",
      dimension: "confianza",
      title: "¿Cómo describirías la forma en que te hablas a ti mismo?",
      options: [
        { text: "Muy duro. Casi siempre me critico.", score: 1 },
        { text: "Dudo bastante antes de intentar algo nuevo.", score: 2 },
        { text: "Neutral: unos días seguro, otros inseguro.", score: 3 },
        { text: "Directo y constructivo, incluso cuando fallo.", score: 4 }
      ]
    },
    {
      id: "q4",
      dimension: "experiencia",
      title: "En el último mes, ¿cuántas conversaciones tuviste con personas nuevas?",
      options: [
        { text: "Ninguna.", score: 1 },
        { text: "Una o dos, por obligación.", score: 2 },
        { text: "Entre tres y cinco conversaciones reales.", score: 3 },
        { text: "Más de seis, en distintos contextos.", score: 4 }
      ]
    },
    {
      id: "q5",
      dimension: "conversacion",
      title: "Cuando una charla se queda en silencio, ¿qué haces?",
      options: [
        { text: "Me bloqueo y quiero desaparecer.", score: 1 },
        { text: "Lanzo cualquier pregunta rápida para tapar el silencio.", score: 2 },
        { text: "Espero unos segundos y retomo un tema anterior.", score: 3 },
        { text: "Lo disfruto tranquilo y uso la pausa para conectar.", score: 4 }
      ]
    },
    {
      id: "q6",
      dimension: "confianza",
      title: "¿Qué es lo que más te cuesta hoy?",
      options: [
        { text: "Mostrar interés sin miedo a incomodar o ser rechazado.", score: 1 },
        { text: "Dar el primer paso y romper el hielo.", score: 2 },
        { text: "Sostener la conversación con humor y fluidez.", score: 3 },
        { text: "Cerrar con claridad y pasar a una cita real.", score: 4 }
      ]
    },
    {
      id: "q7",
      dimension: "soltura",
      title: "Cuando llegas a un lugar nuevo, ¿cómo sientes tu presencia y postura?",
      options: [
        { text: "Intento pasar desapercibido y ocupar poco espacio.", score: 1 },
        { text: "Un poco tenso al inicio hasta que me acostumbro.", score: 2 },
        { text: "Cómodo, aunque a veces me distraigo con el celular.", score: 3 },
        { text: "Espalda recta, mirada calma y atento al entorno.", score: 4 }
      ]
    }
  ],

  stages: [
    {
      id: "stage-1",
      range: "Días 1–5",
      title: "Supera la timidez",
      description: "Entiende qué te frena y da los primeros pasos pequeños.",
      image: "assets/stage-timidez.jpg"
    },
    {
      id: "stage-2",
      range: "Días 6–10",
      title: "Mentalidad y presencia",
      description: "Construye calma interna, iniciativa y respeto propio.",
      image: "assets/mod-mentalidad.jpg"
    },
    {
      id: "stage-3",
      range: "Días 11–15",
      title: "Tu imagen personal",
      description: "Proyecta seguridad antes de decir tu primera palabra.",
      image: "assets/mod-imagen.jpg"
    },
    {
      id: "stage-4",
      range: "Días 16–20",
      title: "El arte de conversar",
      description: "Inicia charlas reales, sostén silencios y conecta con humor.",
      image: "assets/mod-conversacion.jpg"
    },
    {
      id: "stage-5",
      range: "Días 21–25",
      title: "Dinámicas de atracción",
      description: "Muestra intención clara y evita la zona de amigos.",
      image: "assets/mod-atraccion.jpg"
    },
    {
      id: "stage-6",
      range: "Días 26–30",
      title: "Citas y consolidación",
      description: "Lidera encuentros memorables y hazlo tu nuevo estándar.",
      image: "assets/mod-habilidades.jpg"
    }
  ],

  days: [
    // ETAPA 1
    {
      day: 1, stageId: "stage-1", title: "Identifica tus inseguridades", duration: "4 min", dimension: "confianza", xp: 25,
      lesson: [
        "La timidez se alimenta de lo que no se nombra. «Soy malo para hablar» es una etiqueta enorme que no puedes trabajar; «me bloqueo cuando no sé qué decir después del saludo» es un problema concreto, y los problemas concretos tienen solución.",
        "Hoy no vas a cambiar nada de golpe: vas a mirar con honestidad. Cuando bajas un miedo de la cabeza al papel, pierde la mitad de su peso."
      ],
      exercise: "Escribe tres situaciones sociales que evitas. Al lado de cada una, anota qué temes exactamente que pase y qué tan probable es del 1 al 10.",
      mission: "Saluda a una persona con la que normalmente no hablas: el portero, una vecina o alguien del trabajo."
    },
    {
      day: 2, stageId: "stage-1", title: "Comprende el miedo al rechazo", duration: "5 min", dimension: "rechazo", xp: 25,
      lesson: [
        "El rechazo rara vez es un juicio total sobre tu valor como hombre. La mayoría de las veces es compatibilidad, momento o contexto: alguien ocupado, en otra etapa o con otros gustos.",
        "Cuando confundes un «no» con una derrota personal, evitas intentarlo. Cuando lo tratas como información limpia, ganas libertad para actuar con naturalidad."
      ],
      exercise: "Recuerda un rechazo que te dolió. Escribe tres explicaciones posibles que no tengan nada que ver con que tú valgas menos.",
      mission: "Haz una pregunta sencilla en voz alta a un desconocido hoy (una dirección, una hora o recomendación en tienda)."
    },
    {
      day: 3, stageId: "stage-1", title: "Cambia tus creencias limitantes", duration: "5 min", dimension: "confianza", xp: 25,
      lesson: [
        "Frases automáticas como «no soy suficiente», «seguro le voy a molestar» o «los que atraen nacen así» funcionan como filtros que te obligan a actuar pequeño.",
        "No necesitas repetir afirmaciones falsas. Necesitas reemplazar juicios absolutos por hipótesis realistas que puedas comprobar con acciones pequeñas."
      ],
      exercise: "Anota dos frases que sueles repetirte cuando ves a alguien que te interesa y reescríbelas en versión realista y útil.",
      mission: "Mantén la mirada dos segundos con calma y una leve sonrisa cuando agradezcas al cajero o barista."
    },
    {
      day: 4, stageId: "stage-1", title: "Desarrolla tu autoestima", duration: "4 min", dimension: "confianza", xp: 25,
      lesson: [
        "La autoestima sólida no viene de que te aplaudan afuera, sino de cumplir las promesas que te haces a ti mismo. Cada vez que cumples algo pequeño, tu mente registra: «puedo confiar en mí».",
        "Empieza por hábitos que respetas hoy: dormir bien, entrenar, ordenar tu espacio y terminar lo que empezaste."
      ],
      exercise: "Escribe tres cosas concretas que has hecho bien en los últimos 30 días y una promesa pequeña que cumplirás hoy antes de dormir.",
      mission: "Cumple la promesa que escribiste sin posponerla y registra cómo te sientes al terminarla."
    },
    {
      day: 5, stageId: "stage-1", title: "Tus primeras interacciones", duration: "5 min", dimension: "experiencia", xp: 25,
      lesson: [
        "La teoría calma la mente, pero solo la acción cambia el cerebro. El objetivo de hoy no es conquistar a nadie, sino acumular evidencia de que iniciar una breve charla es seguro y cotidiano.",
        "Tres segundos de acción valen más que tres horas imaginando el escenario perfecto."
      ],
      exercise: "Anota dos lugares cotidianos que visitas cada semana donde podrías hacer un comentario de 10 segundos.",
      mission: "Inicia una microconversación de al menos dos frases con alguien en una fila, ascensor o cafetería."
    },

    // ETAPA 2
    {
      day: 6, stageId: "stage-2", title: "Toma la iniciativa", duration: "4 min", dimension: "soltura", xp: 25,
      lesson: [
        "El tímido espera la señal perfecta que casi nunca llega; el hombre seguro crea un punto de partida con respeto y calma. No se trata de imponerse, sino de decidir.",
        "Cuando ves a alguien interesante o surge un plan que quieres vivir, darte un límite de tres segundos para moverte corta la sobrepensadera."
      ],
      exercise: "Describe una situación reciente donde te quedaste callado queriendo actuar. ¿Cuál habría sido la primera frase simple?",
      mission: "Propón un plan concreto hoy a un amigo o conocido (café, llamada o entrenamiento) sin preguntar «¿tú qué quieres hacer?»."
    },
    {
      day: 7, stageId: "stage-2", title: "El poder de ser tú mismo", duration: "4 min", dimension: "confianza", xp: 25,
      lesson: [
        "Actuar un personaje cansa y se nota. Las personas conectan con la coherencia: alguien que no esconde sus gustos, que tiene opiniones propias y que no intenta agradar a todo el mundo.",
        "Ser tú mismo no significa quedarte quieto; significa mostrar la mejor versión de quien ya eres con honestidad."
      ],
      exercise: "Lista tres temas que te apasionan de verdad y una opinión personal que normalmente te guardas por miedo a discrepar.",
      mission: "Expresa una preferencia propia con calma en una conversación hoy, aunque sea distinta a la del grupo."
    },
    {
      day: 8, stageId: "stage-2", title: "Construye una vida atractiva", duration: "5 min", dimension: "experiencia", xp: 25,
      lesson: [
        "Es difícil sostener conversaciones magnéticas cuando tu rutina entera gira en torno al trabajo y la pantalla. No necesitas lujos: necesitas proyectos, movimiento y curiosidad.",
        "Un hombre con una agenda que disfruta nunca busca aprobación con urgencia."
      ],
      exercise: "Elige una actividad presencial nueva (deporte, clase, evento o club) que te gustaría probar este mes y anota una fecha posible.",
      mission: "Bloquea en tu calendario un espacio real para un hobby o salida presencial esta misma semana."
    },
    {
      day: 9, stageId: "stage-2", title: "Energía masculina en calma", duration: "5 min", dimension: "confianza", xp: 25,
      lesson: [
        "La presencia no se grita. Hablar más lento, pausar antes de responder y no moverse con prisa comunican una seguridad que muy pocos proyectan hoy.",
        "La calma es magnética porque transmite que tienes el control de tus emociones incluso en un entorno nuevo."
      ],
      exercise: "Identifica un momento del día donde sueles acelerarte o hablar muy rápido y define una señal para bajar el ritmo.",
      mission: "En tus próximas tres conversaciones, haz una pausa de un segundo antes de responder."
    },
    {
      day: 10, stageId: "stage-2", title: "La mirada y la voz", duration: "4 min", dimension: "soltura", xp: 25,
      lesson: [
        "Tu voz debe salir con volumen claro y ritmo estable; tu mirada debe sostenerse con calidez, no como un reto. Esos dos ajustes multiplican el respeto que recibes en segundos.",
        "No bajes la mirada primero con miedo ni cierres tus frases como si pidieras permiso."
      ],
      exercise: "Graba una nota de voz de 30 segundos presentándote con calma y escúchala para detectar muletillas o prisa.",
      mission: "Saluda hoy a tres personas usando su nombre si lo conoces, voz firme y contacto visual tranquilo."
    },

    // ETAPA 3
    {
      day: 11, stageId: "stage-3", title: "Básicos que elevan tu presencia", duration: "4 min", dimension: "confianza", xp: 25,
      lesson: [
        "No necesitas ropa cara para verte impecable. El ajuste correcto, colores neutros que combinan (negro, blanco, gris, azul marino) y calzado limpio hacen el 90% del trabajo.",
        "Cuando te ves bien en el espejo, tu postura cambia automáticamente antes de salir de casa."
      ],
      exercise: "Elige una prenda que no te queda bien o esté gastada para retirar y define dos combinaciones ganadoras con lo que ya tienes.",
      mission: "Sal hoy vestido como si pudieras cruzarte con alguien importante en cualquier momento."
    },
    {
      day: 12, stageId: "stage-3", title: "Higiene, aroma y detalles", duration: "4 min", dimension: "confianza", xp: 25,
      lesson: [
        "Los detalles invisibles son los que más se notan de cerca: uñas limpias, cabello o barba definidos, aliento fresco y una fragancia sutil que no invada el cuarto.",
        "Cuidarte manda un mensaje silencioso: te valoras y prestas atención."
      ],
      exercise: "Crea tu checklist de 5 minutos antes de salir (rostro, barba/pelo, aroma, calzado y aliento).",
      mission: "Agenda o realiza un ajuste de cuidado personal esta semana (corte de pelo, barba o limpieza de calzado)."
    },
    {
      day: 13, stageId: "stage-3", title: "Lenguaje corporal abierto", duration: "5 min", dimension: "soltura", xp: 25,
      lesson: [
        "Cruzar los brazos, encorvar los hombros o mirar el celular todo el tiempo levantan una barrera visible. Abrir el torso y relajar los hombros hacia atrás te hace accesible y fuerte a la vez.",
        "Tu cuerpo habla mucho antes de que pronuncies la primera frase."
      ],
      exercise: "Anota en qué situaciones sueles refugiarte en el teléfono o encoger la postura.",
      mission: "Durante una salida o espera de 10 minutos, guarda el celular y mantén postura abierta observando tu entorno."
    },
    {
      day: 14, stageId: "stage-3", title: "Ocupa tu espacio sin pedir permiso", duration: "4 min", dimension: "soltura", xp: 25,
      lesson: [
        "Cuando entras a un lugar, camina con intención. No te pegues a las paredes ni te encogas en la silla como si estorbaras. Ocupar tu espacio con respeto es una señal clara de seguridad.",
        "Los gestos lentos y amplios transmiten comodidad real."
      ],
      exercise: "Practica entrar a una habitación, detenerte un segundo, mirar con calma el entorno y caminar hacia tu asiento.",
      mission: "Hoy entra a tres lugares distintos con hombros sueltos, paso pausado y cabeza en alto."
    },
    {
      day: 15, stageId: "stage-3", title: "Primera impresión en 7 segundos", duration: "5 min", dimension: "experiencia", xp: 25,
      lesson: [
        "En pocos segundos la gente evalúa tu energía: postura, expresión facial, ropa y claridad al saludar. Una sonrisa leve y genuina te vuelve confiable al instante.",
        "La presencia no busca intimidar; busca atraer con tranquilidad."
      ],
      exercise: "Escribe qué tres adjetivos quieres que alguien sienta en los primeros 7 segundos de conocerte.",
      mission: "Aplica los 4 pilares juntos hoy: postura abierta, paso calmo, mirada cálida y saludo claro."
    },

    // ETAPA 4
    {
      day: 16, stageId: "stage-4", title: "Rompe el hielo de forma natural", duration: "4 min", dimension: "conversacion", xp: 25,
      lesson: [
        "Olvida los guiones artificiales. Las mejores aperturas salen de lo que está pasando frente a ambos: el café, la música, un libro, un perro o una situación curiosa.",
        "Observación + comentario ligero = conversación humana sin presión."
      ],
      exercise: "Escribe tres aperturas naturales basadas en lugares que realmente visitas (café, gimnasio, reunión o trabajo).",
      mission: "Usa una observación real del momento para abrir charla con alguien nuevo hoy."
    },
    {
      day: 17, stageId: "stage-4", title: "Escucha activa y curiosidad", duration: "5 min", dimension: "conversacion", xp: 25,
      lesson: [
        "Hablar bien no es hablar más: es escuchar mejor. Cuando escuchas de verdad en vez de ensayar tu próxima frase, encuentras detalles emocionantes para continuar la conversación.",
        "La gente recuerda cómo la hiciste sentir cuando la escuchaste."
      ],
      exercise: "Anota tres preguntas abiertas que despierten emociones (ej. «¿qué fue lo mejor de eso?» en vez de «¿en qué trabajas?»).",
      mission: "En una conversación de hoy, haz una pregunta de seguimiento usando un detalle que la otra persona mencionó."
    },
    {
      day: 18, stageId: "stage-4", title: "Humor ligero y juego verbal", duration: "4 min", dimension: "conversacion", xp: 25,
      lesson: [
        "No necesitas ser comediante. Basta con no tomarte demasiado en serio, notar lo absurdo de lo cotidiano y usar una sonrisa en la voz.",
        "El humor relajado crea complicidad más rápido que cualquier lista de datos."
      ],
      exercise: "Piensa en un rasgo inofensivo tuyo del que puedas reírte con elegancia (ej. tardar en decidir el café o bailar con entusiasmo).",
      mission: "Incluye un comentario ligero o broma amable en una charla cotidiana hoy."
    },
    {
      day: 19, stageId: "stage-4", title: "Domina los silencios", duration: "4 min", dimension: "conversacion", xp: 25,
      lesson: [
        "Un silencio de tres segundos solo es incómodo si tú te pones tenso. Si respiras, sonríes tranquilo y sostienes la calma, la pausa añade magnetismo.",
        "El hombre seguro no llena cada vacío por ansiedad."
      ],
      exercise: "Elige dos frases puente del Banco de Conversaciones para cuando quieras cambiar de tema con soltura.",
      mission: "Permite una pausa natural de 2–3 segundos en una charla hoy sin apresurarte a rellenarla."
    },
    {
      day: 20, stageId: "stage-4", title: "Cuenta historias que conectan", duration: "5 min", dimension: "conversacion", xp: 25,
      lesson: [
        "Una anécdota breve de 30 segundos vale más que diez respuestas cortas. Usa una estructura simple: situación → detalle gracioso o inesperado → emoción.",
        "Las historias permiten que la otra persona te conozca y también comparta las suyas."
      ],
      exercise: "Redacta en tres líneas una anécdota real divertida de tu vida o de un viaje que puedas contar en cualquier reunión.",
      mission: "Cuenta esa historia corta hoy en una conversación y disfruta el ritmo."
    },

    // ETAPA 5
    {
      day: 21, stageId: "stage-5", title: "Intención clara: evita la friendzone", duration: "5 min", dimension: "rechazo", xp: 25,
      lesson: [
        "La friendzone suele nacer cuando escondes tu interés por miedo al rechazo y te comportas como un amigo más esperando que la otra persona adivine.",
        "Ser respetuoso y ser claro no son opuestos. Expresar un cumplido sincero o invitar a un café a solas marca tu intención desde el inicio."
      ],
      exercise: "Escribe cómo expresarías interés romántico a alguien que te atrae en una sola frase natural y respetuosa.",
      mission: "Haz un cumplido específico sobre la energía, estilo o forma de ser de alguien hoy."
    },
    {
      day: 22, stageId: "stage-5", title: "Tensión positiva y calibración", duration: "5 min", dimension: "conversacion", xp: 25,
      lesson: [
        "La atracción crece en la mezcla de calidez y chispa: interés genuino combinado con calma y un toque juguetón. Nunca se trata de presionar, sino de calibrar cómo responde el otro.",
        "Si ella se acerca y ríe, mantienes el ritmo; si se cierra, das espacio con total elegancia."
      ],
      exercise: "Anota dos señales claras de que una persona está cómoda conversando contigo y dos de que prefiere espacio.",
      mission: "Practica observar la energía y el ritmo de la otra persona antes de acelerar o retirarte."
    },
    {
      day: 23, stageId: "stage-5", title: "Lee señales reales de interés", duration: "4 min", dimension: "soltura", xp: 25,
      lesson: [
        "El interés real rara vez se esconde: ella sostiene la mirada, hace preguntas de vuelta, se ríe con facilidad, orienta su cuerpo hacia ti o alarga la conversación.",
        "Aprender a leer estas señales te da confianza para dar el siguiente paso en el momento justo."
      ],
      exercise: "Repasa una conversación reciente y detecta al menos dos señales verbales o no verbales que quizá pasaste por alto.",
      mission: "En tus charlas de hoy, observa lenguaje corporal: orientación del cuerpo, mirada y tono."
    },
    {
      day: 24, stageId: "stage-5", title: "Responde a pruebas con calma", duration: "5 min", dimension: "rechazo", xp: 25,
      lesson: [
        "A veces alguien lanza un comentario bromista o ligeramente retador para medir tu seguridad. Si te pones a la defensiva o te justificas demasiado, pierdes compostura.",
        "Una sonrisa tranquila y una respuesta ligera muestran solidez emocional."
      ],
      exercise: "Escribe una respuesta serena y con humor ante: «Seguro le dices eso a todas».",
      mission: "Practica no sobreexplicarte ni justificarte cuando alguien haga una broma hoy."
    },
    {
      day: 25, stageId: "stage-5", title: "Invita o pide contacto sin presión", duration: "4 min", dimension: "experiencia", xp: 25,
      lesson: [
        "Pedir el número no es un examen final. Es simplemente proponer continuar algo que ya estuvo agradable: «Me encantó conocerte, tomemos un café esta semana».",
        "Dos opciones de día y un plan simple hacen que decir que sí sea facilísimo."
      ],
      exercise: "Redacta tu invitación ideal de café/trago usando plan + dos opciones de día.",
      mission: "Completa el escenario «Una fiesta» o «Aplicación de citas» en el Simulador buscando el puntaje perfecto."
    },

    // ETAPA 6
    {
      day: 26, stageId: "stage-6", title: "Diseña una primera cita memorable", duration: "5 min", dimension: "experiencia", xp: 25,
      lesson: [
        "Evita el cine (no hablan) y las cenas formales eternas (mucha presión). Una primera cita ideal es un lugar acogedor, buena luz, conversación fácil y duración flexible de 60 a 90 minutos.",
        "Si hay química, siempre pueden caminar a un segundo sitio."
      ],
      exercise: "Elige tres lugares reales de tu ciudad ideales para una primera cita y anota por qué funcionan.",
      mission: "Revisa la pestaña «Ideas» en el Manual de citas y guarda tu plan favorito."
    },
    {
      day: 27, stageId: "stage-6", title: "Liderazgo relajado en la cita", duration: "5 min", dimension: "soltura", xp: 25,
      lesson: [
        "Liderar no es mandar: es quitar fricción. Elige el lugar, confirma el mismo día con un mensaje corto, llega cinco minutos antes y mantén buen humor si algo cambia.",
        "Cuando ella no tiene que preocuparse por la logística, puede relajarse y disfrutar contigo."
      ],
      exercise: "Revisa el checklist «Antes» del Manual de citas y marca los puntos que aplicarás en tu próxima salida.",
      mission: "Practica tomar decisiones simples hoy (dónde comer, qué hacer) sin dudar ni delegar todo."
    },
    {
      day: 28, stageId: "stage-6", title: "Seguimiento inteligente después de vernos", duration: "4 min", dimension: "conversacion", xp: 25,
      lesson: [
        "Si la pasaste bien, dilo con sencillez. Un mensaje breve el mismo día o a la mañana siguiente retomando un detalle divertido de la cita vale oro.",
        "Cero juegos infantiles de esperar tres días a propósito; tu estándar es honestidad y calma."
      ],
      exercise: "Escribe el mensaje de seguimiento que enviarías después de una cita que salió realmente bien.",
      mission: "Revisa la pestaña «Después» del Manual de citas y completa un escenario avanzado en el Simulador."
    },
    {
      day: 29, stageId: "stage-6", title: "Consistencia sin necesidad", duration: "4 min", dimension: "rechazo", xp: 25,
      lesson: [
        "El carisma sostenible nace de la abundancia interna: te gusta conectar y compartir, pero tu paz no depende de que una persona específica responda rápido.",
        "Cuando mantienes tus proyectos, tus amigos y tus estándares, te vuelves naturalmente atractivo."
      ],
      exercise: "Identifica qué hábitos de estos 29 días te hicieron sentir más seguro y cómo los mantendrás cada semana.",
      mission: "Dedica 30 minutos hoy a un proyecto personal o entrenamiento sin distracciones."
    },
    {
      day: 30, stageId: "stage-6", title: "Tu nuevo estándar de Seductor", duration: "5 min", dimension: "confianza", xp: 50,
      lesson: [
        "Llegaste al día 30. La timidez no se borra de golpe con un truco mágico: se reemplaza acumulando evidencia real, calma emocional y respeto por ti y por los demás.",
        "Desde hoy, tu estándar no es ser perfecto ni gustarle a todo el mundo: es presentarte con seguridad, hablar con claridad y actuar a pesar de los nervios."
      ],
      exercise: "Escribe una carta breve de 5 líneas para tu yo de dentro de 90 días: ¿qué compromisos mantendrás vivos?",
      mission: "Ve a «Mi progreso» y revisa cómo evolucionó tu puntuación desde tu diagnóstico del día 1."
    }
  ],

  academyModules: [
    {
      id: "habilidades",
      title: "Habilidades sociales",
      description: "Entrar a grupos, recordar nombres y sentirte parte.",
      image: "assets/mod-habilidades.jpg",
      dimension: "soltura",
      lessons: [
        {
          id: "hab-1",
          title: "Cómo entrar a un grupo sin incomodar",
          duration: "4 min",
          content: [
            "Entrar a una conversación grupal da menos miedo cuando observas tres segundos antes de acercarte: identifica el tono, acércate por el lado abierto y aporta un comentario breve al tema del grupo.",
            "Saluda con la mirada a todos, no solo a una persona. Cuando el grupo te recibe bien, presentarte con tu nombre resulta completamente natural."
          ],
          takeaway: "Incluye primero al grupo entero; la confianza colectiva abre cualquier puerta."
        },
        {
          id: "hab-2",
          title: "El arte de recordar nombres",
          duration: "3 min",
          content: [
            "Nada genera cercanía tan rápido como escuchar tu propio nombre dicho con calma. Cuando alguien se presente, repítelo en voz alta una vez («Un gusto, Daniela») y asócialo con un detalle visible o un conocido.",
            "Si lo olvidas, pregúntalo con naturalidad sin disculparte diez veces."
          ],
          takeaway: "Usar el nombre una vez al inicio y otra al despedirte te vuelve inolvidable."
        },
        {
          id: "hab-3",
          title: "Energía calibrada al entorno",
          duration: "4 min",
          content: [
            "No necesitas hablar con la misma intensidad en una librería que en una fiesta. Leer la temperatura del lugar —volumen, ritmo y apertura— demuestra inteligencia social.",
            "Llega un 10% más animado que el ambiente, no un 200%."
          ],
          takeaway: "Calibrar es el puente entre ser tímido y ser respetuosamente magnético."
        },
        {
          id: "hab-4",
          title: "Salir de una charla en su mejor punto",
          duration: "3 min",
          content: [
            "Muchos alargan las conversaciones por miedo a despedirse y las terminan apagando. Despedirte mientras aún hay sonrisas y buena energía deja el recuerdo intacto.",
            "Usa un cierre simple: «Me encantó charlar, voy a saludar a unos amigos. Seguimos en contacto»."
          ],
          takeaway: "Irte en lo alto siempre multiplica las ganas de volverte a ver."
        }
      ]
    },
    {
      id: "mentalidad",
      title: "Mentalidad y autoestima",
      description: "Cómo te hablas y cómo dejar de sabotearte antes de empezar.",
      image: "assets/mod-mentalidad.jpg",
      dimension: "confianza",
      lessons: [
        {
          id: "men-1",
          title: "Tu crítico interno no es un juez",
          duration: "4 min",
          content: [
            "Todos tenemos una voz que comenta lo que hacemos. La diferencia está en si la tratas como un hecho o como una opinión.",
            "Cuando diga «vas a quedar mal», respóndele: «puede ser, y aún así voy». Con el tiempo pierde autoridad."
          ],
          takeaway: "No discutas con el miedo: reconócelo y actúa de todas formas."
        },
        {
          id: "men-2",
          title: "De buscar aprobación a sentir curiosidad",
          duration: "4 min",
          content: [
            "La ansiedad social aparece cuando te preguntas «¿le caeré bien?». Desaparece cuando cambias la pregunta a «¿me caerá bien esta persona a mí?».",
            "Pasar del examen a la curiosidad cambia por completo tu lenguaje corporal y tu tono de voz."
          ],
          takeaway: "Tú también estás conociendo y eligiendo, no audicionando."
        },
        {
          id: "men-3",
          title: "Confianza se escribe con evidencia",
          duration: "5 min",
          content: [
            "Nadie despierta un día sintiéndose invencible sin haber intentado antes. La seguridad real es la suma de pequeñas victorias comprobables: saludar, opinar, invitar y sobrevivir a un «no».",
            "Lleva registro de tus avances diarios para darle pruebas concretas a tu mente."
          ],
          takeaway: "Actúa primero en pequeño; la confianza llega detrás de la evidencia."
        },
        {
          id: "men-4",
          title: "Nervios: tu cuerpo preparándose",
          duration: "4 min",
          content: [
            "Fisiológicamente, los nervios y la emoción son casi idénticos: pulso acelerado, respiración corta y atención aguda. La única diferencia es la historia que te cuentas.",
            "Haz dos exhalaciones largas y di: «estoy listo para este momento»."
          ],
          takeaway: "No necesitas cero nervios para acercarte; solo necesitas avanzar con ellos."
        }
      ]
    },
    {
      id: "imagen",
      title: "Imagen personal y estilo",
      description: "Básicos que te quedan bien, higiene y un estilo que sí eres tú.",
      image: "assets/mod-imagen.jpg",
      dimension: "confianza",
      lessons: [
        {
          id: "img-1",
          title: "La regla del ajuste sobre el precio",
          duration: "4 min",
          content: [
            "Una camiseta negra de buen corte y talla exacta se ve diez veces mejor que una chaqueta costosa que te queda grande. Prioriza hombros alineados, mangas limpias y largo adecuado.",
            "Cuatro prendas básicas bien ajustadas crean doce combinaciones impecables."
          ],
          takeaway: "El estilo empieza en el fit, no en la etiqueta."
        },
        {
          id: "img-2",
          title: "Paleta oscura y neutra infalible",
          duration: "3 min",
          content: [
            "Negro, gris carbón, blanco limpio, azul marino y tonos tierra combinan entre sí sin esfuerzo. Proyectan sobriedad, orden y elegancia masculina.",
            "Usa un solo acento sutil (reloj, textura o chaqueta) en vez de recargar."
          ],
          takeaway: "Menos ruido visual equivale a más presencia."
        },
        {
          id: "img-3",
          title: "Higiene, grooming y fragancia",
          duration: "4 min",
          content: [
            "El calzado limpio, las uñas recortadas y la barba o corte definidos transmiten autocuidado inmediato. Aplica un perfume sobrio en dos o tres puntos: se descubre de cerca, no a diez metros.",
            "El buen aroma refuerza el recuerdo mucho después de la despedida."
          ],
          takeaway: "Tu imagen debe invitar a acercarse."
        },
        {
          id: "img-4",
          title: "Viste para el contexto real",
          duration: "3 min",
          content: [
            "Estar un punto por encima del promedio del lugar funciona perfecto; ir sobrevestido en exceso se siente rígido. Adapta el código a cafetería, fiesta o cita.",
            "La comodidad genuina siempre se nota en tu manera de moverte."
          ],
          takeaway: "Elegancia es apropiado para el momento y cómodo para ti."
        }
      ]
    },
    {
      id: "lenguaje",
      title: "Lenguaje corporal",
      description: "Postura, mirada, manos y distancia para sentirte y verte cómodo.",
      image: "assets/mod-lenguaje.jpg",
      dimension: "soltura",
      lessons: [
        {
          id: "len-1",
          title: "Postura erguida sin rigidez",
          duration: "4 min",
          content: [
            "Imagina un hilo tirando suavemente de tu coronilla mientras relajas los hombros hacia atrás y abajo. No saques el pecho como militar: busca equilibrio y soltura.",
            "Tu postura incluso modifica tus niveles internos de calma y alerta."
          ],
          takeaway: "Pies firmes, hombros sueltos, barbilla paralela al suelo."
        },
        {
          id: "len-2",
          title: "Contacto visual cálido (regla 70/30)",
          duration: "4 min",
          content: [
            "Mirar el piso transmite duda; mirar fijo sin parpadear incomoda. Sostén la mirada con calma cuando escuchas y relájala brevemente cuando piensas.",
            "Añadir una leve sonrisa en los ojos suaviza cualquier encuentro."
          ],
          takeaway: "La mirada dice que estás presente y no escondes nada."
        },
        {
          id: "len-3",
          title: "Manos visibles y gestos lentos",
          duration: "3 min",
          content: [
            "Las manos en los bolsillos con hombros tensos o jugando nervioso con el vaso delatan ansiedad. Déjalas visibles, úsalas para enfatizar una historia y reduce la velocidad de tus gestos.",
            "Moverte un 20% más despacio te proyecta mucho más seguro."
          ],
          takeaway: "Las manos calmadas transmiten control emocional."
        },
        {
          id: "len-4",
          title: "Respeto del espacio y cercanía",
          duration: "4 min",
          content: [
            "Empieza siempre respetando una distancia cómoda (un brazo de separación). Si la charla fluye y la otra persona se inclina hacia ti, esa señal te indica que puedes acercarte ligeramente.",
            "Calibrar la distancia genera seguridad y química real."
          ],
          takeaway: "Avanza al ritmo que ambos disfrutan."
        }
      ]
    },
    {
      id: "conversacion",
      title: "El arte de conversar",
      description: "Cómo iniciar, sostener y cerrar charlas que no se sienten forzadas.",
      image: "assets/mod-conversacion.jpg",
      dimension: "conversacion",
      lessons: [
        {
          id: "con-1",
          title: "Abandona el modo entrevista",
          duration: "4 min",
          content: [
            "«¿A qué te dedicas? ¿Dónde vives? ¿Qué estudias?» agota a cualquiera. Cambia datos fríos por opiniones, emociones y pequeñas suposiciones divertidas.",
            "Por cada pregunta que hagas, comparte primero un comentario breve o una experiencia tuya."
          ],
          takeaway: "Comparte, comenta y luego pregunta."
        },
        {
          id: "con-2",
          title: "La técnica del hilo abierto",
          duration: "4 min",
          content: [
            "En cada frase de alguien hay al menos tres ganchos posibles. Si dice «ayer llegué tarde por un café con una amiga cerca de mi trabajo», puedes hablar de café, de puntualidad o de qué hizo ese lugar especial.",
            "Nunca te quedarás sin tema si aprendes a escuchar los ganchos."
          ],
          takeaway: "El próximo tema ya está dentro de lo que ella acaba de decir."
        },
        {
          id: "con-3",
          title: "Preguntas que encienden emoción",
          duration: "4 min",
          content: [
            "Pregunta por «lo más divertido», «lo que más disfrutas» o «tu opinión impopular». Esas preguntas activan historias reales y risas en segundos.",
            "Las personas recuerdan conversaciones donde se sintieron vivas."
          ],
          takeaway: "Habla de lo que emociona, no solo de hechos."
        },
        {
          id: "con-4",
          title: "Humor natural sin forzar chistes",
          duration: "3 min",
          content: [
            "No necesitas memorizar bromas. Usa exageración ligera, guiños sobre el momento y la capacidad de reírte de un error pequeño propio.",
            "El humor relajado siempre es señal de seguridad social."
          ],
          takeaway: "Si tú te diviertes hablando, la otra persona también."
        }
      ]
    },
    {
      id: "atraccion",
      title: "Atracción y citas",
      description: "Intención clara, química respetuosa y citas que sí se repiten.",
      image: "assets/mod-atraccion.jpg",
      dimension: "rechazo",
      lessons: [
        {
          id: "atr-1",
          title: "Por qué la claridad atrae",
          duration: "4 min",
          content: [
            "La ambigüedad confunde y lleva a la friendzone. Decir «me gusta conocerte» o invitar a un café a solas sin disfrazarlo de «plan de grupo» proyecta madurez.",
            "No hay nada más atractivo que un hombre que sabe lo que quiere y respeta la respuesta."
          ],
          takeaway: "Claridad con respeto supera cualquier táctica rara."
        },
        {
          id: "atr-2",
          title: "Cumplidos que sí marcan diferencia",
          duration: "4 min",
          content: [
            "En vez de repetir elogios genéricos, observa algo que ella eligió o refleja de su personalidad: su energía tranquila, su estilo o la forma en que cuenta una historia.",
            "Un cumplido específico se siente genuino y personal."
          ],
          takeaway: "Elogia su mente, estilo o energía con naturalidad."
        },
        {
          id: "atr-3",
          title: "Cómo pasar del chat a la vida real",
          duration: "4 min",
          content: [
            "Un chat demasiado largo enfría la curiosidad. Cuando hayan compartido 4 a 8 mensajes divertidos, propón un plan concreto con dos opciones de día.",
            "Usa el teléfono para coordinar, no para vivir la relación entera en pantalla."
          ],
          takeaway: "Menos texto eterno, más cafés reales."
        },
        {
          id: "atr-4",
          title: "Construir la segunda cita desde la primera",
          duration: "5 min",
          content: [
            "Durante la primera cita escucha qué lugares, sabores o planes le entusiasman. Al despedirte, retoma uno de esos detalles para dejar sembrado el siguiente encuentro.",
            "Es natural, atento y elimina la duda del «¿cuándo nos vemos?»."
          ],
          takeaway: "Escuchar bien en la cita uno te regala la cita dos."
        }
      ]
    }
  ],

  datingManual: {
    antes: {
      title: "Antes de la cita",
      subtitle: "Prepárate con calma para llegar ligero, puntual y sin ansiedad.",
      checklist: [
        { id: "chk-1", text: "Confirma el plan el mismo día con un mensaje corto: «¿Seguimos a las 7?»." },
        { id: "chk-2", text: "Haz algo que te relaje antes: caminar, ducharte con calma o escuchar música." },
        { id: "chk-3", text: "Repasa dos cosas que ella te haya contado, no para lucirte, sino para seguir la conversación." },
        { id: "chk-4", text: "Elige ropa cómoda que ya probaste y que te haga sentir seguro." },
        { id: "chk-5", text: "Revisa la ruta y llega entre 5 y 10 minutos antes." },
        { id: "chk-6", text: "Deja el celular en silencio y en el bolsillo." }
      ],
      tips: [
        { title: "El lugar ideal", body: "Prioriza un bar tranquilo, café de especialidad o terraza con música baja donde puedan escucharse sin gritar." },
        { title: "Tu objetivo real", body: "No vas a impresionar ni a rendir un examen. Vas a ver si se la pasan bien juntos y si tienen afinidad." }
      ]
    },
    durante: {
      title: "Durante la cita",
      subtitle: "Convierte los primeros 60 minutos en una experiencia fluida y cercana.",
      sections: [
        { title: "Los primeros 5 minutos", body: "Salúdala con una sonrisa amplia, postura abierta y un cumplido natural («Qué bueno verte, me gusta cómo viniste hoy»)." },
        { title: "Ritmo de conversación", body: "Combina preguntas abiertas, historias breves de tu vida y humor ligero. Evita que parezca una entrevista de trabajo." },
        { title: "Lenguaje corporal", body: "Mantén el celular guardado, mira con calidez y disfruta las pausas breves sin ponerte nervioso." },
        { title: "Señales de química", body: "Si sonríe mucho, orienta sus hombros hacia ti y hace preguntas de vuelta, vas por excelente camino. Si puedes, propón cambiar a un segundo lugar cercano." }
      ]
    },
    despues: {
      title: "Después de la cita",
      subtitle: "Cierra con clase y sin juegos innecesarios.",
      sections: [
        { title: "Mensaje de la misma noche", body: "«La pasé muy bien hoy, avísame cuando llegues bien». Simple, cálido y protector sin empalagar." },
        { title: "Seguimiento inteligente", body: "Si hubo química, propón la segunda cita en los siguientes 2 o 3 días retomando un detalle divertido que comentaron." },
        { title: "Si no hubo respuesta", body: "No insistas con varios mensajes seguidos. Un hombre con estándar acepta el silencio con elegancia y sigue adelante." },
        { title: "Errores que evitar", body: "No preguntes «¿te caí bien?», no mandes testamentos largos ni esperes días solo por orgullo." }
      ]
    },
    ideas: {
      title: "6 ideas de primera cita",
      subtitle: "Planes relajados con ambiente, movimiento y conversación natural.",
      cards: [
        { name: "Café de especialidad + caminata corta", budget: "Bajo", time: "60–90 min", desc: "Excelente luz, ambiente relajado y opción de extenderlo dando una vuelta por el parque o barrio." },
        { name: "Coctelería tranquila en terraza", budget: "Medio", time: "90 min", desc: "Iluminación cálida ideal para la tarde-noche y conversar con comodidad y cercanía." },
        { name: "Galería o librería + postre", budget: "Bajo", time: "90 min", desc: "Siempre hay estímulos alrededor para opinar, reír y evitar cualquier silencio tenso." },
        { name: "Tapas o lugar para compartir", budget: "Medio", time: "90–120 min", desc: "Pedir platos al centro crea complicidad inmediata y rompe la rigidez de una cena tradicional." },
        { name: "Música acústica o bar de vinilos", budget: "Medio", time: "90–120 min", desc: "Energía cálida y con personalidad. Asegúrate de sentarte en una zona donde puedan charlar." },
        { name: "Helado artesanal al atardecer", budget: "Bajo", time: "45–75 min", desc: "Caminar lado a lado baja toda la presión y hace muy fluida la primera conexión." }
      ]
    }
  },

  missions: [
    // Principiante
    { id: "m-01", level: "Principiante", xp: 20, title: "Saludo consciente", desc: "Saluda mirando a los ojos a tres personas cotidianas (portero, vecino, barista).", tip: "No esperes una gran charla, solo practica presencia." },
    { id: "m-02", level: "Principiante", xp: 20, title: "Agradece con un detalle", desc: "En lugar de decir solo «gracias», añade algo real: «Gracias por la buena atención hoy».", tip: "Personalizar frases entrena tu soltura verbal." },
    { id: "m-03", level: "Principiante", xp: 20, title: "Sin celular en la fila", desc: "Espera cinco minutos en una fila sin sacar el teléfono; observa el lugar tranquilo.", tip: "Romper el escudo del celular te hace ver accesible." },
    { id: "m-04", level: "Principiante", xp: 20, title: "Pregunta una recomendación", desc: "Pide consejo rápido a un desconocido sobre qué pedir en un café o tienda.", tip: "A la gente le gusta ayudar cuando se pregunta con respeto." },
    { id: "m-05", level: "Principiante", xp: 25, title: "Pausa de seguridad", desc: "Habla un 15% más lento en tu próxima conversación importante.", tip: "El ritmo calmo transmite control." },
    { id: "m-06", level: "Principiante", xp: 25, title: "Revisa tu imagen", desc: "Arma un conjunto limpio y ajustado que te haga sentir muy bien al verte al espejo.", tip: "Tu mente imita cómo te ves." },
    // Intermedio
    { id: "m-07", level: "Intermedio", xp: 35, title: "Cumplido genuino", desc: "Haz un cumplido específico (estilo, reloj, energía o idea) a alguien sin esperar nada a cambio.", tip: "Dilo con sonrisa leve y sigue natural." },
    { id: "m-08", level: "Intermedio", xp: 35, title: "Conversación de dos minutos", desc: "Inicia y sostén una charla breve con alguien que no conocías usando una observación del entorno.", tip: "Haz una pregunta de seguimiento sobre lo que responda." },
    { id: "m-09", level: "Intermedio", xp: 35, title: "Cuenta tu anécdota", desc: "Comparte una historia corta y divertida en una reunión o charla con amigos.", tip: "Ve directo al punto gracioso o inesperado." },
    { id: "m-10", level: "Intermedio", xp: 35, title: "Sostén un silencio", desc: "Permite una pausa de tres segundos en una conversación sin entrar en pánico ni taparla.", tip: "Respira, sonríe y mantén la calma." },
    { id: "m-11", level: "Intermedio", xp: 35, title: "Expresa una opinión propia", desc: "Cuando te pregunten qué prefieres o qué opinas, responde sin «lo que sea».", tip: "Tener criterio propio genera respeto." },
    { id: "m-12", level: "Intermedio", xp: 40, title: "Responde una historia con chispa", desc: "Responde a una historia de Instagram con un comentario creativo (sin emojis solos).", tip: "Usa detalles de la foto para abrir juego verbal." },
    // Avanzado
    { id: "m-13", level: "Avanzado", xp: 50, title: "Únete a un grupo", desc: "En un evento o reunión, intégrate con naturalidad a una conversación donde no conoces a todos.", tip: "Saluda a todo el grupo con buena energía." },
    { id: "m-14", level: "Avanzado", xp: 50, title: "Expresa interés directo", desc: "Dile con claridad y respeto a alguien que te gusta que disfrutas hablar con ella.", tip: "Sin rodeos ni excusas." },
    { id: "m-15", level: "Avanzado", xp: 50, title: "Propón un café concreto", desc: "Invita a alguien a salir proponiendo lugar y dos opciones de día.", tip: "Ejemplo: «¿Jueves a las 6 o sábado en la tarde?»." },
    { id: "m-16", level: "Avanzado", xp: 50, title: "Pide el contacto en persona", desc: "Tras una buena conversación real, pide su número o Instagram con naturalidad.", tip: "Usa el motivo de seguir esa charla en persona." },
    { id: "m-17", level: "Avanzado", xp: 50, title: "Cierra una charla en lo alto", desc: "Despídete de una conversación cuando todavía esté animada dejando buena impresión.", tip: "Muestra que valoras tu tiempo y el de ella." },
    { id: "m-18", level: "Avanzado", xp: 60, title: "Supera un «no» con clase", desc: "Recuerda o enfrenta un pequeño rechazo respondiendo con calma y sonrisa sincera.", tip: "La elegancia ante un «no» es la máxima señal de seguridad." }
  ]
};
