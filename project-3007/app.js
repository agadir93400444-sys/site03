const bgVideo = document.getElementById("bg-video");

if (bgVideo) {
  bgVideo.play().catch(() => {});
  bgVideo.addEventListener("error", () => {
    document.body.classList.add("no-video");
  });
}

function initTerminalLoop() {
  const terminal = document.getElementById("term-loop");
  if (!terminal) {
    return;
  }

  const snippets = [
    `[CASTNOW IPTV] :: SERVICE CATALOG v1.0

01) LIVE_CHANNELS
    - Channels: 25k+ (International / Sports / News / Movies)
    - Quality: SD / HD / FHD / 4K
    - Features: Category routing, Favorites, Fast zap

02) VOD_LIBRARY
    - Content: Movies + Series (updated frequently)
    - Search: Title / Genre / Year
    - Playback: Resume, Subtitles (when available)

03) MULTI_DEVICE_SUPPORT
    - Devices: SmartTV, Android, iOS, PC/Mac, Firestick, IPTV Box
    - Apps: IPTV Smarters, TiviMate, XCIPTV, VLC (M3U)
    - Sessions: Multi-login options (plan-based)`,
    `04) PERFORMANCE_STACK
    - Anti-Buffering: Optimized servers + adaptive streaming (when supported)
    - Uptime: High availability monitoring
    - Network: CDN/Geo routing (if enabled)

05) QUICK_ONBOARDING
    - Delivery: Instant activation after payment
    - Setup: Step-by-step guide + config templates
    - Formats: M3U / Xtream API (if you provide)

06) EPG_TV_GUIDE
    - EPG: Program schedule + channel metadata
    - UX: Timeline view, now/next
    - Sync: Auto refresh intervals

07) CATCHUP_DVR
    - Catch-up: Replay last X days (depends on plan/availability)
    - DVR: Cloud recording (optional / plan-based)`,
    `08) SECURITY_PARENTAL
    - Parental Control: PIN lock + category restrictions
    - Profiles: Kids mode (optional)

09) CUSTOMER_SUPPORT_24_7
    - Channels: WhatsApp / Email / Telegram (choose your stack)
    - SLA: Response time targets (ex: < 2h)
    - Helpdesk: FAQ + troubleshooting guides

10) SUBSCRIPTION_PLANS
    - Plans: 1M / 3M / 12M
    - Pricing: EUR 11.99 / EUR 29.99 / EUR 49.99
    - Activation: Instant after validation`
  ];

  let typed = "";
  let blockIndex = 0;
  let phase = "typing";

  function escapeHtml(value) {
    return value
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function renderTyped() {
    const escaped = escapeHtml(typed);
    const highlighted = escaped
      .replace(/^\[CASTNOW IPTV\].*$/gm, '<span class="term-meta">$&</span>')
      .replace(/^\d{2}\)\s[A-Z_]+$/gm, '<span class="term-key">$&</span>');

    terminal.innerHTML = `${highlighted}<span class="type-cursor"></span>`;
    terminal.scrollTop = terminal.scrollHeight;
  }

  function tick() {
    const target = snippets.slice(0, blockIndex + 1).join("\n\n");
    const doneTypingTarget = typed === target;
    let delay = 50;

    if (phase === "typing") {
      if (!doneTypingTarget) {
        typed = target.slice(0, typed.length + 1);
        renderTyped();
      } else if (blockIndex < snippets.length - 1) {
        blockIndex += 1;
        delay = 1200;
      } else {
        phase = "waiting";
        delay = 2000;
      }
    } else {
      typed = "";
      blockIndex = 0;
      phase = "typing";
      renderTyped();
      delay = 50;
    }

    window.setTimeout(tick, delay);
  }

  renderTyped();
  window.setTimeout(tick, 120);
}

function initReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.2 }
  );

  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
}

function initTilt() {
  const tiltNodes = document.querySelectorAll("[data-tilt]");

  tiltNodes.forEach((node) => {
    node.addEventListener("pointermove", (event) => {
      const rect = node.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      const rotateY = (x - 0.5) * 10;
      const rotateX = (0.5 - y) * 10;
      node.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    node.addEventListener("pointerleave", () => {
      node.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg)";
    });
  });
}

function initCounters() {
  const counters = document.querySelectorAll(".count");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        const counter = entry.target;
        const target = Number(counter.dataset.target);
        const duration = 1300;
        const start = performance.now();

        function update(now) {
          const progress = Math.min((now - start) / duration, 1);
          const value = Math.floor(progress * target);
          counter.textContent = value.toLocaleString("en-US");
          if (progress < 1) {
            requestAnimationFrame(update);
          }
        }

        requestAnimationFrame(update);
        observer.unobserve(counter);
      });
    },
    { threshold: 0.45 }
  );

  counters.forEach((counter) => observer.observe(counter));
}

function initParticles() {
  const canvas = document.getElementById("particles");
  const ctx = canvas.getContext("2d", { alpha: true });
  const particles = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createParticle() {
    return {
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      size: Math.random() * 2 + 0.4,
      alpha: Math.random() * 0.6 + 0.2
    };
  }

  function fillParticles() {
    particles.length = 0;
    const count = Math.min(120, Math.floor((canvas.width * canvas.height) / 14000));
    for (let i = 0; i < count; i += 1) {
      particles.push(createParticle());
    }
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

      ctx.beginPath();
      ctx.fillStyle = `rgba(116, 243, 255, ${p.alpha})`;
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    });

    requestAnimationFrame(draw);
  }

  resize();
  fillParticles();
  draw();

  window.addEventListener("resize", () => {
    resize();
    fillParticles();
  });
}

initTerminalLoop();
initReveal();
initTilt();
initCounters();
initParticles();
