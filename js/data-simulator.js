/* Datos del Simulador interactivo (7 escenarios x 4 turnos x 3 opciones)
 * y del Banco de Conversaciones (38 frases categorizadas).
 */
window.SEDUCTOR_SIMULATOR = {
  scenarios: [
    {
      id: "fiesta",
      title: "Una fiesta",
      subtitle: "Cumpleaños de un amigo en común",
      person: "Daniela",
      age: 31,
      level: "Principiante",
      image: "assets/sim-fiesta.jpg",
      context: "Cumpleaños de un amigo en común (Felipe). Coinciden sirviéndose algo de tomar en la cocina.",
      xpReward: 40,
      turns: [
        {
          incoming: null,
          prompt: "Están frente a la mesa de bebidas. Daniela sonríe mientras busca hielo. ¿Qué le dices?",
          options: [
            {
              text: "¿Viniste sola? No veo a tu novio por ningún lado.",
              quality: "bad",
              reply: "Vine con mis amigas. Permiso.",
              feedbackTitle: "Mejor evitarla",
              feedback: "Preguntar si está sola o con pareja de entrada la pone en alerta. Primero conózcanse y generen comodidad."
            },
            {
              text: "Sobreviví a la fila del hielo. Soy {name}, amigo de Felipe de la universidad. ¿Tú de dónde lo conoces?",
              quality: "best",
              reply: "Soy Daniela, trabajamos juntos hace años.",
              feedbackTitle: "Excelente respuesta",
              feedback: "Humor ligero, te presentas con calma y usas lo que tienen en común para abrir sin presión."
            },
            {
              text: "Hola. ¿Cómo te llamas?",
              quality: "ok",
              reply: "Hola, Daniela. ¿Y tú?",
              feedbackTitle: "Correcta, pero puede ser mejor",
              feedback: "Es respetuosa y funciona para empezar, pero es genérica. Un detalle del lugar te diferencia de inmediato."
            }
          ]
        },
        {
          incoming: "¿Y Felipe igual de desordenado que en la universidad?",
          prompt: "Se abrió una conversación natural con humor. ¿Cómo respondes?",
          options: [
            {
              text: "Mejor hablemos de ti, él no me interesa.",
              quality: "bad",
              reply: "Mmm, bueno, igual es mi amigo.",
              feedbackTitle: "Mejor evitarla",
              feedback: "Descartar al amigo en común corta el puente de confianza y suena brusco."
            },
            {
              text: "Sí, siempre ha sido así.",
              quality: "ok",
              reply: "Jaja, me lo imaginaba.",
              feedbackTitle: "Correcta, pero puede ser mejor",
              feedback: "Perdiste la oportunidad de contar una anécdota corta. Los detalles son lo que hace divertida una charla."
            },
            {
              text: "Peor: una vez nos hizo entregar un proyecto a las 11:58 con el título en Comic Sans. Dime que en el trabajo se comporta.",
              quality: "best",
              reply: "No lo puedo creer, ¡sigue haciendo lo mismo con las presentaciones! Hace rato no me reía tanto en una fiesta.",
              feedbackTitle: "Excelente respuesta",
              feedback: "Aportas una imagen concreta, humor cercano y le devuelves el turno con una pregunta fácil de seguir."
            }
          ]
        },
        {
          incoming: "Uy, me encanta esta canción.",
          prompt: "La música subió y ella marcó un momento de energía. ¿Qué haces?",
          options: [
            {
              text: "Ve a bailar si quieres, yo te cuido el vaso.",
              quality: "bad",
              reply: "Ah, bueno… gracias. Ahora vuelvo.",
              feedbackTitle: "Mejor evitarla",
              feedback: "Quedarte atrás cede la iniciativa y apaga el impulso que ya habías construido."
            },
            {
              text: "¿Bailamos? Te advierto que mi talento es más entusiasmo que técnica.",
              quality: "best",
              reply: "Perfecto, ese es exactamente el nivel que busco. Vamos.",
              feedbackTitle: "Excelente respuesta",
              feedback: "Lideras el plan con seguridad y humor autocrítico ligero, quitando cualquier tensión."
            },
            {
              text: "Sí, está muy buena. ¿Qué tipo de música escuchas normalmente?",
              quality: "ok",
              reply: "De todo un poco, depende del día.",
              feedbackTitle: "Correcta, pero puede ser mejor",
              feedback: "Evitaste el riesgo de invitarla, pero el momento pedía acción ligera más que una pregunta lógica."
            }
          ]
        },
        {
          incoming: "Hace rato no me reía tanto en una fiesta.",
          prompt: "Ya hay química real y el ambiente es cómodo. ¿Cómo cierras con claridad?",
          options: [
            {
              text: "Qué bueno, ojalá algún día nos volvamos a cruzar.",
              quality: "bad",
              reply: "Sí, claro, ojalá.",
              feedbackTitle: "Mejor evitarla",
              feedback: "Dejarlo al azar transmite indecisión. Si hubo conexión, sé claro y propón el siguiente paso."
            },
            {
              text: "Yo también. Me encantó conocerte, pásame tu Instagram y te escribo.",
              quality: "ok",
              reply: "Dale, apúntalo.",
              feedbackTitle: "Correcta, pero puede ser mejor",
              feedback: "Funciona para mantener contacto, aunque proponer un plan concreto antes de pedir el contacto da mucha más intención."
            },
            {
              text: "Yo también. Me gustaría seguir conociéndote sin competir con la música. ¿Tomamos un café esta semana?",
              quality: "best",
              reply: "Me encantaría. Anótame tu número y coordinamos para el jueves.",
              feedbackTitle: "Excelente respuesta",
              feedback: "Directo, respetuoso y con intención clara. Así evitas la friendzone desde el primer encuentro."
            }
          ]
        }
      ]
    },
    {
      id: "cafeteria",
      title: "Una cafetería",
      subtitle: "Conversación de día sin presión",
      person: "Sofía",
      age: 27,
      level: "Principiante",
      image: "assets/mod-conversacion.jpg",
      context: "Esperas tu café de la tarde. A tu lado hay una mujer sosteniendo un libro con notas marcadas.",
      xpReward: 40,
      turns: [
        {
          incoming: null,
          prompt: "Sofía espera su pedido y mira el reloj tranquila. ¿Cómo rompes el hielo?",
          options: [
            {
              text: "Disculpa, ¿tienes novio?",
              quality: "bad",
              reply: "Prefiero no responder eso aquí.",
              feedbackTitle: "Mejor evitarla",
              feedback: "Es invasivo en un contexto tranquilo. De día, la naturalidad y el respeto van primero."
            },
            {
              text: "Veo que ese libro sobrevivió a varios subrayados. ¿Vale la pena o es pura fama?",
              quality: "best",
              reply: "Jaja, totalmente vale la pena. Ya es la segunda vez que lo leo.",
              feedbackTitle: "Excelente respuesta",
              feedback: "Observación real del entorno + pregunta de opinión. Cero cliché y muy fácil de responder."
            },
            {
              text: "Hola, buen día. ¿Qué tal está el café aquí?",
              quality: "ok",
              reply: "Muy rico, siempre vengo por el latte.",
              feedbackTitle: "Correcta, pero puede ser mejor",
              feedback: "Agradable y segura, pero un comentario sobre algo personal como el libro genera mucha más chispa."
            }
          ]
        },
        {
          incoming: "Es de los pocos libros que subrayo como si fuera examen final.",
          prompt: "Se nota cómoda conversando. ¿Qué le dices?",
          options: [
            {
              text: "Yo casi nunca leo, prefiero ver videos.",
              quality: "bad",
              reply: "Ah, entiendo. Bueno, creo que ya salió mi pedido.",
              feedbackTitle: "Mejor evitarla",
              feedback: "Cortas el hilo en seco. Si no compartes el gusto, muestra curiosidad por lo que a ella le apasiona."
            },
            {
              text: "Qué bien, ¿de qué trata?",
              quality: "ok",
              reply: "Es sobre hábitos y decisiones pequeñas que cambian tu rutina.",
              feedbackTitle: "Correcta, pero puede ser mejor",
              feedback: "Mantienes la charla viva, aunque puedes darle un toque más lúdico y personal."
            },
            {
              text: "Respeto total a la gente que subraya libros. Si pudieras resumir una sola idea que te cambió la semana, ¿cuál sería?",
              quality: "best",
              reply: "Me gusta esa pregunta… diría que no esperar ganas para empezar algo importante.",
              feedbackTitle: "Excelente respuesta",
              feedback: "Reconoces su estilo y abres una charla con profundidad sin volverte intenso."
            }
          ]
        },
        {
          incoming: "Aquí tienen un pan de almendras peligroso, siempre termino pidiendo uno.",
          prompt: "Ella acaba de darte una pista de algo que disfruta. ¿Cómo aprovechas?",
          options: [
            {
              text: "Yo no como azúcar, me cuido demasiado.",
              quality: "bad",
              reply: "Ah, qué disciplinado… supongo.",
              feedbackTitle: "Mejor evitarla",
              feedback: "Sonó ligeramente crítico hacia su comentario. Mejor sumar humor y complicidad."
            },
            {
              text: "Ahora tendré que probarlo la próxima vez que venga.",
              quality: "ok",
              reply: "No te vas a arrepentir.",
              feedbackTitle: "Correcta, pero puede ser mejor",
              feedback: "Buen guiño, pero podías incluirla en el plan de forma ligera."
            },
            {
              text: "Acabas de arruinar mi presupuesto de cafetería. Si es tan bueno, me lo apunto como recomendación oficial.",
              quality: "best",
              reply: "Prometo que no te estoy engañando. Solo no me culpes si vuelves mañana.",
              feedbackTitle: "Excelente respuesta",
              feedback: "Humor ligero y tono cálido que fortalece la conexión sin presionar."
            }
          ]
        },
        {
          incoming: "Ya llamaron mi nombre, me toca volver a la oficina.",
          prompt: "Tienes 10 segundos para cerrar con elegancia. ¿Qué eliges?",
          options: [
            {
              text: "Adiós, que tengas buen día.",
              quality: "bad",
              reply: "Igualmente, cuídate.",
              feedbackTitle: "Mejor evitarla",
              feedback: "Si la conversación fluyó bien, no dejes pasar la oportunidad de proponer continuar."
            },
            {
              text: "Fue un gusto, Sofía. Me encantaría seguir charlando con ese famoso pan de almendras. ¿Intercambiamos números?",
              quality: "best",
              reply: "Sí, totalmente. Dime tu número y te escribo cuando salga hoy.",
              feedbackTitle: "Excelente respuesta",
              feedback: "Retomas un chiste interno, respetas su tiempo y pides el contacto con naturalidad."
            },
            {
              text: "Oye, ¿me das tu Instagram antes de irte?",
              quality: "ok",
              reply: "Claro, apúntalo.",
              feedbackTitle: "Correcta, pero puede ser mejor",
              feedback: "Funciona, aunque añadir un motivo (la recomendación del pan) hace el cierre mucho más memorable."
            }
          ]
        }
      ]
    },
    {
      id: "gimnasio",
      title: "El gimnasio",
      subtitle: "Acercamiento respetuoso y calibrado",
      person: "Camila",
      age: 28,
      level: "Intermedio",
      image: "assets/mod-lenguaje.jpg",
      context: "Ambos terminan de entrenar en la zona de estiramiento. Ella se quitó los audífonos y recoge su botella.",
      xpReward: 45,
      turns: [
        {
          incoming: null,
          prompt: "En el gimnasio importa mucho respetar el espacio. Ahora ya terminó y no tiene audífonos. ¿Cómo inicias?",
          options: [
            {
              text: "Te vi haciendo sentadillas, tienes muy buen cuerpo.",
              quality: "bad",
              reply: "Gracias… pero ya me iba.",
              feedbackTitle: "Mejor evitarla",
              feedback: "Un cumplido físico directo en el gimnasio suele incomodar. Prioriza naturalidad y respeto."
            },
            {
              text: "Hola, ¿siempre vienes a esta hora? Es mi primera semana aquí y todavía ubico el horario tranquilo.",
              quality: "ok",
              reply: "Sí, a esta hora ya baja bastante la gente.",
              feedbackTitle: "Correcta, pero puede ser mejor",
              feedback: "Sencilla y respetuosa; un toque más de ligereza ayuda a romper el hielo aún mejor."
            },
            {
              text: "Veo que también sobreviviste a la hora pico de hoy. Soy {name}, ¿siempre entrenas con esa calma?",
              quality: "best",
              reply: "Jaja, intento sobrevivir igual. Soy Camila.",
              feedbackTitle: "Excelente respuesta",
              feedback: "Breve, relajado, sin invadir su rutina ni comentar su físico."
            }
          ]
        },
        {
          incoming: "Hoy casi no vengo, pero al final siempre vale la pena.",
          prompt: "Respondió con buena energía y te sigue el ritmo. ¿Qué contestas?",
          options: [
            {
              text: "Yo nunca fallo, me tomo esto muy en serio.",
              quality: "bad",
              reply: "Qué bien por ti.",
              feedbackTitle: "Mejor evitarla",
              feedback: "Suena competitivo y desconecta. Aquí buscas empatía y complicidad, no presumir."
            },
            {
              text: "Totalmente. Esos días que menos ganas tienes son los que más se sienten al salir.",
              quality: "best",
              reply: "Exacto, cuando sales ya se siente otro ánimo. ¿Qué entrenas tú normalmente?",
              feedbackTitle: "Excelente respuesta",
              feedback: "Validas su experiencia con autenticidad y ella misma te abre la puerta a seguir."
            },
            {
              text: "Sí, la disciplina es importante.",
              quality: "ok",
              reply: "Cierto…",
              feedbackTitle: "Correcta, pero puede ser mejor",
              feedback: "Suena un poco rígido. Una frase más humana invita a seguir conversando."
            }
          ]
        },
        {
          incoming: "Ahora lo único que necesito es un buen desayuno o café.",
          prompt: "Mención directa a un plan después de entrenar. ¿Cómo respondes?",
          options: [
            {
              text: "Aquí cerca hay una cafetería increíble con buenos espressos. ¿Te animas un día después de entrenar?",
              quality: "best",
              reply: "Me encantaría, los viernes salgo más temprano de aquí.",
              feedbackTitle: "Excelente respuesta",
              feedback: "Conectas con lo que ella dijo y propones un plan sencillo y natural."
            },
            {
              text: "Qué rico, yo me voy a hacer un batido en casa.",
              quality: "ok",
              reply: "Buen provecho entonces.",
              feedbackTitle: "Correcta, pero puede ser mejor",
              feedback: "Perdiste una señal muy clara para sugerir compartir un café otro día."
            },
            {
              text: "Deberíamos ir a comer ahora mismo, cámbiate rápido.",
              quality: "bad",
              reply: "No, hoy tengo prisa, mejor otro día.",
              feedbackTitle: "Mejor evitarla",
              feedback: "Demasiado precipitado y sin respetar su agenda."
            }
          ]
        },
        {
          incoming: "Los viernes casi siempre termino a las 8.",
          prompt: "Ya tienen día tentativo. ¿Cómo cierras en menos de 10 segundos?",
          options: [
            {
              text: "Perfecto, nos vemos por aquí entonces algún viernes.",
              quality: "bad",
              reply: "Dale, nos vemos.",
              feedbackTitle: "Mejor evitarla",
              feedback: "No dejes el cierre en el aire sin intercambiar contacto o confirmar."
            },
            {
              text: "Me sirve perfecto. Pásame tu WhatsApp y el jueves te confirmo para ese café después de entrenar.",
              quality: "best",
              reply: "Trato hecho, anota mi número.",
              feedbackTitle: "Excelente respuesta",
              feedback: "Claro, breve y con liderazgo tranquilo."
            },
            {
              text: "Bueno, te busco en Instagram si me dices cómo apareces.",
              quality: "ok",
              reply: "Claro, búscame como camila.v.",
              feedbackTitle: "Correcta, pero puede ser mejor",
              feedback: "Funciona, aunque dar un paso más concreto muestra mayor seguridad."
            }
          ]
        }
      ]
    },
    {
      id: "app-citas",
      title: "Aplicación de citas",
      subtitle: "Sal del 'hola' genérico al café real",
      person: "Valentina",
      age: 26,
      level: "Intermedio",
      image: "assets/mod-atraccion.jpg",
      context: "Hicieron match. En su perfil dice: 'Fan del café de especialidad, mala cocinera y amante de los perros'.",
      xpReward: 45,
      turns: [
        {
          incoming: null,
          prompt: "Tienes que enviar el primer mensaje. ¿Cuál eliges?",
          options: [
            {
              text: "Hola, ¿cómo estás? Qué linda eres.",
              quality: "bad",
              reply: "Hola, bien gracias.",
              feedbackTitle: "Mejor evitarla",
              feedback: "Es el mensaje que recibe 40 veces por semana. No invita a responder con ganas."
            },
            {
              text: "Me gusta tu perfil, ¿qué tal tu semana?",
              quality: "ok",
              reply: "Bien, algo movida. ¿Y la tuya?",
              feedbackTitle: "Correcta, pero puede ser mejor",
              feedback: "Mejor que un simple 'hola', pero no aprovecha los ganchos claros que te dio en su bio."
            },
            {
              text: "Necesito una aclaración urgente: ¿'mala cocinera' significa pasta quemada o que el delivery ya te conoce por tu nombre?",
              quality: "best",
              reply: "Jaja, lamentablemente ambas. El repartidor ya me saluda como vecino.",
              feedbackTitle: "Excelente respuesta",
              feedback: "Demuestras que leíste su perfil, generas humor instantáneo y haces una pregunta irresistible."
            }
          ]
        },
        {
          incoming: "Prometo que el café sí me queda decente, aunque no garantizo la cena.",
          prompt: "Ella entró al juego verbal. ¿Cómo sigues?",
          options: [
            {
              text: "Entonces mejor yo cocino algún día para ti.",
              quality: "ok",
              reply: "Jaja, valiente propuesta para un primer mensaje.",
              feedbackTitle: "Correcta, pero puede ser mejor",
              feedback: "Gracioso, pero invitar a casa tan rápido puede sentirse acelerado en una app."
            },
            {
              text: "No importa, igual si eres buena onda te perdono.",
              quality: "bad",
              reply: "Ah… gracias por el perdón, supongo.",
              feedbackTitle: "Mejor evitarla",
              feedback: "Suena condescendiente y mata la chispa que habían logrado."
            },
            {
              text: "Trato aceptable. Si el café te sale bien, podríamos comparar lugares esta semana. ¿Cuál es tu cafetería ganadora?",
              quality: "best",
              reply: "Hay una en el centro con terraza súper tranquila, la amo.",
              feedbackTitle: "Excelente respuesta",
              feedback: "Mantienes el humor, te mantienes respetuoso y ya empiezas a sembrar la idea del encuentro real."
            }
          ]
        },
        {
          incoming: "La verdad odio las charlas eternas por aquí, nunca se sabe si hay química real.",
          prompt: "Ventana ideal para salir de la pantalla. ¿Qué respondes?",
          options: [
            {
              text: "Totalmente de acuerdo. Mejor me cuentas en persona en esa cafetería que me dijiste. ¿Te queda bien el jueves o el viernes?",
              quality: "best",
              reply: "Me encanta lo directo. El viernes después de las 6 me queda perfecto.",
              feedbackTitle: "Excelente respuesta",
              feedback: "Das dos opciones concretas, respetas su ritmo y lideras con calma."
            },
            {
              text: "Sí, a mí también. ¿Qué te gusta hacer los fines de semana?",
              quality: "ok",
              reply: "Salir a caminar, ver a amigos…",
              feedbackTitle: "Correcta, pero puede ser mejor",
              feedback: "Te dio una señal clara de pasar a la vida real; seguir chateando enfría el impulso."
            },
            {
              text: "Si quieres podemos ir a tomar unos tragos hoy mismo en mi casa.",
              quality: "bad",
              reply: "No busco eso, gracias.",
              feedbackTitle: "Mejor evitarla",
              feedback: "Salta etapas sin haber construido confianza básica."
            }
          ]
        },
        {
          incoming: "El viernes después de las 6 me queda perfecto.",
          prompt: "¿Cómo cierras la coordinación por la app?",
          options: [
            {
              text: "Avísame el viernes si todavía puedes.",
              quality: "bad",
              reply: "Bueno… ya veremos.",
              feedbackTitle: "Mejor evitarla",
              feedback: "Resta firmeza. Un plan claro y un toque de humor mantienen el entusiasmo alto."
            },
            {
              text: "Perfecto, viernes a las 6:30 en la terraza que dijiste. Pásame tu WhatsApp así coordinamos directo si algo cambia.",
              quality: "best",
              reply: "Listo, ahí te lo dejo. Nos vemos el viernes.",
              feedbackTitle: "Excelente respuesta",
              feedback: "Lugar, hora y motivo claro para pasar a WhatsApp sin rodeos."
            },
            {
              text: "Súper, nos hablamos por aquí entonces.",
              quality: "ok",
              reply: "Dale, seguimos hablando.",
              feedbackTitle: "Correcta, pero puede ser mejor",
              feedback: "Cumple, pero concretar hora y canal directo reduce cancelaciones."
            }
          ]
        }
      ]
    },
    {
      id: "instagram",
      title: "Instagram",
      subtitle: "Responder historias con personalidad",
      person: "Mariana",
      age: 29,
      level: "Intermedio",
      image: "assets/mod-habilidades.jpg",
      context: "Mariana, a quien conociste brevemente en un evento, subió una historia de un concierto acústico en una terraza.",
      xpReward: 45,
      turns: [
        {
          incoming: null,
          prompt: "¿Cómo respondes a su historia?",
          options: [
            {
              text: "Reaccionar con el emoji 🔥.",
              quality: "bad",
              reply: "(Visto)",
              feedbackTitle: "Mejor evitarla",
              feedback: "Una reacción con emoji no dice nada ni da pie a responder. Es casi invisible."
            },
            {
              text: "¡Qué chévere! ¿Dónde es?",
              quality: "ok",
              reply: "En la terraza del centro.",
              feedbackTitle: "Correcta, pero puede ser mejor",
              feedback: "Mejor que un emoji, pero suele terminar en respuestas muy cortas."
            },
            {
              text: "Me encanta ese ambiente acústico… pero dime la verdad, ¿el guitarrista sí le ganó al ruido de la barra?",
              quality: "best",
              reply: "Jaja, casi no. Pero cuando cantó el coro todo el mundo se calló, estuvo increíble.",
              feedbackTitle: "Excelente respuesta",
              feedback: "Específica, divertida y con tono cercano que invita a contarte la experiencia."
            }
          ]
        },
        {
          incoming: "Tenía meses queriendo ir a una noche así, la verdad me recargó mucho.",
          prompt: "Hay conversación fluida y real. ¿Cómo respondes?",
          options: [
            {
              text: "Sí, la música en vivo siempre pega distinto. La semana pasada fui a una parecida y se siente otra energía.",
              quality: "best",
              reply: "¿En serio? Necesito tu lista de lugares, me cuesta encontrar buenos planes así.",
              feedbackTitle: "Excelente respuesta",
              feedback: "Compartes algo tuyo sin presumir y abres terreno común al instante."
            },
            {
              text: "Qué bien que la pases bonito siempre.",
              quality: "bad",
              reply: "Gracias.",
              feedbackTitle: "Mejor evitarla",
              feedback: "Suena a frase de fan o cumplido plano. No genera conversación."
            },
            {
              text: "¿Y fuiste con amigos?",
              quality: "ok",
              reply: "Sí, con dos amigas del trabajo.",
              feedbackTitle: "Correcta, pero puede ser mejor",
              feedback: "Normal, aunque suena un poco a entrevista si no aportas nada tuyo."
            }
          ]
        },
        {
          incoming: "Necesito buenos lugares para ir los jueves o viernes.",
          prompt: "Te acaba de dar el pase perfecto. ¿Cuál eliges?",
          options: [
            {
              text: "Cuando quieras te escribo una lista por aquí.",
              quality: "ok",
              reply: "Sí porfa, me serviría mucho.",
              feedbackTitle: "Correcta, pero puede ser mejor",
              feedback: "Amable, pero desaprovechas la oportunidad de compartir la experiencia en persona."
            },
            {
              text: "Conozco uno con vinilos y buena coctelería tranquila. Te debo la recomendación… o mejor vamos el jueves a comprobar si sigue igual de bueno.",
              quality: "best",
              reply: "Suena demasiado bien. ¿A qué hora sería?",
              feedbackTitle: "Excelente respuesta",
              feedback: "Seguridad sin presionar, plan con personalidad y propuesta clara."
            },
            {
              text: "Salgamos ya mismo, yo pago todo.",
              quality: "bad",
              reply: "No puedo, recién nos estamos escribiendo.",
              feedbackTitle: "Mejor evitarla",
              feedback: "Sobreactuar interés o intentar impresionar con dinero genera desconfianza."
            }
          ]
        },
        {
          incoming: "Suena súper bien, el jueves salgo a las 7.",
          prompt: "Cierra el acuerdo con naturalidad.",
          options: [
            {
              text: "Listo, entonces te paso la dirección mañana.",
              quality: "ok",
              reply: "Perfecto.",
              feedbackTitle: "Correcta, pero puede ser mejor",
              feedback: "Buen cierre, aunque dejar la hora fija desde ahora transmite mayor orden."
            },
            {
              text: "Avísame tú si te provoca ir.",
              quality: "bad",
              reply: "Bueno, te aviso.",
              feedbackTitle: "Mejor evitarla",
              feedback: "Le devuelves la carga de decidir después de que ella ya dijo que sí."
            },
            {
              text: "Perfecto, jueves 8:00 pm. Te mando el pin del lugar y te confirmo ese día. Qué buen plan quedó.",
              quality: "best",
              reply: "Me encanta, nos vemos el jueves.",
              feedbackTitle: "Excelente respuesta",
              feedback: "Conciso, confiable y con buena energía."
            }
          ]
        }
      ]
    },
    {
      id: "primera-cita",
      title: "Primera cita",
      subtitle: "Conexión, tensión positiva y cierre",
      person: "Lucía",
      age: 28,
      level: "Avanzado",
      image: "assets/mod-atraccion.jpg",
      context: "Primera cita en un bar tranquilo. La charla va bien, pero acaban de caer en un silencio de 5 segundos.",
      xpReward: 50,
      turns: [
        {
          incoming: null,
          prompt: "Hay un breve silencio mientras ambos toman un sorbo. ¿Cómo lo manejas?",
          options: [
            {
              text: "Perdón, no sé qué decir, a veces me pongo nervioso.",
              quality: "bad",
              reply: "Oh, tranquilo… no pasa nada.",
              feedbackTitle: "Mejor evitarla",
              feedback: "Disculparte por un silencio normal crea incomodidad innecesaria."
            },
            {
              text: "¿Y cuántos hermanos tienes?",
              quality: "ok",
              reply: "Tengo uno mayor.",
              feedbackTitle: "Correcta, pero puede ser mejor",
              feedback: "Rompe el silencio, pero las preguntas tipo entrevista bajan la emoción de la cita."
            },
            {
              text: "(Mantienes una sonrisa tranquila, contacto visual 2 segundos) Me dio curiosidad algo: ¿siempre tienes esa expresión de que estás planeando un viaje o solo cuando sales?",
              quality: "best",
              reply: "Jaja, ¡cómo me descubriste! De hecho llevo toda la semana pensando en irme unos días a la playa.",
              feedbackTitle: "Excelente respuesta",
              feedback: "Usas la pausa a tu favor, sostienes la mirada y lanzas una observación juguetona."
            }
          ]
        },
        {
          incoming: "Me encanta improvisar, aunque a veces mis amigas me dicen que exagero.",
          prompt: "La cita se está poniendo cálida y personal. ¿Qué dices?",
          options: [
            {
              text: "Yo también soy súper aventurero y he viajado a muchos países.",
              quality: "bad",
              reply: "Ah, qué genial.",
              feedbackTitle: "Mejor evitarla",
              feedback: "Convertir su historia en una competencia sobre ti rompe la escucha activa."
            },
            {
              text: "A mí me parece un buen defecto. ¿Cuál fue el plan improvisado más divertido que te salió bien?",
              quality: "best",
              reply: "Una vez compré boletos un viernes por la noche sin avisarle a nadie y fue el mejor fin de semana del año.",
              feedbackTitle: "Excelente respuesta",
              feedback: "Elogias su rasgo con humor y la invitas a revivir una emoción positiva contigo."
            },
            {
              text: "¿A dónde has viajado últimamente?",
              quality: "ok",
              reply: "El año pasado fui a la montaña.",
              feedbackTitle: "Correcta, pero puede ser mejor",
              feedback: "Bien, pero preguntar por 'la mejor historia' evoca emociones mucho más intensas que una lista."
            }
          ]
        },
        {
          incoming: "Oye, me caíste mucho mejor de lo que esperaba.",
          prompt: "Te acaba de dar una señal clara de atracción y comodidad. ¿Cómo calibras?",
          options: [
            {
              text: "Qué alivio, yo pensaba que te iba a caer mal.",
              quality: "bad",
              reply: "Jaja, no digas eso.",
              feedbackTitle: "Mejor evitarla",
              feedback: "Restarte valor frente a un cumplido apaga la tensión que estaban construyendo."
            },
            {
              text: "Gracias, tú también eres muy simpática.",
              quality: "ok",
              reply: "Qué lindo.",
              feedbackTitle: "Correcta, pero puede ser mejor",
              feedback: "Cordial, pero un poco fría; un toque de intención la lleva a otro nivel."
            },
            {
              text: "(Sonríes despacio) Me gusta que lo admitas. La verdad yo tampoco me esperaba pasarlo tan bien contigo.",
              quality: "best",
              reply: "Me alegra… entonces valió la pena salir hoy.",
              feedbackTitle: "Excelente respuesta",
              feedback: "Recibes el cumplido con seguridad, devuelves reciprocidad real y mantienes el ritmo calmado."
            }
          ]
        },
        {
          incoming: "Se nos fue la hora volando, ya casi cierran.",
          prompt: "¿Cómo cierras la primera cita para dejar ganas de la segunda?",
          options: [
            {
              text: "Bueno, fue un placer. Ojalá algún día repitamos.",
              quality: "bad",
              reply: "Sí, gracias por todo.",
              feedbackTitle: "Mejor evitarla",
              feedback: "Demasiado vago. Un hombre seguro propone el siguiente encuentro con naturalidad."
            },
            {
              text: "Aún te falta mostrarme ese lugar que te gusta. Te escribo esta noche para asegurarme de que llegues bien y la próxima semana nos vemos.",
              quality: "best",
              reply: "Sí, por favor. La próxima me toca elegir el lugar a mí.",
              feedbackTitle: "Excelente respuesta",
              feedback: "Cuidado genuino, claridad de intención y gancho directo para la segunda cita."
            },
            {
              text: "Sí, pasó rápido. ¿Me avisas cuando llegues?",
              quality: "ok",
              reply: "Claro, yo te aviso.",
              feedbackTitle: "Correcta, pero puede ser mejor",
              feedback: "Atenta y educada; faltó dejar sembrado el siguiente paso."
            }
          ]
        }
      ]
    },
    {
      id: "con-amigas",
      title: "Con sus amigas",
      subtitle: "Entrar a un grupo con calma y carisma",
      person: "Paula",
      age: 30,
      level: "Avanzado",
      image: "assets/mod-habilidades.jpg",
      context: "Estás en una terraza con amigos. Un grupo cercano celebra algo: Paula y dos amigas están riéndose junto a la barra.",
      xpReward: 50,
      turns: [
        {
          incoming: null,
          prompt: "El grupo está de buen humor. ¿Cómo te integras sin interrumpir ni ignorar a las amigas?",
          options: [
            {
              text: "Jalar a Paula aparte para decirle que te gustó.",
              quality: "bad",
              reply: "Oye, estoy con mis amigas.",
              feedbackTitle: "Mejor evitarla",
              feedback: "Separarla del grupo de golpe pone a todas a la defensiva. Gánate primero la buena vibra grupal."
            },
            {
              text: "Perdón que las interrumpa, parece que esa historia estuvo demasiado buena. ¿Están celebrando algo en serio o solo inventaron excusa?",
              quality: "best",
              reply: "Jaja, ¡ambas! Mi amiga acaba de renunciar a un trabajo horrible.",
              feedbackTitle: "Excelente respuesta",
              feedback: "Incluyes a todo el grupo con humor respetuoso y te perciben socialmente seguro."
            },
            {
              text: "Hola chicas, ¿cómo están?",
              quality: "ok",
              reply: "Hola, bien gracias.",
              feedbackTitle: "Correcta, pero puede ser mejor",
              feedback: "Educado, pero no da un tema divertido para que el grupo se abra contigo."
            }
          ]
        },
        {
          incoming: "Mi amiga acaba de cerrar un ciclo enorme hoy.",
          prompt: "Sus amigas te miran con curiosidad para ver qué onda contigo. ¿Qué haces?",
          options: [
            {
              text: "Ignoras a las amigas y le preguntas solo a Paula en qué trabaja.",
              quality: "bad",
              reply: "(Las amigas intercambian mirada y se cierran.)",
              feedbackTitle: "Mejor evitarla",
              feedback: "Dejar fuera al grupo hace que sus amigas la protejan y enfría todo."
            },
            {
              text: "Pues brindis obligatorio por esa valentía. Yo soy {name}. ¿Cómo se llaman las celebradas?",
              quality: "best",
              reply: "Yo soy Laura, ella es Ana y ella Paula. Gracias por la buena energía.",
              feedbackTitle: "Excelente respuesta",
              feedback: "Celebras al grupo primero; cuando las amigas confían en ti, todo fluye con naturalidad."
            },
            {
              text: "Qué bueno, felicidades a tu amiga.",
              quality: "ok",
              reply: "Gracias, muy amable.",
              feedbackTitle: "Correcta, pero puede ser mejor",
              feedback: "Correcto, pero presentarte con energía positiva consolida tu presencia."
            }
          ]
        },
        {
          incoming: "Y tú qué haces por aquí, ¿vienes con mucha gente?",
          prompt: "Ahora Paula dirige su atención directamente a ti. ¿Qué respondes?",
          options: [
            {
              text: "Vine con un par de amigos de toda la vida, pero ya sabes cómo es esto: uno se acerca a la barra y termina conociendo al mejor brindis de la noche.",
              quality: "best",
              reply: "Jaja, me gusta esa actitud. Tienes buen ojo para los brindis.",
              feedbackTitle: "Excelente respuesta",
              feedback: "Proyectas vida social propia, cero necesidad y un cumplido ligero hacia todas."
            },
            {
              text: "No, vine solo porque no tenía nada que hacer.",
              quality: "bad",
              reply: "Oh… bueno.",
              feedbackTitle: "Mejor evitarla",
              feedback: "No pasa nada ir solo, pero decir 'no tenía nada que hacer' baja tu energía percibida."
            },
            {
              text: "Con dos amigos, están en la mesa de allá.",
              quality: "ok",
              reply: "Ah, súper bien.",
              feedbackTitle: "Correcta, pero puede ser mejor",
              feedback: "Real y normal, aunque le faltó un poco de chispa."
            }
          ]
        },
        {
          incoming: "En un rato nos vamos a mover a otro lugar.",
          prompt: "Es el momento perfecto de irte en lo alto y dejar tu contacto.",
          options: [
            {
              text: "¿Puedo ir con ustedes? No me quiero quedar aquí.",
              quality: "bad",
              reply: "Mmm, es que era plan de amigas…",
              feedbackTitle: "Mejor evitarla",
              feedback: "Pedir ir con ellas puede sentirse invasivo. Mejor salir con elegancia."
            },
            {
              text: "Fue un placer conocer a las tres, disfruten mucho esa celebración. Paula, antes de volver con mis amigos, me encantaría invitarte un café esta semana. ¿Me pasas tu número?",
              quality: "best",
              reply: "Sí, totalmente. Me cayó súper bien cómo entraste al grupo.",
              feedbackTitle: "Excelente respuesta",
              feedback: "Respetas su plan, te despides de todas y dejas una intención directa con Paula."
            },
            {
              text: "Bueno, un gusto conocerlas. ¡Que les vaya muy bien!",
              quality: "ok",
              reply: "Igualmente, un gusto.",
              feedbackTitle: "Correcta, pero puede ser mejor",
              feedback: "Gran despedida, pero te faltó dar el paso para seguir en contacto con Paula."
            }
          ]
        }
      ]
    }
  ],

  conversationBank: [
    {
      id: "cb-01",
      category: "Rompehielos",
      phrase: "Tu perro acaba de juzgarme y creo que aprobé. ¿Cómo se llama?",
      context: "Parque, cafetería o calle",
      why: "Usa humor visual inmediato y una excusa 100% natural sin parecer una frase preparada."
    },
    {
      id: "cb-02",
      category: "Rompehielos",
      phrase: "Necesito una segunda opinión rápida: ¿esta canción salva la noche o nos están poniendo a prueba?",
      context: "Bar, fiesta o terraza",
      why: "Abre en complicidad sobre algo que ambos están compartiendo en ese mismo instante."
    },
    {
      id: "cb-03",
      category: "Rompehielos",
      phrase: "Llevo dos minutos intentando decidir qué pedir y ya me siento bajo presión. ¿Cuál es tu apuesta segura?",
      context: "Cafetería, fila o restaurante",
      why: "Pedir una recomendación pequeña es la forma más natural y respetuosa de iniciar."
    },
    {
      id: "cb-04",
      category: "Rompehielos",
      phrase: "Acabo de notar que ambos elegimos la misma mesa tranquila del lugar. Buen criterio.",
      context: "Café, coworking o aeropuerto",
      why: "Crea un mini vínculo de afinidad en una sola línea ligera."
    },
    {
      id: "cb-05",
      category: "Rompehielos",
      phrase: "No suelo interrumpir a alguien concentrado, pero ese libro se ve muy subrayado. ¿De verdad vale la pena?",
      context: "Librería o cafetería",
      why: "Muestra respeto por su espacio y abre una conversación con sustancia."
    },
    {
      id: "cb-06",
      category: "Rompehielos",
      phrase: "Pregunta seria de supervivencia: ¿el café de aquí despierta de verdad o es pura estética?",
      context: "Fila de café de especialidad",
      why: "Humor cotidiano, cero intensidad y respuesta casi garantizada."
    },
    {
      id: "cb-07",
      category: "Cafetería y día",
      phrase: "Si pudieras repetir un solo plan de esta semana sin cambiar nada, ¿cuál sería?",
      context: "Charla diurna cuando ya se saludaron",
      why: "Despierta recuerdos agradables en lugar de la típica pregunta de rutina."
    },
    {
      id: "cb-08",
      category: "Cafetería y día",
      phrase: "Tienes cara de haber resuelto ya la mitad de tu día mientras yo apenas voy por el primer café.",
      context: "Mañana o mediodía",
      why: "Halago sutil disfrazado de broma ligera, muy fácil de recibir con una sonrisa."
    },
    {
      id: "cb-09",
      category: "Cafetería y día",
      phrase: "Te hago un intercambio justo: me cuentas qué te gusta hacer un domingo libre y yo te digo mi rincón favorito de la ciudad.",
      context: "Conversación casual en curso",
      why: "Genera reciprocidad y proyecta una vida propia interesante."
    },
    {
      id: "cb-10",
      category: "Cafetería y día",
      phrase: "Admiro a la gente que entra sabiendo exactamente qué pedir. Yo siempre improviso y a veces pierdo.",
      context: "Fila o mostrador",
      why: "Naturalidad total: te muestras cercano, humano y con humor propio."
    },
    {
      id: "cb-11",
      category: "Cafetería y día",
      phrase: "Voy rápido hacia una reunión, pero no quería irme sin decirte que tienes muy buena energía. ¿Seguimos hablando con un café otro día?",
      context: "Cierre directo respetuoso",
      why: "Confianza pura: sin rodeos, sin necesidad y respetando el tiempo de ambos."
    },
    {
      id: "cb-12",
      category: "Fiestas y bar",
      phrase: "Sobreviví a la fila del hielo. Soy [Nombre], amigo de [Anfitrión]. ¿Tú de dónde lo conoces?",
      context: "Reunión o cumpleaños",
      why: "Usa el puente social común para eliminar cualquier sensación de amenaza."
    },
    {
      id: "cb-13",
      category: "Fiestas y bar",
      phrase: "Parecen estar contando la historia más interesante de la fiesta. ¿Me pierdo de algo o llegué justo a tiempo?",
      context: "Grupo en terraza o cocina",
      why: "Incluye a todos los presentes con carisma y energía relajada."
    },
    {
      id: "cb-14",
      category: "Fiestas y bar",
      phrase: "¿Bailamos? Te advierto que mi talento es más entusiasmo que técnica.",
      context: "Cuando suena una canción que le gusta",
      why: "Tomas la iniciativa sin presión y desarmas cualquier expectativa rígida."
    },
    {
      id: "cb-15",
      category: "Fiestas y bar",
      phrase: "Dime la verdad: ¿viniste por el cumpleañero o por los pasabocas de la cocina?",
      context: "Mesa de comida o bebida",
      why: "Ligera, juguetona y muy fácil de responder con una risa."
    },
    {
      id: "cb-16",
      category: "Fiestas y bar",
      phrase: "Si te toca elegir la próxima canción del parlante, ¿nos pones a bailar o nos rompes el corazón?",
      context: "Momento tranquilo en una fiesta",
      why: "Permite conectar con sus gustos musicales y proyectar diversión."
    },
    {
      id: "cb-17",
      category: "Fiestas y bar",
      phrase: "Hagamos un trato: te escucho sin interrumpir por dos minutos y luego tú juzgas si tengo mejor historia.",
      context: "Conversación animada en barra",
      why: "Crea dinamismo de ida y vuelta y evita caer en una entrevista."
    },
    {
      id: "cb-18",
      category: "Apps e Instagram",
      phrase: "Necesito una aclaración urgente sobre tu perfil: ¿esa foto es talento real o cinco intentos hasta que salió bien?",
      context: "Primer mensaje tras match",
      why: "Divertido, seguro y completamente distinto al clásico 'hola, ¿cómo estás?'."
    },
    {
      id: "cb-19",
      category: "Apps e Instagram",
      phrase: "Me encantó el lugar de tu historia, pero dime la verdad: ¿la comida sí estuvo a la altura de la foto?",
      context: "Respuesta a historia de restaurante",
      why: "Da un tema concreto que invita a contar una opinión o anécdota."
    },
    {
      id: "cb-20",
      category: "Apps e Instagram",
      phrase: "Tu playlist se ve sospechosamente buena. ¿Cuál es la canción que nunca te cansas de repetir?",
      context: "Historia de música o perfil",
      why: "Conecta con emociones y gustos personales desde el primer mensaje."
    },
    {
      id: "cb-21",
      category: "Apps e Instagram",
      phrase: "Entre tanta charla eterna por chat, prefiero comprobar si hay química en persona. ¿Café tranquilo el jueves o el viernes?",
      context: "Después de 4-6 mensajes con buena vibra",
      why: "Directo, con opciones claras y sin quedarse atrapado en la pantalla."
    },
    {
      id: "cb-22",
      category: "Apps e Instagram",
      phrase: "Ese paisaje se ve increíble. ¿Fue un viaje planeado con meses o una escapada impulsiva?",
      context: "Historia o foto de viaje",
      why: "Permite descubrir su estilo de vida en vez de solo alagar la foto."
    },
    {
      id: "cb-23",
      category: "Salir de silencios",
      phrase: "Me encanta que podamos estar callados un segundo sin entrar en pánico. Aunque admito que me quedé con curiosidad sobre algo que dijiste.",
      context: "Pausa en primera cita",
      why: "Normaliza el silencio y demuestra dominio emocional y seguridad."
    },
    {
      id: "cb-24",
      category: "Salir de silencios",
      phrase: "Cambiando de tema con cero lógica: ¿cuál es tu opinión impopular más defensable?",
      context: "Cuando un tema se agotó",
      why: "Reaviva la energía con humor y siempre genera historias entretenidas."
    },
    {
      id: "cb-25",
      category: "Salir de silencios",
      phrase: "Retomando algo que me llamó la atención antes: dijiste que te gustaba [detalle]. ¿Cómo empezaste con eso?",
      context: "Escucha activa en cita",
      why: "Demuestra que realmente prestaste atención y hace que se sienta escuchada."
    },
    {
      id: "cb-26",
      category: "Salir de silencios",
      phrase: "Acabo de caer en cuenta de que no te pregunté lo más importante: ¿equipo playa, montaña o ciudad nueva?",
      context: "Café o bar tranquilo",
      why: "Fácil, visual y abre conversaciones de planes y viajes."
    },
    {
      id: "cb-27",
      category: "Salir de silencios",
      phrase: "Si mañana tuvieras un pasaje gratis para irte tres días, ¿a dónde te irías primero?",
      context: "Encuentro vespertino o nocturno",
      why: "Activa imaginación y emoción positiva al instante."
    },
    {
      id: "cb-28",
      category: "Coqueteo ligero",
      phrase: "Me da la impresión de que eres tranquila en público y bastante divertida cuando entras en confianza.",
      context: "Mitad de una charla con química",
      why: "Lectura lúdica que genera tensión positiva sin cruzar ninguna línea."
    },
    {
      id: "cb-29",
      category: "Coqueteo ligero",
      phrase: "Me haces reír demasiado fácil, eso empieza a ser un problema para mi reputación seria.",
      context: "Después de una risa compartida",
      why: "Humor autocrítico ligero que refuerza la complicidad."
    },
    {
      id: "cb-30",
      category: "Coqueteo ligero",
      phrase: "Cuidado con contarme planes así de buenos porque luego te tomo la palabra.",
      context: "Cuando habla de un plan que disfruta",
      why: "Marca intención romántica sutil y elegante."
    },
    {
      id: "cb-31",
      category: "Coqueteo ligero",
      phrase: "Definitivamente tienes una sonrisa difícil de ignorar, pero me intriga más la forma en que ves las cosas.",
      context: "Cita con ambiente cercano",
      why: "Combina atracción física respetuosa con interés genuino en su mente."
    },
    {
      id: "cb-32",
      category: "Coqueteo ligero",
      phrase: "Me gusta que digas lo que piensas sin tanto filtro. No se ve todos los días.",
      context: "Cuando expresa una opinión firme",
      why: "Valida su personalidad auténtica y eleva la conexión."
    },
    {
      id: "cb-33",
      category: "Invitar a salir",
      phrase: "Me encantaría seguir conociéndote sin competir con la música. ¿Tomamos un café esta semana?",
      context: "Cierre en fiesta o bar",
      why: "Claro, maduro y evita quedar en la zona de amistad."
    },
    {
      id: "cb-34",
      category: "Invitar a salir",
      phrase: "Conozco una cafetería tranquila cerca del centro. ¿Te queda mejor el jueves a las 6 o el sábado por la tarde?",
      context: "Invitación concreta",
      why: "Dar dos opciones específicas facilita que ella responda sí o proponga alternativa."
    },
    {
      id: "cb-35",
      category: "Invitar a salir",
      phrase: "Seguimos conversando buenísimo, así que te propongo algo mejor: ¿nos vemos este viernes por un trago tranquilo?",
      context: "Tras buena charla por WhatsApp/IG",
      why: "Pasa de la conversación digital al encuentro real con firmeza y sencillez."
    },
    {
      id: "cb-36",
      category: "Invitar a salir",
      phrase: "La próxima semana me toca elegir el lugar a mí. Te aviso el martes y nos escapamos a comer algo rico.",
      context: "Después de una gran primera cita",
      why: "Liderazgo relajado que garantiza continuidad sin ansiedad."
    },
    {
      id: "cb-37",
      category: "Invitar a salir",
      phrase: "Seguimos a las 7 en [Lugar], ¿cierto? Nos vemos ahí.",
      context: "Confirmación el mismo día de la cita",
      why: "Corto, seguro y elimina dudas o cancelaciones de último minuto."
    },
    {
      id: "cb-38",
      category: "Invitar a salir",
      phrase: "La pasé increíble hoy. Gracias por la buena charla y la risa; me encantaría repetir pronto.",
      context: "Mensaje después de la primera cita",
      why: "Muestra calidez e interés claro sin sonar necesitado ni intenso."
    }
  ]
};
