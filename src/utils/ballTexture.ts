/**
 * Normalizes underside / contact shadows out of a tennis/padel ball texture
 * so every pixel across the felt surface has uniform, bright studio lighting
 * with zero dark crescent or edge shadows while keeping felt texture crisp.
 */
export function normalizeBallPixels(data: Uint8ClampedArray): void {
  const TARGET_LUM = 219;
  const GRAIN_RETENTION = 0.12;

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];

    const lum = 0.299 * r + 0.587 * g + 0.114 * b;
    if (lum < TARGET_LUM) {
      const targetLum = TARGET_LUM - (TARGET_LUM - lum) * GRAIN_RETENTION;
      const scale = targetLum / Math.max(lum, 1);

      const nr = Math.min(255, Math.round(r * scale));
      const ng = Math.min(255, Math.round(g * scale));
      const nb = Math.min(255, Math.round(b * scale));

      data[i] = nr;
      data[i + 1] = ng;
      data[i + 2] = nb;
    }
  }
}

let cachedDataUrlPromise: Promise<string> | null = null;

/**
 * Crops tightly inside the studio ball radius (removing the outer contact shadow rim),
 * normalizes underside shading across all pixels, and returns a cached PNG data URL.
 */
export function getShadowlessBallDataUrl(src: string): Promise<string> {
  if (cachedDataUrlPromise) return cachedDataUrlPromise;

  cachedDataUrlPromise = new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';

    img.onload = () => {
      try {
        const size = 256;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(src);
          return;
        }

        // Exact ball geometry measured on source 1024x1024 photo:
        // center ~ (0.4985, 0.4985), outer radius ~ 0.2524.
        // Cropping inset radius 0.238 trims away the studio contact-shadow rim.
        const cx = img.width * 0.4985;
        const cy = img.height * 0.4985;
        const cropRadius = img.width * 0.238;
        const sx = cx - cropRadius;
        const sy = cy - cropRadius;
        const sSize = cropRadius * 2;

        ctx.drawImage(img, sx, sy, sSize, sSize, 0, 0, size, size);
        const imageData = ctx.getImageData(0, 0, size, size);
        normalizeBallPixels(imageData.data);
        ctx.putImageData(imageData, 0, 0);

        resolve(canvas.toDataURL('image/png'));
      } catch {
        resolve(src);
      }
    };

    img.onerror = () => resolve(src);
    img.src = src;
  });

  return cachedDataUrlPromise;
}
