/* ==========================================================================
   Divya Dharshini A — Portfolio Interactivity
   Vanilla ES6+ | Lightweight, Accessible & Respects Reduced Motion
   ========================================================================== */

(() => {
  "use strict";

  const config = window.PORTFOLIO_CONFIG || {};
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     Utility Helpers
     ------------------------------------------------------------------------ */
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  const isPlaceholderValue = (val) => {
    if (!val || typeof val !== "string") return true;
    const trimmed = val.trim();
    return (
      !trimmed ||
      (trimmed.startsWith("[") && trimmed.endsWith("]"))
    );
  };

  let toastTimer = null;
  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 3200);
  }

  /* ------------------------------------------------------------------------
     Hydrate Editable Config Values Safely (textContent only — XSS-safe)
     ------------------------------------------------------------------------ */
  function hydrateFromConfig() {
    // Current Year
    const yearEl = $("#current-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    // Contact Links
    const contact = config.contact || {};
    const emailLink = $("#contact-email-link");
    if (emailLink && contact.email) {
      emailLink.textContent = contact.email;
      emailLink.href = `mailto:${contact.email}`;
    }

    const linkedinLink = $("#contact-linkedin-link");
    if (linkedinLink && contact.linkedinUrl) {
      linkedinLink.textContent = contact.linkedinLabel || contact.linkedinUrl;
      linkedinLink.href = contact.linkedinUrl;
    }

    const githubLink = $("#contact-github-link");
    if (githubLink && contact.githubUrl) {
      githubLink.textContent = contact.githubLabel || contact.githubUrl;
      githubLink.href = contact.githubUrl;
    }

    // Hero & Footer Social Icons
    $$("[data-social='github']").forEach((el) => {
      if (contact.githubUrl && !isPlaceholderValue(contact.githubUrl)) {
        el.href = contact.githubUrl;
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
      } else {
        el.href = "#contact";
        el.removeAttribute("target");
      }
    });

    $$("[data-social='linkedin']").forEach((el) => {
      if (contact.linkedinUrl && !isPlaceholderValue(contact.linkedinUrl)) {
        el.href = contact.linkedinUrl;
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
      } else {
        el.href = "#contact";
        el.removeAttribute("target");
      }
    });

    $$("[data-social='email']").forEach((el) => {
      el.href = contact.email && !isPlaceholderValue(contact.email)
        ? `mailto:${contact.email}`
        : "#contact";
    });

    // Education optional fields
    const edu = config.education || {};
    const eduPeriod = $("#edu-period");
    if (eduPeriod && edu.period) {
      eduPeriod.textContent = edu.period;
      eduPeriod.classList.toggle("placeholder-text", isPlaceholderValue(edu.period));
    }
    const eduScore = $("#edu-score");
    if (eduScore && edu.score) {
      eduScore.textContent = edu.score;
      eduScore.classList.toggle("placeholder-text", isPlaceholderValue(edu.score));
    }

    // Toolkit chips
    const toolkit = config.toolkit;
    const toolkitGrid = $("#toolkit-grid");
    if (toolkit && toolkitGrid) {
      const groups = [
        { label: "Languages", items: toolkit.languages || [] },
        { label: "Security & Concepts", items: toolkit.security || [] },
        { label: "Tools & Workflow", items: toolkit.workflow || [] },
      ];
      toolkitGrid.innerHTML = "";
      groups.forEach((group) => {
        const div = document.createElement("div");
        div.className = "toolkit-group";
        const heading = document.createElement("h3");
        heading.className = "mono";
        heading.textContent = group.label;
        const list = document.createElement("div");
        list.className = "chip-list";
        group.items.forEach((item) => {
          const chip = document.createElement("span");
          chip.className = isPlaceholderValue(item) ? "chip chip-placeholder" : "chip";
          chip.textContent = item;
          list.appendChild(chip);
        });
        div.append(heading, list);
        toolkitGrid.appendChild(div);
      });
    }

    // Projects Cards Sync
    const projects = config.projects || {};
    $$(".project-card").forEach((card) => {
      const id = card.dataset.projectId;
      const proj = projects[id];
      if (!proj) return;

      const statusEl = $(".status-tag", card);
      if (statusEl && proj.status) statusEl.textContent = proj.status;

      const titleEl = $(".project-title", card);
      if (titleEl && proj.title) titleEl.textContent = proj.title;

      const descEl = $(".project-desc", card);
      if (descEl && proj.shortDescription) descEl.textContent = proj.shortDescription;

      const chipsEl = $(".chip-list", card);
      if (chipsEl && Array.isArray(proj.technologies)) {
        chipsEl.innerHTML = "";
        proj.technologies.forEach((tech) => {
          const chip = document.createElement("span");
          chip.className = isPlaceholderValue(tech) ? "chip chip-placeholder" : "chip";
          chip.textContent = tech;
          chipsEl.appendChild(chip);
        });
      }

      const ghLink = $(".github-link", card);
      if (ghLink) {
        const span = $("span", ghLink);
        if (proj.githubUrl && !isPlaceholderValue(proj.githubUrl)) {
          ghLink.href = proj.githubUrl;
          ghLink.setAttribute("target", "_blank");
          ghLink.setAttribute("rel", "noopener noreferrer");
          ghLink.setAttribute("title", "View GitHub Repository");
          if (span) span.textContent = "GitHub";
        } else {
          ghLink.href = "#projects";
          ghLink.removeAttribute("target");
          if (span) span.textContent = "[Add Repo]";
        }
      }
    });

    // Achievements Sync
    const achievements = config.achievements || {};
    const mapAch = [
      { selector: "#ach-hackathons", items: achievements.hackathons },
      { selector: "#ach-technical", items: achievements.technical },
      { selector: "#ach-academic", items: achievements.academic },
    ];
    mapAch.forEach(({ selector, items }) => {
      const ul = $(selector);
      if (!ul || !Array.isArray(items)) return;
      ul.innerHTML = "";
      items.forEach((entry) => {
        const li = document.createElement("li");
        if (entry.verified) li.classList.add("verified");
        const title = document.createElement("span");
        title.className = "ach-title";
        title.textContent = entry.title || "";
        const meta = document.createElement("span");
        meta.className = "ach-meta";
        meta.textContent = entry.meta || "";
        li.append(title, meta);
        ul.appendChild(li);
      });
    });

    // Form Mode Badge
    const formBadge = $("#form-mode-badge");
    if (formBadge) {
      if (config.formEndpoint && config.formEndpoint.trim()) {
        formBadge.textContent = "Live Endpoint";
      } else {
        formBadge.textContent = "Preview Mode";
      }
    }
  }

  /* ------------------------------------------------------------------------
     Sticky Header, Back to Top & Active Section Highlighting
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const header = $("#site-header");
    const backToTop = $("#back-to-top");
    const menuToggle = $("#menu-toggle");
    const mobileNav = $("#mobile-nav");
    const navLinks = $$(".nav-link");
    const mobileLinks = $$(".mobile-nav-link");
    const sections = $$("main section[id]");

    const updateScrollState = () => {
      const y = window.scrollY;
      if (header) header.classList.toggle("scrolled", y > 24);
      if (backToTop) backToTop.classList.toggle("visible", y > 480);
    };
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });

    if (backToTop) {
      backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
      });
    }

    const setMenuOpen = (open) => {
      if (!menuToggle || !mobileNav) return;
      menuToggle.classList.toggle("open", open);
      menuToggle.setAttribute("aria-expanded", String(open));
      mobileNav.classList.toggle("open", open);
      mobileNav.setAttribute("aria-hidden", String(!open));
      document.body.classList.toggle("menu-open", open);
    };

    if (menuToggle) {
      menuToggle.addEventListener("click", () => {
        const isOpen = menuToggle.classList.contains("open");
        setMenuOpen(!isOpen);
      });
    }

    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 820) setMenuOpen(false);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && mobileNav && mobileNav.classList.contains("open")) {
        setMenuOpen(false);
      }
    });

    // Active section observer
    if ("IntersectionObserver" in window && sections.length) {
      const setActive = (id) => {
        [...navLinks, ...mobileLinks].forEach((link) => {
          link.classList.toggle("active", link.dataset.section === id);
        });
      };

      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          if (visible.length) setActive(visible[0].target.id);
        },
        {
          rootMargin: "-25% 0px -55% 0px",
          threshold: [0.1, 0.35, 0.6],
        }
      );

      sections.forEach((sec) => observer.observe(sec));
    }
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const elements = $$(".reveal");
    if (!elements.length) return;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -24px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     Cursor-Tracking Spotlight Glow on Cards
     ------------------------------------------------------------------------ */
  function initSpotlightCards() {
    if (prefersReducedMotion) return;
    $$(".spotlight-card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Subtle Terminal Typing Effect in Hero
     ------------------------------------------------------------------------ */
  function initTerminalTyping() {
    const el = $("#typed-cmd");
    if (!el || prefersReducedMotion) return;

    const commands = ["whoami", "cat profile.json", "status --cyber"];
    let cmdIndex = 0;
    let charIndex = commands[0].length;
    let deleting = false;

    const tick = () => {
      const current = commands[cmdIndex];
      if (!deleting) {
        charIndex += 1;
        el.textContent = current.slice(0, charIndex);
        if (charIndex >= current.length) {
          deleting = true;
          setTimeout(tick, 2400);
          return;
        }
        setTimeout(tick, 75);
      } else {
        charIndex -= 1;
        el.textContent = current.slice(0, charIndex);
        if (charIndex <= 0) {
          deleting = false;
          cmdIndex = (cmdIndex + 1) % commands.length;
          setTimeout(tick, 320);
          return;
        }
        setTimeout(tick, 38);
      }
    };

    setTimeout(() => {
      deleting = true;
      tick();
    }, 2800);
  }

  /* ------------------------------------------------------------------------
     Accessible Modal Controller
     ------------------------------------------------------------------------ */
  let lastFocusedElement = null;

  function openModal(modal) {
    if (!modal) return;
    lastFocusedElement = document.activeElement;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    const closeBtn = $(".modal-close", modal);
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  function initModals() {
    const projectModal = $("#project-modal");
    const resumeModal = $("#resume-modal");

    // Project Modal Open
    const openProjectDetails = (id) => {
      const proj = (config.projects || {})[id];
      if (!proj || !projectModal) return;

      $("#modal-project-code").textContent = proj.code || "PROJECT";
      $("#modal-project-status").textContent = proj.status || "[Add Status]";
      $("#modal-project-title").textContent = proj.title || "";
      $("#modal-project-desc").textContent = proj.fullDescription || proj.shortDescription || "";
      $("#modal-project-note").textContent = proj.notes || "";

      const objList = $("#modal-project-objectives");
      objList.innerHTML = "";
      (proj.objectives || []).forEach((obj) => {
        const li = document.createElement("li");
        li.textContent = obj;
        objList.appendChild(li);
      });

      const techWrap = $("#modal-project-tech");
      techWrap.innerHTML = "";
      (proj.technologies || []).forEach((tech) => {
        const chip = document.createElement("span");
        chip.className = isPlaceholderValue(tech) ? "chip chip-placeholder" : "chip";
        chip.textContent = tech;
        techWrap.appendChild(chip);
      });

      const ghBtn = $("#modal-github-btn");
      const ghLabel = $("#modal-github-label");
      if (proj.githubUrl && !isPlaceholderValue(proj.githubUrl)) {
        ghBtn.href = proj.githubUrl;
        ghBtn.setAttribute("target", "_blank");
        ghBtn.setAttribute("rel", "noopener noreferrer");
        ghBtn.classList.remove("disabled-link");
        ghLabel.textContent = "View on GitHub";
      } else {
        ghBtn.href = "#";
        ghBtn.removeAttribute("target");
        ghBtn.classList.add("disabled-link");
        ghLabel.textContent = "GitHub Repo Pending (config.js)";
      }

      openModal(projectModal);
    };

    $$(".open-project-modal").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        openProjectDetails(btn.dataset.projectId);
      });
    });

    $$(".project-card").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (e.target.closest("a, button")) return;
        openProjectDetails(card.dataset.projectId);
      });
    });

    $$(".github-link").forEach((link) => {
      link.addEventListener("click", (e) => {
        const id = link.dataset.projectId;
        const proj = (config.projects || {})[id];
        if (!proj || isPlaceholderValue(proj.githubUrl)) {
          e.preventDefault();
          e.stopPropagation();
          showToast("Add this project's GitHub URL inside config.js");
        }
      });
    });

    const modalGhBtn = $("#modal-github-btn");
    if (modalGhBtn) {
      modalGhBtn.addEventListener("click", (e) => {
        if (modalGhBtn.classList.contains("disabled-link")) {
          e.preventDefault();
          showToast("Set githubUrl for this project inside config.js");
        }
      });
    }

    // Close controls
    $("#close-project-modal")?.addEventListener("click", () => closeModal(projectModal));
    $("#modal-done-btn")?.addEventListener("click", () => closeModal(projectModal));
    $("#close-resume-modal")?.addEventListener("click", () => closeModal(resumeModal));
    $("#resume-modal-ok")?.addEventListener("click", () => closeModal(resumeModal));

    // Backdrop click
    [projectModal, resumeModal].forEach((modal) => {
      if (!modal) return;
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal(modal);
      });
    });

    // Escape key
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      if (projectModal?.classList.contains("open")) closeModal(projectModal);
      if (resumeModal?.classList.contains("open")) closeModal(resumeModal);
    });

    // Download Resume buttons
    $$(".resume-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const url = (config.resumeUrl || "").trim();
        if (url) {
          const link = document.createElement("a");
          link.href = url;
          link.download = config.resumeFilename || "Divya_Dharshini_A_Resume.pdf";
          link.rel = "noopener";
          document.body.appendChild(link);
          link.click();
          link.remove();
          showToast("Downloading resume...");
        } else {
          openModal(resumeModal);
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     Copy Email Button
     ------------------------------------------------------------------------ */
  function initCopyEmail() {
    const btn = $("#copy-email-btn");
    if (!btn) return;
    btn.addEventListener("click", async () => {
      const email = config.contact?.email || "divyadasskohi@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied: ${email}`);
      } catch {
        showToast(`Email: ${email}`);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Contact Form Validation & Submission Handler
     ------------------------------------------------------------------------ */
  function initContactForm() {
    const form = $("#contact-form");
    if (!form) return;

    const statusEl = $("#form-status");
    const submitBtn = $("#submit-btn");
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const fields = {
      name: { input: $("#name"), error: $("#error-name"), label: "Please enter your name." },
      email: { input: $("#email"), error: $("#error-email"), label: "Please enter a valid email address." },
      subject: { input: $("#subject"), error: $("#error-subject"), label: "Please enter a subject." },
      message: { input: $("#message"), error: $("#error-message"), label: "Please write a brief message (at least 10 characters)." },
    };

    const setFieldError = (key, msg) => {
      const field = fields[key];
      if (!field) return;
      field.error.textContent = msg;
      field.input.classList.toggle("invalid", Boolean(msg));
    };

    Object.keys(fields).forEach((key) => {
      fields[key].input.addEventListener("input", () => setFieldError(key, ""));
    });

    const showStatus = (type, messageNode) => {
      statusEl.className = `form-status show ${type}`;
      statusEl.innerHTML = "";
      if (typeof messageNode === "string") {
        statusEl.textContent = messageNode;
      } else {
        statusEl.appendChild(messageNode);
      }
    };

    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      // Honeypot check
      if ($("#website")?.value) return;

      let valid = true;
      const nameVal = fields.name.input.value.trim();
      const emailVal = fields.email.input.value.trim();
      const subjectVal = fields.subject.input.value.trim();
      const messageVal = fields.message.input.value.trim();

      if (nameVal.length < 2) {
        setFieldError("name", fields.name.label);
        valid = false;
      }
      if (!emailPattern.test(emailVal)) {
        setFieldError("email", fields.email.label);
        valid = false;
      }
      if (subjectVal.length < 2) {
        setFieldError("subject", fields.subject.label);
        valid = false;
      }
      if (messageVal.length < 10) {
        setFieldError("message", fields.message.label);
        valid = false;
      }

      if (!valid) {
        showStatus("error", "Please review the highlighted fields and try again.");
        return;
      }

      const endpoint = (config.formEndpoint || "").trim();

      if (!endpoint) {
        // Preview Mode — honest feedback + optional mailto fallback
        const wrapper = document.createElement("span");
        wrapper.append("Validation passed! This form is currently in preview mode because no backend endpoint is configured in ");
        const codeEl = document.createElement("code");
        codeEl.textContent = "config.js";
        wrapper.append(codeEl, ". ");

        const targetEmail = config.contact?.email || "";
        if (targetEmail && !isPlaceholderValue(targetEmail)) {
          const mailto = document.createElement("a");
          mailto.href = `mailto:${targetEmail}?subject=${encodeURIComponent(subjectVal)}&body=${encodeURIComponent(`From: ${nameVal} (${emailVal})\n\n${messageVal}`)}`;
          mailto.textContent = "Send via your email app instead →";
          wrapper.append(mailto);
        } else {
          wrapper.append("Add your Formspree/Web3Forms endpoint or email address in config.js to receive messages directly.");
        }

        showStatus("info", wrapper);
        showToast("Preview mode — connect formEndpoint in config.js");
        return;
      }

      // Live Endpoint Submission
      submitBtn.disabled = true;
      const originalText = submitBtn.querySelector("span").textContent;
      submitBtn.querySelector("span").textContent = "Transmitting...";

      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { Accept: "application/json", "Content-Type": "application/json" },
          body: JSON.stringify({
            name: nameVal,
            email: emailVal,
            subject: subjectVal,
            message: messageVal,
          }),
        });

        if (res.ok) {
          form.reset();
          showStatus("success", "Message sent successfully. Thank you for reaching out!");
          showToast("Message transmitted successfully.");
        } else {
          showStatus("error", "Unable to send your message right now. Please try again or reach out directly via email.");
        }
      } catch {
        showStatus("error", "Network error while sending your message. Please try again later.");
      } finally {
        submitBtn.disabled = false;
        submitBtn.querySelector("span").textContent = originalText;
      }
    });
  }

  /* ------------------------------------------------------------------------
     Ambient Cyber Network Canvas
     ------------------------------------------------------------------------ */
  function initCyberCanvas() {
    const canvas = $("#cyber-canvas");
    if (!canvas || prefersReducedMotion) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = null;
    let nodes = [];
    const mouse = { x: null, y: null, radius: 130 };

    const createNodes = () => {
      const count = width < 768 ? 26 : Math.min(62, Math.floor((width * height) / 22000));
      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.34,
        vy: (Math.random() - 0.5) * 0.34,
        r: Math.random() * 1.5 + 1.1,
        accent: i % 3 === 0 ? "purple" : i % 3 === 1 ? "blue" : "cyan",
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createNodes();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const maxDist = width < 768 ? 115 : 145;

      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;

        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.16;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle =
              a.accent === "purple" || b.accent === "purple"
                ? `rgba(168, 85, 247, ${alpha * 0.92})`
                : a.accent === "blue" || b.accent === "blue"
                  ? `rgba(59, 130, 246, ${alpha * 0.95})`
                  : `rgba(0, 229, 255, ${alpha})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }

        if (mouse.x !== null && mouse.y !== null) {
          const dx = a.x - mouse.x;
          const dy = a.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < mouse.radius) {
            const alpha = (1 - dist / mouse.radius) * 0.28;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(0, 229, 255, ${alpha})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle =
          a.accent === "purple"
            ? "rgba(168, 85, 247, 0.58)"
            : a.accent === "blue"
              ? "rgba(59, 130, 246, 0.58)"
              : "rgba(0, 229, 255, 0.58)";
        ctx.fill();
      }

      rafId = requestAnimationFrame(draw);
    };

    const handleVisibility = () => {
      if (document.hidden) {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!rafId) {
        rafId = requestAnimationFrame(draw);
      }
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    }, { passive: true });
    window.addEventListener("pointerleave", () => {
      mouse.x = null;
      mouse.y = null;
    });
    document.addEventListener("visibilitychange", handleVisibility);

    resize();
    rafId = requestAnimationFrame(draw);
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    hydrateFromConfig();
    initNavigation();
    initScrollReveal();
    initSpotlightCards();
    initTerminalTyping();
    initModals();
    initCopyEmail();
    initContactForm();
    initCyberCanvas();
  });
})();
