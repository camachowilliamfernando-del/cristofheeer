/* =============================================
   🌟 SCRIPT - Mis Quehaceres
   Una voz amigable · Personaje siempre visible
   ============================================= */

// =============================================
// ESTADO GLOBAL
// =============================================
const state = {
  stars: 0,
  completedChores: [],
  soundEnabled: true,
  currentChore: null,
  stepsCompleted: [],
  selectedGuide: 'pikachu',
  musicMode: 'off',
  choreScores: {},
  gameCorrects: 0,   // respuestas correctas en el minijuego
  gameErrors: 0,     // errores en el minijuego
  gameCompleted: false, // si terminó el minijuego
  musicInterval: null
};

// =============================================
// PERSONAJES GUÍA
// =============================================
const guideChars = {
  pikachu: {
    emoji: '⚡',
    name: 'Pikachu',
    presentation: '¡Hola! ¡Soy Pikachu y seré tu guía! ¡Juntos aprenderemos a ayudar en casa!',
    greeting: '¡Elige un quehacer y yo te ayudaré a hacerlo muy bien!',
    tips: [
      '¡Tú puedes hacerlo! ¡Yo creo en ti! 💪',
      '¡Cuando ayudas en casa todos te quieren más! 🌟',
      '¡Cada quehacer te hace más fuerte y responsable! ⚡',
      '¡Los campeones siempre ayudan en su hogar! 🏆',
      '¡Eres el mejor ayudante de la casa! 🎉',
      '¡Sigue así, vas muy bien! ¡No te rindas! ✨'
    ],
    choreTips: {
      tender: '¡Una cama tendida es señal de un niño ordenado!',
      recoger: '¡Los juguetes guardados están más seguros y felices!',
      regar: '¡Las plantas te lo agradecerán con flores bonitas!',
      poner: '¡La familia estará muy orgullosa de ti!',
      basura: '¡El planeta Tierra te lo agradece!',
      lavar: '¡Manos limpias = niño sano y feliz!',
      doblar: '¡La ropa doblada es la más feliz en el cajón!',
      barrer: '¡El piso va a brillar como espejo!',
      alimentar: '¡Tu mascota te ama muchísimo!',
      guardar: '¡Los libros quieren estar ordenados en casa!'
    }
  },
  doraemon: {
    emoji: '🔵',
    name: 'Doraemon',
    presentation: '¡Hola! Soy Doraemon, y tengo el gadget perfecto para enseñarte a ayudar en casa!',
    greeting: '¡Saca el gadget de ayudar en casa del bolsillo mágico y empecemos!',
    tips: [
      '¡Tengo el gadget perfecto para esto! 🎒',
      '¡Nobita también aprendió así, y tú puedes más! 🌟',
      '¡Mi bolsillo mágico dice que lo harás genial! ✨',
      '¡Eres más listo de lo que crees! 💡',
      '¡Con práctica y amor todo sale bien! 💙',
      '¡Mis gadgets confirman: eres extraordinario! 🏆'
    ],
    choreTips: {
      tender: '¡El gadget de tender camas te hará experto!',
      recoger: '¡Con el recolector mágico todo se guarda solo!',
      regar: '¡La regadera mágica cuida cada planta!',
      poner: '¡La mesa perfecta hace la comida más rica!',
      basura: '¡El planeta limpio es el mejor gadget!',
      lavar: '¡Manos limpias, superpoder activado!',
      doblar: '¡La ropa doblada cabe mejor en el cajón mágico!',
      barrer: '¡El piso limpio brillará como un espejo!',
      alimentar: '¡Las mascotas felices dan el mejor cariño!',
      guardar: '¡Los libros ordenados guardan mucha sabiduría!'
    }
  },
  dino: {
    emoji: '🦕',
    name: 'Dino',
    presentation: '¡Roar! ¡Soy Dino, el dinosaurio más amigable! ¡Te ayudaré a mantener tu cueva limpia!',
    greeting: '¡Los dinosaurios también ordenamos nuestra cueva! ¡Aprendamos juntos!',
    tips: [
      '¡Roar de felicidad! ¡Vas muy bien! 🦕',
      '¡Los dinos ordenamos nuestra cueva todos los días! 🌿',
      '¡Eres más poderoso que un T-Rex, pequeño! 💪',
      '¡Sigue adelante, explorador increíble! 🌟',
      '¡Los mejores dinosaurios siempre ayudan! 🏆',
      '¡Tu familia está muy orgullosa de ti! ❤️'
    ],
    choreTips: {
      tender: '¡Un buen nido hace mejores sueños!',
      recoger: '¡Los dinos guardan sus huesos en su lugar!',
      regar: '¡Las plantas son el alimento de los dinos!',
      poner: '¡Una buena mesa hace una gran comida dino!',
      basura: '¡El bosque de los dinos siempre está limpio!',
      lavar: '¡Incluso los T-Rex se lavan las patas!',
      doblar: '¡La ropa bien guardada dura más tiempo!',
      barrer: '¡Piso limpio = cueva feliz, dice el dino!',
      alimentar: '¡Los amigos animales merecen lo mejor!',
      guardar: '¡Los libros son el tesoro de los exploradores!'
    }
  },
  unicorn: {
    emoji: '🦄',
    name: 'Unicornio',
    presentation: '¡Hola, pequeño mágico! Soy el Unicornio arcoíris. ¡Mi cuerno brillante te guiará siempre!',
    greeting: '¡Cada quehacer que haces añade un color nuevo a tu arcoíris mágico!',
    tips: [
      '¡Brillas más que las estrellas del cielo! ✨',
      '¡Cada quehacer añade color a tu arcoíris! 🌈',
      '¡Eres tan mágico y especial! 🦄',
      '¡Tu bondad hace el mundo más brillante! 💫',
      '¡Los unicornios también ayudan en casa! 🌟',
      '¡Eres pura magia y amor! ❤️'
    ],
    choreTips: {
      tender: '¡Una cama mágica para sueños de arcoíris!',
      recoger: '¡Los juguetes guardan magia cuando están ordenados!',
      regar: '¡Las plantas crecen con magia y agua!',
      poner: '¡Una mesa mágica hace comidas especiales!',
      basura: '¡El mundo limpio es el más mágico de todos!',
      lavar: '¡Manos brillantes con jabón de arcoíris!',
      doblar: '¡La ropa doblada con amor tiene magia!',
      barrer: '¡El piso limpio refleja el arcoíris!',
      alimentar: '¡Los animales son amigos mágicos!',
      guardar: '¡Los libros guardan historias mágicas!'
    }
  },
  robot: {
    emoji: '🤖',
    name: 'RoboAmigo',
    presentation: '¡Bip bop! ¡Soy RoboAmigo! Mis sensores detectan un gran ayudante en ti. ¡Empecemos!',
    greeting: '¡Activando modo aprendizaje! Mis sistemas están listos para ayudarte.',
    tips: [
      '¡Bip! Tarea en progreso. ¡Sigue adelante! 🤖',
      '¡Mis cálculos dicen que eres excelente! 💡',
      '¡Sistema de ayuda en casa activado al 100%! ⚙️',
      '¡Procesando: resultado FANTÁSTICO! 🌟',
      '¡RoboAmigo está muy orgulloso de ti! 🏆',
      '¡Bip bop! ¡Eres el mejor ayudante del planeta! 🌍'
    ],
    choreTips: {
      tender: '¡Procesando: cama tendida = cuarto ordenado!',
      recoger: '¡Sistema de recolección de juguetes activado!',
      regar: '¡Sensor de plantas detecta: necesitan agua!',
      poner: '¡Configurando mesa perfecta para la familia!',
      basura: '¡Protocolo de limpieza planetaria iniciado!',
      lavar: '¡Activando desinfección de manos al máximo!',
      doblar: '¡Algoritmo de doblar ropa cargando... listo!',
      barrer: '¡Robot barrendero modo manual activado!',
      alimentar: '¡Protocolo de alimentación de mascotas activo!',
      guardar: '¡Organizador de libros digital en marcha!'
    }
  }
};

// =============================================
// VOZ ÚNICA Y AMIGABLE
// =============================================
function speak(text) {
  if (!state.soundEnabled) return;
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();

  const utter    = new SpeechSynthesisUtterance(text);
  utter.lang     = 'es-ES';
  utter.pitch    = 1.3;   // voz un poco aguda y amigable
  utter.rate     = 0.9;   // ritmo tranquilo para niños de 3 años
  utter.volume   = 1.0;

  // Buscar la mejor voz en español disponible
  const voices   = window.speechSynthesis.getVoices();
  const esVoice  = voices.find(v => v.lang.startsWith('es') && v.localService)
                || voices.find(v => v.lang.startsWith('es'))
                || null;
  if (esVoice) utter.voice = esVoice;

  window.speechSynthesis.speak(utter);
}

// Espera a que las voces carguen (algunos navegadores son lentos)
if (window.speechSynthesis) {
  window.speechSynthesis.onvoiceschanged = () => { /* voces disponibles */ };
}

// =============================================
// DATOS DE QUEHACERES
// =============================================
const choresData = {
  tender: {
    name:'Tender la Cama', emoji:'🛏️', color:'#FF6B9D', starsReward:3, badge:'🛏️', badgeTitle:'¡Campeón de la cama!',
    intro:'¡Vamos a tender la cama! Cuando tendemos la cama, nuestro cuarto se ve muy bonito y ordenado.',
    steps:[
      {emoji:'🧍',text:'Párate junto a tu cama',detail:'¡Aquí empieza la aventura!',voice:'Primero párate juntito a tu cama, ¡como un superhéroe listo para la acción!'},
      {emoji:'🛌',text:'Estira la sábana',detail:'Jálala despacito',voice:'Con tus dos manitas, estira la sábana para que no tenga arrugas. ¡Jálala despacito!'},
      {emoji:'🧸',text:'Pon tu almohada',detail:'En la cabecera',voice:'Toma tu almohada y ponla en la parte de arriba de la cama. ¡Así está perfecta!'},
      {emoji:'🌸',text:'Acomoda el cobertor',detail:'Que quede estirado',voice:'Estira el cobertor por encima. ¡Que quede bien estiradito y bonito!'},
      {emoji:'😊',text:'¡Admira tu trabajo!',detail:'¡Lo lograste!',voice:'¡Mira qué cama tan hermosa hiciste! ¡Eres increíble! ¡Aplaude para ti!'}
    ],
    miniGame:{type:'sort',title:'🎮 ¿Qué va en la cama?',instruction:'Toca lo que SÍ va en la cama',items:[{emoji:'🛌',name:'sábana',correct:true},{emoji:'🧸',name:'almohada',correct:true},{emoji:'🛁',name:'bañera',correct:false},{emoji:'🌸',name:'cobertor',correct:true},{emoji:'🚗',name:'carro',correct:false}]}
  },
  recoger: {
    name:'Recoger Juguetes', emoji:'🧸', color:'#FFB347', starsReward:2, badge:'🧸', badgeTitle:'¡Guardián de Juguetes!',
    intro:'¡Hora de recoger los juguetes! Así nadie se tropieza y los juguetes están seguros.',
    steps:[
      {emoji:'👀',text:'Mira todos los juguetes',detail:'¡Encuentra dónde están!',voice:'Primero mira bien dónde están todos los juguetes. ¡Eres un detective!'},
      {emoji:'📦',text:'Busca la caja o canasta',detail:'¿Dónde guardan los juguetes?',voice:'Ahora busca la cajita donde guardas los juguetes. ¡Ahí los vamos a poner!'},
      {emoji:'🤲',text:'Recógelos uno a uno',detail:'¡Con cuidado!',voice:'Con mucho cuidado, recoge los juguetes uno por uno y ponlos en la caja.'},
      {emoji:'🎯',text:'¡Cierra la caja!',detail:'Así no se salen',voice:'¡Muy bien! Cierra la cajita para que los juguetes estén seguros adentro.'},
      {emoji:'🌟',text:'¡Piso limpio!',detail:'¡Eres genial!',voice:'¡Mira el piso qué limpio quedó! ¡Eres un campeón recogiendo juguetes!'}
    ],
    miniGame:{type:'bubbles',title:'🎮 ¡Recoge los juguetes flotantes!',instruction:'¡Toca todos los juguetes antes de que escapen!',items:[{emoji:'🧸'},{emoji:'🎪'},{emoji:'🚂'},{emoji:'🎭'},{emoji:'🎮'},{emoji:'🪀'}]}
  },
  regar: {
    name:'Regar las Plantas', emoji:'🌱', color:'#7FD8BE', starsReward:2, badge:'🌿', badgeTitle:'¡Amigo de las plantas!',
    intro:'¡Las plantas tienen sed! Vamos a darles agüita para que crezcan grandes y bonitas.',
    steps:[
      {emoji:'🪣',text:'Toma la regadera',detail:'Con cuidado',voice:'Toma la regadera con mucho cuidado. ¡Es tu varita mágica para las plantas!'},
      {emoji:'💧',text:'Llénala con agua',detail:'Poquita agua',voice:'Ponle poquita agua. ¡Las plantas no quieren demasiada!'},
      {emoji:'🌿',text:'Ve con tu planta',detail:'Despacito, sin correr',voice:'Camina despacito hasta donde está tu planta. ¡Sin correr para no derramar el agua!'},
      {emoji:'💦',text:'Riega la tierra',detail:'No las hojitas',voice:'Riega la tierra alrededor de la planta. ¡La tierra es la que bebe el agua!'},
      {emoji:'🌸',text:'¡Tu planta dice gracias!',detail:'¡Eres su amigo!',voice:'¡Tu planta está muy feliz! Va a crecer grande y hermosa gracias a ti.'}
    ],
    miniGame:{type:'count',title:'🎮 ¡Cuenta las gotitas de agua!',instruction:'¿Cuántas gotitas ves? ¡Elige el número correcto!',items:[{emoji:'💧'},{emoji:'💧'},{emoji:'💧'},{emoji:'💧'}],answer:4,options:[3,4,5]}
  },
  poner: {
    name:'Poner la Mesa', emoji:'🍽️', color:'#A78BFA', starsReward:3, badge:'🍽️', badgeTitle:'¡Chef de la familia!',
    intro:'¡Vamos a preparar la mesa para comer! Cuando ponemos la mesa, ayudamos a toda la familia.',
    steps:[
      {emoji:'🧹',text:'Limpia la mesa primero',detail:'Con un trapito',voice:'Primero limpiamos la mesa con un trapito húmedo. ¡Así la dejamos limpia!'},
      {emoji:'🍽️',text:'Pon los platos',detail:'Uno para cada persona',voice:'Pon un plato para cada persona de la familia. ¡Cuéntalos con tus dedos!'},
      {emoji:'🥄',text:'Pon los cubiertos',detail:'Cuchara y tenedor',voice:'A cada lado del plato pon una cuchara y un tenedor.'},
      {emoji:'🥤',text:'Pon los vasos',detail:'Arriba del plato',voice:'Pon un vaso encima de cada plato. ¡Ahí va el jugo o el agua!'},
      {emoji:'🌟',text:'¡La mesa está lista!',detail:'¡Qué ayudante!',voice:'¡WOW! Mira qué mesa tan bonita pusiste. ¡Toda la familia estará orgullosa de ti!'}
    ],
    miniGame:{type:'sort',title:'🎮 ¿Qué va en la mesa?',instruction:'Toca lo que SÍ se pone en la mesa para comer',items:[{emoji:'🍽️',name:'plato',correct:true},{emoji:'🥄',name:'cuchara',correct:true},{emoji:'🚌',name:'bus',correct:false},{emoji:'🥤',name:'vaso',correct:true},{emoji:'🎾',name:'pelota',correct:false}]}
  },
  basura: {
    name:'Botar la Basura', emoji:'🗑️', color:'#F9A8D4', starsReward:2, badge:'♻️', badgeTitle:'¡Héroe del planeta!',
    intro:'¡Vamos a botar la basura! Así mantenemos la casa limpia y cuidamos el planeta.',
    steps:[
      {emoji:'🔍',text:'Busca los papeles y basura',detail:'¿Ves algo tirado?',voice:'Primero busca los papeles, empaques y basura que hay en el piso o en la mesa.'},
      {emoji:'🤲',text:'Recógela con cuidado',detail:'Con tus manitas',voice:'Recoge la basura con cuidado. ¡Recuerda lavarte las manos después!'},
      {emoji:'🗑️',text:'Busca el basurero',detail:'¿Dónde está el tarro?',voice:'Ahora busca el tarro de basura. ¡Ahí vive toda la basura!'},
      {emoji:'🎯',text:'¡Adentro del tarro!',detail:'¡Buen tiro!',voice:'¡Pon la basura dentro del tarro! ¡Como un jugador de básquet marcando un punto!'},
      {emoji:'🌍',text:'¡El planeta te agradece!',detail:'¡Eres increíble!',voice:'¡El planeta Tierra está muy feliz contigo! ¡Eres un héroe del medio ambiente!'}
    ],
    miniGame:{type:'tap',title:'🎮 ¡Recoge toda la basura!',instruction:'Toca la basura para botarla al tarro',items:[{emoji:'📄',name:'papel'},{emoji:'🧃',name:'jugo vacío'},{emoji:'🍬',name:'envoltorio'},{emoji:'📦',name:'caja'},{emoji:'🧻',name:'servilleta'}]}
  },
  lavar: {
    name:'Lavar las Manos', emoji:'🧼', color:'#93C5FD', starsReward:1, badge:'🧼', badgeTitle:'¡Manos Súper Limpias!',
    intro:'¡Lavarse las manos es el superpoder más fácil del mundo! Nos protege de los gérmenes.',
    steps:[
      {emoji:'🚿',text:'Abre el grifo del agua',detail:'Tibia, no muy caliente',voice:'Abre el grifo del agua. ¡Que esté tibia, ni muy caliente ni muy fría!'},
      {emoji:'🧼',text:'Toma el jabón',detail:'Una pequeña cantidad',voice:'Toma el jabón y ponlo en tus manos. ¡Una pequeña cantidad!'},
      {emoji:'🤲',text:'Frota tus manos',detail:'¡Por 20 segundos!',voice:'Frota bien tus manos con el jabón. ¡Cuenta hasta veinte para hacerlo bien!'},
      {emoji:'💦',text:'Enjuaga con agua',detail:'Que el jabón se vaya',voice:'Enjuaga con agua limpia hasta que el jabón se vaya completamente.'},
      {emoji:'🧻',text:'Sécalas con toalla',detail:'¡Bien sequitas!',voice:'Seca tus manos con una toalla limpia. ¡Así quedan perfectas!'}
    ],
    miniGame:{type:'count',title:'🎮 ¡Cuenta las burbujas de jabón!',instruction:'¿Cuántas burbujas ves? ¡Elige la respuesta!',items:[{emoji:'🫧'},{emoji:'🫧'},{emoji:'🫧'},{emoji:'🫧'},{emoji:'🫧'},{emoji:'🫧'}],answer:6,options:[4,6,8]}
  },
  doblar: {
    name:'Doblar la Ropa', emoji:'👕', color:'#FDE68A', starsReward:2, badge:'👕', badgeTitle:'¡Maestro de la Ropa!',
    intro:'¡Vamos a doblar la ropa! Así queda muy ordenadita y la encontramos fácil en el cajón.',
    steps:[
      {emoji:'🧺',text:'Saca la ropa limpia',detail:'¡Huele tan bien!',voice:'Primero saca la ropita limpia de la canasta. ¡Huele muy bien a limpio!'},
      {emoji:'👕',text:'Extiende la camisa',detail:'En la cama o mesa',voice:'Pon la camisa extendida en la cama o en la mesa. ¡Bien estiradita!'},
      {emoji:'🔄',text:'Dobla por la mitad',detail:'¡Fácil!',voice:'Dobla la camisa por la mitad. ¡Junta los dos lados como si se dieran un abrazo!'},
      {emoji:'📦',text:'Ponla en la pila',detail:'Bien derechita',voice:'Pon la ropa doblada en una pilita bien derechita. ¡Qué ordenado!'},
      {emoji:'🎉',text:'¡Cajón ordenado!',detail:'¡Eres un experto!',voice:'¡Ahora guarda la ropa en el cajón! ¡Lo hiciste perfecto, eres un experto!'}
    ],
    miniGame:{type:'sort',title:'🎮 ¿Qué ropa se dobla?',instruction:'Toca la ropa que SÍ se puede doblar y guardar',items:[{emoji:'👕',name:'camisa',correct:true},{emoji:'🧤',name:'guantes',correct:true},{emoji:'🚗',name:'carro',correct:false},{emoji:'🧦',name:'calcetines',correct:true},{emoji:'🍎',name:'manzana',correct:false}]}
  },
  barrer: {
    name:'Barrer el Piso', emoji:'🧹', color:'#6EE7B7', starsReward:3, badge:'🧹', badgeTitle:'¡Campeón del Piso!',
    intro:'¡Vamos a barrer! Con la escoba vamos a dejar el piso súper limpio y brillante.',
    steps:[
      {emoji:'🧹',text:'Toma la escoba',detail:'Con las dos manos',voice:'Agarra la escobita con tus dos manos. ¡Así tienes más fuerza para barrer!'},
      {emoji:'🔍',text:'Busca la suciedad',detail:'¿Ves pelitos o migas?',voice:'Busca dónde hay pelitos, migas o suciedad en el piso. ¡Eres un detective!'},
      {emoji:'↔️',text:'Barre de un lado a otro',detail:'¡Suavecito!',voice:'Mueve la escoba de un lado al otro, suavecito. ¡Como un windshield de carro!'},
      {emoji:'🌀',text:'Junta toda la basura',detail:'En una pilita',voice:'Junta toda la suciedad en una pilita en una esquina.'},
      {emoji:'🗑️',text:'¡Al basurero!',detail:'¡Piso limpio!',voice:'Con el recogedor pon la basura al tarro. ¡Mira qué piso tan brillante quedó!'}
    ],
    miniGame:{type:'bubbles',title:'🎮 ¡Barre todas las motas de polvo!',instruction:'¡Toca todas las motas para limpiarlas!',items:[{emoji:'🌫️'},{emoji:'🌫️'},{emoji:'🌫️'},{emoji:'🌫️'},{emoji:'🌫️'},{emoji:'🌫️'},{emoji:'🌫️'}]}
  },
  alimentar: {
    name:'Dar de Comer a la Mascota', emoji:'🐾', color:'#FCA5A5', starsReward:2, badge:'🐾', badgeTitle:'¡Super Dueño de Mascota!',
    intro:'¡Tu mascota tiene hambre! Vamos a darle su comida con mucho amor y cuidado.',
    steps:[
      {emoji:'🐕',text:'Llama a tu mascota',detail:'¡Aquí perrito!',voice:'Llama a tu mascota con amor. ¡Perrito, perrito, ven! ¡Aquí hay comida!'},
      {emoji:'🥣',text:'Busca su plato',detail:'El plato de la mascota',voice:'Busca el platito de tu mascota. ¡Ese es su plato especial!'},
      {emoji:'🥫',text:'Sirve su comida',detail:'La cantidad correcta',voice:'Sirve la comida en su plato. ¡La cantidad que te enseñó mamá o papá!'},
      {emoji:'💧',text:'Ponle agua fresca',detail:'¡Las mascotas tienen sed!',voice:'Ponle agua fresca en su vasito. ¡Las mascotas también tienen sed como tú!'},
      {emoji:'🤗',text:'¡Dale un abrazo!',detail:'Se lo merece mucho',voice:'Tu mascota te va a agradecer con lamedones y cariños. ¡Eres su héroe favorito!'}
    ],
    miniGame:{type:'tap',title:'🎮 ¡Dale comida a todos los animales!',instruction:'Toca cada animal para darle su comida',items:[{emoji:'🐕',name:'perro'},{emoji:'🐈',name:'gato'},{emoji:'🐇',name:'conejo'},{emoji:'🐟',name:'pez'},{emoji:'🐹',name:'hamster'}]}
  },
  guardar: {
    name:'Guardar los Libros', emoji:'📚', color:'#C4B5FD', starsReward:2, badge:'📚', badgeTitle:'¡Guardián de Libros!',
    intro:'¡Los libros quieren ir a su casita! Vamos a guardarlos en el estante con mucho cariño.',
    steps:[
      {emoji:'📖',text:'Recoge los libros',detail:'¡Cuántos hay!',voice:'Recoge todos los libros que están regados. ¡Mira cuántos libros hay por aquí!'},
      {emoji:'🔢',text:'Ordénalos por tamaño',detail:'Grandes con grandes',voice:'Pon los libros grandes juntos y los pequeños juntos. ¡Muy bien organizado!'},
      {emoji:'📐',text:'Pónlos de pie',detail:'¡Como soldaditos!',voice:'Pon los libros de pie en el estante, derechitos como soldaditos en fila.'},
      {emoji:'🏠',text:'Cada libro en su lugar',detail:'¡Su casita!',voice:'Cada libro va en su lugar en el estante. ¡Esa es su casita donde vive!'},
      {emoji:'✨',text:'¡Estante ordenado!',detail:'¡Qué bonito quedó!',voice:'¡Mira qué estante tan bonito y ordenado! ¡Eres un guardián de libros increíble!'}
    ],
    miniGame:{type:'count',title:'🎮 ¡Cuenta los libros del estante!',instruction:'¿Cuántos libros hay? ¡Elige el número!',items:[{emoji:'📗'},{emoji:'📘'},{emoji:'📕'},{emoji:'📙'},{emoji:'📒'}],answer:5,options:[3,5,7]}
  }
};

// =============================================
// MÚSICA — Web Audio API
// =============================================
let audioCtx = null;
let musicNodes = [];

function getAudioCtx() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  return audioCtx;
}

function stopMusic() {
  musicNodes.forEach(n => { try { n.stop(); } catch(e){} });
  musicNodes = [];
  if (state.musicInterval) { clearInterval(state.musicInterval); state.musicInterval = null; }
}

const melodies = {
  happy:     [[523,0.3],[587,0.3],[659,0.3],[698,0.3],[784,0.6],[698,0.3],[659,0.3],[587,0.6],[523,0.3],[523,0.3],[659,0.3],[784,0.6]],
  calm:      [[392,0.6],[440,0.6],[494,0.6],[523,1.2],[494,0.6],[440,0.6],[392,1.2]],
  adventure: [[523,0.2],[523,0.2],[784,0.4],[784,0.4],[880,0.4],[784,0.2],[698,0.4],[659,0.4],[523,0.6]]
};
const musicTempos = { happy:300, calm:500, adventure:200 };

function startMusic() {
  stopMusic();
  if (state.musicMode === 'off' || !state.soundEnabled) return;
  const mel   = melodies[state.musicMode];
  const tempo = musicTempos[state.musicMode];
  if (!mel) return;
  let idx = 0;
  function playNote() {
    const [freq, dur] = mel[idx % mel.length];
    const ctx  = getAudioCtx();
    const osc  = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.06, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur * 0.88);
    osc.start(); osc.stop(ctx.currentTime + dur);
    musicNodes.push(osc);
    idx++;
  }
  playNote();
  state.musicInterval = setInterval(() => {
    if (state.musicMode === 'off') { clearInterval(state.musicInterval); return; }
    playNote();
  }, tempo);
}

function setMusic(mode) {
  state.musicMode = mode;
  document.querySelectorAll('.music-btn').forEach(b => b.classList.remove('active'));
  const btn = document.getElementById('music-' + mode);
  if (btn) btn.classList.add('active');
  mode !== 'off' ? startMusic() : stopMusic();
}

// =============================================
// SONIDOS UI
// =============================================
function playSound(type) {
  if (!state.soundEnabled) return;
  try {
    const ctx  = getAudioCtx();
    const osc  = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    switch(type) {
      case 'click':
        osc.frequency.setValueAtTime(440, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.1);
        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
        osc.start(); osc.stop(ctx.currentTime + 0.2);
        break;
      case 'complete':
        osc.frequency.setValueAtTime(523, ctx.currentTime);
        osc.frequency.setValueAtTime(659, ctx.currentTime + 0.15);
        osc.frequency.setValueAtTime(784, ctx.currentTime + 0.3);
        gain.gain.setValueAtTime(0.16, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
        osc.start(); osc.stop(ctx.currentTime + 0.5);
        break;
      case 'correct':
        osc.type = 'sine';
        osc.frequency.setValueAtTime(880, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1760, ctx.currentTime + 0.2);
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
        osc.start(); osc.stop(ctx.currentTime + 0.3);
        break;
      case 'wrong':
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(200, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.2);
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
        osc.start(); osc.stop(ctx.currentTime + 0.3);
        break;
      case 'pop':
        osc.type = 'sine';
        osc.frequency.setValueAtTime(600, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.1);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
        osc.start(); osc.stop(ctx.currentTime + 0.15);
        break;
    }
  } catch(e) {}
}

// =============================================
// NAVEGACIÓN
// =============================================
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo(0, 0);
}

// =============================================
// SELECCIÓN DE PERSONAJE — con presentación
// =============================================
function selectGuide(id) {
  state.selectedGuide = id;

  // Actualizar botones de selección
  document.querySelectorAll('.guide-char-btn').forEach(b => b.classList.remove('selected'));
  document.getElementById('btn-' + id).classList.add('selected');

  const guide = guideChars[id];

  // Actualizar preview en pantalla de bienvenida
  const previewEmoji  = document.getElementById('preview-emoji');
  const previewBubble = document.getElementById('preview-bubble');
  if (previewEmoji)  previewEmoji.textContent  = guide.emoji;
  if (previewBubble) {
    // Animar la burbuja de nuevo
    previewBubble.style.animation = 'none';
    previewBubble.offsetHeight;   // reflow
    previewBubble.style.animation = '';
    previewBubble.textContent = guide.presentation;
  }

  // Hablar la presentación
  speak(guide.presentation);
  playSound('click');
}

// =============================================
// INICIAR APP — sincronizar personaje en todas las pantallas
// =============================================
function syncGuideUI() {
  const guide = guideChars[state.selectedGuide];

  // Panel lateral pantalla principal
  ['gp-emoji','gp-emoji-chore'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = guide.emoji;
  });
  ['gp-name','gp-name-chore'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = guide.name;
  });

  // Celebración
  const celeb = document.getElementById('celeb-guide-big');
  if (celeb) celeb.textContent = guide.emoji;
}

function startApp() {
  showScreen('main-screen');
  syncGuideUI();
  startMusic();
  const guide = guideChars[state.selectedGuide];
  setTimeout(() => speak(guide.greeting), 500);
  updateScorePanel();

  // El personaje saluda automáticamente al entrar
  setTimeout(() => showGuideBubble('main', guide.greeting), 800);
}

function goHome() {
  stopMusic();
  window.speechSynthesis && window.speechSynthesis.cancel();
  showScreen('welcome-screen');
}

function backToMain() {
  showScreen('main-screen');
  updateStarCount();
  updateScorePanel();
}

// =============================================
// GUÍA: mostrar burbuja de consejo
// =============================================
function showGuideBubble(panel, text, duration = 4500) {
  const bubbleId = panel === 'chore' ? 'gp-bubble-chore' : 'gp-bubble';
  const bodyId   = panel === 'chore' ? 'gp-body-chore'   : 'gp-body';
  const bubble   = document.getElementById(bubbleId);
  const body     = document.getElementById(bodyId);
  if (!bubble) return;

  bubble.textContent = text;
  bubble.classList.remove('hidden');

  // Animación de "hablar" en el emoji
  if (body) {
    body.classList.add('talking');
    setTimeout(() => body.classList.remove('talking'), 1200);
  }

  clearTimeout(bubble._hideTimer);
  bubble._hideTimer = setTimeout(() => bubble.classList.add('hidden'), duration);
}

// Al pulsar el guía en la pantalla principal
function guideSpeak() {
  const guide = guideChars[state.selectedGuide];
  const tip   = guide.tips[Math.floor(Math.random() * guide.tips.length)];
  showGuideBubble('main', guide.emoji + ' ' + tip);
  speak(tip);
  playSound('pop');
}

// Al pulsar el guía dentro de un quehacer
function guideSpeakChore() {
  const guide    = guideChars[state.selectedGuide];
  const choreId  = state.currentChore;
  const tip      = (choreId && guide.choreTips[choreId])
                    ? guide.choreTips[choreId]
                    : guide.tips[Math.floor(Math.random() * guide.tips.length)];
  showGuideBubble('chore', guide.emoji + ' ' + tip);
  speak(tip);
  playSound('pop');
}

function showChoreTip(choreId) {
  const guide = guideChars[state.selectedGuide];
  const tip   = guide.choreTips[choreId] || guide.tips[0];
  showGuideBubble('chore', guide.emoji + ' ' + tip, 3500);
}

// =============================================
// ABRIR QUEHACER
// =============================================
function openChore(choreId) {
  const chore = choresData[choreId];
  if (!chore) return;
  state.currentChore    = choreId;
  state.stepsCompleted  = [];
  state.gameCorrects    = 0;
  state.gameErrors      = 0;
  state.gameCompleted   = false;
  playSound('click');

  document.getElementById('chore-big-emoji').textContent    = chore.emoji;
  document.getElementById('chore-detail-title').textContent = chore.name;
  document.getElementById('chore-header-title').textContent = chore.emoji + ' ' + chore.name;
  document.getElementById('step-text').textContent          = chore.intro;
  document.getElementById('star-count2').textContent        = state.stars;
  document.getElementById('complete-btn').style.display     = 'none';

  // Sincronizar personaje lateral en pantalla de quehacer
  syncGuideUI();

  renderSteps(chore);
  renderMiniGame(chore);
  showScreen('chore-screen');

  setTimeout(() => { speak(chore.intro); showChoreTip(choreId); }, 400);
}

// =============================================
// PASOS
// =============================================
function renderSteps(chore) {
  const container = document.getElementById('steps-container');
  container.innerHTML = '';
  chore.steps.forEach((step, i) => {
    const el = document.createElement('div');
    el.className = 'step-item';
    el.id = 'step-' + i;
    el.innerHTML = `
      <div class="step-number">${i+1}</div>
      <div class="step-emoji">${step.emoji}</div>
      <div class="step-text-content">
        <strong>${step.text}</strong>
        <span>${step.detail}</span>
      </div>
      <div class="step-check" id="check-${i}">○</div>`;
    el.onclick = () => toggleStep(i, step.voice);
    container.appendChild(el);
  });
}

function toggleStep(i, voice) {
  const el    = document.getElementById('step-' + i);
  const check = document.getElementById('check-' + i);
  if (el.classList.contains('done')) return;
  el.classList.add('done');
  check.textContent = '✓';
  state.stepsCompleted.push(i);
  playSound('correct');
  speak(voice);
  checkAllStepsDone();
}

function checkAllStepsDone() {
  const chore = choresData[state.currentChore];
  if (state.stepsCompleted.length >= chore.steps.length) {
    document.getElementById('complete-btn').style.display = 'flex';
    playSound('complete');
    // El guía celebra
    const guide = guideChars[state.selectedGuide];
    const tip   = guide.tips[Math.floor(Math.random() * guide.tips.length)];
    setTimeout(() => showGuideBubble('chore', '🎉 ' + tip, 5000), 400);
  }
}

function speakCurrentStep() {
  const chore = choresData[state.currentChore];
  if (!chore) return;
  const nextIdx = state.stepsCompleted.length;
  if (nextIdx < chore.steps.length) speak(chore.steps[nextIdx].voice);
  else speak('¡Completaste todos los pasos! ¡Eres increíble!');
}

// =============================================
// MINI JUEGOS
// =============================================
function gameCorrect() { state.gameCorrects++;  playSound('correct'); }
function gameWrong()   { state.gameErrors++;   }
function gameFinish()  { state.gameCompleted = true; playSound('complete'); }

function renderMiniGame(chore) {
  const container = document.getElementById('mini-game');
  container.innerHTML = '';
  const game = chore.miniGame;
  if (!game) return;

  const wrap = document.createElement('div');
  wrap.className = 'mini-game-container';
  wrap.innerHTML = `<h3>${game.title}</h3><p class="game-instruction">${game.instruction}</p>`;

  if (game.type === 'tap') {
    const grid = document.createElement('div');
    grid.className = 'game-tap-grid';
    let tapped = 0;
    game.items.forEach(item => {
      const btn = document.createElement('div');
      btn.className = 'tap-target';
      btn.innerHTML = `${item.emoji}<br><span style="font-size:0.6rem;color:#888">${item.name||''}</span>`;
      btn.onclick = () => {
        if (btn.classList.contains('tapped')) return;
        btn.classList.add('tapped'); btn.innerHTML = '✅';
        tapped++; playSound('pop'); gameCorrect();
        if (tapped === game.items.length) {
          wrap.insertAdjacentHTML('beforeend','<div style="margin-top:10px;font-size:1.1rem;font-weight:700;color:#6BCB77">🎉 ¡Recogiste todo!</div>');
          gameFinish(); speak('¡Perfecto! ¡Lo recogiste todo!');
        }
      };
      grid.appendChild(btn);
    });
    wrap.appendChild(grid);
  }

  else if (game.type === 'sort') {
    const grid = document.createElement('div');
    grid.className = 'sort-grid';
    let correct = 0;
    const total = game.items.filter(i => i.correct).length;
    game.items.forEach(item => {
      const btn = document.createElement('div');
      btn.className = 'sort-item';
      btn.innerHTML = `${item.emoji}<span>${item.name}</span>`;
      btn.onclick = () => {
        if (btn.classList.contains('correct') || btn.classList.contains('wrong')) return;
        if (item.correct) {
          btn.classList.add('correct'); correct++; gameCorrect(); speak('¡Correcto!');
          if (correct === total) {
            wrap.insertAdjacentHTML('beforeend','<div style="margin-top:10px;font-size:1.1rem;font-weight:700;color:#6BCB77">🎉 ¡Lo sabías todo!</div>');
            gameFinish();
          }
        } else {
          btn.classList.add('wrong'); playSound('wrong'); gameWrong();
          speak('Mmm, eso no va ahí. ¡Intenta de nuevo!');
          setTimeout(() => btn.classList.remove('wrong'), 800);
        }
      };
      grid.appendChild(btn);
    });
    wrap.appendChild(grid);
  }

  else if (game.type === 'count') {
    const countDiv   = document.createElement('div');
    countDiv.className = 'count-game';
    const displayDiv = document.createElement('div');
    displayDiv.className = 'count-display';
    game.items.forEach((item, i) => {
      setTimeout(() => {
        const span = document.createElement('span');
        span.className = 'count-item'; span.textContent = item.emoji;
        displayDiv.appendChild(span);
      }, i * 200);
    });
    const optDiv = document.createElement('div');
    optDiv.className = 'count-options';
    let answered = false;
    game.options.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'count-option'; btn.textContent = opt;
      btn.onclick = () => {
        if (answered) return;
        if (opt === game.answer) {
          answered = true; btn.classList.add('correct-ans');
          gameCorrect(); gameFinish();
          speak(`¡Correcto! ¡Son ${game.answer}!`);
          countDiv.insertAdjacentHTML('beforeend',`<div style="font-size:1.1rem;font-weight:700;color:#6BCB77">🎉 ¡Correcto! ¡Son ${game.answer}!</div>`);
        } else {
          btn.classList.add('wrong-ans'); playSound('wrong'); gameWrong();
          speak('Casi, ¡inténtalo otra vez!');
          setTimeout(() => btn.classList.remove('wrong-ans'), 600);
        }
      };
      optDiv.appendChild(btn);
    });
    countDiv.appendChild(displayDiv);
    countDiv.appendChild(optDiv);
    wrap.appendChild(countDiv);
  }

  else if (game.type === 'bubbles') {
    const arena  = document.createElement('div');
    arena.className = 'bubble-pop-game';
    const colors = ['#FF6B9D','#A78BFA','#4FC3F7','#6BCB77','#FFB347','#FF6B6B','#7FD8BE'];
    let popped = 0;
    const total = game.items.length;
    game.items.forEach((item, i) => {
      const bubble = document.createElement('div');
      bubble.className = 'pop-bubble';
      const size = 48 + Math.random() * 30;
      bubble.style.cssText = `width:${size}px;height:${size}px;left:${5+Math.random()*75}%;top:${8+Math.random()*68}%;background:${colors[i%colors.length]}88;border:3px solid ${colors[i%colors.length]};font-size:${size*.38}px;animation-duration:${3+Math.random()*4}s;animation-delay:${Math.random()*2}s;`;
      bubble.textContent = item.emoji;
      bubble.onclick = () => {
        if (bubble.classList.contains('popped')) return;
        bubble.classList.add('popped'); playSound('pop'); popped++; gameCorrect();
        if (popped === total) {
          arena.insertAdjacentHTML('beforeend','<div style="position:absolute;bottom:10px;left:50%;transform:translateX(-50%);font-size:1.1rem;font-weight:800;color:white;text-shadow:0 2px 4px rgba(0,0,0,0.4)">🎉 ¡Todo limpio!</div>');
          gameFinish(); speak('¡Fantástico! ¡Lo limpiaste todo!');
        }
      };
      arena.appendChild(bubble);
    });
    wrap.appendChild(arena);
  }

  container.appendChild(wrap);
}

// =============================================
// COMPLETAR QUEHACER
// =============================================
function completeChore() {
  const chore = choresData[state.currentChore];
  if (!chore) return;
  playSound('complete');
  state.stars += chore.starsReward;
  if (!state.completedChores.includes(state.currentChore))
    state.completedChores.push(state.currentChore);

  // ── Cálculo limpio de puntuación 1–10 ──────────────────
  // 5 puntos base por completar todos los pasos
  // 5 puntos por el minijuego: completo sin errores = 5, con errores se descuenta
  const allStepsDone = state.stepsCompleted.length >= chore.steps.length;
  const stepScore    = allStepsDone ? 5 : Math.round((state.stepsCompleted.length / chore.steps.length) * 5);

  let gameScore = 0;
  if (state.gameCompleted) {
    // Completó el juego: parte de 5, resta 1 por cada error (mín 2)
    gameScore = Math.max(2, 5 - state.gameErrors);
  } else if (state.gameCorrects > 0) {
    // Interactuó pero no terminó
    gameScore = Math.min(3, state.gameCorrects);
  }

  const finalScore = Math.min(10, Math.max(1, stepScore + gameScore));
  // ──────────────────────────────────────────────────────
  state.choreScores[state.currentChore] = finalScore;

  updateStarCount();
  updateProgress();

  document.getElementById('celebration-msg').textContent     = `¡Completaste "${chore.name}"! ¡Eres un campeón!`;
  document.getElementById('earned-stars').textContent        = '⭐'.repeat(chore.starsReward);
  document.getElementById('score-result-number').textContent = finalScore + '/10';

  const msgs = {10:'¡Perfecto! 🌟',9:'¡Excelente! 🎉',8:'¡Muy bien! 👏',7:'¡Bien hecho! 😊',6:'¡Buen trabajo! 👍'};
  document.getElementById('score-result-sub').textContent    = msgs[finalScore] || '¡Sigue practicando! 💪';

  const starsRow = document.getElementById('score-stars-row');
  starsRow.innerHTML = '';
  for (let i = 1; i <= 10; i++)
    starsRow.innerHTML += `<span style="opacity:${i<=finalScore?1:0.2}">${i<=finalScore?'⭐':'☆'}</span>`;

  // Personalizar personaje en celebración
  syncGuideUI();

  createConfetti();
  showScreen('celebration-screen');
  addBadge(chore.badge, chore.badgeTitle);

  setTimeout(() => {
    const guide = guideChars[state.selectedGuide];
    const tip   = guide.tips[Math.floor(Math.random() * guide.tips.length)];
    speak(`¡Fantástico! ¡Completaste ${chore.name}! ¡Ganaste ${chore.starsReward} estrellas! ${tip}`);
  }, 400);
}

function createConfetti() {
  const container = document.getElementById('confetti-container');
  container.innerHTML = '';
  const emojis = ['🎉','⭐','🌟','✨','🎊','🏆','🌈','💫','🎈'];
  for (let i = 0; i < 22; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    piece.style.left             = `${Math.random()*100}%`;
    piece.style.animationDuration = `${2+Math.random()*3}s`;
    piece.style.animationDelay    = `${Math.random()*2}s`;
    piece.style.fontSize           = `${1.5+Math.random()*2}rem`;
    container.appendChild(piece);
  }
}

// =============================================
// UI HELPERS
// =============================================
function updateStarCount() {
  document.getElementById('star-count').textContent = state.stars;
  const el2 = document.getElementById('star-count2');
  if (el2) el2.textContent = state.stars;
  const avg = computeAvgScore();
  const el3 = document.getElementById('score-10-display');
  if (el3) el3.textContent = avg + '/10';
}

function computeAvgScore() {
  const scores = Object.values(state.choreScores);
  if (!scores.length) return 0;
  return Math.round(scores.reduce((a,b)=>a+b,0) / scores.length);
}

function updateProgress() {
  const total   = Object.keys(choresData).length;
  const done    = state.completedChores.length;
  const bar     = document.getElementById('progress-bar');
  if (bar) bar.style.width = `${(done/total)*100}%`;
}

function addBadge(emoji, title) {
  const badgesRow = document.getElementById('badges-row');
  if (!badgesRow) return;
  if (badgesRow.querySelector(`[data-badge="${emoji}"]`)) return;
  const badge = document.createElement('span');
  badge.className = 'badge'; badge.textContent = emoji;
  badge.dataset.badge = emoji; badge.title = title;
  badgesRow.appendChild(badge);
}

function updateScorePanel() {
  const container = document.getElementById('score-bars');
  if (!container) return;
  container.innerHTML = '';
  Object.entries(choresData).forEach(([id, chore]) => {
    const score = state.choreScores[id] || 0;
    const row   = document.createElement('div');
    row.className = 'score-bar-row';
    row.innerHTML = `
      <div class="score-bar-label">${chore.emoji} ${chore.name.split(' ').slice(0,2).join(' ')}</div>
      <div class="score-bar-track"><div class="score-bar-fill" style="width:${score*10}%"></div></div>
      <div class="score-bar-val">${score>0?score:'—'}</div>`;
    container.appendChild(row);
  });
}

function speakImportance() {
  speak('Cuando ayudo en casa me vuelvo más responsable y toda la familia está muy feliz. ¡Soy un superhéroe del hogar!');
  playSound('click');
}

function toggleSound() {
  state.soundEnabled = !state.soundEnabled;
  document.getElementById('sound-toggle').textContent = state.soundEnabled ? '🔊' : '🔇';
  if (!state.soundEnabled) { stopMusic(); window.speechSynthesis && window.speechSynthesis.cancel(); }
  else startMusic();
}

// =============================================
// HOVER EN TARJETAS → voz
// =============================================
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    document.querySelectorAll('.chore-card').forEach(card => {
      card.addEventListener('mouseenter', () => {
        const name = card.querySelector('.chore-name');
        if (name) speak(name.textContent);
      });
    });
  }, 1500);
});

document.addEventListener('contextmenu', e => e.preventDefault());

console.log('🌟 ¡Mis Quehaceres - Listo!');