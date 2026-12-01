export type TenseGroup = 'present' | 'past' | 'future';

export interface GoldenPiece {
  id: string;
  title: string;
  formula: string;
  highlight: string;
  description: string;
}

export interface TimelineStep {
  id: string;
  zone: string;
  tense: string;
  summary: string;
  tone: 'past' | 'bridge' | 'present' | 'future';
}

export interface TenseCardData {
  id: string;
  group: TenseGroup;
  groupLabel: string;
  name: string;
  formula: string;
  negPreg: string;
  trick: string;
  uses: string[];
  keywords: string[];
  exampleEn: string;
  exampleEs: string;
  relatedTopicId: string;
  relatedTopicLabel: string;
}

export interface TenseDuelData {
  id: string;
  title: string;
  magicQuestionLabel: string;
  magicQuestion: string;
  items?: Array<{ label: string; text: string; example: string }>;
  stativeVerbs?: string[];
  stativeNote?: string;
}

export interface ExpressQuizItem {
  id: string;
  q: string;
  options: string[];
  answer: number;
  why: string;
}

export const GOLDEN_PIECES: GoldenPiece[] = [
  {
    id: 'simple',
    title: '1. SIMPLE',
    formula: 'Verbo base',
    highlight: 'Hechos, rutinas o acciones cerradas.',
    description: 'Es una foto fija o algo habitual.',
  },
  {
    id: 'continuous',
    title: '2. CONTINUOUS',
    formula: 'be + -ing',
    highlight: 'Acción en marcha (vídeo).',
    description: 'Estás dentro del proceso, no ha acabado en ese instante.',
  },
  {
    id: 'perfect',
    title: '3. PERFECT',
    formula: 'have + V3 (-ed)',
    highlight: 'Puente entre dos momentos.',
    description: 'Conecta algo anterior con un punto posterior ("hasta ahora / antes de").',
  },
];

export const TIMELINE_STEPS: TimelineStep[] = [
  {
    id: 'past-remote',
    zone: 'Pasado remoto',
    tense: 'Past Perfect',
    summary: 'Antes de otro pasado',
    tone: 'past',
  },
  {
    id: 'past-closed',
    zone: 'Pasado cerrado',
    tense: 'Past Simple / Cont.',
    summary: 'Hecho vs. en curso ayer',
    tone: 'past',
  },
  {
    id: 'bridge-now',
    zone: 'Puente al ahora',
    tense: 'Present Perfect',
    summary: 'Pasado que afecta hoy',
    tone: 'bridge',
  },
  {
    id: 'now-always',
    zone: 'Ahora / Siempre',
    tense: 'Pres. Simple / Cont.',
    summary: 'Rutina vs. ahora mismo',
    tone: 'present',
  },
  {
    id: 'future',
    zone: 'Futuro',
    tense: 'Will / Going to / Cont.',
    summary: 'Espontáneo / Plan / En curso',
    tone: 'future',
  },
];

export const TENSE_CARDS: TenseCardData[] = [
  {
    id: 'present-simple',
    group: 'present',
    groupLabel: 'Presente',
    name: 'Present Simple',
    formula: 'V (+ s/es en he/she/it)',
    negPreg: "don't / doesn't + V · Do / Does...?",
    trick: 'La rutina y las verdades: cosas habituales o permanentes, no solo de este segundo.',
    uses: [
      'Hábitos y rutinas diarias.',
      'Hechos científicos o verdades generales.',
      'Horarios fijos (trenes, vuelos, clases).',
    ],
    keywords: ['always', 'usually', 'often', 'never', 'every day', 'on Mondays'],
    exampleEn: 'She catches the 8:00 train every day.',
    exampleEs: 'Ella coge el tren de las 8:00 todos los días.',
    relatedTopicId: 'tema_1',
    relatedTopicLabel: 'Tema 1',
  },
  {
    id: 'present-continuous',
    group: 'present',
    groupLabel: 'Presente',
    name: 'Present Continuous',
    formula: 'am / is / are + V-ing',
    negPreg: "am not / isn't / aren't + V-ing",
    trick: 'La foto en directo: está pasando ahora mismo o es una etapa temporal.',
    uses: [
      'Acción ocurriendo justo ahora.',
      'Situación temporal (esta semana, este mes).',
      'Plan futuro ya cerrado con fecha/hora.',
    ],
    keywords: ['now', 'right now', 'at the moment', 'today', 'Look!', 'Listen!'],
    exampleEn: 'Listen! Someone is knocking at the door.',
    exampleEs: '¡Escucha! Alguien está llamando a la puerta.',
    relatedTopicId: 'tema_2',
    relatedTopicLabel: 'Tema 2',
  },
  {
    id: 'present-perfect',
    group: 'present',
    groupLabel: 'Presente · Puente',
    name: 'Present Perfect',
    formula: 'have / has + V3 (-ed / 3.ª col.)',
    negPreg: "haven't / hasn't + V3 · Have / Has...?",
    trick: 'El puente al presente: pasó atrás (sin fecha cerrada) pero su efecto importa ahora.',
    uses: [
      'Experiencias de vida (sin decir cuándo).',
      'Acción recién hecha o con resultado visible hoy.',
      'Algo que empezó en el pasado y sigue ahora.',
    ],
    keywords: ['already', 'yet', 'just', 'ever', 'never', 'since', 'for'],
    exampleEn: 'I have lost my keys, so I cannot get in.',
    exampleEs: 'He perdido las llaves, así que no puedo entrar.',
    relatedTopicId: 'tema_14_f1',
    relatedTopicLabel: 'Tema 14',
  },
  {
    id: 'past-simple',
    group: 'past',
    groupLabel: 'Pasado',
    name: 'Past Simple',
    formula: 'V2 (-ed / 2.ª col.)',
    negPreg: "didn't + V · Did + suj + V?",
    trick: 'La caja cerrada: empezó y terminó en un momento concreto del pasado.',
    uses: [
      'Acciones terminadas en una fecha o momento pasado.',
      'Cadena de hechos pasados uno tras otro.',
    ],
    keywords: ['yesterday', 'last week', '... ago', 'in 2021', 'when'],
    exampleEn: 'We visited Rome two years ago.',
    exampleEs: 'Visitamos Roma hace dos años.',
    relatedTopicId: 'tema_11',
    relatedTopicLabel: 'Tema 11',
  },
  {
    id: 'past-continuous',
    group: 'past',
    groupLabel: 'Pasado',
    name: 'Past Continuous',
    formula: 'was / were + V-ing',
    negPreg: "wasn't / weren't + V-ing",
    trick: 'El escenario de fondo: estaba en marcha cuando otra acción corta lo interrumpió.',
    uses: [
      'Acción en progreso en una hora exacta del pasado.',
      'Acción larga cortada por un Past Simple.',
      'Dos acciones largas a la vez (while).',
    ],
    keywords: ['while', 'as', 'at 9 p.m. yesterday', 'all afternoon'],
    exampleEn: 'I was walking home when it started to rain.',
    exampleEs: 'Iba caminando a casa cuando empezó a llover.',
    relatedTopicId: 'tema_11',
    relatedTopicLabel: 'Tema 11',
  },
  {
    id: 'past-perfect',
    group: 'past',
    groupLabel: 'Pasado remoto',
    name: 'Past Perfect',
    formula: 'had + V3 (-ed / 3.ª col.)',
    negPreg: "hadn't + V3 · Had + suj + V3?",
    trick: 'El pasado del pasado: indica cuál de dos acciones pasadas ocurrió PRIMERO.',
    uses: ['Acción completada antes de otro momento o verbo en pasado.'],
    keywords: ['before', 'after', 'by the time', 'already', 'until'],
    exampleEn: 'When we got to the station, the train had left.',
    exampleEs: 'Cuando llegamos a la estación, el tren ya se había ido.',
    relatedTopicId: 'tema_11_extra',
    relatedTopicLabel: 'Tema 11 Extra',
  },
  {
    id: 'future-will',
    group: 'future',
    groupLabel: 'Futuro',
    name: 'Future Simple (Will)',
    formula: 'will + V (infinitivo)',
    negPreg: "won't + V · Will + suj + V?",
    trick: 'Decisión en el acto o bola de cristal: sin plan previo ni prueba física.',
    uses: [
      'Decisiones espontáneas al hablar.',
      'Predicciones basadas en lo que opinas/crees.',
      'Promesas, ofertas y peticiones.',
    ],
    keywords: ['I think', 'probably', 'maybe', 'I promise', 'tomorrow'],
    exampleEn: "It's hot in here. I will open the window.",
    exampleEs: 'Hace calor aquí. Abriré la ventana (decidido ahora).',
    relatedTopicId: 'tema_6',
    relatedTopicLabel: 'Tema 6',
  },
  {
    id: 'future-going-to',
    group: 'future',
    groupLabel: 'Futuro',
    name: 'Be going to',
    formula: 'am / is / are + going to + V',
    negPreg: "am not / isn't / aren't + going to + V",
    trick: 'Plan pensado o nubes negras: ya estaba decidido o ves señales evidentes.',
    uses: [
      'Planes e intenciones decididos antes de hablar.',
      'Predicciones con evidencia visible ahora.',
    ],
    keywords: ['Look at...', 'next weekend', 'tonight', 'I have decided'],
    exampleEn: 'Look at those black clouds! It is going to rain.',
    exampleEs: '¡Mira esas nubes negras! Va a llover.',
    relatedTopicId: 'tema_6',
    relatedTopicLabel: 'Tema 6',
  },
  {
    id: 'future-continuous',
    group: 'future',
    groupLabel: 'Futuro',
    name: 'Future Continuous',
    formula: 'will be + V-ing',
    negPreg: "won't be + V-ing · Will + suj + be + V-ing?",
    trick: 'En plena acción futura: qué estarás haciendo justo en una hora concreta del futuro.',
    uses: ['Acción que estará en desarrollo en un momento específico del futuro.'],
    keywords: ['this time tomorrow', 'at 10 a.m. next Monday', 'in two weeks'],
    exampleEn: 'This time tomorrow, I will be flying to London.',
    exampleEs: 'Mañana a esta hora estaré volando a Londres.',
    relatedTopicId: 'tema_6',
    relatedTopicLabel: 'Tema 6',
  },
];

export const TENSE_DUELS: TenseDuelData[] = [
  {
    id: 'past-vs-perfect',
    title: '1. Past Simple vs. Present Perfect',
    magicQuestionLabel: 'La pregunta mágica:',
    magicQuestion: '¿Dices o importa CUÁNDO pasó?',
    items: [
      {
        label: 'Past Simple:',
        text: 'Tiempo cerrado y terminado.',
        example: 'I saw him yesterday.',
      },
      {
        label: 'Present Perfect:',
        text: 'Sin fecha cerrada o sigue vivo hoy.',
        example: 'I have seen him today.',
      },
    ],
  },
  {
    id: 'future-trio',
    title: '2. Will vs. Be going to vs. Pres. Continuous',
    magicQuestionLabel: 'La pregunta mágica:',
    magicQuestion: '¿Cuándo lo decidiste?',
    items: [
      {
        label: 'Will:',
        text: 'Ahora mismo, al hablar, u opinión.',
        example: "I'll open the door",
      },
      {
        label: 'Going to:',
        text: 'Ya era tu intención o ves señales físicas.',
        example: "Look! It's going to rain",
      },
      {
        label: 'Pres. Continuous:',
        text: 'Cita cerrada en agenda con hora/lugar.',
        example: "I'm meeting Ana at 6",
      },
    ],
  },
  {
    id: 'past-simple-vs-cont',
    title: '3. Past Simple vs. Past Continuous',
    magicQuestionLabel: 'La imagen mental:',
    magicQuestion: 'Escenario largo + corte rápido',
    items: [
      {
        label: 'Past Continuous (while):',
        text: 'Lo que estaba en marcha.',
        example: 'I was cooking',
      },
      {
        label: 'Past Simple (when):',
        text: 'La acción corta que interrumpe.',
        example: 'when the phone rang',
      },
    ],
  },
  {
    id: 'stative-verbs',
    title: '4. Trampa: Verbos de estado (sin -ing)',
    magicQuestionLabel: 'Regla de examen:',
    magicQuestion: 'No describen acciones físicas, sino mente, emoción o posesión.',
    stativeVerbs: ['know', 'understand', 'believe', 'want', 'need', 'like / love', 'have (tener)'],
    stativeNote: 'Se usa Simple aunque pase ahora: I know the answer (nunca I am knowing).',
  },
];

export const EXPRESS_QUIZ: ExpressQuizItem[] = [
  {
    id: 'q1',
    q: 'Look at the sky! It ______ soon.',
    options: ['will rain', 'is going to rain', 'rains'],
    answer: 1,
    why: 'Hay evidencia física visible ("Look at the sky!") → Be going to.',
  },
  {
    id: 'q2',
    q: 'I ______ my phone yesterday at the gym.',
    options: ['have lost', 'lost', 'was losing'],
    answer: 1,
    why: 'Chivato "yesterday" = tiempo cerrado y terminado → Past Simple.',
  },
  {
    id: 'q3',
    q: 'We ______ in this city since 2019.',
    options: ['live', 'lived', 'have lived'],
    answer: 2,
    why: 'Chivato "since 2019" = empezó atrás y sigue hoy → Present Perfect.',
  },
  {
    id: 'q4',
    q: 'While I ______, my brother broke a glass.',
    options: ['studied', 'was studying', 'am studying'],
    answer: 1,
    why: '"While" introduce la acción larga de fondo interrumpida → Past Continuous.',
  },
  {
    id: 'q5',
    q: 'She ______ the answer right now.',
    options: ['knows', 'is knowing', 'know'],
    answer: 0,
    why: '"Know" es verbo de estado (sin -ing) y tercera persona lleva -s → Present Simple.',
  },
  {
    id: 'q6',
    q: 'By the time we arrived, the film ______.',
    options: ['already started', 'has already started', 'had already started'],
    answer: 2,
    why: 'Ocurrió antes que "arrived" (pasado del pasado) → Past Perfect.',
  },
];
