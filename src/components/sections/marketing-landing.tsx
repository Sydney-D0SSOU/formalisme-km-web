"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const PROVERBS = [
  {
    text: "La langue qui fourche fait plus de mal que le pied qui trébuche.",
    origin: "Proverbe africain",
    hint: "— d'où l'intérêt de formaliser avant de parler",
  },
  {
    text: "Ce n'est pas parce que le crocodile a les yeux fermés qu'il dort.",
    origin: "Proverbe ivoirien",
    hint: "— ne confonds jamais apparence et vérité logique",
  },
  {
    text: "Le mensonge donne des fleurs mais jamais de fruits.",
    origin: "Proverbe africain",
    hint: "— une prémisse fausse peut « fonctionner » un temps, pas éternellement",
  },
  {
    text: "Quand tu ne sais pas où tu vas, regarde d'où tu viens.",
    origin: "Proverbe sénégalais",
    hint: "— revenir aux prémisses, c'est la base du raisonnement",
  },
  {
    text: "Le singe ne voit pas la bosse qu'il a sur le front.",
    origin: "Proverbe congolais",
    hint: "— le quiz est là pour ça : trouver tes propres erreurs logiques",
  },
  {
    text: "Tant que les lions n'auront pas leurs propres historiens, les histoires de chasse glorifieront toujours le chasseur.",
    origin: "Proverbe igbo",
    hint: "— formalise ton propre raisonnement, sinon quelqu'un le fera pour toi",
  },
];

const FAQ_ITEMS = [
  { q: "Je ne suis pas « fort en maths », c'est pour moi ?", a: "Oui ! Le parcours est progressif : on part du langage naturel pour aller vers la rigueur, sans pré-requis lourd." },
  { q: "Tout est gratuit ?", a: "100 %. Cours, quiz et score sont accessibles sans inscription." },
  { q: "Le score est-il sauvegardé ?", a: "Oui, localement dans ton navigateur (localStorage). Rien ne part sur un serveur." },
  { q: "D'où viennent les chapitres ?", a: "Depuis les PDF et fichiers markdown du dossier cours/ du projet, triés par numéro de chapitre." },
  { q: "Pourquoi des proverbes africains ?", a: "Parce que la sagesse populaire est la première forme de raisonnement structuré — et parce que ça fait du bien de sourire en révisant." },
  { q: "À quoi ça sert hors des cours ?", a: "À mieux argumenter, décider et structurer ta pensée dans n'importe quel domaine." },
];

export function MarketingLanding() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    const root = document.querySelector(".marketing-root");
    if (!root) return;
    root.classList.add("ml-animate");
    const reveals = root.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
        });
      },
      { threshold: 0.15 },
    );
    reveals.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="marketing-root">
      {/* NAVBAR */}
      <header className="ml-navbar">
        <div className="ml-container ml-nav-wrap">
          <Link className="ml-logo" href="/">
            Logik<span>Amber</span>
          </Link>
          <ul className="ml-nav-links">
            <li><a href="#methode">Méthode</a></li>
            <li><a href="#resultats">Résultats</a></li>
            <li><a href="#acces">Accès</a></li>
            <li><a href="#temoignages">Témoignages</a></li>
          </ul>
          <Link href="/cours" className="ml-btn ml-btn-amber">Voir les cours</Link>
        </div>
      </header>

      {/* HERO */}
      <section id="hero" className="ml-hero ml-section">
        <div className="ml-container ml-hero-content reveal">
          <h1>
            Apprends à raisonner <em>clairement</em>,{" "}
            un chapitre à la fois.
          </h1>
          <p className="ml-sub">
            Cours structurés, quiz auto-corrigés et score gratuit — une plateforme légère pour
            progresser sans pression, à ton rythme.
          </p>
          <div className="ml-hero-ctas">
            <Link href="/cours" className="ml-btn ml-btn-amber">Accéder aux cours</Link>
            <Link href="/quiz" className="ml-btn ml-btn-outline">Faire le quiz gratuit</Link>
          </div>
          <div className="ml-proverb">
            « {PROVERBS[0].text} »
            <cite>{PROVERBS[0].origin} {PROVERBS[0].hint}</cite>
          </div>
        </div>
      </section>

      {/* PROVERB BREAK 1 */}
      <div className="ml-proverb-break reveal">
        « {PROVERBS[1].text} »
        <cite>{PROVERBS[1].origin} {PROVERBS[1].hint}</cite>
      </div>

      {/* PROBLEM */}
      <section className="ml-section">
        <div className="ml-container reveal">
          <h2 style={{ fontSize: "clamp(1.8rem, 5vw, 2.8rem)", marginBottom: 10 }}>
            On lit beaucoup. On structure peu.
          </h2>
          <p style={{ color: "var(--ml-muted)", maxWidth: 680, marginBottom: 28 }}>
            L'appli aide à transformer la lecture passive en raisonnement clair, vérifiable et réutilisable.
          </p>
          <div className="ml-grid-3">
            <article className="ml-card">
              <div className="ml-card-icon">?!</div>
              <h3>Moins de confusion</h3>
              <p>Tu sépares faits, hypothèses et conclusions — comme un pro.</p>
            </article>
            <article className="ml-card">
              <div className="ml-card-icon">&#8658;</div>
              <h3>Plus de rigueur</h3>
              <p>Tu relies tes idées avec une logique explicite, pas juste un « donc » lancé au hasard.</p>
            </article>
            <article className="ml-card">
              <div className="ml-card-icon">&#10003;</div>
              <h3>Plus de confiance</h3>
              <p>Tu peux expliquer ton raisonnement étape par étape sans rougir.</p>
            </article>
          </div>
        </div>
      </section>

      {/* PROVERB BREAK 2 */}
      <div className="ml-proverb-break reveal">
        « {PROVERBS[2].text} »
        <cite>{PROVERBS[2].origin} {PROVERBS[2].hint}</cite>
      </div>

      {/* METHOD */}
      <section id="methode" className="ml-section ml-section-tinted">
        <div className="ml-container reveal">
          <h2 style={{ fontSize: "clamp(1.8rem, 5vw, 2.8rem)", marginBottom: 22 }}>
            La méthode en 4 étapes
          </h2>
          <div className="ml-timeline">
            {[
              { n: "01", t: "Lire", d: "Identifier concepts et définitions dans les PDF." },
              { n: "02", t: "Formaliser", d: "Transformer les idées en propositions nettes." },
              { n: "03", t: "Tester", d: "Valider tes acquis via le quiz auto-corrigé." },
              { n: "04", t: "Consolider", d: "Ton score progresse, chapitre par chapitre." },
            ].map((s) => (
              <article key={s.n} className="ml-step">
                <div className="ml-step-number">{s.n}</div>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </article>
            ))}
          </div>
          <div className="ml-proverb" style={{ marginTop: 28 }}>
            « {PROVERBS[3].text} »
            <cite>{PROVERBS[3].origin} {PROVERBS[3].hint}</cite>
          </div>
        </div>
      </section>

      {/* RESULTS */}
      <section id="resultats" className="ml-section">
        <div className="ml-container reveal">
          <h2 style={{ fontSize: "clamp(1.8rem, 5vw, 2.8rem)", marginBottom: 20 }}>
            Résultats sur la pratique
          </h2>
          <div className="ml-stats-grid">
            <div className="ml-stat"><div className="ml-n">92 %</div><div className="ml-l">compréhension des corrections</div></div>
            <div className="ml-stat"><div className="ml-n">18</div><div className="ml-l">questions QCM type examen</div></div>
            <div className="ml-stat"><div className="ml-n">100 %</div><div className="ml-l">accès gratuit au quiz</div></div>
            <div className="ml-stat"><div className="ml-n">Local</div><div className="ml-l">score sauvé dans ton navigateur</div></div>
          </div>
        </div>
      </section>

      {/* PROVERB BREAK 3 */}
      <div className="ml-proverb-break reveal">
        « {PROVERBS[4].text} »
        <cite>{PROVERBS[4].origin} {PROVERBS[4].hint}</cite>
      </div>

      {/* TESTIMONIALS */}
      <section id="temoignages" className="ml-section ml-section-tinted">
        <div className="ml-container reveal">
          <h2 style={{ fontSize: "clamp(1.8rem, 5vw, 2.8rem)", marginBottom: 20 }}>
            Ils ont changé leur façon de réviser
          </h2>
          <div className="ml-testi-grid">
            {[
              { ini: "AD", text: "Je comprends enfin mes erreurs grâce aux corrections détaillées — et les proverbes m'ont bien fait rire.", name: "Aïcha D.", role: "M1 Data & IA" },
              { ini: "KM", text: "Les chapitres sont plus faciles à retenir quand ils sont bien structurés. En vrai ça change la donne.", name: "Kevin M.", role: "Étudiant" },
              { ini: "SL", text: "Le score local me motive à refaire le quiz sans pression. J'adore le côté « à mon rythme ».", name: "Sara L.", role: "Analyste junior" },
            ].map((t) => (
              <article key={t.ini} className="ml-testi">
                <div className="ml-quote" aria-hidden>&ldquo;</div>
                <div className="ml-avatar">{t.ini}</div>
                <p>{t.text}</p>
                <strong style={{ display: "block", marginTop: 12 }}>{t.name}</strong>
                <small style={{ color: "var(--ml-muted)" }}>{t.role}</small>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ACCESS */}
      <section id="acces" className="ml-section ml-section-warm">
        <div className="ml-container reveal">
          <h2 style={{ fontSize: "clamp(1.8rem, 5vw, 2.8rem)", marginBottom: 20 }}>
            Accès 100 % gratuit
          </h2>
          <div className="ml-pricing-grid">
            <article className="ml-plan">
              <h3>Cours</h3>
              <p className="ml-price">Gratuit</p>
              <p style={{ color: "var(--ml-muted)", margin: "8px 0 14px" }}>Lecture des chapitres PDF dans le dossier cours/ du projet.</p>
              <Link href="/cours" className="ml-btn ml-btn-amber" style={{ width: "100%" }}>Ouvrir les cours</Link>
            </article>
            <article className="ml-plan ml-pro">
              <span className="ml-badge-pop">Inclus</span>
              <h3>Quiz + Score</h3>
              <p className="ml-price">Gratuit</p>
              <p style={{ color: "var(--ml-muted)", margin: "8px 0 14px" }}>Correction immédiate + score sauvé localement par chapitre.</p>
              <Link href="/quiz" className="ml-btn ml-btn-final" style={{ width: "100%" }}>Lancer le quiz</Link>
            </article>
            <article className="ml-plan">
              <h3>Objectif</h3>
              <p className="ml-price">Clarté</p>
              <p style={{ color: "var(--ml-muted)", margin: "8px 0 14px" }}>Pratiquer une logique rigoureuse, sans ambiguïté.</p>
              <Link href="/cours" className="ml-btn ml-btn-amber" style={{ width: "100%" }}>Commencer</Link>
            </article>
          </div>
        </div>
      </section>

      {/* PROVERB BREAK 4 */}
      <div className="ml-proverb-break reveal">
        « {PROVERBS[5].text} »
        <cite>{PROVERBS[5].origin} {PROVERBS[5].hint}</cite>
      </div>

      {/* FAQ */}
      <section className="ml-section">
        <div className="ml-container reveal">
          <h2 style={{ fontSize: "clamp(1.8rem, 5vw, 2.8rem)", marginBottom: 18, textAlign: "center" }}>
            FAQ
          </h2>
          <div className="ml-faq">
            {FAQ_ITEMS.map((item, i) => (
              <div key={item.q} className={`ml-faq-item ${openFaq === i ? "ml-open" : ""}`}>
                <button
                  type="button"
                  className="ml-faq-q"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  aria-expanded={openFaq === i}
                >
                  {item.q} <span>{openFaq === i ? "−" : "+"}</span>
                </button>
                <div className="ml-faq-a">{item.a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="ml-section ml-closing">
        <div className="ml-container reveal">
          <h2>Une base de connaissance claire, un quiz gratuit, un score suivi.</h2>
          <p className="ml-sub-close">
            Comme dit le proverbe : « Celui qui a été mordu par un serpent a peur d'une simple corde. »
            — mieux vaut vérifier ses prémisses que craindre la conclusion.
          </p>
          <Link href="/cours" className="ml-btn-final">Commencer à apprendre</Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="ml-footer">
        <div className="ml-container">
          <div className="ml-foot-links">
            <a href="#">Mentions légales</a>
            <a href="#">Politique de confidentialité</a>
            <a href="#">CGU</a>
          </div>
          <small>© 2026 LogikAmber — Université PIGIER · Tous droits réservés.</small>
        </div>
      </footer>
    </div>
  );
}
