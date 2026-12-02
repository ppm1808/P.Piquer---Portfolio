// =========================================
// PIQUER - PORTFOLIO
// PÁGINAS DE PROYECTO (parte común)
// Cada proyecto tiene su propio HTML con su propia estructura;
// este archivo rellena lo que comparten: título, colores, datos,
// textos, enlace al siguiente proyecto y las imágenes/vídeos.
// =========================================

(() => {
    "use strict";

    const id = document.body.dataset.project;
    let i = PROJECTS.findIndex((p) => p.id === id);
    if (i < 0) i = 0;

    const p = PROJECTS[i];
    const next = PROJECTS[(i + 1) % PROJECTS.length];
    const $ = (s) => document.querySelector(s);

    // Algunas páginas usan otro título (en data-title, con | para el salto de línea)
    const title = (document.body.dataset.title || p.title).replace("|", "\n");
    const plain = title.replace("\n", " ");

    document.title = `${plain} — Piquer`;

    // Colores del proyecto
    document.body.style.backgroundColor = p.bg;
    document.body.style.color = p.fg;
    document.body.style.setProperty("--ink", p.fg);
    document.body.style.setProperty("--alt", p.alt);

    $(".proj-count").textContent = `${i + 1} / ${PROJECTS.length}`;
    $(".back").href = `index.html#proyecto-${p.id}`;
    $(".proj-type").textContent = p.type;

    // Título con las mismas letras interactivas del inicio
    const h1 = $(".proj-title");
    h1.innerHTML = title.split("\n").map((l) => `<span class="pl">${l}</span>`).join("");
    interactive(h1);
    h1.setAttribute("aria-label", plain);

    // Datos
    $(".proj-meta").innerHTML = [["AÑO", p.year], ["ROL", p.role], ["DISCIPLINAS", p.tools]]
        .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)
        .join("");

    // Texto
    const tx = $(".proj-text");
    if (tx) tx.innerHTML = p.text.map((t) => `<p>${t}</p>`).join("");

    // Enlace a Behance (si el proyecto lo tiene)
    document.querySelectorAll("[data-behance]").forEach((a) => {
        if (p.behance) a.href = p.behance;
        else a.remove();
    });

    // Siguiente proyecto
    $(".proj-next").href = next.href;
    $(".proj-next-title").textContent = next.title.replace("\n", " ");

    // Imágenes, GIF y vídeos: cada hueco [data-src] se rellena solo
    document.querySelectorAll("[data-src]").forEach((slot) => {
        slot.append(mediaEl(slot.dataset.src, slot.dataset.alt));
    });

    document.querySelectorAll(".flyer-card").forEach((card) => {
        card.addEventListener("click", () => {
            const flipped = card.classList.toggle("is-flipped");
            card.setAttribute("aria-pressed", String(flipped));
            card.setAttribute("aria-label", flipped
                ? `Póster de ${card.dataset.poster}; pulsa para volver al flyer ${card.dataset.flyer}`
                : `Flyer ${card.dataset.flyer}; pulsa para ver el póster de ${card.dataset.poster}`);
        });
    });

    // Los vídeos solo se reproducen mientras se ven
    const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
            if (e.isIntersecting) e.target.play().catch(() => {});
            else e.target.pause();
        });
    }, { threshold: 0.25 });

    document.querySelectorAll("video").forEach((v) => io.observe(v));

    const chain = document.querySelector(".chain-art");
    if (chain) {
        const panels = [...chain.querySelectorAll(".chain-panel")];

        const revealChainPanels = (e) => {
            if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;
            const rect = chain.getBoundingClientRect();
            const progress = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
            const index = Math.min(panels.length - 1, Math.floor(progress * panels.length));
            panels.forEach((panel, i) => {
                if (i <= index) panel.classList.add("is-revealed");
            });
        };

        chain.addEventListener("pointermove", revealChainPanels);
    }
})();
