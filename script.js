// Interactive choice preview, smooth scrolling, CTA binding, and sound toggle

(function() {
  const outcome = document.getElementById('choiceOutcome');
  const buttons = document.querySelectorAll('.btn-choice');
  const launchBtn = document.getElementById('launchGame');
  const soundToggle = document.getElementById('soundToggle');

  // Lightweight button hover/click animation via class toggles
  function pulse(el) {
    el.style.transform = 'translateY(-1px)';
    setTimeout(() => { el.style.transform = ''; }, 120);
  }

  buttons.forEach(btn => {
    btn.addEventListener('mouseenter', () => {
      btn.style.boxShadow = '0 8px 22px rgba(179,136,255,0.25)';
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.boxShadow = '';
    });
    btn.addEventListener('click', () => {
      pulse(btn);
      const choice = btn.getAttribute('data-choice');
      const text = choice === 'left'
        ? 'You tread softly through glowing moss. A hidden grove welcomes you.'
        : 'You follow the wind-swept trail. Distant ruins echo with secrets.';
      outcome.textContent = text;
    });
  });

  // Smooth-scroll for in-page anchors (fallback for browsers without CSS smooth)
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href');
      if (id && id.length > 1) {
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  // CTA launch behavior (placeholder)
  if (launchBtn) {
    launchBtn.addEventListener('click', (e) => {
      e.preventDefault();
      outcome.textContent = 'Launching... (In this demo, the Python game launches separately)';
      pulse(launchBtn);
    });
  }

  // Background ambience toggle
  let audio;
  if (soundToggle) {
    soundToggle.addEventListener('click', async () => {
      const pressed = soundToggle.getAttribute('aria-pressed') === 'true';
      if (!pressed) {
        try {
          if (!audio) {
            // 1-second very soft synthetic tone (base64-embedded) as a lightweight ambience
            audio = new Audio('data:audio/mp3;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAACAAACAAACAAACAAAAP///8AAABJTkZPAAAAAAABAAAATWFkZQAAAAAA/////wAAAENvbXByAAAAAAAAPwAAAFNvdW5kR2VuAAAAAAAAPwAAAAAAAABkYXRhAAAAAAA//8AAP//AAD//wAA//8AAP//AAD//wAA');
            audio.loop = true;
            audio.volume = 0.25;
          }
          await audio.play();
          soundToggle.setAttribute('aria-pressed', 'true');
          soundToggle.textContent = 'Sound: On';
        } catch (err) {
          console.warn('Autoplay blocked or audio error', err);
        }
      } else {
        if (audio) { audio.pause(); }
        soundToggle.setAttribute('aria-pressed', 'false');
        soundToggle.textContent = 'Sound: Off';
      }
    });
  }
})();


