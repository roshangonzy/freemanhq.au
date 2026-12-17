(function () {
  // 1. Sticky Header & Mobile Drawer
  const nav = document.getElementById('nav');
  const burger = document.getElementById('burger');
  const menu = document.getElementById('mobileMenu');

  if (nav && !nav.classList.contains('nav--solid')) {
    const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  if (burger && menu) {
    const toggle = (open) => {
      menu.classList.toggle('open', open);
      burger.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      document.body.style.overflow = open ? 'hidden' : '';
    };

    burger.addEventListener('click', () => toggle(!menu.classList.contains('open')));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.classList.contains('open')) toggle(false);
    });

    menu.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', (event) => {
        const href = a.getAttribute('href') || '';
        if (href.startsWith('#')) {
          const target = document.querySelector(href);
          if (target) {
            event.preventDefault();
            toggle(false);
            requestAnimationFrame(() => {
              const navHeight = nav ? nav.getBoundingClientRect().height : 72;
              const y = target.getBoundingClientRect().top + window.scrollY - navHeight - 8;
              window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
              if (history.replaceState) history.replaceState(null, '', href);
            });
            return;
          }
        }
        toggle(false);
      });
    });
  }

  // 2. Helper to pre-fill the consultation / enquiry form
  const form = document.getElementById('enquiry-form');
  const interestField = document.getElementById('event-type');
  const goalField = document.getElementById('audience');

  function prefillForm(interest, goal) {
    if (interest && interestField) {
      const opts = Array.from(interestField.options);
      const match = opts.find((o) => o.value.toLowerCase() === interest.toLowerCase() || o.text.toLowerCase() === interest.toLowerCase());
      if (match) interestField.value = match.value || match.text;
    }
    if (goal && goalField) {
      goalField.value = goal;
    }
  }

  // Support URL query params on contact.html (?interest=...&goal=...)
  if (form) {
    const params = new URLSearchParams(window.location.search);
    if (params.has('interest') || params.has('goal')) {
      prefillForm(params.get('interest') || '', params.get('goal') || '');
    }
  }

  // Support [data-prefill-goal] / [data-prefill-interest] buttons on index.html
  document.querySelectorAll('[data-prefill-goal], [data-prefill-interest]').forEach((trigger) => {
    trigger.addEventListener('click', (event) => {
      const targetHref = trigger.getAttribute('href') || '';
      if (targetHref.startsWith('#') && form) {
        prefillForm(
          trigger.getAttribute('data-prefill-interest') || 'Free 20-minute introductory phone call',
          trigger.getAttribute('data-prefill-goal') || ''
        );
        const section = document.querySelector(targetHref);
        if (section) {
          event.preventDefault();
          const navHeight = nav ? nav.getBoundingClientRect().height : 72;
          const y = section.getBoundingClientRect().top + window.scrollY - navHeight - 8;
          window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
          setTimeout(() => {
            const nameInput = document.getElementById('name');
            if (nameInput) nameInput.focus({ preventScroll: true });
          }, 420);
        }
      }
    });
  });

  // 3. Enquiry form submission via send-enquiry.php (with mailto fallback)
  if (form) {
    form.addEventListener('submit', async function (event) {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const submitBtn = document.getElementById('enquiry-submit');
      const statusEl = document.getElementById('form-success');
      const data = new FormData(form);
      const originalLabel = submitBtn ? submitBtn.textContent : 'Send an enquiry';

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending…';
      }
      if (statusEl) {
        statusEl.style.display = 'none';
        statusEl.classList.remove('is-error');
      }

      try {
        const res = await fetch(form.action, {
          method: 'POST',
          body: data,
          headers: { 'Accept': 'application/json' }
        });
        const json = await res.json().catch(() => null);

        if (res.ok && json && json.ok) {
          if (statusEl) {
            statusEl.textContent = json.message || 'Thank you — your request has been sent to Brian. He will be in touch shortly.';
            statusEl.style.display = 'block';
          }
          form.reset();
        } else {
          throw new Error((json && json.error) || 'Could not send enquiry automatically.');
        }
      } catch (err) {
        const subject = 'Brian Freeman enquiry — ' + (data.get('event_type') || '');
        const body = [
          `Name: ${data.get('name')}`,
          `Email: ${data.get('email')}`,
          `Phone / WhatsApp: ${data.get('phone') || 'Not supplied'}`,
          `Country & Time Zone: ${data.get('timezone') || 'Not supplied'}`,
          `Preferred Call Window: ${data.get('call_window') || 'Not supplied'}`,
          `Organisation: ${data.get('organisation') || 'Not supplied'}`,
          `Interested in: ${data.get('event_type')}`,
          `Adventure Goal / Event: ${data.get('audience') || 'Not supplied'}`,
          `Additional details: ${data.get('details') || 'None'}`
        ].join('\n');
        const mailtoUrl =
          'mailto:brian@freemanhq.au?cc=' +
          encodeURIComponent('roshan.gonzy@gmail.com') +
          '&subject=' +
          encodeURIComponent(subject) +
          '&body=' +
          encodeURIComponent(body);

        if (statusEl) {
          statusEl.classList.add('is-error');
          statusEl.innerHTML =
            'We couldn’t send your request automatically right now. <a href="' +
            mailtoUrl +
            '">Click here to open your email app</a> with your message pre-filled.';
          statusEl.style.display = 'block';
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalLabel;
        }
      }
    });
  }
})();
