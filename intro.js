document.addEventListener("DOMContentLoaded", () => {
    const overlay = document.getElementById('intro-overlay');
    const canvas = document.getElementById('logo-canvas');
    if (!overlay || !canvas) return;

    // Only play intro on first visit or hard refresh
    // Skip if navigating back to Home via internal site links
    const isLocalReferrer = document.referrer.includes(window.location.host);
    const navEntries = performance.getEntriesByType("navigation");
    const isReload = navEntries.length > 0 && navEntries[0].type === "reload";

    if (isLocalReferrer && !isReload && document.referrer !== "") {
        overlay.remove();
        document.body.style.overflow = 'auto';
        return;
    }

    const ctx = canvas.getContext('2d');
    canvas.width = 1920;
    canvas.height = 1080;

    document.body.style.overflow = 'hidden';

    // Use every 5th frame = 48 images (fast to load, still smooth)
    const step = 5;
    const frameIndices = [];
    for (let i = 1; i <= 240; i += step) frameIndices.push(i);

    const images = [];
    let loaded = 0;

    frameIndices.forEach((frameNum, idx) => {
        const img = new Image();
        img.src = `./logo/ezgif-frame-${frameNum.toString().padStart(3, '0')}.jpg`;
        img.onload = () => {
            loaded++;
            // Draw first frame immediately so user sees something right away
            if (idx === 0) {
                ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                // Start playback as soon as first frame is drawn
                startPlayback();
            }
        };
        images.push(img);
    });

    let started = false;
    function startPlayback() {
        if (started) return;
        started = true;

        let current = 0;
        const play = () => {
            if (current >= images.length) {
                // Fade out overlay
                overlay.style.opacity = '0';
                setTimeout(() => {
                    overlay.remove();
                    document.body.style.overflow = 'auto';
                }, 1200);
                return;
            }

            const img = images[current];
            if (img && img.complete) {
                // Zoom in by 10% to crop out the 'Veo' watermark at the bottom right
                const zoom = 1.1;
                const w = canvas.width * zoom;
                const h = canvas.height * zoom;
                const offsetX = (canvas.width - w) / 2;
                const offsetY = (canvas.height - h) / 2;
                
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                ctx.drawImage(img, offsetX, offsetY, w, h);
                current++;
                // Slow cinematic reveal (~8fps)
                setTimeout(play, 100);
            } else {
                // Frame not loaded yet, wait a bit and retry
                setTimeout(play, 30);
            }
        };
        play();
    }

    // Fallback: force start after 1.5s even if not all loaded
    setTimeout(() => startPlayback(), 1500);
});
