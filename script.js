/* ═══════════════════════════════════════════════════════
   LapScore — Premium 3D Homepage JavaScript
   ═══════════════════════════════════════════════════════ */

(function () {
  'use strict';

  // ── Reduced motion check ───────────────────────────
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ══════════════════════════════════════════════════════
  // 1. THEME SYSTEM
  // ══════════════════════════════════════════════════════
  const ThemeManager = {
    init() {
      this.toggle = document.getElementById('themeToggle');
      this.html = document.documentElement;
      const saved = localStorage.getItem('lapscore-theme');
      if (saved) {
        this.html.setAttribute('data-theme', saved);
      }
      this.toggle.addEventListener('click', () => this.switch());
    },

    switch() {
      const current = this.html.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      this.html.setAttribute('data-theme', next);
      localStorage.setItem('lapscore-theme', next);
    }
  };

  // ══════════════════════════════════════════════════════
  // 2. NAVIGATION
  // ══════════════════════════════════════════════════════
  const Navigation = {
    init() {
      this.nav = document.getElementById('mainNav');
      this.hamburger = document.getElementById('navHamburger');
      this.mobileMenu = document.getElementById('mobileMenu');
      this.links = document.querySelectorAll('.nav__link');
      this.mobileLinks = document.querySelectorAll('.nav__mobile-link');
      this.isOpen = false;

      // Scroll shadow
      window.addEventListener('scroll', () => this.onScroll(), { passive: true });

      // Hamburger
      this.hamburger.addEventListener('click', () => this.toggleMobile());

      // Close on mobile link click
      this.mobileLinks.forEach(link => {
        link.addEventListener('click', () => this.closeMobile());
      });

      // Active link on scroll
      this.sections = document.querySelectorAll('.section[id], section[id]');
      window.addEventListener('scroll', () => this.updateActiveLink(), { passive: true });
    },

    onScroll() {
      this.nav.classList.toggle('scrolled', window.scrollY > 20);
    },

    toggleMobile() {
      this.isOpen = !this.isOpen;
      this.hamburger.classList.toggle('active', this.isOpen);
      this.hamburger.setAttribute('aria-expanded', this.isOpen);

      if (this.isOpen) {
        this.mobileMenu.style.display = 'flex';
        // Force reflow before adding animation class
        void this.mobileMenu.offsetHeight;
        this.mobileMenu.classList.add('open');
        document.body.style.overflow = 'hidden';
      } else {
        this.closeMobile();
      }
    },

    closeMobile() {
      this.isOpen = false;
      this.hamburger.classList.remove('active');
      this.hamburger.setAttribute('aria-expanded', 'false');
      this.mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
      setTimeout(() => {
        if (!this.isOpen) this.mobileMenu.style.display = '';
      }, 300);
    },

    updateActiveLink() {
      let current = '';
      const scrollY = window.scrollY + 120;

      this.sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        if (scrollY >= top && scrollY < top + height) {
          current = section.getAttribute('id');
        }
      });

      this.links.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
      });
    }
  };

  // ══════════════════════════════════════════════════════
  // 3. PARTICLE SYSTEM
  // ══════════════════════════════════════════════════════
  const ParticleSystem = {
    particles: [],
    maxParticles: 60,

    init() {
      if (prefersReducedMotion) return;

      this.canvas = document.getElementById('particleCanvas');
      if (!this.canvas) return;

      this.ctx = this.canvas.getContext('2d');
      this.resize();
      this.createParticles();
      this.animate();

      window.addEventListener('resize', () => this.resize());
    },

    resize() {
      this.canvas.width = window.innerWidth;
      this.canvas.height = window.innerHeight;
    },

    createParticles() {
      this.particles = [];
      // Scale particle count to viewport
      const count = Math.min(this.maxParticles, Math.floor((this.canvas.width * this.canvas.height) / 25000));

      for (let i = 0; i < count; i++) {
        this.particles.push({
          x: Math.random() * this.canvas.width,
          y: Math.random() * this.canvas.height,
          size: Math.random() * 1.8 + 0.4,
          speedX: (Math.random() - 0.5) * 0.3,
          speedY: (Math.random() - 0.5) * 0.3,
          opacity: Math.random() * 0.3 + 0.05,
          pulse: Math.random() * Math.PI * 2
        });
      }
    },

    animate() {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

      this.particles.forEach(p => {
        p.x += p.speedX;
        p.y += p.speedY;
        p.pulse += 0.008;

        // Wrap around
        if (p.x < 0) p.x = this.canvas.width;
        if (p.x > this.canvas.width) p.x = 0;
        if (p.y < 0) p.y = this.canvas.height;
        if (p.y > this.canvas.height) p.y = 0;

        const dynamicOpacity = p.opacity * (0.6 + 0.4 * Math.sin(p.pulse));

        this.ctx.beginPath();
        this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        this.ctx.fillStyle = isDark
          ? `rgba(255, 255, 255, ${dynamicOpacity})`
          : `rgba(0, 0, 0, ${dynamicOpacity * 0.5})`;
        this.ctx.fill();
      });

      requestAnimationFrame(() => this.animate());
    }
  };

  // ══════════════════════════════════════════════════════
  // 4. 3D PARALLAX EFFECT
  // ══════════════════════════════════════════════════════
  const Parallax3D = {
    init() {
      if (prefersReducedMotion) return;

      this.scene = document.getElementById('heroScene');
      this.laptop = document.getElementById('laptop3d');
      if (!this.scene || !this.laptop) return;

      this.cards = document.querySelectorAll('.floating-card');
      this.baseRotateX = 8;
      this.baseRotateY = -12;

      // Use pointer move on the scene
      this.scene.addEventListener('pointermove', (e) => this.onMove(e));
      this.scene.addEventListener('pointerleave', () => this.onLeave());
    },

    onMove(e) {
      const rect = this.scene.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;  // -0.5 to 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      const rotateY = this.baseRotateY + x * 15;
      const rotateX = this.baseRotateX - y * 10;

      this.laptop.style.transform =
        `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(0) translateY(${-y * 8}px)`;
      this.laptop.style.animationPlayState = 'paused';

      // Move cards with parallax depth
      this.cards.forEach((card, i) => {
        const depth = 0.5 + (i * 0.15);
        const tx = x * 20 * depth;
        const ty = y * 15 * depth;
        card.style.transform = `translate(${tx}px, ${ty}px)`;
        card.style.animationPlayState = 'paused';
      });
    },

    onLeave() {
      this.laptop.style.transform = '';
      this.laptop.style.animationPlayState = '';

      this.cards.forEach(card => {
        card.style.transform = '';
        card.style.animationPlayState = '';
      });
    }
  };

  // ══════════════════════════════════════════════════════
  // 5. SCROLL REVEAL
  // ══════════════════════════════════════════════════════
  const ScrollReveal = {
    init() {
      this.elements = document.querySelectorAll('.reveal');

      if (prefersReducedMotion) {
        // Show everything instantly
        this.elements.forEach(el => el.classList.add('visible'));
        return;
      }

      this.observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              this.observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
      );

      this.elements.forEach(el => this.observer.observe(el));
    }
  };

  // ══════════════════════════════════════════════════════
  // 6. SCORE ANIMATION
  // ══════════════════════════════════════════════════════
  const ScoreAnimation = {
    targetScore: 847,
    animated: false,

    // Dimension targets
    dimensions: [
      { bar: 'dimPerfBar', pct: 'dimPerf', target: 92 },
      { bar: 'dimValBar',  pct: 'dimVal',  target: 88 },
      { bar: 'dimFutBar',  pct: 'dimFut',  target: 91 }
    ],

    init() {
      this.ring = document.getElementById('scoreRing');
      this.numberEl = document.getElementById('scoreNumber');
      this.labelEl = document.getElementById('scoreLabel');
      if (!this.ring || !this.numberEl) return;

      // Observe when hero comes into view
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting && !this.animated) {
              this.animated = true;
              this.animate();
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.3 }
      );

      observer.observe(this.ring.closest('.hero__scene') || this.ring);
    },

    animate() {
      // Animate ring
      this.ring.classList.add('animated');

      // Animate score label after completion
      if (this.labelEl) {
        this.labelEl.classList.add('score-value__label--analyzing');
        setTimeout(() => {
          this.labelEl.textContent = 'Excellent';
          this.labelEl.classList.remove('score-value__label--analyzing');
          this.labelEl.classList.add('score-value__label--excellent');
        }, 2200);
      }

      // Animate dimension bars
      this.dimensions.forEach((dim, i) => {
        const bar = document.getElementById(dim.bar);
        const pctEl = document.getElementById(dim.pct);
        if (!bar || !pctEl) return;

        // Stagger dimension bars slightly
        setTimeout(() => {
          bar.style.width = dim.target + '%';
          this.animatePct(pctEl, dim.target);
        }, 400 + i * 200);
      });

      // Animate number
      if (prefersReducedMotion) {
        this.numberEl.textContent = this.targetScore;
        this.dimensions.forEach(dim => {
          const bar = document.getElementById(dim.bar);
          const pctEl = document.getElementById(dim.pct);
          if (bar) bar.style.width = dim.target + '%';
          if (pctEl) pctEl.textContent = dim.target + '%';
        });
        if (this.labelEl) {
          this.labelEl.textContent = 'Excellent';
          this.labelEl.classList.add('score-value__label--excellent');
        }
        return;
      }

      const duration = 2000;
      const start = performance.now();

      const step = (now) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * this.targetScore);
        this.numberEl.textContent = current;

        if (progress < 1) {
          requestAnimationFrame(step);
        }
      };

      requestAnimationFrame(step);
    },

    animatePct(el, target) {
      if (prefersReducedMotion) {
        el.textContent = target + '%';
        return;
      }
      const duration = 1800;
      const start = performance.now();
      const step = (now) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target) + '%';
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
  };

  // ══════════════════════════════════════════════════════
  // 6b. HERO CTA RIPPLE EFFECT
  // ══════════════════════════════════════════════════════
  const HeroCTA = {
    init() {
      const btn = document.getElementById('heroCta');
      if (!btn) return;

      btn.addEventListener('click', (e) => {
        const container = btn.querySelector('.btn__ripple-container');
        if (!container) return;

        const rect = btn.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        const ripple = document.createElement('span');
        ripple.classList.add('btn__ripple');
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        container.appendChild(ripple);

        ripple.addEventListener('animationend', () => ripple.remove());
      });
    }
  };

  // ══════════════════════════════════════════════════════
  // 7. STAT COUNTER
  // ══════════════════════════════════════════════════════
  const StatCounter = {
    init() {
      this.stats = document.querySelectorAll('[data-count]');
      if (this.stats.length === 0) return;

      if (prefersReducedMotion) {
        this.stats.forEach(stat => {
          const target = parseInt(stat.dataset.count, 10);
          stat.childNodes[0].textContent = this.formatNumber(target);
        });
        return;
      }

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              this.countUp(entry.target);
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.5 }
      );

      this.stats.forEach(stat => observer.observe(stat));
    },

    countUp(el) {
      const target = parseInt(el.dataset.count, 10);
      const duration = 2200;
      const start = performance.now();

      const step = (now) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * target);
        // Preserve the accent span(s) inside
        el.childNodes[0].textContent = this.formatNumber(current);

        if (progress < 1) {
          requestAnimationFrame(step);
        }
      };

      requestAnimationFrame(step);
    },

    formatNumber(num) {
      return num.toLocaleString('en-US');
    }
  };

  // ══════════════════════════════════════════════════════
  // 8. FAQ ACCORDION
  // ══════════════════════════════════════════════════════
  const FAQ = {
    init() {
      this.items = document.querySelectorAll('.faq-item');

      this.items.forEach(item => {
        const question = item.querySelector('.faq-item__question');
        const answer = item.querySelector('.faq-item__answer');

        question.addEventListener('click', () => {
          const isOpen = item.classList.contains('open');

          // Close all
          this.items.forEach(other => {
            other.classList.remove('open');
            const otherAnswer = other.querySelector('.faq-item__answer');
            otherAnswer.style.maxHeight = '0';
            other.querySelector('.faq-item__question').setAttribute('aria-expanded', 'false');
          });

          // Open clicked (if it wasn't open)
          if (!isOpen) {
            item.classList.add('open');
            answer.style.maxHeight = answer.scrollHeight + 'px';
            question.setAttribute('aria-expanded', 'true');
          }
        });
      });
    }
  };

  // ══════════════════════════════════════════════════════
  // 9. SMOOTH SCROLL FOR ANCHOR LINKS
  // ══════════════════════════════════════════════════════
  const SmoothScroll = {
    init() {
      document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
          const target = document.querySelector(link.getAttribute('href'));
          if (!target) return;
          e.preventDefault();
          const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 72;
          const top = target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        });
      });
    }
  };

  // ══════════════════════════════════════════════════════
  // 10. SPEC SHEET SCROLL REVEAL (Story 1)
  // ══════════════════════════════════════════════════════
  const SpecSheetReveal = {
    init() {
      const sheet = document.getElementById('specSheet');
      if (!sheet) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              sheet.classList.add('visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.2 }
      );
      observer.observe(sheet);
    }
  };

  // ══════════════════════════════════════════════════════
  // 11. AI NETWORK VISUALIZATION (Story 2)
  // ══════════════════════════════════════════════════════
  const AINetworkVis = {
    particles: [],
    connections: [],
    animating: false,

    init() {
      this.canvas = document.getElementById('networkCanvas');
      this.network = document.getElementById('aiNetwork');
      if (!this.canvas || !this.network) return;
      this.ctx = this.canvas.getContext('2d');

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting && !this.animating) {
              this.animating = true;
              this.network.classList.add('visible');
              this.resize();
              this.buildConnections();
              this.startAnimation();
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15 }
      );
      observer.observe(this.network);

      window.addEventListener('resize', () => {
        if (this.animating) {
          this.resize();
          this.buildConnections();
        }
      });
    },

    resize() {
      const rect = this.network.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      this.canvas.width = rect.width * dpr;
      this.canvas.height = rect.height * dpr;
      this.ctx.scale(dpr, dpr);
      this.w = rect.width;
      this.h = rect.height;
    },

    buildConnections() {
      this.connections = [];
      const inputNodes = this.network.querySelectorAll('.ai-node--input');
      const outputNodes = this.network.querySelectorAll('.ai-node--output');
      const coreNode = this.network.querySelector('.ai-node--central');
      if (!coreNode) return;

      const netRect = this.network.getBoundingClientRect();
      const coreRect = coreNode.getBoundingClientRect();
      const cx = coreRect.left - netRect.left + coreRect.width / 2;
      const cy = coreRect.top - netRect.top + coreRect.height / 2;

      const colors = ['#e63946', '#f0a500', '#00d4ff', '#4ade80', '#fb923c', '#a855f7'];

      inputNodes.forEach((node, i) => {
        const rect = node.getBoundingClientRect();
        const nx = rect.left - netRect.left + rect.width / 2;
        const ny = rect.top - netRect.top + rect.height / 2;
        this.connections.push({
          x1: nx, y1: ny, x2: cx, y2: cy,
          color: colors[i % colors.length],
          progress: 0,
          speed: 0.003 + Math.random() * 0.002
        });
      });

      outputNodes.forEach((node, i) => {
        const rect = node.getBoundingClientRect();
        const nx = rect.left - netRect.left + rect.width / 2;
        const ny = rect.top - netRect.top + rect.height / 2;
        this.connections.push({
          x1: cx, y1: cy, x2: nx, y2: ny,
          color: colors[(i + 3) % colors.length],
          progress: 0,
          speed: 0.002 + Math.random() * 0.002
        });
      });
    },

    startAnimation() {
      if (prefersReducedMotion) {
        this.drawStaticLines();
        return;
      }
      const animate = () => {
        if (!this.animating) return;
        this.ctx.clearRect(0, 0, this.w, this.h);
        this.drawConnections();
        requestAnimationFrame(animate);
      };
      requestAnimationFrame(animate);
    },

    drawStaticLines() {
      this.ctx.clearRect(0, 0, this.w, this.h);
      this.connections.forEach(c => {
        this.ctx.beginPath();
        this.ctx.moveTo(c.x1, c.y1);
        this.ctx.lineTo(c.x2, c.y2);
        this.ctx.strokeStyle = c.color + '20';
        this.ctx.lineWidth = 1;
        this.ctx.stroke();
      });
    },

    drawConnections() {
      this.connections.forEach(c => {
        // Static line
        this.ctx.beginPath();
        this.ctx.moveTo(c.x1, c.y1);
        this.ctx.lineTo(c.x2, c.y2);
        this.ctx.strokeStyle = c.color + '12';
        this.ctx.lineWidth = 1;
        this.ctx.stroke();

        // Moving particle
        c.progress = (c.progress + c.speed) % 1;
        const px = c.x1 + (c.x2 - c.x1) * c.progress;
        const py = c.y1 + (c.y2 - c.y1) * c.progress;

        this.ctx.beginPath();
        this.ctx.arc(px, py, 2.5, 0, Math.PI * 2);
        this.ctx.fillStyle = c.color + '80';
        this.ctx.fill();

        // Glow
        this.ctx.beginPath();
        this.ctx.arc(px, py, 6, 0, Math.PI * 2);
        this.ctx.fillStyle = c.color + '15';
        this.ctx.fill();
      });
    }
  };

  // ══════════════════════════════════════════════════════
  // 12. SCORE REVEAL ANIMATION (Story 3)
  // ══════════════════════════════════════════════════════
  const ScoreRevealAnim = {
    targetScore: 847,
    animated: false,

    init() {
      this.container = document.getElementById('scoreReveal');
      this.ring = document.getElementById('revealRing');
      this.numberEl = document.getElementById('revealNumber');
      this.ratingEl = document.getElementById('revealRating');
      this.dimVals = document.querySelectorAll('[data-reveal-dim]');
      if (!this.container || !this.ring) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting && !this.animated) {
              this.animated = true;
              this.animate();
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.25 }
      );
      observer.observe(this.container);
    },

    animate() {
      // Phase 1: show fragments
      this.container.classList.add('visible');

      // Phase 2: converge fragments after delay
      setTimeout(() => {
        this.container.classList.add('converged');
      }, 1200);

      // Phase 3: animate ring
      setTimeout(() => {
        this.ring.classList.add('animated');
      }, 800);

      // Phase 4: animate number
      if (prefersReducedMotion) {
        this.numberEl.textContent = this.targetScore;
        this.dimVals.forEach(el => { el.textContent = el.dataset.revealDim; });
        if (this.ratingEl) {
          this.ratingEl.textContent = 'Excellent Balance';
          this.ratingEl.classList.add('score-reveal__rating--excellent');
        }
        return;
      }

      const duration = 2500;
      const start = performance.now();

      const step = (now) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        this.numberEl.textContent = Math.round(eased * this.targetScore);

        if (progress < 1) {
          requestAnimationFrame(step);
        }
      };

      setTimeout(() => requestAnimationFrame(step), 900);

      // Phase 5: animate dimension values
      this.dimVals.forEach((el, i) => {
        const target = parseInt(el.dataset.revealDim);
        setTimeout(() => {
          const dur = 1800;
          const s = performance.now();
          const tick = (now) => {
            const p = Math.min((now - s) / dur, 1);
            el.textContent = Math.round((1 - Math.pow(1 - p, 3)) * target);
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }, 1400 + i * 200);
      });

      // Phase 6: rating label transition
      if (this.ratingEl) {
        setTimeout(() => {
          this.ratingEl.textContent = 'Excellent Balance';
          this.ratingEl.classList.add('score-reveal__rating--excellent');
        }, 3000);
      }
    }
  };

  // ══════════════════════════════════════════════════════
  // 13. VALUE ANIMATION (Story 4)
  // ══════════════════════════════════════════════════════
  const ValueAnimation = {
    targetPrice: 79999,
    targetFair: 72500,
    targetScore: 91,
    animated: false,

    init() {
      this.scene = document.getElementById('valueScene');
      this.priceEl = document.getElementById('valPrice');
      this.fairEl = document.getElementById('valFair');
      this.ring = document.getElementById('valueRing');
      this.numberEl = document.getElementById('valueNumber');
      this.verdictEl = document.getElementById('valueVerdict');
      this.greatState = document.getElementById('valueStateGreat');
      if (!this.scene) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting && !this.animated) {
              this.animated = true;
              this.scene.classList.add('visible');
              this.animate();
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15 }
      );
      observer.observe(this.scene);
    },

    formatINR(n) {
      return '₹' + n.toLocaleString('en-IN');
    },

    countUp(el, target, duration, formatter) {
      if (prefersReducedMotion) {
        el.textContent = formatter ? formatter(target) : target;
        return;
      }
      const start = performance.now();
      const step = (now) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = Math.round(eased * target);
        el.textContent = formatter ? formatter(val) : val;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    },

    animate() {
      // Count up prices
      setTimeout(() => this.countUp(this.priceEl, this.targetPrice, 2000, this.formatINR), 300);
      setTimeout(() => this.countUp(this.fairEl, this.targetFair, 2000, this.formatINR), 600);

      // Animate value score ring (circumference = 327)
      const ringOffset = 327 - (327 * this.targetScore / 100);
      setTimeout(() => {
        if (this.ring) this.ring.style.strokeDashoffset = ringOffset;
      }, 800);

      // Count up score number
      setTimeout(() => this.countUp(this.numberEl, this.targetScore, 2000), 1000);

      // Verdict transition
      setTimeout(() => {
        if (this.verdictEl) {
          this.verdictEl.textContent = 'Great Value';
          this.verdictEl.classList.add('value-score__verdict--great');
        }
        if (this.greatState) this.greatState.classList.add('active');
      }, 2800);
    }
  };

  // ══════════════════════════════════════════════════════
  // 14. FUTURE TIMELINE ANIMATION (Story 5)
  // ══════════════════════════════════════════════════════
  const FutureTimeline = {
    targetFutureScore: 91,
    animated: false,

    init() {
      this.scene = document.getElementById('futureScene');
      this.fill = document.getElementById('timelineFill');
      this.years = document.querySelectorAll('.future-year');
      this.indicators = document.querySelectorAll('.future-ind');
      this.numEl = document.getElementById('futureNum');
      if (!this.scene) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting && !this.animated) {
              this.animated = true;
              this.scene.classList.add('visible');
              this.animate();
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15 }
      );
      observer.observe(this.scene);
    },

    animate() {
      // Fill timeline
      if (this.fill) {
        setTimeout(() => { this.fill.style.width = '100%'; }, 200);
      }

      // Activate year dots sequentially
      this.years.forEach((y, i) => {
        setTimeout(() => y.classList.add('active'), 400 + i * 500);
      });

      // Animate indicator bars
      const barIds = ['futIndCpu', 'futIndGpu', 'futIndRam', 'futIndSto', 'futIndOs', 'futIndAi'];
      const pctIds = ['futPctCpu', 'futPctGpu', 'futPctRam', 'futPctSto', 'futPctOs', 'futPctAi'];

      this.indicators.forEach((ind, i) => {
        const val = parseInt(ind.dataset.indVal) || 0;
        const bar = document.getElementById(barIds[i]);
        const pct = document.getElementById(pctIds[i]);
        const delay = 800 + i * 250;

        setTimeout(() => {
          if (bar) bar.style.width = val + '%';
          // Count percentage
          if (pct && !prefersReducedMotion) {
            const start = performance.now();
            const step = (now) => {
              const p = Math.min((now - start) / 1500, 1);
              pct.textContent = Math.round(p * val) + '%';
              if (p < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
          } else if (pct) {
            pct.textContent = val + '%';
          }
        }, delay);
      });

      // Count future score
      if (this.numEl) {
        setTimeout(() => {
          if (prefersReducedMotion) {
            this.numEl.textContent = this.targetFutureScore;
            return;
          }
          const start = performance.now();
          const step = (now) => {
            const p = Math.min((now - start) / 2000, 1);
            this.numEl.textContent = Math.round((1 - Math.pow(1 - p, 3)) * this.targetFutureScore);
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }, 1500);
      }
    }
  };

  // ══════════════════════════════════════════════════════
  // 15. EXPERIENCE TIMELINE ANIMATION (3-Step)
  // ══════════════════════════════════════════════════════
  const ExperienceTimeline = {
    animated: false,

    init() {
      this.processing = document.getElementById('aiProcessing');
      this.steps = this.processing
        ? this.processing.querySelectorAll('.exp-process-step')
        : [];
      if (!this.processing) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting && !this.animated) {
              this.animated = true;
              this.animateProcessing();
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.3 }
      );
      observer.observe(this.processing);
    },

    animateProcessing() {
      this.steps.forEach((step, i) => {
        setTimeout(() => {
          // Remove active from all previous
          this.steps.forEach(s => s.classList.remove('active'));
          step.classList.add('active');
          // Keep the final one permanently active
          if (i === this.steps.length - 1) {
            setTimeout(() => {
              this.steps.forEach(s => s.classList.add('active'));
            }, 600);
          }
        }, 600 * (i + 1));
      });
    }
  };

  // ══════════════════════════════════════════════════════
  // 16. CURSOR GLOW (desktop only)
  // ══════════════════════════════════════════════════════
  const CursorGlow = {
    init() {
      if (prefersReducedMotion) return;
      if (window.matchMedia('(hover: none)').matches) return;

      this.glow = document.createElement('div');
      this.glow.className = 'cursor-glow';
      document.body.appendChild(this.glow);

      this.x = 0;
      this.y = 0;
      this.raf = null;

      document.addEventListener('pointermove', (e) => {
        this.x = e.clientX;
        this.y = e.clientY;
        if (!this.raf) {
          this.raf = requestAnimationFrame(() => {
            this.glow.style.left = this.x + 'px';
            this.glow.style.top = this.y + 'px';
            this.raf = null;
          });
        }
      });

      document.addEventListener('pointerenter', () => this.glow.classList.add('visible'));
      document.addEventListener('pointerleave', () => this.glow.classList.remove('visible'));

      // Show immediately
      setTimeout(() => this.glow.classList.add('visible'), 500);
    }
  };

  // ══════════════════════════════════════════════════════
  // 17. 3D TILT CARDS
  // ══════════════════════════════════════════════════════
  const TiltCards = {
    init() {
      if (prefersReducedMotion) return;
      if (window.matchMedia('(hover: none)').matches) return;

      this.cards = document.querySelectorAll('.feature-card, .usecase-card');
      this.cards.forEach(card => {
        card.addEventListener('pointermove', (e) => this.onMove(e, card));
        card.addEventListener('pointerleave', () => this.onLeave(card));
      });
    },

    onMove(e, card) {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      const rotateY = x * 8;
      const rotateX = -y * 6;

      card.style.transform =
        `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(8px) translateY(-4px)`;
    },

    onLeave(card) {
      card.style.transform = '';
    }
  };

  // ══════════════════════════════════════════════════════
  // 18. MAGNETIC CTA BUTTONS
  // ══════════════════════════════════════════════════════
  const MagneticButtons = {
    init() {
      if (prefersReducedMotion) return;
      if (window.matchMedia('(hover: none)').matches) return;

      this.buttons = document.querySelectorAll('.btn--hero-primary, .btn--xl');
      this.buttons.forEach(btn => {
        btn.addEventListener('pointermove', (e) => this.onMove(e, btn));
        btn.addEventListener('pointerleave', () => this.onLeave(btn));
      });
    },

    onMove(e, btn) {
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const maxDist = 100;

      if (dist < maxDist) {
        const pull = (1 - dist / maxDist) * 6;
        const tx = (dx / dist) * pull;
        const ty = (dy / dist) * pull;
        btn.style.transform = `translate(${tx}px, ${ty}px)`;
      }
    },

    onLeave(btn) {
      btn.style.transform = '';
    }
  };

  // ══════════════════════════════════════════════════════
  // INITIALIZATION
  // ══════════════════════════════════════════════════════
  document.addEventListener('DOMContentLoaded', () => {
    ThemeManager.init();
    Navigation.init();
    ParticleSystem.init();
    Parallax3D.init();
    ScrollReveal.init();
    ScoreAnimation.init();
    HeroCTA.init();
    StatCounter.init();
    FAQ.init();
    SmoothScroll.init();
    SpecSheetReveal.init();
    AINetworkVis.init();
    ScoreRevealAnim.init();
    ValueAnimation.init();
    FutureTimeline.init();
    ExperienceTimeline.init();
    CursorGlow.init();
    TiltCards.init();
    MagneticButtons.init();
  });

})();
