/* Démo plombier · Vitrine & Co */
{
  // Ombre sous la barre de navigation après défilement
  const nav = document.getElementById("nav");
  const majNav = () => nav.classList.toggle("ombre", window.scrollY > 20);
  window.addEventListener("scroll", majNav, { passive: true });
  majNav();

  // Apparition douce des blocs au scroll
  const blocs = document.querySelectorAll(".carte, .avis, .devis-boite, .contact > div");
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver((entrees) => {
      entrees.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("visible"); obs.unobserve(en.target); } });
    }, { threshold: 0.15 });
    blocs.forEach((b) => { b.classList.add("revele"); obs.observe(b); });
  }

  // Formulaire de devis en 3 étapes
  const form = document.getElementById("form-devis");
  const etapes = [...form.querySelectorAll(".etape")];
  const barre = document.getElementById("barre");
  const erreur = document.getElementById("erreur");
  let i = 0;
  const afficher = (n) => {
    etapes.forEach((e, k) => e.classList.toggle("active", k === n));
    barre.style.width = `${Math.min(100, ((n + 1) / (etapes.length - 1)) * 100)}%`;
    erreur.textContent = "";
    i = n;
  };
  const etapeValide = () => {
    const radios = etapes[i].querySelectorAll("input[type=radio]");
    if (radios.length && ![...radios].some((r) => r.checked)) { erreur.textContent = "Choisissez une option pour continuer."; return false; }
    const champs = [...etapes[i].querySelectorAll("input[type=text], input[type=tel]")];
    const vide = champs.find((c) => !c.value.trim());
    if (vide) { erreur.textContent = "Merci de remplir tous les champs."; vide.focus(); return false; }
    return true;
  };
  form.addEventListener("click", (ev) => {
    if (ev.target.closest(".suivant") && etapeValide()) afficher(i + 1);
    if (ev.target.closest(".precedent")) afficher(i - 1);
  });
  form.addEventListener("submit", (ev) => {
    ev.preventDefault(); // Aperçu : aucune donnée n'est envoyée
    if (etapeValide()) { afficher(etapes.length - 1); barre.style.width = "100%"; }
  });
}
