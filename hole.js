// Вращающаяся чёрная дыра на первом экране
(() => {
    const canvas = document.getElementById("hole");
    const ctx = canvas.getContext("2d");
    const size = 600;
    canvas.width = canvas.height = size;

    // частицы диска: расстояние от центра, угол, толщина
    const dots = Array.from({ length: 1400 }, () => {
        const r = 100 + Math.pow(Math.random(), 1.6) * 185;
        return { r, a: Math.random() * Math.PI * 2, w: Math.random() * 2 + 0.6, y: (Math.random() - 0.5) * 10 };
    });

    function disk(front) {
        for (const d of dots) {
            const sin = Math.sin(d.a);
            if (sin > 0 !== front) continue;
            const near = 1 - (d.r - 100) / 185; // ближе к центру — светлее
            ctx.strokeStyle = `hsla(${272 + near * 20}, 100%, ${55 + near * 35}%, ${0.25 + near * 0.6})`;
            ctx.lineWidth = d.w;
            ctx.beginPath();
            ctx.ellipse(0, d.y, d.r, d.r * 0.24, 0, d.a, d.a + 0.22);
            ctx.stroke();
        }
    }

    function draw() {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, size, size);
        ctx.translate(size / 2, size / 2);
        ctx.rotate(-0.22);
        disk(false); // задняя половина диска
        ctx.shadowColor = "#c084fc";
        ctx.shadowBlur = 45;
        ctx.fillStyle = "#030205";
        ctx.strokeStyle = "#f3e8ff";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(0, 0, 92, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.shadowBlur = 0;
        disk(true); // передняя половина
    }

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let last = 0;
    function tick(now) {
        const step = Math.min(now - last, 50) / 1000;
        last = now;
        for (const d of dots) d.a += step * 55 / d.r; // внутренние крутятся быстрее
        draw();
        requestAnimationFrame(tick);
    }
    draw();
    if (!still) requestAnimationFrame(tick);
})();
