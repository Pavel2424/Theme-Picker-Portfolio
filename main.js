    const themes = {
      light: { bg: "#ffffff", text: "#222", card: "rgba(255,255,255,0.85)", btnBg: "#e0e0e0", btnText: "#000", accent: "#3b82f6" },
      dark: { bg: "#121212", text: "#fff", card: "rgba(30,30,30,0.9)", btnBg: "#333", btnText: "#fff", accent: "#22d3ee" },
      blue: { bg: "#0f172a", text: "#38bdf8", card: "rgba(15,23,42,0.9)", btnBg: "#1e293b", btnText: "#fff", accent: "#38bdf8" }
    };

    function applyTheme(t) {
      document.documentElement.style.setProperty("--bg-color", t.bg);
      document.documentElement.style.setProperty("--text-color", t.text);
      document.documentElement.style.setProperty("--card-bg", t.card);
      document.documentElement.style.setProperty("--btn-bg", t.btnBg);
      document.documentElement.style.setProperty("--btn-text", t.btnText);
      document.documentElement.style.setProperty("--accent", t.accent);
    }

    function setTheme(name) {
      applyTheme(themes[name]);
      localStorage.setItem("theme", name);
      localStorage.removeItem("customColor");
    }

    const picker = document.getElementById("colorPicker");
    picker.addEventListener("input", e => {
      applyTheme({ bg: e.target.value, text: "#fff", card: "rgba(0,0,0,0.4)", btnBg: "#000", btnText: "#fff", accent: "#fff" });
      localStorage.setItem("customColor", e.target.value);
      localStorage.removeItem("theme");
    });

    const savedTheme = localStorage.getItem("theme");
    const customColor = localStorage.getItem("customColor");
    if (savedTheme) setTheme(savedTheme);
    if (customColor) { picker.value = customColor; picker.dispatchEvent(new Event("input")); }

    // Scroll animations
    const sections = document.querySelectorAll("section");
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    }, { threshold: 0.2 });
    sections.forEach(sec => observer.observe(sec));