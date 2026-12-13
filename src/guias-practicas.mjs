export const guiasPracticas = [
 {
  id:'portero-llama-al-piso-equivocado',
  title:'El portero llama al piso equivocado: cómo acotar el fallo',
  description:'Comprueba si la llamada se cruza entre dos viviendas o solo falla desde una entrada, sin cambiar ajustes ni desmontar la placa.',
  service:'reparacion', match:/piso equivocado|llamada cruzada/i, photos:[],
  sections:[
   {id:'prueba-corta',title:'Haced una prueba con dos vecinos',body:`<p>Pedid a una persona que pulse cada vivienda por separado. Anotad el nombre o número que figura en la placa, qué vivienda debería sonar y cuál responde. Si el mismo botón llama bien unas veces y mal otras, registrad cuándo ocurre.</p>`},
   {id:'segunda-entrada',title:'Comprobad si sucede en todos los accesos',body:`<p>Repetid con los mismos pisos desde la segunda placa, si existe. Que funcione desde la entrada principal y se cruce desde el garaje es una pista distinta a que ocurra igual en ambas. En una placa con directorio, anotad cómo encontrasteis el contacto o qué pulsador usasteis, sin enviar códigos de apertura.</p>`},
   {id:'cambio-reciente',title:'Contad qué cambió antes del primer fallo',body:`<p>Si empezó al sustituir un monitor, actualizar el directorio o cambiar una placa, indicad en qué vivienda se trabajó. No probéis a cambiar la dirección del terminal ni a restaurarlo de fábrica: podría dejar de recibir llamadas y haría más difícil reproducir la avería.</p>`},
   {id:'parte-llamadas',title:'Un ejemplo de aviso que sí ayuda',body:`<p>«Entrada principal: al pulsar 2.º A suena 2.º B. Desde el garaje, ambos pisos reciben bien. Empezó tras sustituir un telefonillo». Es un ejemplo ficticio: adaptadlo a lo que hayáis comprobado.</p>`},
  ]
 },
 {
  id:'videoportero-chalet-porton-lejos',
  title:'Videoportero para un chalet con el portón lejos de la casa',
  description:'Qué medir y qué pedir en el presupuesto si la placa está en la cancela y el monitor dentro de la vivienda.',
  service:'instalacion', match:/port[oó]n.*chalet|cancela.*lejos/i, photos:[],
  sections:[
   {id:'trayecto',title:'Mide por dónde pasaría el cable',body:`<p>Cuenta el recorrido real hasta el monitor, con los cambios de dirección y subidas, no los metros en línea recta. Indica si ya hay un tubo entre la vivienda y la cancela, dónde salen sus extremos y si hay cable instalado. El técnico comprobará qué se puede aprovechar sin darlo por bueno de antemano.</p>`},
   {id:'puertas',title:'Separa la puerta peatonal del portón del coche',body:`<p>Decide si necesitas abrir solo la puerta peatonal o también la cancela motorizada. Son funciones distintas y no todo kit incluye un segundo mando compatible. Pide que el presupuesto identifique qué salida y qué pruebas están previstas para cada acceso; no intervengas en el automatismo.</p>`},
   {id:'cable-app',title:'La app y la conexión exterior no son lo mismo',body:`<p>Que el monitor mande una llamada al móvil no significa que la placa exterior funcione sin cable. Pide que te indiquen qué elementos se conectan por cable, dónde se alimentan y qué funciones dependen de Internet. Los límites de cable y distancia se comprueban con la ficha del modelo elegido.</p>`},
   {id:'presupuesto',title:'Qué enviar para preparar la instalación',body:`<p>Una foto general de la entrada, otra del lugar previsto para el monitor, el recorrido aproximado y qué puertas quieres manejar. Si hay canalización, indica si se puede acceder a ambos extremos. No hace falta enviar contraseñas ni fotos de llaves.</p>`},
  ]
 },
 {
  id:'videoportero-dos-entradas-comunidad',
  title:'Videoportero para una comunidad con dos entradas',
  description:'Organiza el portal principal y los accesos secundarios antes de pedir un presupuesto: quién llama, quién atiende y qué puerta se abre.',
  service:'instalacion', match:/dos entradas.*comunidad|dos placas.*presupuesto/i, photos:[],
  sections:[
   {id:'mapa',title:'Haced un mapa sencillo de accesos y viviendas',body:`<p>En una hoja apuntad cada entrada, cómo se identifica desde la calle y a qué viviendas debe poder llamar. Una entrada desde el garaje puede atender a las mismas viviendas o solo a una parte: no lo dejéis implícito en el presupuesto.</p>`},
   {id:'identificar-entrada',title:'Al atender, ¿se distingue desde qué puerta llaman?',body:`<p>Pedid que se explique qué indica el monitor al recibir una llamada y qué acceso se abriría desde esa pantalla. Si la cámara exterior y la placa no son el mismo equipo, aclarad qué imagen se muestra en cada llamada. No deis por hecho que el monitor puede enseñar todas las entradas a la vez.</p>`},
   {id:'renovar',title:'Si solo se va a renovar una entrada',body:`<p>El presupuesto debe separar equipos que se conservan, equipos que cambian y pruebas de compatibilidad pendientes. Si ambas placas comparten alimentación o red, acordad cómo se mantendrá el acceso mientras se trabaja y quién avisará a los vecinos.</p>`},
   {id:'entrega',title:'Pruebas que podéis acordar para la entrega',body:`<p>Probad una llamada desde cada entrada a viviendas representativas. Comprobad conversación, imagen cuando corresponda y que el mando abra únicamente la puerta prevista. Si una vivienda no pudo dar acceso durante la visita, dejadlo anotado.</p>`},
  ]
 },
 {
  id:'videoportero-facil-de-usar',
  title:'Elegir un videoportero fácil de usar: qué probar antes de comprar',
  description:'Prueba timbre, imagen y botón de apertura con quienes lo usarán. Qué funciones conviene pedir por escrito en el modelo concreto.',
  service:'instalacion', match:/videoportero f[aá]cil|auxiliar auditivo|bucle inductivo/i, photos:[],
  sections:[
   {id:'llamada',title:'Prueba cómo avisa desde donde haces vida',body:`<p>Comprobad si el timbre se oye desde la habitación habitual y si el volumen se puede ajustar sin entrar en menús difíciles. Si necesitáis un aviso visual o un timbre auxiliar, pedid confirmar la compatibilidad con el monitor concreto y dónde se instalaría.</p>`},
   {id:'mandos',title:'Usa los mandos con una llamada real',body:`<p>Que la persona que lo va a utilizar pruebe contestar, hablar y abrir. Fijaos en el tamaño y contraste de la pantalla, si los mandos se distinguen al tacto y si resulta más cómodo un auricular o manos libres. La ficha de producto no sustituye esa prueba.</p>`},
   {id:'audifono',title:'Si alguien utiliza audífono, comprobad la variante',body:`<p>Algunos terminales se ofrecen con bucle inductivo en el auricular, pero no es una prestación de toda la gama. Confirmad la referencia y probadlo con el audífono de quien lo vaya a usar. <a href="https://fermax.com/intl-es/productos/videoportero-2-hilos/kits/kits-videoportero-unifamiliar-1-o-2-lineas/f09456-monitor-veo-wifi-dda-4-3-duox-plus">Ejemplo de una variante con bucle inductivo</a>.</p>`},
   {id:'ubicacion',title:'Acordad dónde va el monitor y qué puede hacerse sin móvil',body:`<p>El equipo debería quedar en un punto cómodo de alcanzar y leer para sus usuarios. Si además tendrá app, probad qué funciones siguen disponibles en el monitor cuando el móvil no está a mano. Para comparar ofertas, anotad las características que necesitáis, no solo el tamaño de pantalla.</p>`},
  ]
 }
];
