export type PhoneCutout = {
  url: string;
  edge: string;
  width: number;
  height: number;
};

const cache = new Map<string, Promise<PhoneCutout>>();

function luminance(data: Uint8ClampedArray, w: number, x: number, y: number) {
  const offset = (y * w + x) * 4;
  return (data[offset] + data[offset + 1] + data[offset + 2]) / 3;
}

function median(values: number[]) {
  if (values.length === 0) return null;
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)];
}

function phoneBounds(data: Uint8ClampedArray, w: number, h: number) {
  const xs: number[] = [];
  for (let x = Math.floor(w * 0.38); x < w * 0.62; x += 4) xs.push(x);
  const ys: number[] = [];
  for (let y = Math.floor(h * 0.38); y < h * 0.62; y += 6) ys.push(y);

  const walk = (starts: Array<[number, number]>, dx: number, dy: number, limit: number, pick: (x: number, y: number) => number) => {
    const hits: number[] = [];
    for (const [x0, y0] of starts) {
      let x = x0;
      let y = y0;
      for (let step = 0; step < limit; step += 1) {
        const nextX = x + dx;
        const nextY = y + dy;
        if (nextX < 1 || nextY < 1 || nextX >= w - 1 || nextY >= h - 1) break;
        if (Math.abs(luminance(data, w, x, y) - luminance(data, w, nextX, nextY)) > 12) {
          hits.push(pick(x, y));
          break;
        }
        x = nextX;
        y = nextY;
      }
    }
    return median(hits);
  };

  const top = walk(xs.map((x) => [x, 2] as [number, number]), 0, 1, Math.floor(h * 0.42), (_x, y) => y);
  const bottom = walk(xs.map((x) => [x, h - 3] as [number, number]), 0, -1, Math.floor(h * 0.42), (_x, y) => y);
  const left = walk(ys.map((y) => [2, y] as [number, number]), 1, 0, Math.floor(w * 0.42), (x) => x);
  const right = walk(ys.map((y) => [w - 3, y] as [number, number]), -1, 0, Math.floor(w * 0.42), (x) => x);
  if (top == null || bottom == null || left == null || right == null) return null;
  const width = right - left;
  const height = bottom - top;
  if (width < 20 || height < 40) return null;
  const aspect = width / height;
  const cover = (width * height) / (w * h);
  if (aspect < 0.4 || aspect > 0.62 || cover < 0.22 || cover > 0.7) return null;
  return { left, top, right, bottom };
}

function outsideRounded(x: number, y: number, left: number, top: number, right: number, bottom: number, radius: number) {
  if (x < left || y < top || x > right || y > bottom) return true;
  const nearX = x < left + radius ? left + radius : x > right - radius ? right - radius : x;
  const nearY = y < top + radius ? top + radius : y > bottom - radius ? bottom - radius : y;
  if (nearX === x && nearY === y) return false;
  const dx = x - nearX;
  const dy = y - nearY;
  return dx * dx + dy * dy > radius * radius;
}

function bodyColor(data: Uint8ClampedArray, w: number, h: number) {
  const samples: number[] = [];
  const y0 = Math.floor(h * 0.5);
  const y1 = Math.floor(h * 0.8);
  const x0 = Math.floor(w * 0.3);
  const x1 = Math.floor(w * 0.7);
  for (let y = y0; y < y1; y += 5) {
    for (let x = x0; x < x1; x += 5) {
      const offset = (y * w + x) * 4;
      if (data[offset + 3] < 210) continue;
      const lum = (data[offset] + data[offset + 1] + data[offset + 2]) / 3;
      if (lum < 24 || lum > 232) continue;
      samples.push(offset);
    }
  }
  if (samples.length < 6) return "#b7b4ae";
  samples.sort(
    (a, b) =>
      data[a] + data[a + 1] + data[a + 2] - (data[b] + data[b + 1] + data[b + 2]),
  );
  const offset = samples[Math.floor(samples.length / 2)];
  return `rgb(${data[offset]}, ${data[offset + 1]}, ${data[offset + 2]})`;
}

function knockout(img: HTMLImageElement): PhoneCutout {
  const maxWidth = 720;
  const scale = Math.min(1, maxWidth / img.naturalWidth);
  const w = Math.max(1, Math.round(img.naturalWidth * scale));
  const h = Math.max(1, Math.round(img.naturalHeight * scale));
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return { url: img.src, edge: "#2c2c2e", width: img.naturalWidth, height: img.naturalHeight };

  ctx.drawImage(img, 0, 0, w, h);
  const image = ctx.getImageData(0, 0, w, h);
  const data = image.data;
  const bounds = phoneBounds(data, w, h);
  if (!bounds) return { url: img.src, edge: "#2c2c2e", width: img.naturalWidth, height: img.naturalHeight };

  const radius = (bounds.right - bounds.left) * 0.17;
  let minX = w;
  let minY = h;
  let maxX = 0;
  let maxY = 0;
  for (let y = 0; y < h; y += 1) {
    for (let x = 0; x < w; x += 1) {
      const offset = (y * w + x) * 4;
      if (outsideRounded(x, y, bounds.left, bounds.top, bounds.right, bounds.bottom, radius)) {
        data[offset + 3] = 0;
        continue;
      }
      if (x < minX) minX = x;
      if (y < minY) minY = y;
      if (x > maxX) maxX = x;
      if (y > maxY) maxY = y;
    }
  }

  if (maxX <= minX || maxY <= minY) return { url: img.src, edge: "#2c2c2e", width: w, height: h };

  const pad = 2;
  const cropX = Math.max(0, minX - pad);
  const cropY = Math.max(0, minY - pad);
  const cropW = Math.min(w - cropX, maxX - minX + 1 + pad * 2);
  const cropH = Math.min(h - cropY, maxY - minY + 1 + pad * 2);
  const out = document.createElement("canvas");
  out.width = cropW;
  out.height = cropH;
  const outCtx = out.getContext("2d");
  if (!outCtx) return { url: img.src, edge: "#2c2c2e", width: w, height: h };
  ctx.putImageData(image, 0, 0);
  outCtx.drawImage(canvas, cropX, cropY, cropW, cropH, 0, 0, cropW, cropH);

  const edge = bodyColor(outCtx.getImageData(0, 0, cropW, cropH).data, cropW, cropH);

  return { url: out.toDataURL("image/png"), edge, width: cropW, height: cropH };
}

const pending: Array<() => void> = [];
let running = 0;

function pump() {
  while (running < 2 && pending.length > 0) {
    const job = pending.shift();
    if (!job) return;
    running += 1;
    job();
  }
}

function enqueue(work: () => void) {
  pending.push(work);
  pump();
}

function release() {
  running = Math.max(0, running - 1);
  setTimeout(pump, 0);
}

export function loadCutout(src: string) {
  const cached = cache.get(src);
  if (cached) return cached;
  const job = new Promise<PhoneCutout>((resolve, reject) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      enqueue(() => {
        try {
          resolve(knockout(img));
        } catch (error) {
          reject(error);
        } finally {
          release();
        }
      });
    };
    img.onerror = () => reject(new Error(`Could not load ${src}`));
    img.src = src;
  });
  cache.set(src, job);
  return job;
}
