// Contenido de servicio. No atribuye averías, instalaciones ni fotografías a trabajos no documentados.
// Los códigos se contrastan con el directorio municipal antes de generar las fichas.
import { fichasMadrid } from './ampliacion-madrid.mjs';
import { fichasCantabria } from './ampliacion-cantabria.mjs';
import { fichasCantabriaBuelna } from './ampliacion-cantabria-buelna.mjs';
import { fichasCantabriaFinal } from './ampliacion-cantabria-final.mjs';
const records = [
 ['48084','Sestao','reparacion','Recuperar la llamada sin renovar todo el portal',
  'En Sestao reparamos porteros automáticos y videoporteros de viviendas y comunidades. Antes de cambiar la placa, comprobamos si la falta de llamada afecta a un piso, a varios pulsadores o a todo el edificio.',
  'Si no suena el telefonillo, pide a un vecino que pruebe su propia llamada desde la misma placa. Anota si en tu casa funcionan la conversación y el botón de apertura. Esta comparación evita confundir un problema de aviso con una avería completa del portero y permite preparar la revisión de la botonera, el terminal o la línea afectada.',
  'Para la comunidad, el presupuesto debe separar diagnóstico, recambio compatible y pruebas en las viviendas. Si además se quiere incorporar cámara, contamos las llamadas y revisamos las derivaciones antes de valorar una renovación. Una foto de la placa y de la referencia del telefonillo ayuda a comparar ambas opciones.',
  'Cuando varios vecinos de Sestao pierden los mismos canales, interesa comparar plantas y escaleras antes de tocar la cabecera. Medimos la señal en la entrada y en tomas afectadas; si solo falla una habitación, revisamos su cable y conexiones. Indica los canales y si el fallo es continuo o aparece a determinadas horas.'],
 ['48902','Erandio','instalacion','Preparar la renovación de una comunidad por escaleras',
  'Instalamos y reparamos porteros y videoporteros en Erandio. En edificios con varias escaleras, la renovación empieza por identificar qué viviendas atiende cada placa y qué puertas debe abrir cada terminal.',
  'Prepara el número de viviendas de cada escalera y señala si hay una entrada compartida. Una sola placa exterior puede estar relacionada con varios tramos de distribución, por lo que no basta con contar los monitores. Comprobamos el recorrido del cable y los puntos de alimentación para definir qué material se conserva y qué se sustituye.',
  'Conviene acordar cómo se accede a los pisos para instalar y probar los terminales. El presupuesto debe recoger llamadas, imagen y apertura en cada acceso, además de los remates de la placa. Si la consulta se debe a una avería, localizamos primero la escalera afectada antes de proponer un cambio del conjunto.',
  'En una revisión de antena colectiva en Erandio, facilita la relación de escaleras y viviendas sin señal. Comparar una toma que funciona con otra que falla ayuda a seguir la distribución. También instalamos tomas y parabólicas, comprobando previamente el recorrido del coaxial y el servicio de televisión que se quiere recibir.'],
 ['48003','Amorebieta-Etxano','instalacion','Aprovechar el cable existente al pasar de audio a vídeo',
  'En Amorebieta-Etxano valoramos el cambio de portero automático a videoportero a partir del cableado real. Revisamos la placa, los terminales y las derivaciones antes de elegir un sistema de dos hilos o una solución IP.',
  'Que existan dos conductores disponibles no garantiza que sirvan para cualquier equipo. Importan su estado, sección, recorrido y distribución entre viviendas. Para preparar la visita, indica cuántos pisos hay y si se han hecho ampliaciones o cambios de terminal. Las conexiones se identifican durante la revisión técnica.',
  'La propuesta debe señalar los tramos aprovechables, los que requieren sustitución y los componentes necesarios para distribuir las llamadas. También se revisan alimentación y abrepuertas. Si solo se quiere reparar el sistema actual, comprobamos el fallo antes de incluir una renovación completa en el presupuesto.',
  'Para instalar una parabólica en Amorebieta-Etxano, concreta el satélite o servicio deseado y cuántos receptores se utilizarán. Valoramos ubicación, soporte, cable y reparto. Si la TDT se pixela, medimos su señal por separado para determinar si el problema está en la captación o en la instalación interior.'],
 ['48017','Bermeo','reparacion','Distinguir una avería de audio de un problema en el terminal',
  'Reparamos porteros automáticos y videoporteros en Bermeo. Cuando se oye al visitante pero este no oye a la vivienda, conviene describir por separado la escucha, el micrófono y el funcionamiento de la llamada.',
  'Haz la prueba durante una conversación normal con una persona en cada extremo. Comprueba si el fallo se repite desde otra vivienda y si el sonido desaparece al mover el auricular. No hace falta abrir la placa para reunir estos datos. Una grabación del ruido o una descripción de cuándo aparece puede ayudar a preparar la revisión.',
  'En la visita comprobamos el terminal, las conexiones y el grupo fónico según los síntomas. Si hay que sustituir una pieza, se identifica la referencia compatible. Para una actualización con cámara, revisamos también la visión del visitante y el espacio de montaje antes de presentar una alternativa al arreglo.',
  'Si en Bermeo la televisión falla después de lluvia o viento, indica cuándo comenzó y qué canales se pierden. Revisamos fijaciones, coaxial exterior y conexiones cuando el acceso permite hacerlo con seguridad. La medición en cabecera y vivienda ayuda a comprobar si el fallo procede de la antena o del reparto.'],
 ['48002','Abanto y Ciérvana-Abanto Zierbena','reparacion','Localizar una avería que solo afecta a algunas viviendas',
  'Atendemos instalaciones y reparaciones de porteros en Abanto y Ciérvana-Abanto Zierbena. Para un aviso, indica el núcleo, la calle y si el fallo se repite en todos los pisos o en un grupo concreto.',
  'Una lista de viviendas afectadas permite detectar si comparten planta, escalera o derivación. Anota qué funciones mantienen: una vivienda puede recibir la llamada y no abrir, mientras otra pierde también la conversación. Revisamos esos tramos y la alimentación antes de decidir si el componente común está averiado.',
  'Si la comunidad busca renovar el equipo, se prepara la relación de terminales y puertas junto con el acceso a registros. La propuesta debe incluir el alcance de las pruebas y cómo se atenderán los pisos que no estén disponibles el día del montaje. Las opciones de cámara o llaveros se valoran sobre esa instalación.',
  'Para una avería de televisión en Abanto-Zierbena, señala el núcleo y si ocurre en una casa o en una comunidad. Comparar los mismos canales en distintas tomas permite orientar la visita. Revisamos antena, amplificación y distribución según las mediciones, además de instalaciones de recepción por satélite.'],
 ['48083','Ortuella','reparacion','El portero llama pero la puerta no se libera',
  'En Ortuella revisamos porteros que permiten hablar pero no abren la puerta. Comprobamos la orden desde la vivienda, la alimentación del abrepuertas y el comportamiento del cierre para valorar la reparación.',
  'Indica si se oye actuar el cerradero cuando pulsas y si ocurre desde todos los telefonillos. También interesa saber si la puerta queda mal encajada o si la apertura falla solo en algunos intentos. No fuerces el mecanismo ni mantengas el botón pulsado para compensar el problema.',
  'El diagnóstico distingue el circuito de apertura del ajuste mecánico de la puerta. Cambiar el monitor no resuelve necesariamente una incidencia del cerradero. Si se añade lector de llaveros, se comprueban ambas formas de acceso y el cierre posterior, dejando definido quién gestiona las credenciales.',
  'Si una toma de televisión de Ortuella muestra «sin señal» mientras otra funciona, empieza por comprobar la entrada seleccionada y el latiguillo accesible. Medimos el tramo de distribución y revisamos conectores y tomas. Para una nueva salida de TV, valoramos el recorrido y la señal disponible antes de añadir reparto.'],
 ['48016','Berango','llaveros','Añadir llaveros conservando el portero que funciona',
  'Instalamos control de acceso con llaveros y reparamos porteros en Berango. La posibilidad de mantener la placa se estudia junto con la cerradura, el espacio para el lector y la alimentación disponible.',
  'El lector puede ir integrado en una placa compatible o colocarse aparte. Antes de elegirlo, define cuántas puertas se van a abrir y si todos los usuarios tendrán el mismo permiso. En una comunidad conviene prever las altas, las bajas por pérdida y quién conservará las credenciales de administración.',
  'La entrega debe incluir una prueba de llamada, apertura desde casa y apertura con llavero. También se comprueba que la puerta vuelva a cerrar. Si el sistema actual tiene una avería, su reparación y el nuevo control de acceso se detallan en el presupuesto para conocer qué se conserva y qué se añade.',
  'En Berango revisamos recepción TDT y satélite en viviendas y comunidades. Si se quiere llevar televisión a otra estancia, interesa conocer los puntos actuales y el recorrido posible del cable. Comprobamos las pérdidas del reparto y la señal final para evitar añadir tomas que después reciban con cortes.'],
 ['48073','Ondarroa','reparacion','Comprobar por qué la cámara se ve oscura',
  'En Ondarroa reparamos videoporteros con imagen oscura, intermitente o ausente. Distinguir una pantalla apagada de una pantalla encendida sin vídeo ayuda a orientar la revisión del monitor y de la placa.',
  'Observa si ocurre de día, de noche o cuando entra luz directa en la cámara. Compara la imagen de otra vivienda si comparte la misma placa y anota si llamada y apertura siguen funcionando. Una foto de lo que muestra el monitor es más útil que indicar únicamente que el videoportero no funciona.',
  'Revisamos el recorrido de vídeo, la alimentación y los equipos implicados. Si se cambia la placa, se comprueba el encuadre desde su ubicación real antes de elegir el montaje. En una renovación de comunidad se acuerdan pruebas de imagen y conversación desde las viviendas para comprobar el conjunto.',
  'Para cortes de TDT en Ondarroa, recoge qué canales fallan y si coinciden con viento, lluvia o determinados horarios. Medimos calidad y nivel de señal, revisamos conexiones exteriores y comprobamos la distribución interior. En parabólicas se comprueban orientación, LNB y coaxial según el servicio contratado o recibido.'],
 ['48001','Abadiño','instalacion','Conectar una entrada separada de la vivienda',
  'Instalamos porteros automáticos y videoporteros en Abadiño. Si la placa está en una cancela, valoramos el recorrido hasta la casa y el tipo de cierre antes de definir cámara, monitor y apertura.',
  'No solo cuenta la separación visible entre puerta y casa: hay que seguir el recorrido real de la canalización. Indica si existe cable, dónde se desea el monitor y si la entrada tiene alimentación. Comprobamos las condiciones de instalación y las necesidades del equipo propuesto para preparar el montaje.',
  'Si hay puerta peatonal y portón, se define qué mando abre cada acceso. Para recibir llamadas en el móvil se revisa dónde necesita conexión el modelo elegido. El presupuesto debe detallar canalización, cable, equipos y remates, además de las pruebas desde la vivienda y junto a cada puerta.',
  'Para una vivienda de Abadiño con varias televisiones, señala si se quieren usar TDT, satélite o ambos. Revisamos la antena, el recorrido y la distribución a cada estancia. Cuando solo falla una rama, contrastamos la señal antes y después del reparto antes de sustituir la antena exterior.'],
 ['48071','Muskiz','reparacion','Revisar un fallo que aparece después de llover',
  'En Muskiz atendemos reparaciones e instalaciones de porteros y videoporteros. Si la avería aparece tras la lluvia, indica qué función se pierde y cuánto tarda en volver a funcionar.',
  'Una foto del exterior de la placa permite preparar la revisión de su montaje. Durante la visita se comprueban caja, entradas de cable y conexiones, además de probar el equipo. Que vuelva a funcionar al secarse no confirma qué pieza está afectada; conviene reproducir y medir el fallo antes de elegir el recambio.',
  'Cuando se renueva la placa, se valora su protección adecuada para el lugar y se resuelven los pasos de cable. Si el problema afecta a varias viviendas, se coordina una prueba en el portal y en un terminal. La propuesta distingue reparación de la avería y mejoras necesarias en el montaje.',
  'Si la TDT en Muskiz se corta con mal tiempo, comprobamos la señal y el estado del cable exterior, conectores y fijaciones. No se presupone que haga falta una antena nueva. Para preparar el aviso, indica si fallan todos los televisores y qué canales quedan afectados.'],
 ['20902','Lasarte-Oria','instalacion','Coordinar el cambio de telefonillos en una comunidad',
  'En Lasarte-Oria instalamos y reparamos porteros automáticos y videoporteros. Para renovar una comunidad, organizamos el número de terminales, el acceso a las viviendas y las pruebas de cada llamada.',
  'El presidente o administrador puede reunir la relación de pisos y los horarios en que se podrá entrar. Hay que saber si todos tendrán el mismo monitor, si algún vecino necesita otro punto de atención y si existen locales con llamadas independientes. Esa información permite concretar material y montaje.',
  'Antes de cambiar equipos se revisa el cableado común y la caja de la placa. La entrega incluye conversación, imagen cuando corresponda y apertura desde las viviendas intervenidas. Si algún terminal queda pendiente por falta de acceso, se deja identificado para completar la puesta en servicio.',
  'En una comunidad de Lasarte-Oria con canales que se pixelan, conviene reunir dos o tres viviendas donde reproducir el problema. Comprobamos la cabecera y la distribución hasta las tomas, comparando calidad y nivel. También valoramos ampliaciones de tomas y recepción de televisión por satélite.'],
 ['20064','Pasaia','reparacion','Identificar el acceso y la placa que falla',
  'Reparamos e instalamos porteros en Pasaia. Para preparar el desplazamiento, indica el núcleo y la entrada exacta del edificio, especialmente si una comunidad tiene más de una placa o acceso.',
  'Cuando una puerta llama bien y otra falla, interesa probar ambas desde el mismo terminal. Anota qué nombre de entrada muestra el monitor y qué puerta se abre al pulsar. Esa comparación ayuda a separar un problema de una placa de otro en la instalación común o en la asignación de accesos.',
  'Si se sustituyen equipos, se identifica cada entrada en la propuesta y se comprueba su llamada y apertura. Para una instalación nueva se define el recorrido de los cables y la posición de las cámaras. La dirección completa y una foto de cada placa facilitan preparar la visita.',
  'Para servicio de antenista en Pasaia, señala el núcleo, el tipo de edificio y si falla la señal terrestre o la parabólica. En una comunidad comprobamos qué escaleras comparten el problema. Se mide la instalación antes de decidir si hay que actuar sobre antena, amplificación, cable o toma.'],
 ['20018','Azpeitia','reparacion','Resolver zumbidos y conversación entrecortada',
  'En Azpeitia revisamos porteros con ruido, zumbidos o conversación que se interrumpe. Distinguir si aparece al descolgar, al hablar o al abrir la puerta permite orientar las pruebas.',
  'Indica si el ruido se oye en la calle, en la vivienda o en ambos extremos. Conviene comparar con otro telefonillo de la misma comunidad y anotar si empezó tras cambiar un terminal. Revisamos alimentación, conexiones y compatibilidad antes de atribuir el problema al grupo fónico.',
  'Si el equipo admite reparación, se detalla el componente que se sustituye y se prueba el audio en ambos sentidos. Cuando la comunidad desea añadir vídeo, se prepara una propuesta aparte con cámara y monitores compatibles. El estado de la línea común influye en las dos opciones.',
  'En Azpeitia, cuando se pierden algunos canales pero otros siguen funcionando, facilita sus nombres y las tomas afectadas. Contrastamos recepción y distribución para localizar dónde empeora la señal. Si hay amplificador, se revisa su funcionamiento sin dar por hecho que más ganancia resolverá la avería.'],
 ['20059','Oñati','wifi','Elegir dónde atender la llamada en casa y en el móvil',
  'Instalamos y reparamos videoporteros en Oñati. Si quieres responder desde el móvil, primero identificamos el sistema actual y las condiciones de conexión que exige el modelo compatible.',
  'Aclara si necesitas un monitor fijo, varios puntos de atención o desvío a una aplicación. Según el equipo, la conexión puede estar en el monitor, en la placa o en una pasarela. Se revisa ese punto y la cobertura disponible; añadir WiFi al hogar no convierte por sí solo cualquier telefonillo en un videoportero conectado.',
  'En la puesta en marcha se prueban por separado llamada interior, conversación, apertura y aviso al móvil. También se acuerda quién será titular de la cuenta y cómo añadir otros usuarios. Para reparar un fallo de la aplicación conviene saber si el portero sigue funcionando normalmente dentro de casa.',
  'Si quieres televisión en varias estancias de Oñati, indica dónde están las tomas y si se usarán al mismo tiempo receptores de satélite. El reparto de TDT y el de satélite requieren valorar la instalación prevista. Revisamos cableado, equipos y señal antes de proponer una ampliación.'],
 ['20076','Ordizia','reparacion','Cambiar un telefonillo con la referencia compatible',
  'En Ordizia reparamos telefonillos y videoporteros. Para sustituir solo el terminal interior, identificamos su referencia y la tecnología de la comunidad antes de elegir el recambio.',
  'Dos aparatos de aspecto parecido pueden usar sistemas distintos. Envía una foto del frontal y cualquier referencia visible sin desmontar conexiones. Indica si los vecinos conservan el modelo original y qué ha dejado de funcionar en el tuyo. Esto ayuda a preparar la identificación y las pruebas.',
  'Durante la revisión se comprueban llamada, audio y abrepuertas con el terminal y su tramo de instalación. Si la comunidad quiere añadir cámara, se estudia la placa común y la distribución antes de presupuestar monitores. La renovación individual y la comunitaria tienen alcances diferentes que deben quedar detallados.',
  'Para una toma de TV que falla en Ordizia, compara con otra habitación usando la misma entrada de televisión. Revisamos latiguillo, toma y distribución según las mediciones. Si toda la comunidad pierde los mismos canales, coordinamos el acceso a cabecera y viviendas para acotar la avería compartida.'],
 ['20063','Oiartzun','instalacion','Separar apertura peatonal y apertura del portón',
  'En Oiartzun instalamos porteros y videoporteros para viviendas y comunidades. Cuando hay una puerta peatonal y un portón, definimos las órdenes de apertura y el recorrido de cada conexión.',
  'Una cerradura eléctrica y la entrada de mando de un automatismo no se conectan necesariamente igual. Identificamos cada equipo antes de plantear la integración. Para la visita, prepara fotos de los accesos y explica qué puerta debe poder abrirse desde el monitor y desde otros mandos.',
  'La propuesta contempla la identificación de los botones y las pruebas de cada acceso. Si también se quiere una cámara en otra entrada, se estudia cómo se selecciona y desde dónde se atiende. En una reparación comprobamos primero si falla la llamada o únicamente uno de los mecanismos de apertura.',
  'En Oiartzun valoramos la ubicación de antenas TDT y parabólicas junto con el recorrido hasta los puntos de uso. Si existe una instalación, medimos su señal antes de plantear el cambio. Indica si la antena está en cubierta o en otro soporte y quién puede facilitar el acceso seguro.'],
 ['20081','Zumaia','reparacion','Diferenciar un monitor apagado de una cámara sin imagen',
  'En Zumaia reparamos videoporteros que se quedan sin imagen y porteros con fallos de llamada o apertura. La descripción de la pantalla ayuda a decidir qué comprobaciones preparar.',
  'Anota si el monitor enciende, si muestra menús y si aparece vídeo al activar la cámara durante el uso normal. Compara con otra vivienda cuando sea posible. Si todas pierden la imagen de una entrada pero ven otra, esa diferencia permite centrar la revisión en el acceso afectado.',
  'Comprobamos alimentación, distribución y equipos compatibles antes de proponer el recambio. Cuando se instala una cámara nueva, se verifica el encuadre y el efecto de la iluminación del portal. El presupuesto recoge qué componentes se cambian y cómo se comprobará el resultado desde las viviendas.',
  'En Zumaia, para cortes de televisión, interesa comparar los mismos canales en varios televisores y anotar cuándo sucede. Revisamos captación, amplificación y cableado con mediciones. En una parabólica sin señal comprobamos también el receptor y su configuración antes de intervenir en la orientación.'],
 ['20080','Zumarraga','llaveros','Organizar las altas y bajas de llaveros de la comunidad',
  'En Zumarraga añadimos control de acceso y reparamos porteros automáticos. Para instalar llaveros, acordamos qué puertas abrirán y quién podrá autorizar o retirar credenciales.',
  'Antes del montaje, reúne el número de usuarios y los accesos que compartirán. Conviene prever cómo se identifica un llavero perdido sin retirar el permiso de los demás. La elección del lector depende del espacio, la alimentación y la integración con el cierre existente.',
  'Se entrega el procedimiento de gestión correspondiente al equipo y se prueban las aperturas previstas. La llamada desde el portal y la apertura desde las viviendas también se verifican. Si hay que renovar el portero, se presentan de forma clara los elementos de comunicación y los de control de acceso.',
  'En una comunidad de Zumarraga, una pérdida de TV en una sola planta puede orientar la revisión hacia una derivación. Comparamos tomas afectadas y operativas antes de modificar la cabecera. Para una ampliación de TDT o satélite se concreta cuántos puntos se necesitan y qué cable se puede conservar.'],
 ['01001','Alegría-Dulantzi','instalacion','Revisar el conjunto antes de añadir una cámara',
  'En Alegría-Dulantzi instalamos y reparamos porteros automáticos y videoporteros. Si se desea ver al visitante, revisamos placa, cableado y terminales como un conjunto antes de elegir los monitores.',
  'La propuesta comienza por el número de llamadas, la ubicación de la placa y el recorrido hasta las viviendas. Si existe portero de audio, se identifica su tecnología y qué canalización puede aprovecharse. El sistema elegido debe resolver tanto la comunicación como la apertura con el cerradero previsto.',
  'Para una comunidad, se acuerda el acceso a los pisos y la comprobación final de cada terminal. Para una casa, interesa definir desde qué estancia se atenderá y si se necesita un punto adicional. El presupuesto distingue equipos, cableado y remates para comparar las opciones con el mismo alcance.',
  'En Alegría-Dulantzi revisamos antenas TDT, parabólicas y tomas interiores. Si hay cortes, recoge canales y horarios antes de resintonizar repetidamente. La medición permite comprobar la captación y las pérdidas de distribución, y decidir qué elemento conviene reparar o sustituir.'],
 ['01010','Ayala / Aiara','instalacion','Concretar el núcleo y el recorrido hasta la entrada',
  'Atendemos porteros y videoporteros en Ayala / Aiara. Indica el núcleo y la dirección de la instalación para organizar la visita y estudiar la conexión entre la entrada y la vivienda.',
  'Si la placa está separada de la casa, describe por dónde discurre el cable y si hay registros accesibles. El recorrido efectivo puede ser mayor que la distancia entre ambos puntos. Para un montaje nuevo se valoran canalización, alimentación y tipo de apertura antes de seleccionar los equipos.',
  'En una avería, distingue si falta llamada, audio, imagen o apertura. Si el fallo aparece solo desde un terminal, se compara con otro punto de atención de la misma instalación. Las fotos de la placa, del monitor y del acceso ayudan a preparar los materiales que pueden necesitarse durante la revisión.',
  'Para una instalación de antena en Ayala / Aiara, necesitamos el núcleo y la ubicación concreta del edificio. La recepción se comprueba en el lugar; no se asigna una orientación solo por el nombre del municipio. Revisamos captación, soporte y recorrido del coaxial hasta las tomas previstas.'],
 ['01058','Legutio','reparacion','Comprobar reinicios cuando se abre la puerta',
  'En Legutio revisamos videoporteros que se reinician, pierden la imagen o se apagan al pulsar apertura. Comprobamos la alimentación y el circuito de cierre antes de sustituir el monitor.',
  'Describe si el reinicio coincide siempre con la apertura y si se repite en otras viviendas. También interesa saber si se cambió recientemente el cerradero o algún terminal. Estos datos permiten preparar las mediciones bajo carga y contrastar qué componentes intervienen en el fallo.',
  'La reparación se decide después de comprobar conexiones, alimentación y compatibilidad del abrepuertas. Si se propone un equipo nuevo, el presupuesto debe incluir el conjunto necesario para que no persista la misma causa. Al finalizar se prueban llamadas y aperturas repetidas en las condiciones de uso habituales.',
  'Si la televisión de Legutio falla en todas las tomas, revisamos la señal de entrada y la alimentación de los equipos que la necesiten. Cuando solo falla un punto, seguimos su cableado y reparto. También valoramos nuevas instalaciones de TDT y satélite según los puntos de uso.'],
 ['01004','Artziniega','wifi','Añadir otro punto de atención sin perder la apertura',
  'En Artziniega instalamos y reparamos porteros y videoporteros. Para atender desde otra planta de la casa o desde el móvil, comprobamos qué ampliaciones admite el sistema existente.',
  'Indica dónde está el terminal actual y desde qué lugares quieres responder. Añadir otro monitor exige verificar compatibilidad, alimentación y recorrido del cable; el número de terminales que admite cada sistema depende del modelo y de su configuración. La ampliación se valora después de identificar la placa.',
  'Si se prefiere una aplicación, se revisa dónde necesita Internet el equipo y quién gestionará los usuarios. Las pruebas separan el funcionamiento del portero dentro de casa y el desvío al móvil. Para una reparación, saber si otro terminal funciona permite acotar el tramo afectado.',
  'Para llevar TDT a otra planta de una vivienda de Artziniega, valoramos el trazado del coaxial y el reparto existente. Se comprueba la señal al final de cada tramo para decidir qué tomas o distribuidores hacen falta. En parabólicas se define además el número y tipo de receptores que se usarán.'],
];

export const nuevasFichas = {};
export const enfoquesAmpliacion = {};
export const antenasAmpliacion = {};
const guides = {
 reparacion:['portero-no-suena-no-se-oye','reparar-o-cambiar-portero'],
 instalacion:['cambiar-telefonillo-videoportero','videoportero-dos-hilos-ip-wifi'],
 llaveros:['llaveros-portal','reparar-o-cambiar-portero'],
 wifi:['videoportero-wifi-movil','videoportero-dos-hilos-ip-wifi'],
};
const questions = {
 reparacion:['¿Qué funciones fallan y cuáles siguen funcionando?','¿Afecta a un terminal, a varios pisos o a toda la instalación?','¿Qué marca y referencia tienen la placa y el terminal?'],
 instalacion:['¿Cuántas viviendas, terminales y entradas se necesitan?','¿Qué equipo y qué canalización existen actualmente?','¿Qué funciones queréis conservar y cuáles añadir?'],
 llaveros:['¿Qué puertas deben abrirse con los llaveros?','¿Cuántos usuarios habrá y quién administrará las credenciales?','¿Queréis mantener la placa y el cerradero actuales?'],
 wifi:['¿Desde qué estancias o dispositivos quieres atender?','¿Qué marca y modelo tiene el sistema actual?','¿Dónde hay conexión a Internet para el equipo propuesto?'],
};
export function registerExpansion(items) {
 for(const [code,name,service,heading,intro,first,second,antenna,localQuestions,localGuides] of items) {
  if(nuevasFichas[code]) throw new Error('Ficha nueva duplicada: '+code);
  nuevasFichas[code]=[name,heading,intro];
  enfoquesAmpliacion[code]={intro,heading,paragraphs:[first,second],questions:localQuestions || questions[service],questionTitle:'Datos para preparar la visita en '+name,service,guideIds:localGuides || guides[service]};
  antenasAmpliacion[code]=antenna;
 }
}
registerExpansion(records);
registerExpansion(fichasMadrid);
registerExpansion(fichasCantabria);
registerExpansion(fichasCantabriaBuelna);
registerExpansion(fichasCantabriaFinal);
