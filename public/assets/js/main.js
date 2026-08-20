(() => {
  const toggle = document.querySelector('.mobile-toggle');
  const nav = document.querySelector('.nav-links');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? '✕' : '☰';
      document.body.classList.toggle('menu-open', open);
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      nav.classList.remove('open'); document.body.classList.remove('menu-open');
      toggle.setAttribute('aria-expanded','false'); toggle.textContent='☰';
    }));
  }
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

  const form = document.querySelector('[data-quote-form]');
  if (form) {
    form.addEventListener('submit', (e) => {
      const endpoint = form.getAttribute('action') || '';
      if (!endpoint || endpoint.includes('VOTRE-ENDPOINT')) {
        e.preventDefault();
        const data = new FormData(form);
        const subject = encodeURIComponent('Demande de devis ParaSteel — ' + (data.get('type_projet') || 'Nouveau projet'));
        const body = encodeURIComponent(
          `Nom / société : ${data.get('nom') || ''}\nTéléphone : ${data.get('telephone') || ''}\nEmail : ${data.get('email') || ''}\nCommune : ${data.get('commune') || ''}\nProfil : ${data.get('profil') || ''}\nType de projet : ${data.get('type_projet') || ''}\nDimensions : ${data.get('dimensions') || ''}\nDélai : ${data.get('delai') || ''}\nBudget indicatif : ${data.get('budget') || ''}\nContact préféré : ${data.get('contact_pref') || ''}\n\nDescription :\n${data.get('message') || ''}\n\nPhotos/plans : à joindre à cet e-mail si nécessaire.`
        );
        window.location.href = `mailto:parasteel62@gmail.com?subject=${subject}&body=${body}`;
      }
    });
  }

  // Animations discrètes au défilement — désactivées si l’utilisateur préfère réduire les mouvements.
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const revealTargets = document.querySelectorAll('.section-head, .service-card, .project, .image-frame, .craft-copy, .card, .gallery figure, .premium-cta');
    revealTargets.forEach(el => el.classList.add('reveal'));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealTargets.forEach(el => observer.observe(el));
  }

})();
