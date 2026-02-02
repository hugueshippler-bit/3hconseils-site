(function(){
  const KEY = "quiz_done_3h";
  const OVERLAY_ID = "quizOverlay";

  function hasDoneQuiz(){
    return localStorage.getItem(KEY) === "true";
  }
  function setDoneQuiz(){
    localStorage.setItem(KEY, "true");
  }

  // Affiche le quiz en overlay si présent sur la page
  function showOverlay(){
    const el = document.getElementById(OVERLAY_ID);
    if(!el) return;
    el.style.display = "flex";
  }
  function hideOverlay(){
    const el = document.getElementById(OVERLAY_ID);
    if(!el) return;
    el.style.display = "none";
  }

  // Déclenchement automatique 1ère visite (uniquement sur index.html)
  document.addEventListener("DOMContentLoaded", () => {
    const isHome = document.body.dataset.page === "home";
    const overlayExists = !!document.getElementById(OVERLAY_ID);

    // Boutons "refaire le quiz"
    document.querySelectorAll("[data-quiz-open]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        showOverlay();
      });
    });

    // Bouton fermer
    const closeBtn = document.querySelector("[data-quiz-close]");
    if(closeBtn){
      closeBtn.addEventListener("click", (e) => {
        e.preventDefault();
        hideOverlay();
      });
    }

    // Si on est sur la home, overlay présent, et pas déjà fait → auto
    if(isHome && overlayExists && !hasDoneQuiz()){
      showOverlay();
    }
  });

  // Quiz "page dédiée" (quiz.html): redirection simple
  // On stocke "fait" quand on clique sur "Voir ma recommandation"
  window.ThreeHQuiz = {
    setDoneQuiz,
    hideOverlay
  };
})();
