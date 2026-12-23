/* ==========================================================================
   Nivara — AI-Powered Real Estate Ecosystem Interactive Layer
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 0. Rich Demo Property Catalog */
  const PROPERTIES = {
    'courtyard-pavilion': {
      title: 'Courtyard Pavilion',
      location: 'South Hills · Verified AI Pick',
      price: '$1,299,900',
      cashback: '+$9,749 back',
      match: '99% AI Match',
      img: './assets/courtyard-suite.jpg',
      desc: 'Sun-drenched architectural suite opening directly onto a private mossy stone garden. Floor-to-ceiling glass sliders, warm plaster walls, and turnkey energy efficiency.',
      specs: [
        { label: 'Bed / Bath', value: '3 BD · 3 BA' },
        { label: 'Interior', value: '2,031 sqft' },
        { label: 'Est. Monthly', value: '$6,420/mo' }
      ]
    },
    'ridge-villa': {
      title: 'Ridge Reflecting Villa',
      location: 'West Ridge Estates · Flagship',
      price: '$1,840,000',
      cashback: '+$13,800 back',
      match: '98% AI Match',
      img: './assets/ridge-house.jpg',
      desc: 'Modern cantilevered residence framed by serene reflecting pools, travertine stepping stones, and expansive evening-lit living galleries designed for indoor-outdoor living.',
      specs: [
        { label: 'Bed / Bath', value: '4 BD · 4.5 BA' },
        { label: 'Interior', value: '3,420 sqft' },
        { label: 'Est. Monthly', value: '$9,090/mo' }
      ]
    },
    'sky-penthouse': {
      title: 'Skyline Glass Penthouse',
      location: 'Central Tower · Panoramic',
      price: '$689,000',
      cashback: '+$5,168 back',
      match: '97% AI Match',
      img: './assets/sky-villa.jpg',
      desc: 'Double-height corner penthouse with wraparound twilight city vistas, sculpted hearth fireplace, and private outdoor sky terrace ready for effortless entertaining.',
      specs: [
        { label: 'Bed / Bath', value: '2 BD · 2.5 BA' },
        { label: 'Interior', value: '1,680 sqft' },
        { label: 'Est. Monthly', value: '$3,410/mo' }
      ]
    },
    'walnut-atelier': {
      title: 'Walnut Atelier Residence',
      location: 'North Garden District',
      price: '$512,000',
      cashback: '+$3,840 back',
      match: '96% AI Match',
      img: './assets/interior-dining.jpg',
      desc: 'Warm contemporary kitchen-dining residence showcasing fluted walnut cabinetry, honed black marble island, brass linear pendant, and full-height steel-framed garden views.',
      specs: [
        { label: 'Bed / Bath', value: '3 BD · 2 BA' },
        { label: 'Interior', value: '1,540 sqft' },
        { label: 'Est. Monthly', value: '$2,530/mo' }
      ]
    },
    'oakridge-loft': {
      title: 'Oakridge Quiet Loft',
      location: 'Midtown Arts Quarter',
      price: '$427,000',
      cashback: '+$3,203 back',
      match: '95% AI Match',
      img: './assets/interior-living.jpg',
      desc: 'Minimalist acoustic-panelled loft blending fluted oak walls, travertine surfaces, and soft north light — positioned five minutes from transit, cafes, and green trails.',
      specs: [
        { label: 'Bed / Bath', value: '2 BD · 2 BA' },
        { label: 'Interior', value: '1,210 sqft' },
        { label: 'Est. Monthly', value: '$2,110/mo' }
      ]
    },
    'solis-terrace': {
      title: 'Solis Garden Residence',
      location: 'Creek Bend Terrace',
      price: '$580,750',
      cashback: '+$4,356 back',
      match: '94% AI Match',
      img: './assets/hero-villa.jpg',
      desc: 'Architectural terrace home with generous cantilevered shade decks, smart solar pre-wiring, and tranquil courtyard privacy with fast closing title verification.',
      specs: [
        { label: 'Bed / Bath', value: '3 BD · 2.5 BA' },
        { label: 'Interior', value: '1,825 sqft' },
        { label: 'Est. Monthly', value: '$2,870/mo' }
      ]
    },
    'cedar-studio': {
      title: 'Cedar Light Studio',
      location: 'East Parkview',
      price: '$385,000',
      cashback: '+$2,888 back',
      match: '93% AI Match',
      img: './assets/interior-living.jpg',
      desc: 'Clean open-plan studio residence crafted for first-time buyers seeking design-forward calm, low HOA dues, and instant Nivara pre-approval savings.',
      specs: [
        { label: 'Bed / Bath', value: '1 BD · 1.5 BA' },
        { label: 'Interior', value: '980 sqft' },
        { label: 'Est. Monthly', value: '$1,910/mo' }
      ]
    },
    'parkside-flat': {
      title: 'Parkside Corner Flat',
      location: 'Meadow Commons',
      price: '$312,500',
      cashback: '+$2,344 back',
      match: '92% AI Match',
      img: './assets/courtyard-suite.jpg',
      desc: 'Bright corner garden flat overlooking mature trees with dedicated workspace alcove and zero hidden closing fees through Nivara Title.',
      specs: [
        { label: 'Bed / Bath', value: '2 BD · 1 BA' },
        { label: 'Interior', value: '1,060 sqft' },
        { label: 'Est. Monthly', value: '$1,545/mo' }
      ]
    }
  };

  /* Toast Notification Helper */
  const toastEl = document.getElementById('toast');
  const toastText = document.getElementById('toastText');
  let toastTimer = null;
  const showToast = (msg) => {
    if (!toastEl || !toastText) return;
    toastText.textContent = msg;
    toastEl.classList.add('is-open');
    toastEl.setAttribute('aria-hidden', 'false');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove('is-open');
      toastEl.setAttribute('aria-hidden', 'true');
    }, 2600);
  };

  /* 1. Saved / Favorites Persistence + Shortlist Drawer */
  const FAV_KEY = 'nivara_saved_props';
  const drawerSaved = document.getElementById('drawerSaved');
  const drawerSavedList = document.getElementById('drawerSavedList');
  const savedCountEl = document.getElementById('savedCount');
  const loadFavs = () => {
    try {
      return new Set(JSON.parse(localStorage.getItem(FAV_KEY) || '[]'));
    } catch {
      return new Set();
    }
  };
  const savedFavs = loadFavs();
  const persistFavs = () => {
    try {
      localStorage.setItem(FAV_KEY, JSON.stringify([...savedFavs]));
    } catch {}
  };
  const renderShortlist = () => {
    if (!drawerSaved || !drawerSavedList || !savedCountEl) return;
    const ids = [...savedFavs].filter((id) => PROPERTIES[id]);
    savedCountEl.textContent = String(ids.length);
    drawerSaved.hidden = ids.length === 0;
    drawerSavedList.innerHTML = ids
      .map((id) => {
        const p = PROPERTIES[id];
        return `<button type="button" class="saved-mini-item" data-shortlist-open="${id}">
          <img src="${p.img}" alt="${p.title}" />
          <div><strong>${p.title}</strong><span>${p.price} · ${p.cashback}</span></div>
        </button>`;
      })
      .join('');
  };
  const syncHeartButtons = () => {
    document.querySelectorAll('[data-fav-id]').forEach((btn) => {
      const id = btn.dataset.favId;
      btn.classList.toggle('is-saved', savedFavs.has(id));
    });
    if (propFavBtn && activePropId) {
      propFavBtn.classList.toggle('is-saved', savedFavs.has(activePropId));
    }
    renderShortlist();
  };
  const toggleFav = (id) => {
    if (!id || !PROPERTIES[id]) return;
    if (savedFavs.has(id)) {
      savedFavs.delete(id);
      showToast(`Removed ${PROPERTIES[id].title}`);
    } else {
      savedFavs.add(id);
      showToast(`Saved ${PROPERTIES[id].title} to shortlist`);
    }
    persistFavs();
    syncHeartButtons();
  };

  /* 2. Scroll Progress Rail, Sticky Header, Hero Parallax & Expand Card */
  const header = document.getElementById('siteHeader');
  const rail = document.getElementById('scrollRail');
  const heroBg = document.getElementById('heroBg');
  const heroFrame = document.getElementById('heroFrame');
  const expandStage = document.getElementById('expandStage');
  const expandCard = document.getElementById('expandCard');

  let ticking = false;
  const updateScrollEffects = () => {
    const y = window.scrollY;
    header?.classList.toggle('scrolled', y > 48);

    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (rail) {
      rail.style.width = `${maxScroll > 0 ? Math.min(100, (y / maxScroll) * 100) : 0}%`;
    }

    if (!prefersReduced) {
      if (heroBg && heroFrame && y < heroFrame.offsetHeight + 160) {
        heroBg.style.transform = `translate3d(0, ${y * 0.14}px, 0) scale(${1 + y * 0.00012})`;
      }

      if (expandStage && expandCard) {
        const rect = expandStage.getBoundingClientRect();
        const vh = window.innerHeight;
        const progress = Math.max(0, Math.min(1, (vh - rect.top) / (vh * 0.92)));
        expandCard.style.setProperty('--expand', progress.toFixed(3));
      }
    }

    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        requestAnimationFrame(updateScrollEffects);
        ticking = true;
      }
    },
    { passive: true }
  );
  updateScrollEffects();

  /* Subtle Desktop Hero Mouse Parallax */
  const heroStack = document.getElementById('heroStack');
  if (!prefersReduced && heroFrame && heroStack && window.matchMedia('(pointer: fine)').matches) {
    heroFrame.addEventListener('pointermove', (e) => {
      const r = heroFrame.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      heroStack.style.transform = `translate3d(${nx * -16}px, ${ny * -12}px, 0)`;
    });
    heroFrame.addEventListener('pointerleave', () => {
      heroStack.style.transform = '';
    });
  }

  /* 3. Reveal on Scroll & Animated Counters */
  const animateCounter = (el) => {
    const target = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    if (prefersReduced) {
      el.textContent = `${prefix}${decimals ? target.toFixed(decimals) : target.toLocaleString()}${suffix}`;
      return;
    }
    const start = performance.now();
    const dur = 1200;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = target * eased;
      el.textContent = `${prefix}${decimals ? val.toFixed(decimals) : Math.round(val).toLocaleString()}${suffix}`;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  if ('IntersectionObserver' in window) {
    const revObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    document.querySelectorAll('.reveal').forEach((el) => revObs.observe(el));

    const numObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            numObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 }
    );
    document.querySelectorAll('[data-count]').forEach((el) => numObs.observe(el));

    /* 4. How It Works Sticky Facade Crossfade + Scroll-Spy Nav */
    const facadeFrames = Array.from(document.querySelectorAll('.facade-frame'));
    const facadeTag = document.getElementById('facadeFloorTag');
    const facadeRailDots = Array.from(document.querySelectorAll('.facade-rail span'));
    const stepLabels = ['01 / DISCOVER', '02 / GUIDANCE', '03 / CLOSING'];
    const howRows = Array.from(document.querySelectorAll('.how-row[data-step]'));

    if (howRows.length && facadeFrames.length) {
      const stepObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const idx = Number(entry.target.dataset.step || 0);
              facadeFrames.forEach((f, i) => f.classList.toggle('active', i === idx));
              facadeRailDots.forEach((d, i) => d.classList.toggle('active', i === idx));
              if (facadeTag && stepLabels[idx]) facadeTag.textContent = stepLabels[idx];
            }
          });
        },
        { rootMargin: '-32% 0px -36% 0px', threshold: 0.15 }
      );
      howRows.forEach((row) => stepObs.observe(row));
    }

    const navLinks = Array.from(document.querySelectorAll('.nav-text-link[href^="#"]'));
    const spyTargets = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
    if (spyTargets.length) {
      const spyObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = `#${entry.target.id}`;
              navLinks.forEach((l) => l.classList.toggle('is-active', l.getAttribute('href') === id));
            }
          });
        },
        { rootMargin: '-38% 0px -48% 0px' }
      );
      spyTargets.forEach((t) => spyObs.observe(t));
    }
  } else {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
  }

  /* 5. Save More 50/50 Interactive Card Deck */
  const deck = document.getElementById('saveDeck');
  const slides = Array.from(document.querySelectorAll('.deck-slide'));
  const progressFill = document.getElementById('deckProgressFill');
  let activeSlide = 0;
  let deckTimer = null;

  const restartProgressBar = () => {
    if (!progressFill || prefersReduced) return;
    progressFill.classList.remove('is-running');
    void progressFill.offsetWidth;
    progressFill.classList.add('is-running');
  };

  const setSlide = (index) => {
    activeSlide = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const on = i === activeSlide;
      slide.classList.toggle('is-active', on);
      slide.setAttribute('aria-hidden', String(!on));
    });
    restartProgressBar();
  };

  const startDeckAuto = () => {
    if (prefersReduced) return;
    stopDeckAuto();
    restartProgressBar();
    deckTimer = window.setInterval(() => setSlide(activeSlide + 1), 6200);
  };
  const stopDeckAuto = () => {
    if (deckTimer) {
      clearInterval(deckTimer);
      deckTimer = null;
    }
  };

  document.querySelectorAll('[data-goto]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setSlide(Number(btn.dataset.goto));
      startDeckAuto();
    });
  });

  document.getElementById('deckPrev')?.addEventListener('click', () => {
    setSlide(activeSlide - 1);
    startDeckAuto();
  });

  document.getElementById('deckNext')?.addEventListener('click', () => {
    setSlide(activeSlide + 1);
    startDeckAuto();
  });

  deck?.addEventListener('mouseenter', () => {
    deck.classList.add('is-paused');
    stopDeckAuto();
  });
  deck?.addEventListener('mouseleave', () => {
    deck.classList.remove('is-paused');
    startDeckAuto();
  });
  deck?.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      setSlide(activeSlide + 1);
      startDeckAuto();
    } else if (e.key === 'ArrowLeft') {
      setSlide(activeSlide - 1);
      startDeckAuto();
    }
  });

  // Touch Swipe for Deck
  let touchStartX = 0;
  deck?.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });
  deck?.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(dx) > 48) {
      setSlide(dx < 0 ? activeSlide + 1 : activeSlide - 1);
      startDeckAuto();
    }
  }, { passive: true });

  startDeckAuto();

  /* 6. Interactive Cashback Calculator */
  const calcRange = document.getElementById('calcRange');
  const calcPriceOut = document.getElementById('calcPriceOut');
  const calcReward = document.getElementById('calcReward');
  const calcPct = document.getElementById('calcPct');
  const bundleChips = Array.from(document.querySelectorAll('.bundle-chip'));

  const updateCalc = () => {
    if (!calcRange) return;
    const price = Number(calcRange.value);
    const min = Number(calcRange.min || 300000);
    const max = Number(calcRange.max || 3000000);
    const fillPct = ((price - min) / (max - min)) * 100;
    calcRange.style.setProperty('--fill', `${fillPct.toFixed(1)}%`);

    const totalRate = bundleChips.reduce((sum, chip) => (
      chip.classList.contains('is-on') ? sum + Number(chip.dataset.rate || 0) : sum
    ), 0);
    // Standard 2.5% buyer agent commission * selected Nivara cashback share
    const reward = Math.round(price * 0.025 * totalRate);
    if (calcPriceOut) calcPriceOut.textContent = `$${price.toLocaleString()}`;
    if (calcPct) calcPct.textContent = `${Math.round(totalRate * 100)}%`;
    if (calcReward) calcReward.textContent = `$${reward.toLocaleString()}`;
  };

  document.getElementById('lockEstimateBtn')?.addEventListener('click', () => {
    const selected = bundleChips
      .filter((c) => c.classList.contains('is-on'))
      .map((c) => c.querySelector('span')?.textContent)
      .filter(Boolean)
      .join(' + ');
    const noteEl = document.getElementById('helpNote');
    const topicEl = document.getElementById('helpTopic');
    if (topicEl) topicEl.value = 'Bundle all 3 services';
    if (noteEl && calcPriceOut && calcReward && calcPct) {
      noteEl.value = `Interested in a ${calcPriceOut.textContent} home with ${selected} (${calcPct.textContent} / ${calcReward.textContent} estimated cash back).`;
    }
    openOverlay(helpOverlay);
  });

  calcRange?.addEventListener('input', updateCalc);
  bundleChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const onCount = bundleChips.filter((c) => c.classList.contains('is-on')).length;
      if (chip.classList.contains('is-on') && onCount === 1) return; // keep at least 1 active
      chip.classList.toggle('is-on');
      updateCalc();
    });
  });
  updateCalc();

  /* 7. Interactive Dark Map Filters */
  const mapFilterBtns = Array.from(document.querySelectorAll('[data-map-filter]'));
  const mapItems = Array.from(document.querySelectorAll('.map-pin, .map-photo-card'));
  const mapCountPill = document.getElementById('mapCountPill');

  mapFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.mapFilter;
      mapFilterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      let visibleCount = 0;
      mapItems.forEach((item) => {
        const cats = (item.dataset.cat || '').split(' ');
        const match = filter === 'all' || cats.includes(filter);
        item.classList.toggle('is-dimmed', !match);
        if (match) visibleCount += 1;
      });
      if (mapCountPill) mapCountPill.textContent = `${visibleCount} shown`;
    });
  });

  /* 8. Overlay Helpers */
  const openOverlay = (el) => {
    if (!el) return;
    el.hidden = false;
    document.body.style.overflow = 'hidden';
  };
  const closeOverlay = (el) => {
    if (!el) return;
    el.hidden = true;
    const anyOpen = Array.from(document.querySelectorAll('.overlay')).some((o) => !o.hidden);
    if (!anyOpen) document.body.style.overflow = '';
  };

  /* 9. Navigation Drawer */
  const navOverlay = document.getElementById('navOverlay');
  const menuToggle = document.getElementById('menuToggle');
  const setMenuOpen = (open) => {
    menuToggle?.setAttribute('aria-expanded', String(open));
    open ? openOverlay(navOverlay) : closeOverlay(navOverlay);
  };
  menuToggle?.addEventListener('click', () => setMenuOpen(navOverlay.hidden));
  document.getElementById('navClose')?.addEventListener('click', () => setMenuOpen(false));
  document.getElementById('navBackdrop')?.addEventListener('click', () => setMenuOpen(false));
  document.querySelectorAll('[data-drawer-link]').forEach((a) => {
    a.addEventListener('click', () => setMenuOpen(false));
  });

  /* 10. Property Dossier Drawer */
  const propertyOverlay = document.getElementById('propertyOverlay');
  const propImg = document.getElementById('propImg');
  const propMatch = document.getElementById('propMatch');
  const propLocation = document.getElementById('propLocation');
  const propTitle = document.getElementById('propTitle');
  const propPrice = document.getElementById('propPrice');
  const propCashback = document.getElementById('propCashback');
  const propDesc = document.getElementById('propDesc');
  const propSpecs = document.getElementById('propSpecs');
  const propFavBtn = document.getElementById('propFavBtn');
  const tourForm = document.getElementById('tourForm');
  const tourMsg = document.getElementById('tourMsg');
  let activePropId = 'courtyard-pavilion';

  const openProperty = (id) => {
    const data = PROPERTIES[id] || PROPERTIES['courtyard-pavilion'];
    activePropId = PROPERTIES[id] ? id : 'courtyard-pavilion';
    if (propImg) {
      propImg.src = data.img;
      propImg.alt = data.title;
    }
    if (propMatch) propMatch.textContent = data.match;
    if (propLocation) propLocation.textContent = data.location;
    if (propTitle) propTitle.textContent = data.title;
    if (propPrice) propPrice.textContent = data.price;
    if (propCashback) propCashback.textContent = data.cashback;
    if (propDesc) propDesc.textContent = data.desc;
    if (propSpecs) {
      propSpecs.innerHTML = data.specs
        .map((s) => `<div class="spec-chip"><span>${s.label}</span><strong>${s.value}</strong></div>`)
        .join('');
    }
    if (tourMsg) tourMsg.textContent = '';
    tourForm?.reset();
    syncHeartButtons();
    openOverlay(propertyOverlay);
  };

  document.addEventListener('click', (e) => {
    const shortlistItem = e.target.closest('[data-shortlist-open]');
    if (shortlistItem) {
      setMenuOpen(false);
      openProperty(shortlistItem.dataset.shortlistOpen);
      return;
    }

    const favBtn = e.target.closest('[data-fav-id]');
    if (favBtn) {
      e.stopPropagation();
      toggleFav(favBtn.dataset.favId);
      return;
    }

    const propTrigger = e.target.closest('[data-open-property]');
    if (propTrigger) {
      openProperty(propTrigger.dataset.openProperty);
      return;
    }

    const helpTrigger = e.target.closest('[data-open-help]');
    if (helpTrigger) {
      openOverlay(helpOverlay);
    }
  });

  // Keyboard support for hero stacked cards
  document.querySelectorAll('.mini-prop-card').forEach((card) => {
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProperty(card.dataset.openProperty);
      }
    });
  });

  propFavBtn?.addEventListener('click', () => toggleFav(activePropId));

  document.getElementById('circleBrowseBtn')?.addEventListener('click', () => openProperty('sky-penthouse'));
  document.getElementById('mapExploreBtn')?.addEventListener('click', () => openProperty('courtyard-pavilion'));
  document.getElementById('drawerSearchBtn')?.addEventListener('click', () => {
    setMenuOpen(false);
    openProperty('ridge-villa');
  });
  document.getElementById('propertyClose')?.addEventListener('click', () => closeOverlay(propertyOverlay));
  document.getElementById('propertyBackdrop')?.addEventListener('click', () => closeOverlay(propertyOverlay));

  tourForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('tourName').value.trim();
    const mode = document.getElementById('tourMode').value;
    if (tourMsg) {
      tourMsg.textContent = `✓ Request received, ${name}. Your ${mode.toLowerCase()} for ${propTitle.textContent} is reserved.`;
    }
    showToast(`Tour requested for ${propTitle.textContent}`);
    tourForm.reset();
  });

  /* 11. Help / Advisor Modal */
  const helpOverlay = document.getElementById('helpOverlay');
  const helpForm = document.getElementById('helpForm');
  const helpMsg = document.getElementById('helpMsg');

  document.getElementById('openHelpBtn')?.addEventListener('click', () => openOverlay(helpOverlay));
  document.getElementById('futureCtaBtn')?.addEventListener('click', () => openOverlay(helpOverlay));
  document.getElementById('drawerHelpBtn')?.addEventListener('click', () => {
    setMenuOpen(false);
    openOverlay(helpOverlay);
  });
  document.getElementById('helpClose')?.addEventListener('click', () => closeOverlay(helpOverlay));
  document.getElementById('helpBackdrop')?.addEventListener('click', () => closeOverlay(helpOverlay));

  helpForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('helpName').value.trim();
    const topic = document.getElementById('helpTopic').value;
    if (helpMsg) {
      helpMsg.textContent = `✓ Thanks, ${name}! A Nivara advisor will reach out about "${topic}" within 2 minutes.`;
    }
    showToast('Advisor request sent — reply in ~2 mins');
    helpForm.reset();
  });

  /* 12. Legal Modal */
  const legalOverlay = document.getElementById('legalOverlay');
  const legalTitle = document.getElementById('legalTitle');
  const legalBody = document.getElementById('legalBody');

  document.getElementById('openPrivacyBtn')?.addEventListener('click', () => {
    if (legalTitle) legalTitle.textContent = 'Privacy Policy';
    if (legalBody) {
      legalBody.textContent = 'This showcase demo runs 100% client-side. No personal form submissions or saved favorites leave your browser (favorites are stored locally via localStorage).';
    }
    openOverlay(legalOverlay);
  });
  document.getElementById('openTermsBtn')?.addEventListener('click', () => {
    if (legalTitle) legalTitle.textContent = 'Terms of Service';
    if (legalBody) {
      legalBody.textContent = 'Nivara is a fictional AI-powered real estate concept built for interactive design demonstration. All property prices, savings calculations, and matches shown are illustrative sample data.';
    }
    openOverlay(legalOverlay);
  });
  document.getElementById('legalClose')?.addEventListener('click', () => closeOverlay(legalOverlay));
  document.getElementById('legalBackdrop')?.addEventListener('click', () => closeOverlay(legalOverlay));

  /* 13. Escape Key Closes Topmost Overlay */
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    [propertyOverlay, helpOverlay, legalOverlay, navOverlay].forEach((ov) => {
      if (ov && !ov.hidden) closeOverlay(ov);
    });
    menuToggle?.setAttribute('aria-expanded', 'false');
  });

  /* 14. Dynamic Year & Initial Heart Sync */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  syncHeartButtons();
});
