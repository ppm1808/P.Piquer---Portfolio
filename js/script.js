// =========================================
// PIQUER - PORTFOLIO
// INICIO: portada, proyectos y contacto
// (necesita js/common.js cargado antes)
// =========================================

(() => {
    "use strict";

    const main = document.querySelector("main");
    // ---------- Letras interactivas: PIQUER. y COSAS QUE HE HECHO. ----------

    const nameEl = document.querySelector(".hero-name");
    const introSection = document.querySelector(".next-section");
    const introTitle = introSection.querySelector("h2");

    const contactLink = document.querySelector(".contact-link");
    if (contactLink) contactLink.dataset.cursor = "ESCRÍBEME";

    // Las letras mantienen su interacción sin depender de instrucciones de cursor.
    interactive(nameEl);
    interactive(introTitle);

    const home = document.querySelector(".hero");
    const homePhotoLayer = document.querySelector(".home-photo-layer");
    if (home && homePhotoLayer && matchMedia("(pointer: fine)").matches) {
        const rotations = [-8, 6, 5, -5, -4, 8, -7, 6, 5, -6, 4, -9, -7, 7, -5, 6];
        let nextPhoto = 0;
        let lastX = null;
        let lastY = null;

        const stampPhoto = (index, x, y) => {
            const photo = document.createElement("figure");
            photo.className = "home-photo";
            photo.style.setProperty("--x", `${x}px`);
            photo.style.setProperty("--y", `${y}px`);
            photo.style.setProperty("--rotation", `${rotations[index]}deg`);
            photo.style.setProperty("--i", index);

            const image = new Image();
            image.alt = "";
            const src = `media/img/home/home${String(index + 1).padStart(2, "0")}.jpg`;
            image.addEventListener("error", () => {
                console.error(`No se pudo cargar ${src}`);
                photo.remove();
            }, { once: true });
            image.src = src;
            photo.append(image);
            homePhotoLayer.append(photo);
            requestAnimationFrame(() => photo.classList.add("is-visible"));
        };

        home.addEventListener("pointermove", (event) => {
            if (event.pointerType !== "mouse") return;
            const rect = home.getBoundingClientRect();
            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            if (lastX !== null && Math.hypot(x - lastX, y - lastY) < 52) return;

            stampPhoto(nextPhoto, x, y);
            nextPhoto = (nextPhoto + 1) % rotations.length;
            lastX = x;
            lastY = y;
        });

        home.addEventListener("pointerleave", () => {
            const stamps = [...homePhotoLayer.querySelectorAll(".home-photo")];
            stamps.forEach((photo) => photo.classList.remove("is-visible"));
            setTimeout(() => stamps.forEach((photo) => photo.remove()), 500);
            nextPhoto = 0;
            lastX = null;
            lastY = null;
        });
    }

    // ---------- Sección de proyectos ----------

    const work = document.createElement("section");
    work.className = "work";
    work.id = "proyectos";
    work.style.setProperty("--n", PROJECTS.length);
    work.innerHTML = `
        <div class="work-stage is-swap">
            <div class="work-type"></div>
            <h2 class="work-title"></h2>
            <div class="work-card"></div>
            <div class="work-count"></div>
            <a class="work-link" href="#"></a>
        </div>`;
    main.append(work);

    const stage = work.querySelector(".work-stage");
    const ttl = work.querySelector(".work-title");
    const typ = work.querySelector(".work-type");
    const card = work.querySelector(".work-card");
    const cnt = work.querySelector(".work-count");
    const link = work.querySelector(".work-link");

    let idx = -1;
    let want = 0;
    let busy = false;

    function letters(text) {
        let i = 0;
        return text.split("\n").map((line) =>
            `<span class="line">${[...line].map((c) =>
                `<span class="ch" style="--i:${i++}">${c}</span>`
            ).join("")}</span>`
        ).join("");
    }

    function setMedia(p) {
        card.textContent = "";
        card.append(mediaEl(p.img, p.title.replace("\n", " ")));
    }

    // Cambio de proyecto: se deshace el título y cambian los textos y colores.
    function show(i) {
        if (i === idx) return;
        want = i;
        if (busy) return;
        busy = true;
        if (idx >= 0) stage.classList.add("is-swap");

        setTimeout(() => {
            idx = want;
            const p = PROJECTS[idx];
            const name = p.title.replace("\n", " ");
            ttl.innerHTML = letters(p.title);
            ttl.setAttribute("aria-label", name);
            typ.textContent = p.type;
            cnt.textContent = `${idx + 1} / ${PROJECTS.length}`;
            stage.style.setProperty("--bg", p.bg);
            stage.style.setProperty("--fg", p.fg);
            stage.style.setProperty("--ink", p.fg);
            stage.style.setProperty("--alt", p.alt);
            stage.dataset.cursor = `${p.pill} ↗`;

            // Al hacer clic se abre la página de ese proyecto (cada una tiene su propio HTML)
            link.href = p.href;
            link.setAttribute("aria-label", `Ver proyecto ${name}`);

            requestAnimationFrame(() => requestAnimationFrame(() => {
                stage.classList.remove("is-swap");
                busy = false;
                if (want !== idx) show(want);
            }));
        }, idx < 0 ? 0 : 450);
    }

    // ---------- La imagen sube con el scroll ----------
    // Cada proyecto ocupa un tramo de scroll: la imagen entra por abajo, cruza la
    // pantalla y sale por arriba. Se queda en el punto del eje Y donde pares de hacer scroll.

    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cardY = 0;
    let cardTarget = 0;
    let lastSeg = -1;

    function onScroll() {
        const r = work.getBoundingClientRect();
        const span = work.offsetHeight - innerHeight;
        const p = Math.min(0.999, Math.max(0, -r.top / span));
        const q = p * PROJECTS.length;
        const seg = Math.floor(q);
        const t = q - seg;

        // Recorrido: de justo debajo de la pantalla (t = 0) a justo encima (t = 1)
        const travel = (stage.clientHeight + card.offsetHeight) / 2 + 20;
        cardTarget = travel * (1 - 2 * t);

        // Al cambiar de proyecto la imagen nueva ya espera abajo, fuera de la pantalla
        if (seg !== lastSeg) {
            lastSeg = seg;
            setMedia(PROJECTS[seg]);
            cardY = cardTarget;
        }

        show(seg);
    }

    (function followScroll() {
        cardY += (cardTarget - cardY) * (reduceMotion ? 1 : 0.15);
        card.style.transform = `translateY(${cardY.toFixed(1)}px)`;
        requestAnimationFrame(followScroll);
    })();

    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    onScroll();

    // Al volver desde la página de un proyecto (index.html#proyecto-alaia)
    // la web se coloca en ese proyecto.
    const m = location.hash.match(/^#proyecto-(.+)$/);
    if (m) {
        const k = PROJECTS.findIndex((p) => p.id === m[1]);
        if (k >= 0) {
            requestAnimationFrame(() => {
                const seg = (work.offsetHeight - innerHeight) / PROJECTS.length;
                scrollTo({ top: work.offsetTop + (k + 0.5) * seg, behavior: "instant" });
            });
        }
    }

    // ---------- Contacto ----------

    const foot = document.createElement("footer");
    foot.className = "contact";
    foot.id = "contacto";
    foot.innerHTML = `
        <canvas class="pen-canvas"></canvas>
        <div class="contact-top">
            <button type="button" class="contact-clear" data-cursor="BORRAR">BORRAR ✕</button>
        </div>
        <h2 class="contact-title" data-cursor="ESCRÍBEME">HABLEMOS.</h2>
        <div class="contact-row">
            <a href="mailto:piquercontacto@gmail.com" data-cursor="DI HOLA">piquercontacto@gmail.com</a>
            <span>© 2026 PIQUER</span>
        </div>`;
    main.append(foot);

    interactive(foot.querySelector(".contact-title"));

    // ---------- Bolígrafo en la sección de contacto ----------

    const pen = foot.querySelector(".pen-canvas");
    const pctx = pen.getContext("2d");
    let prev = null;

    function sizePen() {
        const r = foot.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        pen.width = r.width * dpr;
        pen.height = r.height * dpr;
        pctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        pctx.lineCap = "round";
        pctx.lineJoin = "round";
        pctx.strokeStyle = "#171717";
    }

    sizePen();
    addEventListener("resize", sizePen);

    foot.addEventListener("pointermove", (e) => {
        if (e.pointerType === "touch") return;
        const r = foot.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;

        if (prev) {
            // Trazo fino: más rápido = más fino, como un bolígrafo
            const d = Math.hypot(x - prev.x, y - prev.y);
            pctx.lineWidth = Math.max(1.1, 2.8 - d * 0.04);
            pctx.beginPath();
            pctx.moveTo(prev.x, prev.y);
            pctx.lineTo(x, y);
            pctx.stroke();
        }
        prev = { x, y };
    });

    foot.addEventListener("pointerleave", () => { prev = null; });

    foot.querySelector(".contact-clear").addEventListener("click", () => {
        pctx.clearRect(0, 0, pen.width, pen.height);
    });
})();
