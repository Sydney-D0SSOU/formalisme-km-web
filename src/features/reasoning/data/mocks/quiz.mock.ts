import type { QuizQuestion } from "../../types";

export const quizQuestionsMock: QuizQuestion[] = [
  {
    id: "q1",
    type: "boolean",
    prompt:
      "« Ouvre la fenêtre » est une proposition au sens logique (vrai/faux) classique.",
    correctOptionId: "false",
    explanation:
      "C'est un ordre / impératif. On ne lui attribue pas une valeur de vérité comme pour un énoncé déclaratif.",
  },
  {
    id: "q2",
    type: "single",
    prompt: "La conjonction p ∧ q est vraie lorsque…",
    options: [
      { id: "a", label: "Au moins une des deux est vraie" },
      { id: "b", label: "Les deux sont vraies" },
      { id: "c", label: "Exactement une des deux est vraie" },
    ],
    correctOptionId: "b",
    explanation:
      "p ∧ q exige que p et q soient simultanément vrais. « Au moins une » correspond plutôt à ∨.",
  },
  {
    id: "q3",
    type: "single",
    prompt:
      "Pour l'implication p → q (conditionnelle matérielle), quel cas la rend fausse ?",
    options: [
      { id: "a", label: "p faux et q vrai" },
      { id: "b", label: "p vrai et q faux" },
      { id: "c", label: "p faux et q faux" },
    ],
    correctOptionId: "b",
    explanation:
      "p → q est fausse uniquement quand l'antécédent est vrai et le conséquent est faux.",
  },
  {
    id: "q4",
    type: "boolean",
    prompt:
      "Deux personnes peuvent utiliser le même mot en langage naturel et viser des réalités différentes sans s'en rendre compte.",
    correctOptionId: "true",
    explanation:
      "D'où l'intérêt de fixer des définitions et des propositions explicites avant de raisonner.",
  },
  {
    id: "q5",
    type: "single",
    prompt: "En investigation, formaliser les affirmations sert surtout à…",
    options: [
      { id: "a", label: "Geler toute discussion humaine" },
      {
        id: "b",
        label: "Rendre les hypothèses vérifiables et les liaisons entre elles explicites",
      },
      { id: "c", label: "Remplacer le droit par des symboles" },
    ],
    correctOptionId: "b",
    explanation:
      "Il s'agit de clarté et de traçabilité : qu'affirme-t-on, et qu'est-ce qui découle logiquement ?",
  },
];
