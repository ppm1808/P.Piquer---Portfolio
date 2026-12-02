// =========================================
// PIQUER - PORTFOLIO
// COMÚN: datos de proyectos y utilidades
// (se carga en index.html y en proyecto.html)
// =========================================

// ---------- TUS PROYECTOS: edita aquí ----------
// Cada proyecto tiene su propia página HTML (campo "href"). Los textos de la pastilla,
// los colores y los nombres de imagen de la tarjeta son propuestas mías: cámbialos.
// "title" admite salto de línea con \n. "id" se usa para volver desde la página
// del proyecto a su sitio en la portada (index.html#proyecto-alaia).

const PROJECTS = [
    {
        id: "pantalla-itinerante",
        href: "proyecto-pantalla-itinerante.html",
        title: "PANTALLA\nITINERANTE",
        type: "FOTOGRAFÍA / DOCUMENTACIÓN",
        pill: "CINE Y DERECHOS",
        bg: "#f4f1e9", fg: "#171717", alt: "#405cff",
        img: "media/img/pantalla-itinerante.jpg",
        year: "2026",
        role: "PRODUCCIÓN Y DOCUMENTACIÓN",
        tools: "FOTOGRAFÍA · VÍDEO · REDES SOCIALES",
        text: [
            "La Pantalla Itinerante es uno de los cinco programas de Fundación Ixcanul, la fundación que usa el cine para defender los derechos humanos y el medio ambiente en Guatemala.",
            "De junio a octubre de 2026 hice allí mis prácticas de cooperación (Programa Meridies, UPV) y fui la documentadora de varias de sus proyecciones: fotografía y vídeo, contenidos para redes sociales y reuniones semanales con los responsables de comunicación, colaborando con otras entidades.",
            "Estas son las proyecciones que documenté."
        ]
    },
    {
        id: "alaia",
        href: "proyecto-alaia.html",
        title: "ALAIA",
        type: "BRANDING / DISEÑO GRÁFICO",
        pill: "LA MARCA",
        bg: "#405cff", fg: "#f4f1e9", alt: "#e8ef48",
        img: "media/img/alaia/alaia01.jpg",
        behance: "https://www.behance.net/gallery/250372053/ALAIA-VISUAL-IDENTITYCREATIVE-DIRECTION",
        year: "2026",
        role: "IDENTIDAD VISUAL Y DIRECCIÓN CREATIVA",
        tools: "IDENTIDAD VISUAL · DIRECCIÓN CREATIVA · WEB · FOTOGRAFÍA",
        text: [
            "ALAIA es una marca de charms hechos a mano en Valencia a partir de materiales reciclados. Inspirada en el placer de coleccionar, transforma objetos cotidianos en piezas únicas con carácter propio. Cada charm está diseñado para combinarse, intercambiarse y formar parte de una colección en constante evolución. Porque uno nunca es suficiente.",
            "En ALAIA construimos un universo visual crudo, caótico y coleccionable. La dirección creativa mezcla fotografía con flash, tipografías agresivas y composiciones saturadas para transmitir acumulación, exceso y adicción. No podrás parar."
        ]
    },
    {
        id: "web",
        href: "proyecto-web.html",
        title: "DISEÑO\nWEB",
        type: "DISEÑO WEB",
        pill: "MEMORIA COLECTIVA",
        bg: "#e8ef48", fg: "#171717", alt: "#405cff",
        img: "media/img/geografia-de-encuentros.jpg",
        year: "2026",
        role: "DISEÑO WEB",
        tools: "DISEÑO WEB · MAPA INTERACTIVO · DATOS",
        text: [
            "Geografía de Encuentros es el archivo web de las proyecciones de la Pantalla Itinerante, desde 2016 hasta hoy.",
            "Es un mapa interactivo de Guatemala separado por departamentos. Al entrar en uno aparece el listado de los lugares a los que ha llegado la pantalla.",
            "El título de cada proyección lleva a una ficha con sus datos (año, lugar, anfitrión, idioma de la región, película, director y país) y una fotografía recortada con la silueta del departamento.",
            "Parte del trabajo fue ordenar y agrupar por departamentos los datos de las proyecciones."
        ]
    },
    {
        id: "flyers-ixcanul",
        href: "proyecto-flyer-ixcanul.html",
        title: "FLYERS\nIXCANUL",
        type: "FUNDACIÓN IXCANUL / DISEÑO GRÁFICO",
        pill: "CINE CON CAUSA",
        bg: "#f4f1e9", fg: "#171717", alt: "#405cff",
        img: "media/img/flyer-ixcanul.jpg",
        year: "2026",
        role: "DISEÑO GRÁFICO",
        tools: "DISEÑO GRÁFICO · IMPRESIÓN",
        text: [
            "<strong class=\"proj-lead\">Una película puede ser el inicio de una gran conversación.</strong><br>Programa de mano coleccionable para Fundación Ixcanul: cuatro versiones pensadas para acercar el cine y la fundación a distintos públicos."
        ]
    }
];

// ---------- PALETA ----------
// Azul #405cff · Crema #f4f1e9 · Amarillo #e8ef48 (y negro #171717 para textos).
// Cada proyecto usa una combinación fija: bg (fondo), fg (texto) y alt (letras en cursiva).

// ---------- Imagen, GIF o vídeo, con hueco de reserva si todavía no existe ----------

function mediaEl(src, alt) {
    const isVideo = /\.(mp4|webm|mov)$/i.test(src);
    const el = isVideo ? document.createElement("video") : new Image();

    el.onerror = () => {
        const d = document.createElement("div");
        d.className = "ph";
        d.textContent = src;
        el.replaceWith(d);
    };

    if (isVideo) {
        // Vídeo corto en bucle, sin sonido (funciona como un GIF pero pesa mucho menos)
        el.muted = true;
        el.loop = true;
        el.autoplay = true;
        el.playsInline = true;
        el.preload = "metadata";
        el.setAttribute("muted", "");
        el.setAttribute("playsinline", "");
        el.setAttribute("aria-label", alt || "");
    } else {
        el.alt = alt || "";
    }

    el.src = src;
    return el;
}

// ---------- Texto que se descifra ----------

const GLYPHS = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ✳/*+";

function scramble(el, text, ms = 420) {
    cancelAnimationFrame(el._raf);
    const t0 = performance.now();
    (function tick(now) {
        const k = Math.min(1, (now - t0) / ms);
        el.textContent = [...text].map((c, i) =>
            c === " " || i < k * text.length
                ? c
                : GLYPHS[(Math.random() * GLYPHS.length) | 0]
        ).join("");
        if (k < 1) el._raf = requestAnimationFrame(tick);
    })(t0);
}

// ---------- Letras interactivas ----------
// letterize: separa un texto en letras (respeta <br> y los <span> que ya tenga).
// interactive: al pasar el cursor por una letra cambia su estilo
// (cursiva de color, solo contorno, inclinada). Los colores son fijos.

function letterize(el) {
    el.setAttribute("aria-label", el.textContent.replace(/\s+/g, " ").trim());

    (function walk(node) {
        [...node.childNodes].forEach((n) => {
            if (n.nodeType === 3) {
                const frag = document.createDocumentFragment();
                [...n.textContent].forEach((ch) => {
                    if (/\s/.test(ch)) {
                        frag.append(ch);
                    } else {
                        const s = document.createElement("span");
                        s.className = "lt";
                        s.textContent = ch;
                        frag.append(s);
                    }
                });
                n.replaceWith(frag);
            } else if (n.nodeType === 1 && n.tagName !== "BR") {
                walk(n);
            }
        });
    })(el);
}

function interactive(title) {
    letterize(title);

    const styles = ["", "alt1", "alt2", "alt3"];

    title.querySelectorAll(".lt").forEach((s) => {
        s.addEventListener("pointerenter", () => {
            s.className = "lt " + styles[(Math.random() * styles.length) | 0];
        });
    });
}

// ---------- Cursor personalizado y pastilla ----------

(() => {
    const cc = document.querySelector(".custom-cursor");

    if (cc) {
        addEventListener("pointermove", (e) => {
            if (e.pointerType !== "mouse") return;
            cc.style.left = e.clientX + "px";
            cc.style.top = e.clientY + "px";
            cc.classList.add("is-visible");

            // En la sección de contacto el cursor es un bolígrafo
            cc.classList.toggle("is-pen", !!(e.target.closest && e.target.closest(".contact")));
        });

        document.addEventListener("pointerleave", () => cc.classList.remove("is-visible"));
        document.addEventListener("pointerdown", () => cc.classList.add("is-clicking"));
        document.addEventListener("pointerup", () => cc.classList.remove("is-clicking"));
    }

    if (!matchMedia("(pointer: fine)").matches) return;

    // Pastilla que sigue al cursor con un poco de retraso y cambia según [data-cursor]
    const pill = document.createElement("div");
    pill.className = "cursor-pill";
    document.body.append(pill);

    let tx = 0, ty = 0, x = 0, y = 0, current = "";

    addEventListener("pointermove", (e) => {
        tx = e.clientX;
        ty = e.clientY;
        const t = e.target.closest ? e.target.closest("[data-cursor]") : null;
        const text = t ? t.dataset.cursor : "";

        if (text !== current) {
            current = text;
            pill.classList.toggle("on", !!text);
            if (text) scramble(pill, text);
        }
    });

    (function loop() {
        x += (tx - x) * 0.14;
        y += (ty - y) * 0.14;
        pill.style.transform = `translate(${x + 26}px, ${y + 30}px)`;
        requestAnimationFrame(loop);
    })();
})();
