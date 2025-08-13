const section = document.querySelector('.section1');
const img2 = document.querySelector("#img2");
const MAX_FRAMES = 139;
let lastFrame = null;

window.addEventListener("scroll", () => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const scrollY = window.scrollY;

    let frame;
    if (scrollY < sectionTop) {
        // Antes de la sección
        frame = 1;
    } else if (scrollY > sectionTop + sectionHeight) {
        // Después de la sección
        frame = MAX_FRAMES;
    } else {
        // Dentro de la sección
        let scrollFraction = (scrollY - sectionTop) / sectionHeight;
        scrollFraction = Math.max(0, Math.min(1, scrollFraction * 2)); // Multiplica por 1.5 para acelerar
        frame = Math.floor(scrollFraction * MAX_FRAMES) || 1; // Solo frames pares
    }

    if (frame !== lastFrame) {
        const id = frame.toString().padStart(3, '0');
        img2.src = `assets/122/ezgif-split/ezgif-frame-${id}.jpg`;
        lastFrame = frame;
    }
});