// On-device tile recognition for photo entry.
//
// Runs the tile detector (an FCOS model trained and exported to ONNX by
// tool/train_tiles/train.py) in the browser with onnxruntime-web (MIT).
// Nothing leaves the phone.
//
// Files this needs, all served from the app (so it works offline):
//   ort/ort.min.js + ort/*.wasm, *.mjs   onnxruntime-web runtime
//   models/tiles.onnx                    the trained detector
//   models/tiles.json                    {"input": 640, "classes": ["1B", ...]}
//
// The Dart side (lib/photo/) calls:
//   bmjTileDetectorStatus()  -> Promise<"ready" | "missing">
//   bmjDetectTiles(blob)     -> Promise<JSON string of detections>
(function () {
  'use strict';

  const SCORE_MIN = 0.25; // keep detections at least this sure
  const IOU_MAX = 0.5; // boxes overlapping more than this are one tile

  let loading = null; // Promise of {session, meta}

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src;
      s.onload = resolve;
      s.onerror = () => reject(new Error('Could not load ' + src));
      document.head.appendChild(s);
    });
  }

  async function exists(url) {
    try {
      const r = await fetch(url, { method: 'HEAD' });
      return r.ok;
    } catch (e) {
      return false;
    }
  }

  async function load() {
    if (!loading) {
      loading = (async () => {
        const metaRes = await fetch('models/tiles.json');
        if (!metaRes.ok) throw new Error('missing');
        const meta = await metaRes.json();
        if (!window.ort) await loadScript('ort/ort.min.js');
        const ort = window.ort;
        ort.env.wasm.wasmPaths = new URL('ort/', document.baseURI).href;
        // Threads need cross-origin isolation, which a static host lacks.
        ort.env.wasm.numThreads = 1;
        const providers = navigator.gpu ? ['webgpu', 'wasm'] : ['wasm'];
        let session;
        try {
          session = await ort.InferenceSession.create('models/tiles.onnx', {
            executionProviders: providers,
          });
        } catch (e) {
          session = await ort.InferenceSession.create('models/tiles.onnx', {
            executionProviders: ['wasm'],
          });
        }
        return { session, meta };
      })();
      loading.catch(() => { loading = null; });
    }
    return loading;
  }

  window.bmjTileDetectorStatus = async function () {
    const ok = (await exists('models/tiles.json')) &&
      (await exists('models/tiles.onnx')) &&
      (await exists('ort/ort.min.js'));
    return ok ? 'ready' : 'missing';
  };

  // Scales the photo into a size×size square with grey padding, exactly as
  // train.py does for training.
  async function toTensor(blob, size) {
    const bmp = await createImageBitmap(blob, { imageOrientation: 'from-image' });
    const scale = Math.min(size / bmp.width, size / bmp.height);
    const w = Math.round(bmp.width * scale);
    const h = Math.round(bmp.height * scale);
    const padX = Math.floor((size - w) / 2);
    const padY = Math.floor((size - h) / 2);
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = 'rgb(114,114,114)';
    ctx.fillRect(0, 0, size, size);
    ctx.drawImage(bmp, padX, padY, w, h);
    const px = ctx.getImageData(0, 0, size, size).data;
    const n = size * size;
    const data = new Float32Array(3 * n);
    for (let i = 0; i < n; i++) {
      data[i] = px[i * 4] / 255;
      data[n + i] = px[i * 4 + 1] / 255;
      data[2 * n + i] = px[i * 4 + 2] / 255;
    }
    const out = { data, scale, padX, padY, width: bmp.width, height: bmp.height };
    bmp.close();
    return out;
  }

  function iou(a, b) {
    const x1 = Math.max(a.x, b.x);
    const y1 = Math.max(a.y, b.y);
    const x2 = Math.min(a.x + a.w, b.x + b.w);
    const y2 = Math.min(a.y + a.h, b.y + b.h);
    const inter = Math.max(0, x2 - x1) * Math.max(0, y2 - y1);
    return inter / (a.w * a.h + b.w * b.h - inter);
  }

  // Reads the model's output [1, 4 + classes, positions]: per position a box
  // (centre x, centre y, width, height in input pixels), then a score per class.
  function decode(output, meta, prep) {
    const [, rows, anchors] = output.dims;
    const nc = rows - 4;
    const d = output.data;
    const boxes = [];
    for (let i = 0; i < anchors; i++) {
      let best = 0;
      let cls = -1;
      for (let c = 0; c < nc; c++) {
        const s = d[(4 + c) * anchors + i];
        if (s > best) { best = s; cls = c; }
      }
      if (best < SCORE_MIN) continue;
      const cx = d[i], cy = d[anchors + i], w = d[2 * anchors + i], h = d[3 * anchors + i];
      boxes.push({
        cls,
        score: best,
        x: (cx - w / 2 - prep.padX) / prep.scale,
        y: (cy - h / 2 - prep.padY) / prep.scale,
        w: w / prep.scale,
        h: h / prep.scale,
      });
    }
    // One box per tile, whatever its class (a tile is never two tiles).
    boxes.sort((a, b) => b.score - a.score);
    const kept = [];
    for (const b of boxes) {
      if (kept.every((k) => iou(k, b) < IOU_MAX)) kept.push(b);
    }
    // Reading order: rows top to bottom, then left to right.
    kept.sort((a, b) => a.y - b.y);
    const rowsOut = [];
    for (const b of kept) {
      const row = rowsOut.find((r) => Math.abs(r.cy - (b.y + b.h / 2)) < r.h * 0.6);
      if (row) row.items.push(b);
      else rowsOut.push({ cy: b.y + b.h / 2, h: b.h, items: [b] });
    }
    const ordered = rowsOut.flatMap((r) => r.items.sort((a, b) => a.x - b.x));
    return ordered.map((b) => ({
      code: meta.classes[b.cls],
      score: Math.round(b.score * 1000) / 1000,
      x: b.x / prep.width,
      y: b.y / prep.height,
      w: b.w / prep.width,
      h: b.h / prep.height,
    }));
  }

  window.bmjDetectTiles = async function (blob) {
    const started = performance.now();
    const { session, meta } = await load();
    const size = meta.input || 640;
    const prep = await toTensor(blob, size);
    const input = new window.ort.Tensor('float32', prep.data, [1, 3, size, size]);
    const results = await session.run({ [session.inputNames[0]]: input });
    const tiles = decode(results[session.outputNames[0]], meta, prep);
    return JSON.stringify({ tiles, ms: Math.round(performance.now() - started) });
  };
})();
