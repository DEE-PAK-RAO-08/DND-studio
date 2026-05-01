// canvas-scroll.js — Smooth lerped frame animation engine

class FrameAnimation {
    constructor(canvasId, folder, totalFrames, isSticky = false) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;

        this.ctx = this.canvas.getContext('2d');
        this.folder = folder;
        this.totalFrames = totalFrames;
        this.isSticky = isSticky;
        this.images = [];
        this.currentFrame = -1;
        this.targetFrame = 0;

        this.canvas.width = 1920;
        this.canvas.height = 1080;

        this.preload();
        this.animate();
    }

    pad(n) { return n.toString().padStart(3, '0'); }

    preload() {
        for (let i = 1; i <= this.totalFrames; i++) {
            const img = new Image();
            img.src = `./${this.folder}/ezgif-frame-${this.pad(i)}.jpg`;
            if (i === 1) img.onload = () => this.draw(0);
            this.images.push(img);
        }
    }

    draw(index) {
        const img = this.images[index];
        if (img && img.complete) {
            // Draw-to-cover logic: fill canvas preserving aspect ratio
            const cw = this.canvas.width, ch = this.canvas.height;
            const iw = img.naturalWidth || img.width;
            const ih = img.naturalHeight || img.height;
            const scale = Math.max(cw / iw, ch / ih);
            const sw = iw * scale, sh = ih * scale;
            const sx = (cw - sw) / 2, sy = (ch - sh) / 2;
            this.ctx.clearRect(0, 0, cw, ch);
            this.ctx.drawImage(img, sx, sy, sw, sh);
        }
    }

    getScrollFraction() {
        if (this.isSticky) {
            const parent = this.canvas.closest('.sticky-wrapper');
            if (!parent) return 0;
            const rect = parent.getBoundingClientRect();
            const dist = rect.height - window.innerHeight;
            const scrolled = Math.max(0, Math.min(-rect.top, dist));
            return dist > 0 ? scrolled / dist : 0;
        }
        const st = document.documentElement.scrollTop;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        return max > 0 ? st / max : 0;
    }

    animate() {
        const frac = this.getScrollFraction();
        this.targetFrame = Math.min(this.totalFrames - 1, Math.floor(frac * this.totalFrames));

        // Lerp towards target for buttery smooth playback
        if (this.currentFrame < 0) this.currentFrame = this.targetFrame;
        else {
            const diff = this.targetFrame - this.currentFrame;
            if (Math.abs(diff) > 0.5) {
                this.currentFrame += diff * 0.15;
                this.currentFrame = Math.round(this.currentFrame);
            }
        }

        const frame = Math.max(0, Math.min(this.totalFrames - 1, this.currentFrame));
        this.draw(frame);

        requestAnimationFrame(() => this.animate());
    }
}
