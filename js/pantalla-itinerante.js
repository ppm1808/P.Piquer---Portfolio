// =========================================
// PIQUER - PORTFOLIO
// PANTALLA ITINERANTE: proyecciones documentadas
// Cada proyección tiene sus fotos en un carrusel y un botón
// para verlas todas juntas.
// =========================================

(() => {
    "use strict";

    // Extensión de tus fotos
    const EXT = "jpg";

    // Las fotos se buscan en media/img/pantalla-itinerante/<folder>/01.jpg, 02.jpg...
    // "count" es el número de fotos de esa proyección: cámbialo por el real.
    // "detail" es una línea corta bajo el título y "text" un párrafo (se pueden dejar vacíos).
    // Los textos están escritos a partir de las publicaciones de Instagram de la fundación.
    const SHOWS = [
        {
            group: "", date: "JULIO 2026", title: "Planting Seeds",
            detail: "Centro Comunitario Plantando Semillas · Con Planting Seeds International",
            text: "Una tarde de cine en un espacio pensado para la niñez y sus familias. Proyectamos <em>Pasos de Héroe</em> y conversamos sobre los sueños, la amistad y las redes de apoyo para afrontar los momentos difíciles.",
            folder: "planting-seeds", count: 18
        },
        {
            group: "", date: "AGOSTO 2026", title: "Palacio Nacional",
            detail: "Palacio Nacional de la Cultura · Con Colectivo Lechuza",
            text: "Una jornada dedicada al desarrollo artístico, junto al Palacio Nacional de la Cultura, el Ministerio de Cultura y Deportes y Colectivo Lechuza. Proyectamos <em>Tun Tun</em>, de Daniela Sagone, un cortometraje sobre la historia de un artista visual guatemalteco, acompañado de un taller de Pinta Arcilla para todas las edades.",
            folder: "palacio-nacional", count: 15
        },
        {
            group: "", date: "SEPTIEMBRE 2026", title: "III Congreso de Educación Integral en Sexualidad",
            detail: "Cuerpos libres, territorios fuertes · Con Incide Joven · 6a Avenida, Zona 1",
            text: "En plena 6a Avenida de la Zona 1 proyectamos <em>Guardianas del Lago</em>, de José Morales Ferulli, y conversamos sobre justicia ambiental, comunicación situada y cuidados colectivos. Un cineforo con María Guarchaj y Margarita Castro profundizó desde las voces de mujeres mayas K'iche'. Niñas, niños, jóvenes y adultos se detuvieron en la calle para verla.",
            folder: "congreso-eis", count: 15
        },
        {
            group: "GIRA ESCOLAR EN IZABAL · 1 / 3", date: "22 SEPTIEMBRE 2026", title: "Livingston",
            detail: "<em>Rita</em>, de Jayro Bustamante · Con UNFPA Guatemala",
            text: "La Pantalla Itinerante llegó a Izabal con <em>Rita</em> en una gira de cine escolar. Tras cada proyección, cineforos y dinámicas participativas abrieron conversaciones con las juventudes sobre sus derechos, la prevención y la importancia de buscar apoyo ante situaciones de violencia.",
            folder: "gira-izabal-livingston", count: 15
        },
        {
            group: "GIRA ESCOLAR EN IZABAL · 2 / 3", date: "23 SEPTIEMBRE 2026", title: "Los Amates",
            detail: "<em>Rita</em>, de Jayro Bustamante · Con UNFPA Guatemala",
            text: "",
            folder: "gira-izabal-los-amates", count: 12
        },
        {
            group: "GIRA ESCOLAR EN IZABAL · 3 / 3", date: "24 SEPTIEMBRE 2026", title: "Puerto Barrios",
            detail: "<em>Rita</em>, de Jayro Bustamante · Con UNFPA Guatemala",
            text: "",
            folder: "gira-izabal-puerto-barrios", count: 12
        }
    ];

    const root = document.querySelector(".shows");

    SHOWS.forEach((s) => {
        const sec = document.createElement("article");
        sec.className = "show";
        sec.innerHTML = `
            ${s.group ? `<div class="show-group">${s.group}</div>` : ""}
            <header class="show-head">
                <div>
                    <div class="show-date">${s.date}</div>
                    <h2 class="show-title">${s.title}</h2>
                    ${s.detail ? `<div class="show-detail">${s.detail}</div>` : ""}
                </div>
                <button type="button" class="show-toggle" data-cursor="VER TODAS">VER TODAS ↓</button>
            </header>
            ${s.text ? `<p class="show-text">${s.text}</p>` : ""}
            <div class="show-track"></div>
            <div class="show-nav">
                <button type="button" class="prev" aria-label="Foto anterior">←</button>
                <span class="show-count"></span>
                <button type="button" class="next" aria-label="Foto siguiente">→</button>
            </div>`;

        const track = sec.querySelector(".show-track");
        const count = sec.querySelector(".show-count");

        for (let k = 1; k <= s.count; k++) {
            const fig = document.createElement("figure");
            fig.className = "show-slide";
            fig.append(mediaEl(
                `media/img/pantalla-itinerante/${s.folder}/${String(k).padStart(2, "0")}.${EXT}`,
                `${s.title}, foto ${k}`
            ));
            track.append(fig);
        }

        const slideWidth = () => track.firstElementChild.offsetWidth + 16;

        function update() {
            const k = Math.round(track.scrollLeft / slideWidth());
            count.textContent = `${Math.min(k + 1, s.count)} / ${s.count}`;
        }

        track.addEventListener("scroll", update, { passive: true });
        update();

        sec.querySelector(".prev").addEventListener("click", () =>
            track.scrollBy({ left: -slideWidth(), behavior: "smooth" }));
        sec.querySelector(".next").addEventListener("click", () =>
            track.scrollBy({ left: slideWidth(), behavior: "smooth" }));

        // Carrusel <-> todas las fotos juntas
        const toggle = sec.querySelector(".show-toggle");
        toggle.addEventListener("click", () => {
            const grid = sec.classList.toggle("is-grid");
            toggle.textContent = grid ? "VER CARRUSEL ←" : "VER TODAS ↓";
            toggle.dataset.cursor = grid ? "VOLVER AL CARRUSEL" : "VER TODAS";
            track.scrollLeft = 0;
            update();
        });

        root.append(sec);
    });
})();
