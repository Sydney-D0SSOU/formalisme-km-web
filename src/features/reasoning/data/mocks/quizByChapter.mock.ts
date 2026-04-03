import type { QuizQuestion } from "../../types";

/** Clés = `chapterIdFromFileName` du fichier dans `cours/` (PDF). */
export const quizByChapterId: Record<string, QuizQuestion[]> = {
  "1-plan-de-cours-formalisation-et-raisonnement": [
    {
      id: "c1-q1",
      type: "boolean",
      prompt: "Un plan de cours sert surtout à cadrer ce que l'on va étudier et dans quel ordre.",
      correctOptionId: "true",
      explanation: "Le plan structure le parcours et rend la progression lisible.",
    },
    {
      id: "c1-q2",
      type: "single",
      prompt: "Formaliser un contenu, c'est souvent commencer par…",
      options: [
        { id: "a", label: "Choisir une police de caractères" },
        { id: "b", label: "Préciser des énoncés et des notions de base" },
        { id: "c", label: "Multiplier les exemples sans définitions" },
      ],
      correctOptionId: "b",
      explanation: "La formalisation commence par fixer des énoncés clairs et des définitions utilisables.",
    },
    {
      id: "c1-q3",
      type: "single",
      prompt: "Le formalisme du raisonnement vise d'abord à…",
      options: [
        { id: "a", label: "Remplacer toute intuition" },
        { id: "b", label: "Réduire l'ambiguïté et rendre les étapes traçables" },
        { id: "c", label: "Éviter tout langage naturel" },
      ],
      correctOptionId: "b",
      explanation: "On clarifie ce qu'on affirme et comment on enchaîne les conclusions.",
    },
  ],
  "2-introduction-formalisme": [
    {
      id: "c2-q1",
      type: "boolean",
      prompt: "Formaliser, c'est aussi décider comment on nomme les objets dont on parle.",
      correctOptionId: "true",
      explanation: "Des noms stables évitent de croire qu'on est d'accord alors qu'on parle d'autre chose.",
    },
    {
      id: "c2-q2",
      type: "single",
      prompt: "Le langage naturel peut poser problème en logique parce qu'il peut être…",
      options: [
        { id: "a", label: "Trop court" },
        { id: "b", label: "Ambigu ou contexte-dépendant" },
        { id: "c", label: "Trop mathématique" },
      ],
      correctOptionId: "b",
      explanation: "L'ambiguïté et la dépendance au contexte gênent l'évaluation vrai/faux.",
    },
    {
      id: "c2-q3",
      type: "boolean",
      prompt: "Une même phrase peut être comprise différemment par deux interlocuteurs.",
      correctOptionId: "true",
      explanation: "D'où l'intérêt des définitions et des reformulations explicites.",
    },
  ],
  "3-introducton-au-raisonnement": [
    {
      id: "c3-q1",
      type: "single",
      prompt: "Raisonner, c'est typiquement…",
      options: [
        { id: "a", label: "Énoncer des faits sans lien" },
        { id: "b", label: "Enchaîner des affirmations selon des règles" },
        { id: "c", label: "Donner son avis sans justification" },
      ],
      correctOptionId: "b",
      explanation: "On relie des énoncés et on contrôle la validité des enchaînements.",
    },
    {
      id: "c3-q2",
      type: "boolean",
      prompt: "Une conclusion peut être fausse même si certaines phrases semblent « vraies » isolément.",
      correctOptionId: "true",
      explanation: "La validité dépend aussi de la structure de l'argument, pas seulement de phrases isolées.",
    },
    {
      id: "c3-q3",
      type: "single",
      prompt: "Un bon point de départ pour vérifier un raisonnement est de…",
      options: [
        { id: "a", label: "Augmenter le volume de texte" },
        { id: "b", label: "Identifier explicitement les prémisses et la conclusion" },
        { id: "c", label: "Ignorer les définitions" },
      ],
      correctOptionId: "b",
      explanation: "Séparer prémisses et conclusion rend le chemin de pensée inspectable.",
    },
  ],
  "4-types-de-raisonnement": [
    {
      id: "c4-q1",
      type: "single",
      prompt: "Le raisonnement déductif part souvent de règles ou de généralisations vers…",
      options: [
        { id: "a", label: "Des cas particuliers" },
        { id: "b", label: "Un nuage de mots aléatoire" },
        { id: "c", label: "Une opinion sans lien" },
      ],
      correctOptionId: "a",
      explanation: "On applique une règle à des situations particulières pour conclure.",
    },
    {
      id: "c4-q2",
      type: "boolean",
      prompt: "L'induction peut proposer des lois probables à partir d'observations.",
      correctOptionId: "true",
      explanation: "On généralise depuis des cas observés, avec une marge d'incertitude.",
    },
    {
      id: "c4-q3",
      type: "boolean",
      prompt: "L'abduction propose une hypothèse plausible qui expliquerait un fait.",
      correctOptionId: "true",
      explanation: "On cherche la meilleure explication possible, à confirmer ensuite.",
    },
    {
      id: "c4-q4",
      type: "single",
      prompt: "Comparer des types de raisonnement aide surtout à…",
      options: [
        { id: "a", label: "Savoir où on peut se tromper et quoi vérifier" },
        { id: "b", label: "Éviter toute analyse" },
        { id: "c", label: "Confondre preuve et intuition" },
      ],
      correctOptionId: "a",
      explanation: "Chaque mode a des forces et des limites : c'est utile de les nommer.",
    },
  ],
};
