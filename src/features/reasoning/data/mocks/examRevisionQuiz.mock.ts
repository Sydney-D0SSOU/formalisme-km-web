import type { QuizQuestion } from "../../types";

/** Chapitre virtuel (base document : `revision/answer.md` — universel QCM, sans symboles à taper). */
export const REVISION_EXAM_CHAPTER_ID = "revision-pigier-examen";

/**
 * Questions 100 % QCM (choix unique). Les énoncés évitent les symboles logiques :
 * on parle de « si… alors », « pour tout », « il existe », etc.
 */
export const examRevisionQuizQuestions: QuizQuestion[] = [
  {
    id: "exr-q1",
    type: "single",
    prompt:
      "Un raisonnement est dit valide lorsque…",
    options: [
      { id: "a", label: "La conclusion découle obligatoirement des prémisses (aucune interprétation ne les rend toutes vraies sans rendre la conclusion vraie)." },
      { id: "b", label: "Les prémisses et la conclusion sont toutes factuellement vraies dans le monde réel." },
      { id: "c", label: "La conclusion est vraie, même quand les prémisses sont fausses." },
      { id: "d", label: "On utilise exclusivement des symboles mathématiques pour écrire." },
    ],
    correctOptionId: "a",
    explanation:
      "La validité porte sur le lien logique entre prémisses et conclusion, pas sur la vérité empirique des prémisses.",
  },
  {
    id: "exr-q2",
    type: "single",
    prompt: "Lequel correspond le mieux à un raisonnement déductif classique ?",
    options: [
      { id: "a", label: "On suppose le contraire de ce qu’on veut montrer et on obtient une contradiction." },
      { id: "b", label: "On part de lois ou de généralisations pour dériver un cas particulier." },
      { id: "c", label: "On vérifie une propriété pour n = 1 puis on la transmet de n à n + 1." },
      { id: "d", label: "On élargit une loi à partir d’exemples observés sans certitude absolue." },
    ],
    correctOptionId: "b",
    explanation: "Le déductif part souvent du général vers le particulier (ex. syllogisme).",
  },
  {
    id: "exr-q3",
    type: "single",
    prompt: "Parmi ces couples, lesquels correspondent bien à des intérêts de la modélisation du raisonnement ?",
    options: [
      { id: "a", label: "Multiplier les métaphores et éviter les définitions." },
      { id: "b", label: "Rigueur et précision d’un côté ; vérifiabilité ou test systématique de l’autre." },
      { id: "c", label: "Remplacer tout dialogue et toute négociation." },
      { id: "d", label: "Garantir que toute conclusion est vraie sans vérifier les prémisses." },
    ],
    correctOptionId: "b",
    explanation: "Modéliser clarifie (moins d’ambiguïté) et permet de tester la cohérence des enchaînements.",
  },
  {
    id: "exr-q4",
    type: "single",
    prompt: "Le formalisme (formalisation) s’appuie notamment sur…",
    options: [
      { id: "a", label: "Un alphabet de symboles, des règles de syntaxe et une sémantique (interprétation)." },
      { id: "b", label: "Uniquement l’intuition, sans règles explicites." },
      { id: "c", label: "Le nombre de pages d’un texte argumentatif." },
      { id: "d", label: "L’interdiction absolue du langage naturel." },
    ],
    correctOptionId: "a",
    explanation: "Alphabet, syntaxe et sémantique structurent le cadre formel.",
  },
  {
    id: "exr-q5",
    type: "single",
    prompt: "Une prémisse, c’est…",
    options: [
      { id: "a", label: "La proposition dont on part comme base pour en déduire une conclusion." },
      { id: "b", label: "Toujours la dernière phrase d’un texte." },
      { id: "c", label: "Synonyme exact de « conclusion »." },
      { id: "d", label: "Une phrase qu’on ne peut jamais remettre en question." },
    ],
    correctOptionId: "a",
    explanation: "Les prémisses sont les points de départ (explicités ou parfois implicites).",
  },
  {
    id: "exr-q6",
    type: "single",
    prompt:
      "Quelle formulation est la négation logique correcte (en français) de : « Toutes les voitures rapides sont rouges » ?",
    options: [
      { id: "a", label: "Il existe au moins une voiture rapide qui n’est pas rouge." },
      { id: "b", label: "Aucune voiture n’est rapide." },
      { id: "c", label: "Toutes les voitures rapides ne sont pas rouges (sens « aucune »)." },
      { id: "d", label: "Toutes les voitures sont rouges." },
    ],
    correctOptionId: "a",
    explanation: "Nier « pour tout… si rapide alors rouge » donne « il existe… rapide et non rouge ».",
  },
  {
    id: "exr-q7",
    type: "single",
    prompt:
      "La négation de « il existe un mouton qui bêle et qui a un côté noir » peut se dire notamment :",
    options: [
      { id: "a", label: "Aucun mouton bêlant n’a de côté noir." },
      { id: "b", label: "Il existe deux moutons noirs." },
      { id: "c", label: "Tous les moutons sont roux." },
      { id: "d", label: "Il existe un mouton qui ne bêle pas." },
    ],
    correctOptionId: "a",
    explanation: "Nier l’existence d’un objet vérifiant toutes les conjonctions revient à dire qu’aucun ne les vérifie toutes.",
  },
  {
    id: "exr-q8",
    type: "single",
    prompt:
      "En logique propositionnelle, nier « si A alors B » équivaut à…",
    options: [
      { id: "a", label: "« A est vrai et B est faux »." },
      { id: "b", label: "« A est faux et B est vrai »." },
      { id: "c", label: "« A est faux ou B est faux »." },
      { id: "d", label: "« A est vrai ou B est vrai »." },
    ],
    correctOptionId: "a",
    explanation: "Une implication n’est fausse que dans le cas antécédent vrai et conséquent faux.",
  },
  {
    id: "exr-q9",
    type: "single",
    prompt:
      "On considère : « Dans toutes les prisons, tout détenu déteste tout gardien ». La négation affirme l’existence…",
    options: [
      { id: "a", label: "D’une prison où un détenu ne déteste pas au moins un gardien (dans ce contexte)." },
      { id: "b", label: "D’exactement deux prisons sans gardiens." },
      { id: "c", label: "Que tous les détestent encore plus fortement." },
      { id: "d", label: "Que la phrase ne parlait d’aucune prison." },
    ],
    correctOptionId: "a",
    explanation: "On nie une succession de « pour tout » par des « il existe » jusqu’à obtenir une situation où l’implication échoue.",
  },
  {
    id: "exr-q10",
    type: "single",
    prompt: "« Aucun entier n’est supérieur à tous les autres » revient surtout à dire que…",
    options: [
      { id: "a", label: "Pour tout entier, il existe un autre entier au moins égal (on ne peut pas être strictement plus grand que tout le monde)." },
      { id: "b", label: "L’ensemble des entiers est fini." },
      { id: "c", label: "Il existe un entier plus grand que tous les autres." },
      { id: "d", label: "Tous les entiers sont égaux." },
    ],
    correctOptionId: "a",
    explanation: "C’est l’idée qu’aucun « maximum global » n’existe dans ℤ pour la relation d’ordre usuelle.",
  },
  {
    id: "exr-q11",
    type: "single",
    prompt:
      "« Entre deux réels distincts, il existe un rationnel » est une formulation typique de…",
    options: [
      { id: "a", label: "La densité des rationnels dans les réels." },
      { id: "b", label: "Le fait que tout réel soit rationnel." },
      { id: "c", label: "L’ensemble vide entre deux nombres." },
      { id: "d", label: "L’absence d’ordre sur les réels." },
    ],
    correctOptionId: "a",
    explanation: "C’est la propriété de densité de ℚ dans ℝ.",
  },
  {
    id: "exr-q12",
    type: "single",
    prompt: "Une preuve par l’absurde commence en général par…",
    options: [
      { id: "a", label: "Supposer la négation de ce qu’on veut établir, puis en tirer une contradiction." },
      { id: "b", label: "Énumérer tous les cas possibles sans hypothèse intermédiaire." },
      { id: "c", label: "Démontrer directement la conclusion sans utiliser les prémisses." },
      { id: "d", label: "Remplacer la conclusion par son contraire sans autre changement." },
    ],
    correctOptionId: "a",
    explanation: "On suppose le contraire et on montre que c’est impossible.",
  },
  {
    id: "exr-q13",
    type: "single",
    prompt:
      "Pour prouver « si A alors B », la contraposition consiste à prouver plutôt…",
    options: [
      { id: "a", label: "« si non B alors non A » (équivalent logique dans le calcul propositionnel classique)." },
      { id: "b", label: "« si B alors A » systématiquement." },
      { id: "c", label: "« A et B » en même temps." },
      { id: "d", label: "« non A ou non B » sans autre lien." },
    ],
    correctOptionId: "a",
    explanation: "A ⇒ B est équivalente à (¬B) ⇒ (¬A).",
  },
  {
    id: "exr-q14",
    type: "single",
    prompt:
      "« Tous les élèves sont charmants. Édouard est charmant. Donc Édouard est un élève. » Ce raisonnement est…",
    options: [
      { id: "a", label: "Invalide : on affirme le conséquent (Sophisme classique)." },
      { id: "b", label: "Valide par modus ponens." },
      { id: "c", label: "Valide parce que « charmant » implique toujours « élève »." },
      { id: "d", label: "Indécidable sans calculatrice." },
    ],
    correctOptionId: "a",
    explanation: "Connaître la vérité du conséquent ne permet pas d’inverser l’implication universelle.",
  },
  {
    id: "exr-q15",
    type: "single",
    prompt:
      "« Aucun élève n’est charmant. Édouard est un élève. Donc Édouard n’est pas charmant. » Ce raisonnement est…",
    options: [
      { id: "a", label: "Valide (structure de type modus ponens sur une implication universelle instanciée)." },
      { id: "b", label: "Invalide parce que l’ordre des phrases compte toujours en logique." },
      { id: "c", label: "Invalide : on ne peut pas conclure sur un individu nommé." },
      { id: "d", label: "Valide seulement si Édouard est aussi gardien." },
    ],
    correctOptionId: "a",
    explanation: "Si tout élève est non charmant et Édouard est élève, alors il est non charmant.",
  },
  {
    id: "exr-q16",
    type: "single",
    prompt:
      "Dans l’exercice des trois commerçants (rues 21, 23, 25), après résolution complète des contraintes, quelle affirmation est exacte ?",
    options: [
      { id: "a", label: "Le pharmacien habite au 23." },
      { id: "b", label: "Le pharmacien n’est pas français." },
      { id: "c", label: "Le pharmacien habite la maison verte." },
      { id: "d", label: "Le pharmacien est suisse." },
    ],
    correctOptionId: "a",
    explanation:
      "La solution unique donne pharmacien au 23, français, maison rouge ; seule l’affirmation 1 est vraie.",
  },
  {
    id: "exr-q17",
    type: "single",
    prompt:
      "Pour un entier n strictement supérieur à 1, on étudie : « si 4 ne divise pas n² − 1 alors n est pair ». La contraposée montre surtout que…",
    options: [
      { id: "a", label: "Si n est impair, alors 4 divise n² − 1." },
      { id: "b", label: "Si n est pair, alors 4 ne divise jamais n² − 1." },
      { id: "c", label: "n² − 1 est toujours impair." },
      { id: "d", label: "4 divise n si et seulement si n est pair." },
    ],
    correctOptionId: "a",
    explanation: "La contraposée de « non D ⇒ P » au sens « 4∤(n²−1) ⇒ n pair » est « n impair ⇒ 4|(n²−1) ».",
  },
  {
    id: "exr-q18",
    type: "single",
    prompt:
      "Une technique utile pour sommer des termes du type 1 sur k fois (k + 1) est de les réécrire en…",
    options: [
      { id: "a", label: "Différence 1 sur k moins 1 sur (k + 1) (somme télescopique)." },
      { id: "b", label: "Somme 1 sur k plus 1 sur (k + 1) sans simplification." },
      { id: "c", label: "Produit k fois (k + 1) uniquement." },
      { id: "d", label: "Valeur constante 1 pour tout k." },
    ],
    correctOptionId: "a",
    explanation: "1/(k(k+1)) = 1/k − 1/(k+1) : les termes se compensent dans une somme.",
  },
];
