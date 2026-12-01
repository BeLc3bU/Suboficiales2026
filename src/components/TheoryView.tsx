import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  Eye,
  EyeOff,
  GraduationCap,
  Printer,
  RotateCcw,
  Sparkles,
  Volume2,
} from 'lucide-react';
import {
  EXPRESS_QUIZ,
  GOLDEN_PIECES,
  TENSE_CARDS,
  TENSE_DUELS,
  TIMELINE_STEPS,
  type TenseGroup,
} from '@/data/verbTensesGuide';
import type { QuizMode, Topic } from '@/types';
import { isSpeechSupported, speakEnglish } from '@/utils/speech';

type GuideFilter = 'all' | TenseGroup | 'duels' | 'quiz';

interface TheoryViewProps {
  topics: Topic[];
  onStartTopicQuiz: (topic: Topic, mode: QuizMode) => void;
  onOpenTopics: () => void;
}

const TIMELINE_TONE_CLASSES: Record<'past' | 'bridge' | 'present' | 'future', string> = {
  past: 'text-amber-700 dark:text-amber-300',
  bridge: 'text-emerald-700 dark:text-emerald-300',
  present: 'text-blue-700 dark:text-blue-300',
  future: 'text-indigo-700 dark:text-indigo-300',
};

const GROUP_BADGE_CLASSES: Record<TenseGroup, string> = {
  present: 'bg-blue-50 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300',
  past: 'bg-amber-50 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300',
  future: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300',
};

export function TheoryView({ topics, onStartTopicQuiz, onOpenTopics }: TheoryViewProps) {
  const [activeFilter, setActiveFilter] = useState<GuideFilter>('all');
  const [studyMode, setStudyMode] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const speechReady = isSpeechSupported();

  const topicsById = useMemo(() => {
    const map = new Map<string, Topic>();
    for (const t of topics) map.set(t.id, t);
    return map;
  }, [topics]);

  const showCards =
    activeFilter === 'all' ||
    activeFilter === 'present' ||
    activeFilter === 'past' ||
    activeFilter === 'future';
  const showDuels = activeFilter === 'all' || activeFilter === 'duels';
  const showQuiz = activeFilter === 'all' || activeFilter === 'quiz';

  const visibleTenses = useMemo(() => {
    if (activeFilter === 'present' || activeFilter === 'past' || activeFilter === 'future') {
      return TENSE_CARDS.filter((t) => t.group === activeFilter);
    }
    return TENSE_CARDS;
  }, [activeFilter]);

  const quizCorrectCount = useMemo(() => {
    return EXPRESS_QUIZ.reduce((acc, item) => {
      return acc + (quizAnswers[item.id] === item.answer ? 1 : 0);
    }, 0);
  }, [quizAnswers]);

  const toggleStudyMode = () => {
    setStudyMode((prev) => !prev);
    setRevealedIds({});
  };

  const toggleRevealCard = (id: string) => {
    if (!studyMode) return;
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filters: Array<{ id: GuideFilter; label: string }> = [
    { id: 'all', label: 'Todos (9)' },
    { id: 'present', label: 'Presente (3)' },
    { id: 'past', label: 'Pasado (3)' },
    { id: 'future', label: 'Futuro (3)' },
    { id: 'duels', label: 'Duelos típicos' },
    { id: 'quiz', label: `Mini test (${EXPRESS_QUIZ.length})` },
  ];

  return (
    <div className="space-y-6">
      {/* Selector de sección de Teoría (preparado para crecer con más guías transversales) */}
      <section className="print:hidden flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-blue-50 p-2.5 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
              Guías de Teoría Rápida
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Esquemas transversales de gramática para consultar antes de los simulacros.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-xl bg-blue-700 px-3 py-1.5 text-xs font-bold text-white shadow-sm">
            <BookMarked className="h-3.5 w-3.5" />
            Tiempos Verbales 3×3
          </span>
          <button
            type="button"
            onClick={onOpenTopics}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <BookOpen className="h-3.5 w-3.5" />
            Fichas por tema
          </button>
        </div>
      </section>

      {/* Cabecera de la Ficha 3x3 */}
      <header className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-4 sm:flex-row sm:items-center dark:border-slate-800">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-bold text-blue-700 dark:bg-blue-950/70 dark:text-blue-300">
            <Sparkles className="h-3.5 w-3.5" />
            Guía Esencial 3×3 · Inglés
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Ficha Rápida de Tiempos Verbales y Usos
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Memoriza la lógica (Simple, Continuous, Perfect) y los chivatos clave sin estudiar listas infinitas.
          </p>
        </div>

        <div className="print:hidden flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={toggleStudyMode}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
              studyMode
                ? 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-200'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            {studyMode ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
            {studyMode ? 'Modo repaso: Mostrar todo' : 'Modo repaso: Ocultar usos'}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-slate-800 dark:bg-blue-700 dark:hover:bg-blue-600"
          >
            <Printer className="h-3.5 w-3.5" />
            Imprimir / PDF
          </button>
        </div>
      </header>

      {/* La Regla de Oro (3 piezas) */}
      <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
            La Regla de Oro: 3 piezas para deducir cualquier tiempo
          </h2>
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Truco mnemotécnico base
          </span>
        </div>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {GOLDEN_PIECES.map((piece) => (
            <div
              key={piece.id}
              className="space-y-1.5 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/50"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {piece.title}
                </span>
                <span className="rounded-md bg-blue-50 px-2 py-0.5 font-mono text-xs font-bold text-blue-700 dark:bg-blue-950/70 dark:text-blue-300">
                  {piece.formula}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                <strong className="text-slate-900 dark:text-white">{piece.highlight}</strong>{' '}
                {piece.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Mapa rápido en la línea del tiempo */}
      <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
            Mapa rápido en la línea del tiempo
          </h2>
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            De izquierda a derecha
          </span>
        </div>
        <div className="w-full overflow-x-auto pb-1">
          <div className="grid min-w-[640px] grid-cols-5 gap-2 text-center text-xs">
            {TIMELINE_STEPS.map((step) => (
              <div
                key={step.id}
                className="rounded-xl border border-slate-200 bg-slate-50/80 p-2.5 dark:border-slate-800 dark:bg-slate-800/40"
              >
                <div className={`font-bold ${TIMELINE_TONE_CLASSES[step.tone]}`}>{step.zone}</div>
                <div className="mt-1 font-mono font-semibold text-slate-900 dark:text-white">
                  {step.tense}
                </div>
                <div className="mt-0.5 text-slate-500 dark:text-slate-400">{step.summary}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filtros de la ficha */}
      <nav
        className="print:hidden flex items-center gap-2 overflow-x-auto whitespace-nowrap pb-1"
        aria-label="Filtros de tiempos verbales"
      >
        {filters.map((filter) => {
          const active = activeFilter === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              onClick={() => setActiveFilter(filter.id)}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition ${
                active
                  ? 'bg-blue-700 text-white shadow-sm'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </nav>

      {/* Aviso de modo repaso */}
      {studyMode && showCards && (
        <div className="print:hidden rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-900 dark:border-amber-800/80 dark:bg-amber-950/40 dark:text-amber-200">
          <strong>Modo repaso activo:</strong> los trucos, usos y ejemplos están difuminados.
          Intenta recordarlos en voz alta y haz clic en cualquier bloque difuminado para comprobar
          tu respuesta.
        </div>
      )}

      {/* Grid de Tarjetas 3x3 */}
      {showCards && (
        <section className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visibleTenses.map((tense) => {
            const isBlurred = studyMode && !revealedIds[tense.id];
            const relatedTopic = topicsById.get(tense.relatedTopicId);

            return (
              <article
                key={tense.id}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md print:break-inside-avoid dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span
                        className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide ${GROUP_BADGE_CLASSES[tense.group]}`}
                      >
                        {tense.groupLabel}
                      </span>
                      <h3 className="mt-1 text-base font-extrabold leading-snug text-slate-900 dark:text-white">
                        {tense.name}
                      </h3>
                    </div>

                    {relatedTopic && (
                      <button
                        type="button"
                        onClick={() => onStartTopicQuiz(relatedTopic, 'practice')}
                        className="print:hidden inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-bold text-slate-700 transition hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-blue-600 dark:hover:text-blue-300"
                        title={`Practicar ${relatedTopic.title}`}
                      >
                        {tense.relatedTopicLabel}
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    )}
                  </div>

                  {/* Fórmula */}
                  <div className="space-y-1 rounded-xl border border-slate-200 bg-slate-50/80 p-2.5 dark:border-slate-800 dark:bg-slate-800/50">
                    <div className="font-mono text-xs font-bold text-slate-900 dark:text-white">
                      {tense.formula}
                    </div>
                    <div className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      {tense.negPreg}
                    </div>
                  </div>

                  {/* Contenido memorizable (difuminable en modo repaso) */}
                  <div
                    role={studyMode ? 'button' : undefined}
                    tabIndex={studyMode ? 0 : undefined}
                    onClick={() => toggleRevealCard(tense.id)}
                    onKeyDown={(e) => {
                      if (studyMode && (e.key === 'Enter' || e.key === ' ')) {
                        e.preventDefault();
                        toggleRevealCard(tense.id);
                      }
                    }}
                    title={studyMode ? 'Haz clic para revelar u ocultar' : undefined}
                    className={`space-y-2.5 rounded-xl transition ${
                      isBlurred
                        ? 'cursor-pointer select-none blur-[6px] print:blur-none'
                        : studyMode
                          ? 'cursor-pointer'
                          : ''
                    }`}
                  >
                    <div className="rounded-lg bg-blue-50/70 px-2.5 py-2 text-xs text-slate-800 dark:bg-blue-950/40 dark:text-slate-200">
                      <strong className="text-blue-800 dark:text-blue-300">Truco:</strong>{' '}
                      {tense.trick}
                    </div>

                    <ul className="list-inside list-disc space-y-1 text-xs text-slate-700 dark:text-slate-300">
                      {tense.uses.map((use, idx) => (
                        <li key={idx}>{use}</li>
                      ))}
                    </ul>

                    <div className="space-y-0.5 border-t border-slate-100 pt-2 text-xs dark:border-slate-800">
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-semibold text-slate-900 dark:text-white">
                          {tense.exampleEn}
                        </span>
                        {speechReady && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              speakEnglish(tense.exampleEn);
                            }}
                            className="print:hidden shrink-0 rounded p-1 text-blue-600 transition hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-950/60"
                            title="Escuchar pronunciación en inglés"
                            aria-label={`Escuchar ejemplo de ${tense.name}`}
                          >
                            <Volume2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                      <div className="text-slate-500 dark:text-slate-400">{tense.exampleEs}</div>
                    </div>
                  </div>
                </div>

                {/* Chivatos clave */}
                <div className="border-t border-slate-100 pt-2.5 dark:border-slate-800">
                  <div className="mb-1.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    Chivatos clave:
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {tense.keywords.map((kw) => (
                      <span
                        key={kw}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      )}

      {/* Sección Los 4 Duelos Clave */}
      {showDuels && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Los 4 Duelos Clave (donde más se falla)
            </h2>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Reglas rápidas para decidir al instante
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {TENSE_DUELS.map((duel) => (
              <div
                key={duel.id}
                className="space-y-2 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm print:break-inside-avoid dark:border-slate-800 dark:bg-slate-900"
              >
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {duel.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  {duel.magicQuestionLabel}{' '}
                  <strong className="text-slate-900 dark:text-white">{duel.magicQuestion}</strong>
                </p>

                {duel.items && (
                  <ul className="space-y-1.5 pt-1 text-xs text-slate-700 dark:text-slate-300">
                    {duel.items.map((item) => (
                      <li key={item.label}>
                        <span className="font-bold text-slate-900 dark:text-white">
                          {item.label}
                        </span>{' '}
                        {item.text}{' '}
                        <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] text-blue-800 dark:bg-slate-800 dark:text-blue-300">
                          {item.example}
                        </code>
                      </li>
                    ))}
                  </ul>
                )}

                {duel.stativeVerbs && (
                  <div className="space-y-2 pt-1 text-xs">
                    <div className="flex flex-wrap gap-1.5">
                      {duel.stativeVerbs.map((verb) => (
                        <span
                          key={verb}
                          className="rounded-md bg-slate-100 px-2 py-0.5 font-mono font-semibold text-slate-800 dark:bg-slate-800 dark:text-slate-200"
                        >
                          {verb}
                        </span>
                      ))}
                    </div>
                    {duel.stativeNote && (
                      <p className="text-slate-600 dark:text-slate-300">{duel.stativeNote}</p>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Mini Test Express */}
      {showQuiz && (
        <section className="print:hidden space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Mini Test Express: Detecta el chivato
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Elige la opción correcta y mira la pista clave al instante.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700 dark:bg-blue-950/70 dark:text-blue-300">
                {quizCorrectCount} / {EXPRESS_QUIZ.length} aciertos
              </span>
              <button
                type="button"
                onClick={() => setQuizAnswers({})}
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 underline hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
              >
                <RotateCcw className="h-3 w-3" />
                Reiniciar
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {EXPRESS_QUIZ.map((item, idx) => {
              const picked = quizAnswers[item.id];
              const answered = picked !== undefined;
              const isCorrect = picked === item.answer;

              return (
                <div
                  key={item.id}
                  className="space-y-2.5 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40"
                >
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    {idx + 1}. {item.q}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {item.options.map((opt, optIdx) => {
                      let cls =
                        'border-slate-200 bg-white text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800';
                      if (answered) {
                        if (optIdx === item.answer) {
                          cls = 'border-emerald-600 bg-emerald-600 text-white';
                        } else if (optIdx === picked) {
                          cls = 'border-rose-600 bg-rose-600 text-white';
                        } else {
                          cls =
                            'border-slate-200 bg-white/60 text-slate-400 opacity-60 dark:border-slate-800 dark:bg-slate-900/50';
                        }
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            setQuizAnswers((prev) => ({
                              ...prev,
                              [item.id]: optIdx,
                            }))
                          }
                          className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {answered && (
                    <div
                      className={`text-xs font-medium ${
                        isCorrect
                          ? 'text-emerald-700 dark:text-emerald-300'
                          : 'text-rose-700 dark:text-rose-300'
                      }`}
                    >
                      <strong>{isCorrect ? 'Correcto.' : 'Casi.'}</strong>{' '}
                      <span className="text-slate-600 dark:text-slate-300">{item.why}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
