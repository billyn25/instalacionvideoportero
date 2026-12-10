// Orientación para preparar una intervención, nunca descripción de un trabajo realizado.
// Los escenarios de cada ficha son preguntas útiles, no afirmaciones sobre la vivienda del usuario.
const topics = {
  audio: {
    heading:'El portero llama, pero no permite conversar',
    guidance:'Comprueba con otra persona qué sentido del audio falla: si desde la vivienda no oyes la calle, si no te oyen desde abajo o si no funciona ninguno. Anota si la llamada y la apertura siguen funcionando. Si otros vecinos tienen la misma incidencia, conviene revisar la parte común antes de comprar un telefonillo nuevo.',
    questions:['¿Se oye desde la vivienda, desde el portal o desde ninguno?', '¿La llamada y la apertura funcionan?', '¿Le sucede a algún otro vecino?'],
    service:'reparacion', guideIds:['portero-no-suena-no-se-oye'],
  },
  power: {
    heading:'Monitor apagado: avería individual o común',
    guidance:'Si el monitor se queda sin pantalla ni sonido, consulta si otro terminal del portal está operativo. Si todo el sistema se ha apagado a la vez, indica si hubo un corte de electricidad. La fuente de alimentación, la línea y el terminal deben comprobarse antes de decidir qué sustituir. No abras la fuente ni manipules los cuadros.',
    questions:['¿Está apagado solo tu monitor o varias viviendas?', '¿Hubo un corte eléctrico antes del fallo?', '¿Qué marca y referencia tiene el sistema?'],
    service:'reparacion', guideIds:['videoportero-no-enciende-fuente-alimentacion'],
  },
  opening: {
    heading:'Se oye al visitante, pero la puerta no abre',
    guidance:'Cuando das la orden habitual de apertura, observa si el cerradero suena y si la hoja queda liberada. No fuerces la puerta. Una hoja desajustada y un fallo de alimentación pueden presentar síntomas parecidos; comparar la apertura desde varias viviendas ayuda a dirigir la revisión.',
    questions:['¿Se escucha el cerradero al pulsar abrir?', '¿Abren correctamente las demás viviendas?', '¿La puerta cierra bien cuando nadie acciona el portero?'],
    service:'reparacion', guideIds:['portero-llama-pero-no-abre-puerta'],
  },
  picture: {
    heading:'La pantalla se enciende pero no se ve al visitante',
    guidance:'Distingue entre pantalla negra, imagen débil y una imagen que se pierde durante la llamada. Si hay dos placas, anota desde cuál falla. Un monitor interior, una cámara o un recorrido de señal pueden ser responsables; que haya sonido no demuestra que sea necesario cambiar todo el equipo.',
    questions:['¿El monitor enciende aunque no haya imagen?', '¿Funciona el audio?', '¿El problema se repite en otras viviendas o entradas?'],
    service:'reparacion', guideIds:['videoportero-sin-imagen-oscura'],
  },
  call: {
    heading:'Un telefonillo que no suena no implica una placa nueva',
    guidance:'Anota si la llamada falta siempre o a ratos y si puedes conversar o abrir utilizando los mandos normales. Comprueba el ajuste del timbre y pregunta a otra vivienda. Si el fallo queda limitado a un terminal, identificar su referencia y el sistema de llamada ayuda a buscar recambios compatibles.',
    questions:['¿El timbre está activado?', '¿El botón de apertura responde?', '¿Qué modelo de telefonillo tienes?'],
    service:'reparacion', guideIds:['portero-no-suena-no-se-oye','repuesto-telefonillo-comunidad'],
  },
  upgrade: {
    heading:'Pasar de telefonillo a videoportero sin obras innecesarias',
    guidance:'Antes de elegir un monitor, identifica la placa del portal y si la instalación es individual o colectiva. Hay que confirmar compatibilidad de terminales, alimentación y cableado. En comunidades conviene aclarar si se cambia a la vez toda la instalación o si pueden mantenerse algunos terminales, según el sistema elegido.',
    questions:['¿Cuántas viviendas dependen de la placa?', '¿Se conserva el cableado actual?', '¿Se quiere vídeo en todas las viviendas o solo en algunas?'],
    service:'instalacion', guideIds:['cambiar-telefonillo-videoportero','videoportero-dos-hilos-ip-wifi'],
  },
  multi: {
    heading:'Varias entradas: un sistema con llamadas y aperturas claras',
    guidance:'Dibuja un croquis sencillo de las puertas y las viviendas que atiende cada placa. Si el equipo controla varios accesos, hay que comprobar qué llamada identifica cada terminal y qué puerta abre. El presupuesto debe incluir las pruebas de ambos recorridos, no solo el precio de la pantalla o la placa.',
    questions:['¿Cuántos portales o puertas se deben comunicar?', '¿Qué viviendas atiende cada acceso?', '¿Se quiere controlar cada puerta por separado?'],
    service:'instalacion', guideIds:['presupuesto-videoportero-comunidad','videoportero-dos-hilos-ip-wifi'],
  },
  gate: {
    heading:'Videoportero para una cancela separada de la vivienda',
    guidance:'Si la entrada está a cierta distancia de casa, mide aproximadamente el recorrido entre la puerta y el punto de atención. Una foto del conjunto ayuda a valorar el trazado, el exterior y el tipo de cierre. El cableado, la alimentación y la protección de la placa se determinan en función de esa instalación.',
    questions:['¿Qué distancia separa la entrada de la vivienda?', '¿La puerta es peatonal, de vehículos o ambas?', '¿Hay una canalización existente que se pueda revisar?'],
    service:'instalacion', guideIds:['videoportero-dos-hilos-ip-wifi'],
  },
  wifi: {
    heading:'Atender la llamada también desde el móvil',
    guidance:'Comprueba dónde está el router y si hay cobertura WiFi en el lugar previsto para el monitor interior. Una placa que ya funciona no siempre es compatible con cualquier monitor conectado. Conviene valorar si interesa conservar la atención convencional en casa cuando falla Internet, además de definir qué personas pueden recibir llamadas.',
    questions:['¿Dónde están el router y el monitor?', '¿Queréis conservar la llamada en el interior?', '¿En cuántos móviles se recibirán los avisos?'],
    service:'wifi', guideIds:['videoportero-wifi-movil','videoportero-dos-hilos-ip-wifi'],
  },
  keys: {
    heading:'Añadir llaveros sin perder las funciones del portero',
    guidance:'Antes de instalar un lector de proximidad, concreta qué puerta debe controlar y cómo se gestiona la baja de una credencial perdida. El lector, el cerradero y el sistema de llamada deben ser compatibles con el uso previsto. Se prueba la entrada con llavero y también la apertura habitual desde el interior.',
    questions:['¿Cuántas puertas deben abrir los llaveros?', '¿Se mantiene el portero existente?', '¿Quién gestionará las altas y las bajas?'],
    service:'llaveros', guideIds:['llaveros-portal'],
  },
  community: {
    heading:'Presupuesto de comunidad: comparar el mismo alcance',
    guidance:'Un presupuesto de reparación y uno de renovación no se pueden comparar solo por la cifra final. Anota cuántos terminales, placas, fuentes y puertas están incluidos. Si varios vecinos tienen incidencias, prepara una lista de pisos afectados para poder comprobar el equipo común. Aclara qué se aprovecha y qué pruebas se incluyen.',
    questions:['¿Cuántas viviendas hay y cuántas están afectadas?', '¿Qué funciones quieren añadir o conservar?', '¿Hay llaves de los registros comunes disponibles para la visita?'],
    service:'instalacion', guideIds:['presupuesto-videoportero-comunidad','reparar-o-cambiar-portero'],
  },
  remote: {
    heading:'Preparar el equipo y el acceso antes del desplazamiento',
    guidance:'Antes de concertar la visita, interesa disponer de una foto de la placa y otra de la referencia visible del terminal, además de una descripción del fallo. Si hay un sistema colectivo, acordad con el administrador quién facilitará el acceso a los elementos comunes. Así se pueden preparar las comprobaciones y posibles recambios sin dar por hecho cuál es la avería.',
    questions:['¿Cuál es la referencia visible del equipo?', '¿Falla la llamada, el audio, el vídeo o la apertura?', '¿Estará disponible la persona que permite acceder al equipo común?'],
    service:'reparacion', guideIds:['reparar-o-cambiar-portero','repuesto-telefonillo-comunidad'],
  },
  replace: {
    heading:'Reparar o sustituir: identificar antes de comprar',
    guidance:'No todos los telefonillos sirven para todos los porteros aunque tengan aspecto parecido. Fotografía la referencia visible del modelo y describe si falla una sola función o toda la instalación. La revisión debe separar un defecto del terminal de los fallos de alimentación, conexión o placa y comprobar la compatibilidad del posible recambio.',
    questions:['¿Qué referencia tiene el telefonillo o monitor?', '¿Qué función ha dejado de responder?', '¿Hay otras viviendas con la misma incidencia?'],
    service:'reparacion', guideIds:['repuesto-telefonillo-comunidad','reparar-o-cambiar-portero'],
  },
  exterior: {
    heading:'Incidencias de la placa exterior después de lluvia o humedad',
    guidance:'Si un equipo exterior falla después de llover, recoge cuándo ocurre y qué funciones desaparecen sin intentar reproducirlo con agua. Una foto del frontal y de la zona que lo rodea permite preparar la revisión. Que el equipo vuelva a funcionar al secarse no confirma que el daño esté resuelto.',
    questions:['¿La incidencia coincide con la lluvia o aparece siempre?', '¿Qué funciones dejan de responder?', '¿Está afectada una sola entrada?'],
    service:'reparacion', guideIds:['reparar-o-cambiar-portero','portero-no-suena-no-se-oye'],
  },
};

// Escenarios elegidos individualmente para las provincias recientes y municipios prioritarios.
// Son recomendaciones condicionales: no atribuyen una avería, una instalación ni un cliente al municipio.
const editorial = {
  '24089':['community','En una comunidad que está comparando propuestas, pedid que distingan el coste común de los terminales de cada vivienda.'],
  '24115':['multi','Si el mismo edificio tiene acceso desde dos calles, preparad una relación de las viviendas que deben atender cada placa.'],
  '24142':['audio','Si solo se oye al visitante desde algunos pisos, recoged por separado los avisos de cada escalera.'],
  '24222':['wifi','Si se quiere atender desde el teléfono además de la vivienda, identificad primero el monitor y el lugar en que está el router.'],
  '24008':['upgrade','Si la comunidad conserva telefonillos antiguos, una fotografía de la referencia evita presupuestar un terminal incompatible.'],
  '24010':['opening','Si la llamada funciona pero la cerradura no libera, indicad si ocurre con la puerta en reposo o únicamente cuando está encajada.'],
  '24014':['power','Cuando varios equipos se apagan tras un corte de electricidad, interesa coordinar el acceso al equipo común antes de desplazar al técnico.'],
  '24189':['gate','Si la vivienda cuenta con una entrada peatonal y otra de vehículos, especificad cuál debe abrirse desde el monitor.'],
  '24202':['exterior','Para una placa a la intemperie que falla de manera intermitente, anotad la relación entre el síntoma y las condiciones de exposición.'],
  '24163':['keys','Si los familiares necesitan llaveros distintos, preparad el número de usuarios y qué puertas deben abrir.'],
  '24188':['picture','Si la cámara falla en un monitor pero el vecino sigue viendo al visitante, indicad ambas pruebas al solicitar la revisión.'],
  '24030':['call','Si una reparación anterior cambió un telefonillo pero no solucionó el timbre, conservad también la referencia original para la consulta.'],
  '24021':['gate','Para una entrada alejada, un croquis del recorrido desde la cancela hasta casa ayuda a preparar cableado y materiales.'],
  '26089':['community','En una renovación de comunidad, acordad primero si queréis incluir vídeo, llaveros o ambos para pedir propuestas equivalentes.'],
  '26036':['audio','Si no se oye en un sentido, interesa distinguir una avería del micrófono interior de un problema compartido en la entrada.'],
  '26018':['opening','Cuando la puerta abre desde unos pisos y no desde otros, anotad los pisos afectados antes de sustituir el cerradero.'],
  '26071':['upgrade','Si queréis conservar la placa existente al cambiar el telefonillo por una pantalla, facilitad su modelo antes de comprar.'],
  '26084':['wifi','En una vivienda que recibe visitas cuando no hay nadie en casa, definid quién podrá recibir llamadas en el móvil y quién podrá abrir.'],
  '26011':['multi','Si una comunidad tiene una entrada común y placas interiores, explicad qué recorridos de llamada deben mantenerse.'],
  '26168':['keys','Si el acceso con llave actual funciona bien, pedid que la propuesta con llaveros explique cómo se conservará la apertura convencional.'],
  '26102':['picture','Si la imagen de cámara tiene reflejos o se oscurece a determinadas horas, anotad cuándo sucede y desde qué entrada.'],
  '26138':['call','Si el pulsador del portal responde a veces y otras no, indicad la frecuencia del fallo y si otros botones siguen funcionando.'],
  '26021':['power','Si el monitor no enciende pero el vecino puede atender visitas, no deis por hecho que ha fallado la fuente común.'],
  '26125':['gate','Si se pretende comunicar una puerta exterior con una vivienda al fondo del recinto, medid el recorrido aproximado antes de pedir presupuesto.'],
  '26005':['exterior','Si una placa exterior deja de sonar después de la lluvia, fotografiad la ubicación sin desmontar su carcasa.'],
  '34120':['community','Para presentar una reparación en junta, recopilad los síntomas por vivienda y pedid una alternativa de renovación si la reparación no es viable.'],
  '34004':['exterior','Si la placa exterior presenta fallos que van y vienen, anotad exposición y horario, además de quién puede atender en cada vivienda.'],
  '34225':['multi','Cuando hay varias escaleras, enumerad las placas que llaman a cada grupo de viviendas y cómo se abre cada puerta.'],
  '34023':['power','Tras un corte de corriente, indicad si el equipo vuelve a encender por sí solo o permanece apagado en todas las viviendas.'],
  '34080':['opening','Si se oye un chasquido en el portal sin que la puerta se libere, anotad ese síntoma para revisar también el ajuste mecánico.'],
  '34157':['gate','En una vivienda con puerta exterior independiente, diferenciad una instalación nueva del aprovechamiento de una canalización previa.'],
  '34079':['wifi','Antes de elegir un videoportero conectado, comprobad si la posición del monitor coincide con una zona de WiFi utilizable.'],
  '34069':['call','Si el fallo de llamada afecta solamente a uno de varios botones, indicad qué terminal corresponde a ese pulsador.'],
  '34056':['audio','Si una comunicación se entrecorta, distinguid si ocurre ya al comenzar o cuando lleva un tiempo de conversación.'],
  '34047':['upgrade','Si el equipo existente no tiene cámara, pedid que la propuesta indique expresamente qué componentes se conservarían.'],
  '34123':['picture','Si se ilumina la pantalla sin mostrar imagen, comprobad si el audio y la apertura se mantienen y anotad el resultado.'],
  '34217':['keys','Cuando se quiere añadir control de acceso, decidid si las llaves de proximidad servirán solo para el portal o también para una puerta interior.'],
  '47186':['community','Si hay portales con diferentes números de viviendas, separadlos al solicitar ofertas para evitar presupuestos incomparables.'],
  '47076':['multi','Si la comunidad tiene más de una entrada con cámara, concretad cómo debe identificarse la llamada en cada monitor.'],
  '47010':['wifi','Si el monitor debe notificar visitas fuera de casa, aclarad si también se requiere atención y apertura convencional sin Internet.'],
  '47085':['upgrade','Si la junta estudia pasar de audio a vídeo por fases, consultad si el sistema propuesto admite esa convivencia antes de aprobarlo.'],
  '47052':['call','Si se oye el audio al descolgar pero no entra la llamada, anotad esa diferencia para no confundir el timbre con el grupo fónico.'],
  '47175':['gate','Si el videoportero debe alcanzar una cancela separada, enviad una foto del acceso y el recorrido aproximado hasta el interior.'],
  '47165':['opening','Cuando la apertura funciona a ratos, interesa confirmar si la incidencia depende de cómo queda cerrada la puerta.'],
  '47075':['power','Si el sistema dejó de responder de golpe, indicad cuántos equipos quedaron apagados antes de pedir una fuente de recambio.'],
  '47231':['keys','Si queréis distribuir llaveros a propietarios y personal autorizado, detallad los distintos permisos que necesita cada grupo.'],
  '47007':['gate','Si hay una cancela de vehículos y una puerta peatonal, explicad qué cierre debe gobernar el equipo y desde qué punto interior.'],
  '47161':['picture','Si la cámara se ve bien de día pero pierde visibilidad de noche, facilitad información sobre la iluminación real del acceso.'],
  '47050':['audio','Si dos viviendas tienen problemas de conversación y las restantes no, indicad qué parte del audio falla en cada una.'],
  '47114':['exterior','Si la placa exterior está envejecida, interesa comprobar si el problema es solo de acabado o si ha perdido funciones.'],
  '47086':['upgrade','Si faltan recambios del telefonillo actual, pedid una valoración de compatibilidad antes de sustituir la instalación completa.'],
  '28106':['community','En un edificio con varias escaleras, organizad los avisos por portal y por vivienda antes de pedir una propuesta a la comunidad.'],
  '28161':['multi','Si los vecinos reciben llamadas desde la entrada principal y desde otro acceso, precisad qué puerta debe abrir cada terminal.'],
  '28047':['picture','Si la imagen es correcta desde una placa y falla desde otra, enviad una descripción de cada entrada y del monitor.'],
  '28022':['gate','Para una vivienda con entrada exterior y puerta interior, aclarad las aperturas que se quieren controlar desde casa.'],
  '28013':['upgrade','Al sustituir un portero de audio por un videoportero, identificad el sistema original para valorar si se conservan canalizaciones y terminales.'],
  '28113':['keys','Antes de entregar llaveros a una comunidad, acordad cómo se darán de baja los perdidos sin cambiar los demás.'],
  '28015':['wifi','Si varias personas quieren recibir avisos en su móvil, concretad quién atenderá y quién podrá abrir.'],
  '28061':['exterior','Si la placa está expuesta a la lluvia y presenta fallos ocasionales, explicad cuánto tarda en recuperar cada función.'],
  '28096':['opening','Si el problema aparece solo al liberar una puerta, indicad si la llamada y la conversación siguen funcionando correctamente.'],
  '28181':['multi','En una entrada con pasos peatonal y de vehículos, diferenciad qué llamadas y órdenes de apertura necesita cada acceso.'],
  '28040':['audio','Si no se puede conversar, pero el telefonillo sí recibe la llamada, interesa separar micrófono, altavoz y timbre.'],
  '28152':['gate','Si se quiere instalar un monitor lejos de la cancela, medid el recorrido real de canalización, no solo la distancia en línea recta.'],
  '28084':['power','Si varios vecinos notan el portal apagado después de un corte, anotad el momento y acordad quién tiene acceso a los registros comunes.'],
  '28176':['wifi','Para atender una visita desde fuera de casa, indicad dónde está el router y si el monitor puede funcionar para los habitantes sin usar el móvil.'],
  '28132':['call','Si la placa llama a otras viviendas pero no a la vuestra, facilitad el modelo del terminal y el comportamiento exacto del pulsador.'],
  '48032':['upgrade','Si se quiere modernizar una placa existente, enviad una imagen del frontal y una medida aproximada del hueco.'],
  '48045':['multi','Si hay más de una entrada a la vivienda o al portal, precisad desde qué puerta debe recibirse la llamada y cuál debe abrir cada mando.'],
  '48089':['keys','Si la comunidad quiere acceso por llavero y conservar las llamadas, conviene definir cómo se gestionan las credenciales sin anular el portero.'],
  '48043':['exterior','En una placa expuesta a la intemperie, interesa distinguir corrosión visible de un fallo efectivo de llamada, audio o apertura.'],
  '48060':['power','Si el equipo queda apagado tras un corte, indicad si fallan a la vez los terminales de viviendas y la placa.'],
  '48916':['audio','Si el visitante oye pero el residente no, especificad ese sentido del audio al pedir revisión del telefonillo.'],
  '48019':['picture','Si cambió el comportamiento del monitor tras sustituir un terminal, guardad la referencia del viejo y del nuevo.'],
  '48077':['opening','Cuando la puerta no cierra correctamente después de abrir, pedid que se valore su ajuste además del abrepuertas.'],
  '48094':['gate','Para un acceso con cancela y vivienda separadas, facilitad una foto general y el recorrido aproximado del cableado.'],
  '48074':['wifi','Si la llamada debe llegar al móvil, indicad si el monitor está en una zona con cobertura WiFi y si es compatible con el sistema existente.'],
  '33020':['community','Si hay varios portales, organizad una prueba de llamada y apertura en uno afectado y otro que funcione para comparar.'],
  '33060':['audio','Si un grupo de viviendas oye el portal pero no puede hablar, facilitad la localización de los pisos afectados para estudiar lo común.'],
  '33035':['multi','Si se necesitan varias entradas, concretad si el visitante llama desde cada una a los mismos terminales o a grupos distintos.'],
  '33032':['power','Si la avería deja a todo el portal apagado, preparad la referencia visible de la placa y el acceso a los elementos comunes.'],
  '33025':['exterior','Si una placa exterior vuelve a funcionar al secarse, anotad qué funciones desaparecieron y no la desmontéis para comprobar su interior.'],
  '33033':['opening','Si el abrepuertas suena pero la hoja queda retenida, explicad si se libera desde otros mandos o si ocurre con todos.'],
  '33014':['picture','Si el monitor pierde imagen en una llamada prolongada, indicad si también se corta la conversación y si afecta a otro terminal.'],
  '33002':['gate','Para una entrada apartada de la vivienda, calculad la longitud del recorrido disponible antes de elegir un sistema.'],
  '33026':['upgrade','Si se decide sustituir varios telefonillos de un portal, aclarad si se pretende instalar pantalla en todas las viviendas.'],
  '33073':['gate','En una consulta de nueva instalación, enviad una foto del cierre exterior y otra del lugar interior donde se quiere atender.'],
  '33051':['keys','Si vais a añadir llaveros al portal, acordad qué puerta libera cada lector y quién administra las altas.'],
  '33049':['call','Si una llamada es intermitente, anotad si ocurre con el mismo botón o con varios y si se mantiene la apertura.'],
  '33012':['wifi','Si queréis recibir avisos de visitante durante ausencias, confirmad que en la vivienda habrá conexión para el monitor previsto.'],
  '33056':['exterior','Si una placa a la intemperie deja de oírse después de lluvia, indicad qué parte de la conversación falta.'],
  '33040':['opening','Si el telefonillo sigue comunicando y no abre, describid la respuesta de la cerradura al pulsar.'],
};

function topicFor(route, population) {
  if (editorial[route.code]) return editorial[route.code][0];
  // Choose by service context rather than arbitrary textual variation.
  if (population >= 18000) return 'community';
  if (population >= 5000) return 'upgrade';
  if (route.sourceRoadKm >= 180) return 'remote';
  if (route.capital && route.capital !== route.destination) return population >= 3000 ? 'multi' : 'gate';
  if (population <= 1000) return 'gate';
  if (route.sourceRoadKm >= 70) return 'replace';
  return 'audio';
}
export function extendedFocus(route, population) {
  const topic = topics[topicFor(route,population)];
  const town = route.destination;
  const custom = editorial[route.code]?.[1];
  const center = route.capital && route.capital !== town ? route.capital : null;
  const place = center
    ? 'La referencia de desplazamiento para '+town+' es '+center+'. Indica el barrio o núcleo exacto y distingue la puerta de la finca de la entrada del edificio si son diferentes.'
    : route.sourceRoadKm >= 180
      ? 'Para organizar la visita a '+town+' desde '+route.origin+' ('+Math.round(route.sourceRoadKm / 5)*5+' km de carretera de referencia), conviene facilitar antes las fotos del equipo y coordinar el acceso al inmueble, especialmente si hace falta entrar en varias viviendas.'
      : 'En '+town+', confirma la dirección completa y el portal concreto antes de concertar la visita desde '+route.origin+'. Si el inmueble tiene más de una entrada, señala cuál está afectada.';
  const intro = custom
    ? 'Instalación y reparación de porteros y videoporteros en '+town+'. '+custom
    : center
      ? 'Servicio de porteros y videoporteros en '+town+', con '+center+' como referencia de llegada. Prepara la dirección del acceso y explica si necesitas comunicar varias puertas o una entrada separada de la vivienda.'
      : route.sourceRoadKm >= 180
        ? 'Atendemos consultas de portero y videoportero en '+town+' con visita concertada desde '+route.origin+'. Preparamos el material y el acceso con los datos de tu instalación antes de desplazarnos.'
        : 'Instalación y reparación de porteros automáticos y videoporteros en '+town+'. '+(topic.service === 'instalacion' ? 'Revisamos qué equipos y cableado pueden conservarse antes de valorar una renovación.' : topic.service === 'reparacion' ? 'Separamos el fallo de llamada, conversación y apertura para buscar una reparación proporcionada.' : 'Valoramos el tipo de acceso y la conexión necesarios.');
  return {
    intro, heading:topic.heading,
    paragraphs:[topic.guidance, place],
    questions:topic.questions,
    questionTitle:'Datos que ayudan a preparar esta intervención',
    service:topic.service, guideIds:topic.guideIds,
  };
}
export const editorialTownCodes = Object.keys(editorial);
