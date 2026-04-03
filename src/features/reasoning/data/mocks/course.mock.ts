import type { CourseModule } from "../../types";

export const courseModulesMock: CourseModule[] = [
  {
    id: "propositions",
    title: "Propositions et ambiguïté du langage naturel",
    summary:
      "Une phrase peut sembler claire et pourtant cacher plusieurs sens possibles. Le formalisme impose d'abord de figer des énoncés que l'on peut qualifier de vrai ou de faux.",
    sections: [
      {
        id: "def",
        title: "Qu'est-ce qu'une proposition ?",
        paragraphs: [
          "En logique élémentaire, une proposition est un énoncé déclaratif auquel on peut attribuer une valeur de vérité : vrai (V) ou faux (F), dans un contexte donné.",
          "Exemples : « Il pleut à Cotonou aujourd'hui » ou « Ce serveur répond en moins de 200 ms » — on peut, en principe, les vérifier.",
          "Contre-exemples : « Ouvre la fenêtre » (ordre) ou « Pourquoi ? » (question) — pas des candidats propres au vrai/faux.",
        ],
        takeaway:
          "Objectif : sortir du flou des conversations pour raisonner sur des énoncés vérifiables.",
      },
      {
        id: "life",
        title: "Pourquoi cela compte au-delà des maths",
        paragraphs: [
          "Dans une enquête, une décision judiciaire ou une analyse d'information, on manipule des affirmations : témoin, rapport, accusation, hypothèse.",
          "Le risque, c'est la polysémie : deux personnes croient être d'accord alors qu'elles parlent de choses différentes.",
          "Formaliser, ce n'est pas « rendre froid » : c'est clarifier ce dont on parle avant de déduire.",
        ],
      },
    ],
  },
  {
    id: "connecteurs",
    title: "Connecteurs logiques de base",
    summary:
      "Et, ou, non : trois façons simples de combiner ou modifier des propositions avec des règles de calcul stables.",
    sections: [
      {
        id: "neg",
        title: "La négation (¬ ou « non »)",
        paragraphs: [
          "Si p est une proposition, ¬p est vrai exactement quand p est faux.",
          "Attention : « non » en français est parfois ambigu. En formalisme, on le remplace par une proposition nette : p = « J'ai vu quelqu'un ».",
        ],
      },
      {
        id: "and-or",
        title: "Conjonction (∧) et disjonction (∨)",
        paragraphs: [
          "p ∧ q est vrai seulement si les deux le sont (souvent notre « et » logique).",
          "p ∨ q est vrai si au moins une des deux est vraie (disjonction inclusive).",
          "Ces définitions évitent les débats de table : on calcule plutôt qu'on « interprète à l'oreille ».",
        ],
        takeaway:
          "Connecteurs = fonctions de vérité : entrées V/F, sortie V/F, sans zone grise.",
      },
    ],
  },
  {
    id: "implication",
    title: "Implication et piège du « donc »",
    summary:
      "« Si p alors q » n'affirme pas p ; elle affirme un lien conditionnel entre p et q.",
    sections: [
      {
        id: "truth",
        title: "Table de vérité (rappel)",
        paragraphs: [
          "On note p → q. Elle est fausse uniquement lorsque p est vrai et q est faux.",
          "Si p est faux, p → q est vrai (conditionnelle matérielle) : convention qui rend la déduction cohérente.",
        ],
      },
      {
        id: "usage",
        title: "Usage en analyse",
        paragraphs: [
          "En SI : « Si le service d'auth est indisponible, alors aucune session ne peut être créée ».",
          "En gestion de crise : poser p et q explicitement évite de confondre cause, corrélation et conséquence logique.",
        ],
        takeaway:
          "p → q n'est pas « p est vrai » — c'est une règle : dans le monde où p est vrai, q doit l'être aussi.",
      },
    ],
  },
];
