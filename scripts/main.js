/**
 * ============================================================
 * EASY-URL-PICKER
 * ============================================================
 */
const EASY_URL_PICKER_FALLBACK_IMAGE = "icons/svg/mystery-man.svg";
const EASY_URL_PICKER_BORDER_STYLES = new Set([
  "monocle", "none", "spikes", "fire", "nature", "ice",
  "stone", "rivets", "elven", "water", "solid", "double", "cogwheel"
]);

function easyUrlPickerSafeImageSource(value) {
  if (typeof value !== "string") return "";
  const src = value.trim();
  if (!src || src.length > 4096) return "";
  if (/[\u0000-\u001F\u007F]/.test(src)) return "";
  if (/[<>"'`\\]/.test(src)) return "";

  // URLs remotas: solo HTTP/HTTPS.
  if (/^https?:\/\//i.test(src)) {
    try {
      const url = new URL(src);
      return (url.protocol === "http:" || url.protocol === "https:") ? src : "";
    } catch {
      return "";
    }
  }

  // Rutas locales de Foundry: permitirlas, pero rechazar otros esquemas
  // como javascript:, data:, file:, blob:, etc.
  if (src.startsWith("//") || /^[a-z][a-z0-9+.-]*:/i.test(src)) return "";
  return src;
}

function easyUrlPickerSafeColor(value, fallback = "#38bdf8") {
  const color = String(value ?? "").trim();
  if (/^#[0-9a-f]{6}$/i.test(color)) return color;
  if (/^#[0-9a-f]{3}$/i.test(color)) {
    return `#${color[1]}${color[1]}${color[2]}${color[2]}${color[3]}${color[3]}`;
  }
  return fallback;
}

function easyUrlPickerNumber(value, fallback, min = -Infinity, max = Infinity) {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}


// Cada imagen procesada tiene un identificador estable. No depende del nombre del PJ.
const EUP_ID = "easy-url-picker";
const EUP_BASE = "base";
const eupLocks = new Set();
function eupNewId() { return foundry.utils.randomID(); }
function eupPathPart(value) {
  // Codificación sin colisiones por reemplazo de caracteres; también conserva mayúsculas.
  return Array.from(new TextEncoder().encode(String(value)), b => b.toString(16).padStart(2, "0")).join("");
}
function eupDefaultAura() {
  return { enabled: false, distance: 2, color: "#eab308", opacity: 0.25, borderColor: "#facc15" };
}
function eupBaseSize(doc) {
  const t = doc?.prototypeToken ?? doc;
  return { width: easyUrlPickerNumber(t?.width, 1, 0.5, 100), height: easyUrlPickerNumber(t?.height, 1, 0.5, 100),
    scaleX: easyUrlPickerNumber(t?.texture?.scaleX, 1, -10, 10) || 1,
    scaleY: easyUrlPickerNumber(t?.texture?.scaleY, 1, -10, 10) || 1 };
}
// Positivo: casillas por lado. Negativo: reducción total del lado menor.
// Se conserva la proporción; Foundry V12 requiere múltiplos de media casilla.
function eupSizeForDelta(base, delta) {
  const d = easyUrlPickerNumber(delta, 0, -100, 49.5);
  const w = easyUrlPickerNumber(base.width, 1, 0.5, 100);
  const h = easyUrlPickerNumber(base.height, 1, 0.5, 100);
  if (d === 0) return {width:w, height:h};
  const shortest = Math.min(w, h);
  const factor = Math.max(0.5 / shortest, Math.min(100 / Math.max(w,h), (shortest + (d >= 0 ? 2*d : d)) / shortest));
  const dimension = n => Math.max(0.5, Math.round(n * factor * 2) / 2);
  return {width:dimension(w), height:dimension(h)};
}
function eupLegacyDelta(skin, base) {
  if (skin.sizeDelta !== undefined) return easyUrlPickerNumber(skin.sizeDelta, 0, -100, 49.5);
  const diff = Math.min(easyUrlPickerNumber(skin.width, base.width, 0.5, 100), easyUrlPickerNumber(skin.height, base.height, 0.5, 100)) - Math.min(base.width, base.height);
  return diff >= 0 ? diff / 2 : diff;
}
function eupRecipe(config) {
  const rawUrl = easyUrlPickerSafeImageSource(config?.rawUrl);
  if (!rawUrl) return null;
  return {rawUrl, isTok: config.isTok === true, offX:easyUrlPickerNumber(config.offX,0,-4096,4096),
    offY:easyUrlPickerNumber(config.offY,0,-4096,4096), sc:easyUrlPickerNumber(config.sc,1,0.5,2.5),
    bw:easyUrlPickerNumber(config.bw,10,4,22), st:EASY_URL_PICKER_BORDER_STYLES.has(config.st)?config.st:"monocle",
    col:easyUrlPickerSafeColor(config.col,"#eab308")};
}
// La receta viaja en el fragmento de la URL. No se envía al servidor remoto,
// y permite distinguir dos apariencias de la misma imagen incluso si una ficha
// personalizada solo proporciona el callback del FilePicker.
const EUP_RECIPE_MARKER = "#eup-v1=";
const EUP_FRAGMENT_MARKER = "&eup-v1=";
function eupDecodeSource(value) {
  const src = easyUrlPickerSafeImageSource(value);
  if (!src) return null;
  const hash = src.indexOf("#");
  if (hash < 0) return null;
  const fragment = src.slice(hash);
  const pos = fragment.startsWith(EUP_RECIPE_MARKER) ? hash : src.lastIndexOf(EUP_FRAGMENT_MARKER);
  if (pos < hash) return null;
  const marker = pos === hash ? EUP_RECIPE_MARKER : EUP_FRAGMENT_MARKER;
  const fields = src.slice(pos + marker.length).split("~");
  if (fields.length !== 6) return null;
  const [st, color, bw, sc, x, y] = fields;
  if (!EASY_URL_PICKER_BORDER_STYLES.has(st) || !/^[0-9a-f]{6}$/i.test(color)) return null;
  if (![bw,sc,x,y].every(n => /^-?\d+(?:\.\d+)?$/.test(n) && Number.isFinite(Number(n)))) return null;
  return eupRecipe({rawUrl:src.slice(0,pos), isTok:true, st, col:"#"+color, bw:Number(bw), sc:Number(sc), offX:Number(x), offY:Number(y)});
}
function eupEncodeSource(config) {
  const r = eupRecipe(config);
  if (!r) throw new Error("Please enter a valid image URL or path.");
  const raw = eupDecodeSource(r.rawUrl)?.rawUrl || r.rawUrl;
  if (!r.isTok) return raw;
  const n = v => Number(v.toFixed(3)).toString();
  const fields = [r.st,r.col.slice(1),n(r.bw),n(r.sc),n(r.offX),n(r.offY)].join("~");
  const result = raw + (raw.includes("#") ? EUP_FRAGMENT_MARKER : EUP_RECIPE_MARKER) + fields;
  if (!easyUrlPickerSafeImageSource(result)) throw new Error("The image URL is too long.");
  return result;
}

// Cache de canvases en RAM, no se guardan archivos ni se suben imágenes.
// La clave incluye toda la receta. Dos skins no comparten una textura mutable.
const eupCanvasCache = new Map();
const EUP_CACHE_LIMIT = 48;
function eupCanvasFor(src) {
  const recipe = eupDecodeSource(src);
  if (!recipe) return Promise.resolve(null);
  if (eupCanvasCache.has(src)) {
    const entry = eupCanvasCache.get(src);
    eupCanvasCache.delete(src); eupCanvasCache.set(src, entry);
    return entry.promise;
  }
  const entry = {image:null, promise:null};
  entry.promise = easyUrlPickerRender(recipe.rawUrl,recipe.st,recipe.col,recipe.bw,recipe.sc,recipe.offX,recipe.offY).then(result => {
    entry.image = result;
    if (!result && eupCanvasCache.get(src) === entry) eupCanvasCache.delete(src);
    return result;
  });
  eupCanvasCache.set(src,entry);
  while (eupCanvasCache.size > EUP_CACHE_LIMIT) eupCanvasCache.delete(eupCanvasCache.keys().next().value);
  return entry.promise;
}

async function eupGenerate(config) {
  const src = eupEncodeSource(config);
  if (eupDecodeSource(src) && !await eupCanvasFor(src)) throw new Error("Could not load the image. Check the URL and CORS permissions.");
  return src;
}
function eupImageKey(src) {
  // Quitar exclusivamente el parámetro de caché generado por este módulo, no los parámetros de URLs externas.
  const value = String(src ?? "");
  return eupDecodeSource(value) || /^https?:\/\//i.test(value) ? value : value.replace(/([?&])t=\d+$/, "");
}

function easyUrlPickerRender(srcUrl, style, colorHex, bWidth, scale = 1, offsetX = 0, offsetY = 0) {
  return new Promise((resolve) => {
    const safeSrcUrl = easyUrlPickerSafeImageSource(srcUrl);
    if (!safeSrcUrl) return resolve(null);

    const img = new Image();
    img.crossOrigin = "anonymous";
    const timeout = setTimeout(() => { img.onload = img.onerror = null; resolve(null); }, 15000);
    img.onload = () => {
      clearTimeout(timeout);
      try {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      const size = 512;
      canvas.width = size;
      canvas.height = size;

      const center = size / 2;
      const paddingExtra = bWidth + 12;
      const radius = size / 2 - paddingExtra;

      ctx.save();
      ctx.beginPath();
      ctx.arc(center, center, radius, 0, Math.PI * 2, true);
      ctx.closePath();
      ctx.clip();

      const aspect = img.width / img.height;
      let baseW, baseH;
      if (aspect > 1) {
        baseH = size;
        baseW = size * aspect;
      } else {
        baseW = size;
        baseH = size / aspect;
      }

      const drawWidth = baseW * scale;
      const drawHeight = baseH * scale;
      const drawX = (size - drawWidth) / 2 + offsetX;
      const drawY = (size - drawHeight) / 2 + offsetY;

      ctx.drawImage(img, 0, 0, img.width, img.height, drawX, drawY, drawWidth, drawHeight);
      ctx.restore();

      if (style !== "none") {
        ctx.save();
        ctx.strokeStyle = colorHex;
        ctx.fillStyle = colorHex;

        if (style === "monocle") {
          ctx.shadowColor = colorHex;
          ctx.shadowBlur = 8;

          ctx.lineWidth = bWidth;
          ctx.beginPath();
          ctx.arc(center, center, radius, 0, Math.PI * 2);
          ctx.stroke();

          ctx.lineWidth = Math.max(1, bWidth / 4);
          ctx.strokeStyle = "#ffffff";
          ctx.beginPath();
          ctx.arc(center, center, radius - bWidth / 2 - 2, 0, Math.PI * 2);
          ctx.stroke();

          const hingeAngle = -Math.PI / 4;
          const hx = center + Math.cos(hingeAngle) * (radius + bWidth / 2);
          const hy = center + Math.sin(hingeAngle) * (radius + bWidth / 2);
          ctx.fillStyle = colorHex;
          ctx.beginPath();
          ctx.arc(hx, hy, bWidth * 0.8, 0, Math.PI * 2);
          ctx.fill();

          const chainLinks = 9;
          let cx = hx;
          let cy = hy;
          ctx.strokeStyle = colorHex;
          ctx.lineWidth = Math.max(2, bWidth / 3);

          for (let i = 0; i < chainLinks; i++) {
            const nextCx = hx + (i + 1) * (bWidth * 0.9);
            const nextCy = hy + Math.pow(i, 1.4) * 3;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(nextCx, nextCy);
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(nextCx, nextCy, Math.max(2, bWidth / 3), 0, Math.PI * 2);
            ctx.fill();
            cx = nextCx;
            cy = nextCy;
          }

          ctx.save();
          ctx.strokeStyle = "rgba(255, 255, 255, 0.45)";
          ctx.lineWidth = bWidth * 1.2;
          ctx.beginPath();
          ctx.moveTo(center - radius * 0.5, center - radius * 0.3);
          ctx.lineTo(center + radius * 0.2, center - radius * 0.7);
          ctx.stroke();

          ctx.lineWidth = bWidth * 0.4;
          ctx.beginPath();
          ctx.moveTo(center - radius * 0.3, center - radius * 0.1);
          ctx.lineTo(center + radius * 0.35, center - radius * 0.55);
          ctx.stroke();
          ctx.restore();
        }
        else if (style === "spikes") {
          const spikeCount = 16;
          ctx.shadowColor = colorHex;
          ctx.shadowBlur = 6;

          ctx.lineWidth = bWidth;
          ctx.beginPath();
          ctx.arc(center, center, radius, 0, Math.PI * 2);
          ctx.stroke();

          for (let i = 0; i < spikeCount; i++) {
            const angle = (i / spikeCount) * Math.PI * 2;
            const pX = center + Math.cos(angle) * (radius + bWidth / 2 + 12);
            const pY = center + Math.sin(angle) * (radius + bWidth / 2 + 12);

            const b1X = center + Math.cos(angle - 0.15) * (radius + bWidth / 2);
            const b1Y = center + Math.sin(angle - 0.15) * (radius + bWidth / 2);
            const b2X = center + Math.cos(angle + 0.15) * (radius + bWidth / 2);
            const b2Y = center + Math.sin(angle + 0.15) * (radius + bWidth / 2);

            ctx.beginPath();
            ctx.moveTo(b1X, b1Y);
            ctx.lineTo(pX, pY);
            ctx.lineTo(b2X, b2Y);
            ctx.closePath();
            ctx.fill();
          }
        } 
        else if (style === "fire") {
          const flames = 32;
          ctx.shadowColor = "#ff4500";
          ctx.shadowBlur = 12;

          for (let i = 0; i < flames; i++) {
            const angle = (i / flames) * Math.PI * 2;
            const flameLen = (i % 2 === 0 ? bWidth * 1.5 : bWidth * 0.8) + Math.sin(i) * 4;
            
            const x1 = center + Math.cos(angle) * radius;
            const y1 = center + Math.sin(angle) * radius;
            const x2 = center + Math.cos(angle + 0.08) * (radius + flameLen);
            const y2 = center + Math.sin(angle + 0.08) * (radius + flameLen);

            ctx.strokeStyle = i % 2 === 0 ? colorHex : "#ffaa00";
            ctx.lineWidth = Math.max(2, bWidth / 3);
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.quadraticCurveTo(x1 + 4, y1 + 4, x2, y2);
            ctx.stroke();
          }

          ctx.lineWidth = bWidth / 2;
          ctx.strokeStyle = colorHex;
          ctx.beginPath();
          ctx.arc(center, center, radius, 0, Math.PI * 2);
          ctx.stroke();
        } 
        else if (style === "nature") {
          ctx.lineWidth = Math.max(3, bWidth / 2);
          ctx.strokeStyle = colorHex;
          ctx.beginPath();
          ctx.arc(center, center, radius, 0, Math.PI * 2);
          ctx.stroke();

          const leaves = 20;
          for (let i = 0; i < leaves; i++) {
            const angle = (i / leaves) * Math.PI * 2;
            const lx = center + Math.cos(angle) * radius;
            const ly = center + Math.sin(angle) * radius;

            ctx.save();
            ctx.translate(lx, ly);
            ctx.rotate(angle + Math.PI / 4);
            ctx.beginPath();
            ctx.ellipse(0, 0, bWidth, bWidth / 2, 0, 0, Math.PI * 2);
            ctx.fillStyle = colorHex;
            ctx.fill();
            ctx.restore();
          }
        } 
        else if (style === "ice") {
          const spikes = 24;
          ctx.shadowColor = colorHex;
          ctx.shadowBlur = 10;

          ctx.lineWidth = bWidth / 2;
          ctx.beginPath();
          ctx.arc(center, center, radius, 0, Math.PI * 2);
          ctx.stroke();

          for (let i = 0; i < spikes; i++) {
            const angle = (i / spikes) * Math.PI * 2;
            const len = (i % 3 === 0 ? 14 : 7) + (bWidth / 2);
            const x1 = center + Math.cos(angle) * (radius - 2);
            const y1 = center + Math.sin(angle) * (radius - 2);
            const x2 = center + Math.cos(angle) * (radius + len);
            const y2 = center + Math.sin(angle) * (radius + len);

            ctx.lineWidth = i % 2 === 0 ? 4 : 2;
            ctx.strokeStyle = i % 3 === 0 ? "#ffffff" : colorHex;
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
          }
        } 
        else if (style === "stone") {
          const blocks = 16;
          ctx.lineWidth = bWidth;
          
          for (let i = 0; i < blocks; i++) {
            const a1 = (i / blocks) * Math.PI * 2;
            const a2 = ((i + 0.85) / blocks) * Math.PI * 2;
            
            ctx.strokeStyle = colorHex;
            ctx.beginPath();
            ctx.arc(center, center, radius, a1, a2);
            ctx.stroke();
          }
        } 
        else if (style === "rivets") {
          ctx.lineWidth = bWidth;
          ctx.beginPath();
          ctx.arc(center, center, radius, 0, Math.PI * 2);
          ctx.stroke();

          const rivets = 16;
          for (let i = 0; i < rivets; i++) {
            const angle = (i / rivets) * Math.PI * 2;
            const rx = center + Math.cos(angle) * radius;
            const ry = center + Math.sin(angle) * radius;

            ctx.beginPath();
            ctx.arc(rx, ry, Math.max(2, bWidth / 3), 0, Math.PI * 2);
            ctx.fillStyle = "#ffffff";
            ctx.fill();
          }
        } 
        else if (style === "elven") {
          ctx.lineWidth = Math.max(2, bWidth / 3);
          ctx.beginPath();
          ctx.arc(center, center, radius + 4, 0, Math.PI * 2);
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(center, center, radius - 4, 0, Math.PI * 2);
          ctx.stroke();

          const curls = 12;
          for (let i = 0; i < curls; i++) {
            const angle = (i / curls) * Math.PI * 2;
            const cx = center + Math.cos(angle) * radius;
            const cy = center + Math.sin(angle) * radius;

            ctx.beginPath();
            ctx.arc(cx, cy, bWidth / 2, 0, Math.PI * 2);
            ctx.stroke();
          }
        }
        else if (style === "water") {
          const drops = 20;
          ctx.shadowColor = colorHex;
          ctx.shadowBlur = 8;

          ctx.lineWidth = bWidth / 2;
          ctx.beginPath();
          ctx.arc(center, center, radius, 0, Math.PI * 2);
          ctx.stroke();

          for (let i = 0; i < drops; i++) {
            const angle = (i / drops) * Math.PI * 2 + (i % 2);
            const dx = center + Math.cos(angle) * (radius + 4);
            const dy = center + Math.sin(angle) * (radius + 4);

            ctx.beginPath();
            ctx.arc(dx, dy, (i % 3) + 2, 0, Math.PI * 2);
            ctx.fillStyle = colorHex;
            ctx.fill();
          }
        }
        else if (style === "solid") {
          ctx.lineWidth = bWidth;
          ctx.beginPath();
          ctx.arc(center, center, radius, 0, Math.PI * 2);
          ctx.stroke();
        } 
        else if (style === "double") {
          ctx.lineWidth = Math.max(2, bWidth / 2);
          ctx.beginPath();
          ctx.arc(center, center, radius + 4, 0, Math.PI * 2);
          ctx.stroke();

          ctx.lineWidth = Math.max(1, bWidth / 3);
          ctx.beginPath();
          ctx.arc(center, center, radius - 4, 0, Math.PI * 2);
          ctx.stroke();
        } 
        else if (style === "cogwheel") {
          const teeth = 14;
          ctx.lineWidth = Math.max(2, bWidth / 2);
          ctx.beginPath();
          ctx.arc(center, center, radius, 0, Math.PI * 2);
          ctx.stroke();

          for (let i = 0; i < teeth; i++) {
            const angle = (i / teeth) * Math.PI * 2;
            const x1 = center + Math.cos(angle) * (radius - 2);
            const y1 = center + Math.sin(angle) * (radius - 2);
            const x2 = center + Math.cos(angle) * (radius + bWidth);
            const y2 = center + Math.sin(angle) * (radius + bWidth);

            ctx.lineWidth = Math.max(3, bWidth * 0.8);
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
          }
        }

        ctx.restore();
      }

      resolve(canvas);
      } catch (err) {console.warn("Easy URL Picker | Render:",err);resolve(null);}
    };
    img.onerror = () => { clearTimeout(timeout); resolve(null); };
    img.src = safeSrcUrl;
  });
}

/**
 * TEXTURAS PIXI DINÁMICAS: la imagen compuesta solo existe en memoria.
 * Usamos la mesh nativa para mantener visión, iluminación, filtros y rotación.
 * Cada token tiene su propia textura GPU; no modificar la textura de otro.
 */
const eupTokenVisuals = new WeakMap();
function eupDestroyTexture(texture) {
  if (texture && !texture.destroyed && texture.baseTexture) {
    try { texture.destroy(true); } catch (error) { console.warn("Easy URL Picker | Texture cleanup:",error); }
  }
}
// Ocultar únicamente la mesh mientras la composición no está lista.
// No modificar el alpha, la visibilidad del documento ni sus efectos.
function eupRevealMesh(state) {
  const mesh = state.hiddenMesh;
  if (mesh && !mesh.destroyed && mesh.renderable === false) mesh.renderable = state.wasRenderable;
  state.hiddenMesh = null;
}
function eupHoldMesh(token,state) {
  const mesh = token.mesh;
  if (!mesh || mesh.destroyed || state.hiddenMesh === mesh) return;
  eupRevealMesh(state);
  state.hiddenMesh = mesh;
  state.wasRenderable = mesh.renderable;
  mesh.renderable = false;
}
function eupClearTokenVisual(token, restore = true) {
  const state = eupTokenVisuals.get(token);
  if (!state) return;
  eupTokenVisuals.delete(token);
  eupRevealMesh(state);
  if (restore) {
    // No reemplazar una textura que el núcleo u otro módulo ya cambió.
    if (state.texture && token.texture === state.texture && state.originalTokenTexture && !state.originalTokenTexture.destroyed) token.texture = state.originalTokenTexture;
    if (state.texture && token.mesh && !token.mesh.destroyed && token.mesh.texture === state.texture && state.originalMeshTexture && !state.originalMeshTexture.destroyed) {
      try { token.mesh.texture = state.originalMeshTexture; } catch (error) { console.warn("Easy URL Picker | Restore:",error); }
    }
  }
  eupDestroyTexture(state.texture);
}
function eupInstallTexture(token,state) {
  if (!token.mesh || token.mesh.destroyed || !state.texture || state.texture.destroyed) { eupRevealMesh(state); return; }
  const mesh = token.mesh;
  if (mesh.texture === state.texture && token.texture === state.texture) { eupRevealMesh(state); return; }
  // Una actualización del núcleo puede haber recreado la mesh.
  if (mesh.texture !== state.texture) state.originalMeshTexture = mesh.texture;
  if (token.texture !== state.texture) state.originalTokenTexture = token.texture;
  try {
    mesh.texture = state.texture;
    token.texture = state.texture;
    eupRevealMesh(state);
    // Recalcula la geometría para la relación 1:1 de nuestro canvas.
    token.renderFlags?.set({refreshMesh:true});
  } catch (error) {
    eupClearTokenVisual(token);
    eupTokenVisuals.set(token,{src:state.src,texture:null,retryAfter:Date.now()+30000});
    console.warn("Easy URL Picker | PIXI mesh:",error);
  }
}
function eupRefreshTokenVisual(token) {
  if (!token || token.destroyed) return;
  const src = token.document?.texture?.src;
  const state = eupTokenVisuals.get(token);
  if (!eupDecodeSource(src)) { if (state) eupClearTokenVisual(token); return; }
  if (!token.mesh || token.mesh.destroyed) return;
  if (state?.src === src) {
    if (state.texture && !state.texture.destroyed && state.texture.baseTexture) { eupInstallTexture(token,state); return; }
    if (!state.texture && (!state.retryAfter || Date.now() < state.retryAfter)) {
      if (!state.retryAfter) eupHoldMesh(token,state);
      return;
    }
  }
  if (state) eupClearTokenVisual(token);
  const next = {src,texture:null,originalTokenTexture:null,originalMeshTexture:null};
  eupTokenVisuals.set(token,next);
  const install = image => {
    // Una carga lenta no puede sobrescribir una skin elegida posteriormente.
    if (eupTokenVisuals.get(token) !== next || token.destroyed) return;
    if (token.document?.texture?.src !== src) { eupClearTokenVisual(token); return; }
    if (!image) { next.retryAfter = Date.now() + 30000; eupRevealMesh(next); return; }
    try {
      // BaseTexture separada incluso si varios tokens reutilizan el mismo canvas.
      next.texture = new PIXI.Texture(new PIXI.BaseTexture(image));
      eupInstallTexture(token,next);
    } catch(error) { eupClearTokenVisual(token); console.warn("Easy URL Picker | PIXI texture:",error); }
  };
  // Si ya está en RAM, instalar en este mismo evento de dibujo, sin esperar
  // otra microtarea que pueda dejar visible la imagen rectangular original.
  const cached = eupCanvasCache.get(src)?.image;
  if (cached) { void eupCanvasFor(src); install(cached); return; }
  eupHoldMesh(token,next);
  eupCanvasFor(src).then(install).catch(error => {
    if (eupTokenVisuals.get(token) === next) eupClearTokenVisual(token);
    console.warn("Easy URL Picker | Dynamic image:",error);
  });
}
Hooks.on("drawToken", eupRefreshTokenVisual);
Hooks.on("refreshToken", eupRefreshTokenVisual);
Hooks.on("destroyToken", token => eupClearTokenVisual(token,false));
Hooks.on("canvasReady", () => { for (const token of canvas.tokens?.placeables || []) eupRefreshTokenVisual(token); });
Hooks.on("canvasTearDown", () => { for (const token of canvas.tokens?.placeables || []) eupClearTokenVisual(token); });

// Las fichas y miniaturas son HTML, no PIXI. Mostrar la misma composición en
// memoria sin cambiar el src original, para que el sistema conserve su URL.
// Solo actuamos sobre imágenes con el fragmento explícito de nuestro módulo.
const eupHtmlVisuals = new WeakMap();
function eupRefreshHtmlImage(img) {
  const src = img.getAttribute("src") || "";
  const previous = eupHtmlVisuals.get(img);
  if (previous?.src === src) return;
  if (previous) {
    if (previous.applied && img.style.content === previous.applied) img.style.content = previous.original;
    eupHtmlVisuals.delete(img);
  }
  if (!eupDecodeSource(src)) return;
  const entry = {src,original:img.style.content,applied:null};
  eupHtmlVisuals.set(img,entry);
  eupCanvasFor(src).then(image => {
    if (!image || !img.isConnected || eupHtmlVisuals.get(img) !== entry || img.getAttribute("src") !== src) return;
    // Data URL efímera, solo para presentación HTML; nunca se persiste ni se sube.
    try {
      img.style.content = `url("${image.toDataURL("image/png")}")`;
      entry.applied = img.style.content;
    } catch(error) { console.warn("Easy URL Picker | Portrait preview:",error); }
  }).catch(error => console.warn("Easy URL Picker | Portrait:",error));
}
function eupScanImages(root) {
  if (root?.matches?.("img[src]")) eupRefreshHtmlImage(root);
  for (const img of root?.querySelectorAll?.("img[src]") || []) eupRefreshHtmlImage(img);
}
Hooks.once("ready", () => {
  eupScanImages(document.body);
  const observer = new MutationObserver(records => {
    for (const record of records) {
      if (record.type === "attributes" && record.target.matches("img")) eupRefreshHtmlImage(record.target);
      else for (const node of record.addedNodes) if (node.nodeType === 1) eupScanImages(node);
      // Al reinsertar una imagen mientras cargaba, volver a programar su render.
      for (const node of record.removedNodes || []) {
        const images = node.matches?.("img") ? [node] : [...(node.querySelectorAll?.("img") || [])];
        for (const img of images) if (!img.isConnected) {
          const state = eupHtmlVisuals.get(img);
          if (state?.applied && img.style.content === state.applied) img.style.content = state.original;
          eupHtmlVisuals.delete(img);
        }
      }
    }
  });
  observer.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:["src"]});
});

/**
 * ============================================================
 * 1. RENDERIZADO DE AURA PERSONALIZADA EN EL CANVAS (PIXI)
 * ============================================================
 */
Hooks.on("refreshToken", (token) => {
  const baseActor = game.actors?.get(token.document?.actorId) || token.actor;
  const tokenSrc = eupImageKey(token.document?.texture?.src);
  const baseSrc = eupImageKey(baseActor?.getFlag("world","baseTokenImg"));
  const storedSkins = baseActor?.getFlag("world","tokenSkins");
  const matchingAura = tokenSrc === baseSrc ? (baseActor?.getFlag("world","baseSkinConfig")?.aura ?? eupDefaultAura()) : (Array.isArray(storedSkins) ? storedSkins.find(s=>s && eupImageKey(s.src)===tokenSrc)?.aura : undefined);
  const auraConfig = token.document?.getFlag("world", "activeSkinAura") ?? matchingAura;

  if (token._skinAuraGraphics) {
    token._skinAuraGraphics.clear();
    token._skinAuraGraphics.visible = false;
  }

  if (!auraConfig || !auraConfig.enabled || !auraConfig.distance || auraConfig.distance <= 0) {
    return;
  }

  if (!token._skinAuraGraphics) {
    token._skinAuraGraphics = new PIXI.Graphics();
    token.addChildAt(token._skinAuraGraphics, 0);
  }

  const g = token._skinAuraGraphics;
  g.visible = true;
  g.clear();

  const dims = canvas.dimensions;
  if (!dims) return;

  // Cálculo directo en casillas (grid squares)
  const tokenRadiusPx = (Math.max(token.document.width, token.document.height) * dims.size) / 2;
  const auraRadiusPx = tokenRadiusPx + (Number(auraConfig.distance) * dims.size);

  const centerX = (token.document.width * dims.size) / 2;
  const centerY = (token.document.height * dims.size) / 2;

  const fillColor = Color.from(easyUrlPickerSafeColor(auraConfig.color, "#38bdf8")).valueOf();
  const fillAlpha = easyUrlPickerNumber(auraConfig.opacity, 0.25, 0, 1);
  const borderColor = Color.from(easyUrlPickerSafeColor(auraConfig.borderColor, "#38bdf8")).valueOf();
  const borderAlpha = Math.min(1, fillAlpha + 0.35);

  g.lineStyle(3, borderColor, borderAlpha);
  g.beginFill(fillColor, fillAlpha);
  g.drawCircle(centerX, centerY, auraRadiusPx);
  g.endFill();
});

// Sincronizar aura y datos guardados en el Actor real al arrastrar la ficha a cualquier mapa
Hooks.on("createToken", async (tokenDoc) => {
  const baseActor = game.actors?.get(tokenDoc.actorId) || tokenDoc.actor;
  if (!baseActor || !tokenDoc.isOwner) return;

  // No copiar el aura de una skin distinta de la imagen que realmente tiene el token nuevo.
  const src = eupImageKey(tokenDoc.texture?.src);
  const baseSrc = eupImageKey(baseActor.getFlag("world","baseTokenImg"));
  const extras = baseActor.getFlag("world","tokenSkins");
  const matches = Array.isArray(extras) ? extras.filter(s => s && eupImageKey(typeof s === "string" ? s : s.src) === src) : [];
  const active = baseActor.getFlag(EUP_ID,"activeSkinId");
  const match = matches.find(s=>s.skinId===active) || matches[0];
  const isBase = src === baseSrc && (!match || active === EUP_BASE);
  if (!tokenDoc.getFlag("world","activeSkinAura")) {
    const aura = isBase ? baseActor.getFlag("world","baseSkinConfig")?.aura : match?.aura;
    await tokenDoc.setFlag("world","activeSkinAura",aura || eupDefaultAura());
  }
  if (!tokenDoc.getFlag(EUP_ID,"activeSkinId")) await tokenDoc.setFlag(EUP_ID,"activeSkinId",isBase ? EUP_BASE : match?.skinId || EUP_BASE);
});

// Cambiar manualmente la imagen/tamaño del prototipo crea una nueva referencia base.
// No confundir con los cambios de skin que hace el módulo.
Hooks.on("updateActor", async (actor, changes, options, userId) => {
  if (userId !== game.user.id || options?.easyUrlPickerSkinChange || !actor.isOwner) return;
  const changed = path => Object.prototype.hasOwnProperty.call(changes,path) || foundry.utils.hasProperty(changes,path);
  if (changed(`flags.${EUP_ID}.activeSkinId`)) return;
  const changedImage = changed("prototypeToken.texture.src");
  const changedSize = ["prototypeToken.width","prototypeToken.height","prototypeToken.texture.scaleX","prototypeToken.texture.scaleY"].some(changed);
  if (!changedImage && !changedSize) return;
  if (!actor.getFlag("world","baseTokenImg") && !actor.getFlag(EUP_ID,"originalSize")) return;
  const activeId = actor.getFlag(EUP_ID,"activeSkinId");
  const current = easyUrlPickerSafeImageSource(actor.prototypeToken?.texture?.src);
  const isBase = activeId ? activeId === EUP_BASE : eupImageKey(current) === eupImageKey(actor.getFlag("world","baseTokenImg"));
  if (!changedImage && !isBase) return;
  const size = eupBaseSize(actor);
  const original = actor.getFlag(EUP_ID,"originalSize");
  // Si se cambia la imagen mientras una alternativa está activa, no copiar su tamaño accidentalmente.
  const reference = !isBase && original && !changedSize ? original : size;
  const aura = actor.getFlag("world","baseSkinConfig")?.aura || eupDefaultAura();
  try {
    const update = {[`flags.${EUP_ID}.originalSize`]:reference,"flags.world.baseSkinConfig":{sizeDelta:0,aura}};
    if (changedImage && current) Object.assign(update,{"flags.world.baseTokenImg":current,[`flags.${EUP_ID}.activeSkinId`]:EUP_BASE,"flags.world.activeSkinAura":aura});
    await actor.update(update,{easyUrlPickerSkinChange:true});
  } catch(err) {console.warn("Easy URL Picker | Base:",err);}
});

/**
 * ============================================================
 * 2. TOKEN HUD: SELECTOR DE SKINS + CONFIGURACIÓN POR SKIN
 * ============================================================
 */
Hooks.on("renderTokenHUD", (hud, html, data) => {
  const root = html instanceof HTMLElement ? html : html[0];
  if (!root) return;

  const tokenDoc = hud.document;
  if (!tokenDoc) return;

  // Obtener SIEMPRE el Actor real del directorio (game.actors) y no el sintético temporal del token
  const baseActor = game.actors?.get(tokenDoc.actorId) || tokenDoc.actor;
  const storageDoc = baseActor || tokenDoc;
  const canEdit = storageDoc.isOwner && tokenDoc.isOwner;

  if (root.querySelector(".token-skin-control")) return;

  // La imagen y el tamaño base deben sobrevivir al cambio de skin y a la reapertura del HUD.
  let baseImg = easyUrlPickerSafeImageSource(storageDoc.getFlag("world", "baseTokenImg")
    || baseActor?.prototypeToken?.texture?.src || tokenDoc.texture?.src) || EASY_URL_PICKER_FALLBACK_IMAGE;
  const storedBase = storageDoc.getFlag("world", "baseSkinConfig") || {};
  let rawExtra = storageDoc.getFlag("world", "tokenSkins") ?? tokenDoc.getFlag("world", "tokenSkins") ?? [];
  if (!Array.isArray(rawExtra)) rawExtra = [];
  const currentSrc = tokenDoc.texture?.src || baseImg;
  const legacyAlternateActive = rawExtra.some(item => eupImageKey(typeof item === "string" ? item : item?.src) === eupImageKey(baseActor?.prototypeToken?.texture?.src || currentSrc));
  // Si el código antiguo ya contaminó el prototipo, no podemos recuperar un tamaño original desconocido.
  const legacyBase = Object.keys(storedBase).length ? {width:storedBase.width, height:storedBase.height, scaleX:storedBase.scale, scaleY:storedBase.scale} : null;
  const originalSize = storageDoc.getFlag(EUP_ID,"originalSize") || (legacyBase ?? (legacyAlternateActive ? {width:1,height:1,scaleX:1,scaleY:1} : eupBaseSize(baseActor || tokenDoc)));
  const baseSize = {width:easyUrlPickerNumber(originalSize.width,1,0.5,100),height:easyUrlPickerNumber(originalSize.height,1,0.5,100),scaleX:easyUrlPickerNumber(originalSize.scaleX,1,-10,10)||1,scaleY:easyUrlPickerNumber(originalSize.scaleY,1,-10,10)||1};
  const defaultSkinConfig = () => ({sizeDelta:0, aura:eupDefaultAura()});
  let baseSkinConfig = {...defaultSkinConfig(), ...storedBase, sizeDelta: storedBase.sizeDelta ?? 0};
  let extraSkins = rawExtra.filter(Boolean).map(item => {
    const data = typeof item === "string" ? {src:item} : item;
    const src = easyUrlPickerSafeImageSource(data.src);
    const recipe = eupRecipe(data.recipe);
    return {...defaultSkinConfig(),...data,src,recipe,skinId:typeof data.skinId === "string" && /^[a-zA-Z0-9]{1,32}$/.test(data.skinId) && data.skinId !== EUP_BASE ? data.skinId : eupNewId(),sizeDelta:eupLegacyDelta(data,baseSize)};
  }).filter(skin => skin.src || skin.recipe);
  const getAllSkins = () => [{...baseSkinConfig,src:baseImg,isBase:true,skinId:EUP_BASE},...extraSkins.map(skin=>({...skin,isBase:false}))];
  let allSkins = getAllSkins();
  const activeSkin = () => {
    const src = eupImageKey(tokenDoc.texture?.src);
    const id = tokenDoc.getFlag(EUP_ID,"activeSkinId");
    const skins = getAllSkins();
    return skins.find(s=>s.skinId===id && eupImageKey(s.src)===src) || skins.find(s=>s.src && eupImageKey(s.src)===src) || skins[0];
  };
  // Guardar el estado base ANTES de modificar el token o el prototipo.
  async function persistBaseline() {
    if (!storageDoc.getFlag(EUP_ID,"originalSize")) await storageDoc.setFlag(EUP_ID,"originalSize",baseSize);
    if (!storageDoc.getFlag("world","baseTokenImg")) await storageDoc.setFlag("world","baseTokenImg",baseImg);
    if (!storageDoc.getFlag("world","baseSkinConfig")) await storageDoc.setFlag("world","baseSkinConfig",baseSkinConfig);
    // IDs estables para datos de versiones anteriores.
    await storageDoc.setFlag("world","tokenSkins",extraSkins);
  }
  const applySkinToToken = async (skinObj) => {
    const lock = storageDoc.uuid || storageDoc.id;
    if (!canEdit || !tokenDoc.isOwner || eupLocks.has(lock)) return false;
    eupLocks.add(lock);
    try {
      await persistBaseline();
      let safeSrc = easyUrlPickerSafeImageSource(skinObj.src);
      // Las skins con receta anterior se migran al formato sin archivos al equiparse.
      if (!skinObj.isBase && skinObj.recipe?.isTok && !eupDecodeSource(safeSrc)) {
        safeSrc = await eupGenerate(skinObj.recipe);
        const saved = extraSkins.find(s=>s.skinId===skinObj.skinId);
        if (saved) { saved.src = safeSrc; await storageDoc.setFlag("world","tokenSkins",extraSkins); }
      }
      if (!safeSrc) throw new Error("La skin no tiene una imagen válida.");
      // Preparar el recorte antes del cambio, sin alterar el token actual si falla.
      if (eupDecodeSource(safeSrc) && !await eupCanvasFor(safeSrc)) throw new Error("No se pudo cargar la imagen de la skin. Revisa la URL y los permisos CORS.");
      const {width:widthVal,height:heightVal} = eupSizeForDelta(baseSize,skinObj.sizeDelta);
      const rawAura = skinObj.aura || eupDefaultAura();
      const auraVal = {enabled:rawAura.enabled === true,distance:easyUrlPickerNumber(rawAura.distance,2,0,50),opacity:easyUrlPickerNumber(rawAura.opacity,0.25,0.05,0.95),color:easyUrlPickerSafeColor(rawAura.color,"#eab308"),borderColor:easyUrlPickerSafeColor(rawAura.borderColor,"#facc15")};
      // Restaurar también escala visual y aura, no solo la imagen.
      const update = {"texture.src":safeSrc,"texture.scaleX":baseSize.scaleX,"texture.scaleY":baseSize.scaleY,width:widthVal,height:heightVal,
        "flags.world.activeSkinAura":auraVal,[`flags.${EUP_ID}.activeSkinId`]:skinObj.skinId};
      // Mantener el centro del token al crecer o encogerse (en una cuadrícula cuadrada).
      if (canvas?.grid?.isSquare && canvas.scene?.id === tokenDoc.parent?.id && canvas.dimensions?.size) {
        const px = canvas.dimensions.size;
        update.x = tokenDoc.x + (tokenDoc.width-widthVal)*px/2;
        update.y = tokenDoc.y + (tokenDoc.height-heightVal)*px/2;
      }
      // El fundido nativo mezcla la textura rectangular y la compuesta por PIXI.
      // El cambio de skin es instantáneo; el movimiento habitual no se modifica.
      await tokenDoc.update(update,{animate:false});
      // El prototipo sigue usando la última skin seleccionada para tokens nuevos; la base queda aparte.
      if (baseActor?.isOwner) await baseActor.update({"prototypeToken.texture.src":safeSrc,"prototypeToken.texture.scaleX":baseSize.scaleX,"prototypeToken.texture.scaleY":baseSize.scaleY,"prototypeToken.width":widthVal,"prototypeToken.height":heightVal,"flags.world.activeSkinAura":auraVal,[`flags.${EUP_ID}.activeSkinId`]:skinObj.skinId},{easyUrlPickerSkinChange:true});
      return true;
    } catch(err) {
      console.error("Easy URL Picker | Skin:",err);
      ui.notifications.error(err.message || "No se pudo aplicar la skin.");
      return false;
    } finally { eupLocks.delete(lock); }
  };

  const leftCol = root.querySelector(".col.left");
  if (!leftCol) return;

  const controlWrapper = document.createElement("div");
  controlWrapper.className = "control-icon token-skin-control";
  controlWrapper.title = canEdit ? "Cambiar Skin del Token" : "Ver Apariencia del Token";
  controlWrapper.style.cssText = `
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
  `;

  controlWrapper.innerHTML = `
    <i class="fas fa-masks-theater" style="font-size: 18px; line-height: 1; margin: 0;"></i>
    <div class="token-skin-drawer" style="
      display: none;
      position: absolute;
      right: 48px;
      top: 50%;
      transform: translateY(-50%);
      background: rgba(15, 15, 22, 0.96);
      border: 1px solid #eab308;
      border-radius: 8px;
      padding: 6px;
      gap: 6px;
      align-items: center;
      flex-direction: row;
      box-shadow: 0 6px 16px rgba(0, 0, 0, 0.85);
      z-index: 1000;
      white-space: nowrap;
    ">
      <div class="token-skin-list" style="display: flex; flex-direction: row; align-items: center; gap: 6px;"></div>
      <button type="button" class="token-skin-add-btn" title="Añadir nueva skin (URL / Archivo)" style="
        width: 52px;
        height: 52px;
        min-width: 52px;
        border-radius: 6px;
        border: 1px dashed #eab308;
        background: rgba(234, 179, 8, 0.15);
        color: #facc15;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 18px;
        padding: 0;
        transition: all 0.15s ease;
      ">
        <i class="fas fa-plus" style="pointer-events: none;"></i>
      </button>
      <button type="button" class="token-skin-show-btn" title="Abrir visor de imagen" style="
        width: 52px;
        height: 52px;
        min-width: 52px;
        border-radius: 6px;
        border: 1px solid #38bdf8;
        background: rgba(56, 189, 248, 0.15);
        color: #38bdf8;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 18px;
        padding: 0;
        transition: all 0.15s ease;
      ">
        <i class="fas fa-eye" style="pointer-events: none;"></i>
      </button>
      <button type="button" class="token-skin-config-btn" title="Configurar tamaño y aura de la skin activa" style="
        width: 52px;
        height: 52px;
        min-width: 52px;
        border-radius: 6px;
        border: 1px solid #a855f7;
        background: rgba(168, 85, 247, 0.15);
        color: #c084fc;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 18px;
        padding: 0;
        transition: all 0.15s ease;
      ">
        <i class="fas fa-sliders" style="pointer-events: none;"></i>
      </button>
    </div>
  `;

  leftCol.appendChild(controlWrapper);

  const drawer = controlWrapper.querySelector(".token-skin-drawer");
  const skinListContainer = controlWrapper.querySelector(".token-skin-list");
  let addBtn = controlWrapper.querySelector(".token-skin-add-btn");
  const showBtn = controlWrapper.querySelector(".token-skin-show-btn");
  let configBtn = controlWrapper.querySelector(".token-skin-config-btn");

  if (!canEdit) {
    addBtn?.remove();
    configBtn?.remove();
    addBtn = null;
    configBtn = null;
  }

  drawer.addEventListener("pointerdown", (ev) => ev.stopPropagation());
  drawer.addEventListener("mousedown", (ev) => ev.stopPropagation());

  const renderSkinThumbnails = () => {
    skinListContainer.replaceChildren();
    allSkins = getAllSkins();

    allSkins.forEach((skinObj, idx) => {
      const isActive = activeSkin().skinId === skinObj.skinId;

      const thumbBtn = document.createElement("div");
      thumbBtn.className = "token-skin-thumb";
      thumbBtn.title = !canEdit
        ? "Apariencia del token"
        : (idx === 0
          ? "Skin Base (Clic para equipar)"
          : `Skin ${idx} (Clic para equipar | Clic derecho para eliminar)`);

      thumbBtn.style.cssText = `
        position: relative;
        width: 52px;
        height: 52px;
        min-width: 52px;
        border-radius: 6px;
        overflow: hidden;
        cursor: ${canEdit ? "pointer" : "default"};
        border: 2px solid ${isActive ? "#eab308" : "rgba(255, 255, 255, 0.25)"};
        box-shadow: ${isActive ? "0 0 10px rgba(234, 179, 8, 0.85)" : "none"};
        background: rgba(0, 0, 0, 0.6);
        transition: transform 0.12s ease, border-color 0.12s ease;
      `;

      const thumbImage = document.createElement("img");
      thumbImage.src = easyUrlPickerSafeImageSource(skinObj.src || (skinObj.recipe ? eupEncodeSource(skinObj.recipe) : "")) || EASY_URL_PICKER_FALLBACK_IMAGE;
      thumbImage.alt = "Token skin";
      thumbImage.style.cssText = "width:100%; height:100%; object-fit:cover; display:block; pointer-events:none;";
      thumbBtn.appendChild(thumbImage);

      if (skinObj.aura?.enabled) {
        const auraBadge = document.createElement("span");
        auraBadge.style.cssText = "position:absolute; bottom:2px; right:2px; width:8px; height:8px; border-radius:50%; border:1px solid #fff;";
        auraBadge.style.backgroundColor = easyUrlPickerSafeColor(skinObj.aura.color, "#38bdf8");
        thumbBtn.appendChild(auraBadge);
      }

      if (canEdit) {
        thumbBtn.addEventListener("click", async (ev) => {
          ev.preventDefault();
          ev.stopPropagation();

          await applySkinToToken(skinObj);
          renderSkinThumbnails();
        });

        if (idx > 0) {
          thumbBtn.addEventListener("contextmenu", async (ev) => {
            ev.preventDefault();
            ev.stopPropagation();

            if (eupLocks.has(storageDoc.uuid || storageDoc.id)) return;
            if (activeSkin().skinId === skinObj.skinId && !await applySkinToToken(getAllSkins()[0])) return;
            extraSkins = extraSkins.filter((s) => s.skinId !== skinObj.skinId);
            await storageDoc.setFlag("world", "tokenSkins", extraSkins);

            renderSkinThumbnails();
            ui.notifications.info("Skin eliminada de la ficha.");
          });
        }
      }

      skinListContainer.appendChild(thumbBtn);
    });
  };

  renderSkinThumbnails();

  let hideTimeout = null;
  const openDrawer = () => {
    if (hideTimeout) clearTimeout(hideTimeout);
    drawer.style.display = "flex";
    controlWrapper.classList.add("active");
  };

  const closeDrawerDelayed = () => {
    hideTimeout = setTimeout(() => {
      drawer.style.display = "none";
      controlWrapper.classList.remove("active");
    }, 250);
  };

  controlWrapper.addEventListener("mouseenter", openDrawer);
  controlWrapper.addEventListener("mouseleave", closeDrawerDelayed);

  controlWrapper.addEventListener("click", (ev) => {
    if (ev.target.closest(".token-skin-drawer")) return;
    ev.preventDefault();
    ev.stopPropagation();
    const isVisible = drawer.style.display === "flex";
    if (isVisible) {
      drawer.style.display = "none";
      controlWrapper.classList.remove("active");
    } else {
      openDrawer();
    }
  });

  if (addBtn) {
    addBtn.addEventListener("click", (ev) => {
      ev.preventDefault();
      ev.stopPropagation();

      const FilePickerClass = foundry.applications?.apps?.FilePicker?.implementation || foundry.applications?.apps?.FilePicker || globalThis.FilePicker;
      if (!FilePickerClass) {
        ui.notifications.error("No se pudo acceder al FilePicker de Foundry VTT.");
        return;
      }
      const picker = new FilePickerClass({
        type: "image",
        current: tokenDoc.texture?.src || currentSrc,
        document: storageDoc,
        callback: async (selectedPath) => {
          const safeSelectedPath = easyUrlPickerSafeImageSource(selectedPath);
          if (!safeSelectedPath) {
            ui.notifications.warn("La imagen seleccionada no usa una ruta o URL permitida.");
            return;
          }

          if (eupLocks.has(storageDoc.uuid || storageDoc.id)) return;
          const recipe = eupDecodeSource(safeSelectedPath) || eupRecipe(picker._eupPendingRecipe);
          const existing = extraSkins.find(s=>eupImageKey(s.src) === eupImageKey(safeSelectedPath) || (recipe?.isTok && s.recipe?.isTok && eupEncodeSource(s.recipe) === eupEncodeSource(recipe)));
          if (existing) { ui.notifications.info("Esta skin ya existe."); return; }
          await persistBaseline();
          extraSkins.push({...defaultSkinConfig(),skinId:eupNewId(),src:safeSelectedPath,recipe});
          await storageDoc.setFlag("world","tokenSkins",extraSkins);
          renderSkinThumbnails();
          ui.notifications.info("Nueva skin guardada en la ficha.");
        }
      });

      picker._skinTargetDoc = storageDoc;
      picker._isAddingNewSkin = true;
      picker.render(true);
    });
  }

  // Botón Ojo: Abre solo el visor ImagePopout
  showBtn.addEventListener("click", (ev) => {
    ev.preventDefault();
    ev.stopPropagation();

    const activeTexture = easyUrlPickerSafeImageSource(tokenDoc.texture?.src || baseImg) || EASY_URL_PICKER_FALLBACK_IMAGE;
    const tokenTitle = tokenDoc.name || baseActor?.name || "Token";
    const tokenUuid = baseActor?.uuid || tokenDoc.uuid;

    const ModernImagePopout = foundry.applications?.apps?.ImagePopout;
    if (ModernImagePopout) {
      const popout = new ModernImagePopout({
        src: activeTexture,
        uuid: tokenUuid,
        window: { title: tokenTitle },
        shareable: true
      });
      popout.render(true);
    } else if (globalThis.ImagePopout) {
      const popout = new globalThis.ImagePopout(activeTexture, {
        title: tokenTitle,
        uuid: tokenUuid
      });
      popout.render(true);
    } else {
      ui.notifications.error("No se pudo abrir el visor de imagen de Foundry VTT.");
    }
  });

  // Botón Config: DialogV2 para configurar Tamaño, Escala y Aura de la Skin Activa
  if (configBtn) {
    configBtn.addEventListener("click", async (ev) => {
      ev.preventDefault();
      ev.stopPropagation();

      let targetSkin = activeSkin();

      const aura = (targetSkin.aura && typeof targetSkin.aura === "object")
        ? targetSkin.aura
        : defaultSkinConfig().aura;
      // PIXI guarda opacidad (alpha); el usuario ajusta transparencia (1-alpha).
      const transparencyPercent = Math.round((1 - easyUrlPickerNumber(aura.opacity, 0.25, 0.05, 0.95)) * 100);

      const content = `
        <div class="skin-config-form" style="display:flex; flex-direction:column; gap:12px; padding:4px 0;">
          <div style="display:flex; align-items:center; gap:10px; background:rgba(0,0,0,0.25); padding:8px; border-radius:6px; border:1px solid rgba(255,255,255,0.1);">
            <img class="skin-config-preview" alt="Skin preview" style="width:44px; height:44px; border-radius:6px; object-fit:cover; border:1px solid #eab308;" />
            <div>
              <div class="skin-config-kind" style="font-weight:bold; font-size:13px;"></div>
              <div style="font-size:11px; opacity:0.75;">Los cambios se guardan en la ficha y persisten entre mapas</div>
            </div>
          </div>

          <fieldset style="border:1px solid rgba(255,255,255,0.15); border-radius:6px; padding:8px 10px;">
            <legend style="font-size:12px; font-weight:bold; padding:0 6px; color:#facc15;">Tamaño proporcional (casillas)</legend>
            <label>Variación respecto al tamaño base</label>
            <input type="number" name="sizeDelta" min="-100" max="49.5" step="any" style="width:100%;" />
            <small>0 = original; +1 = una casilla por lado; -0.5 = media casilla menos de ancho total.</small>
            <div class="eup-size-preview" style="margin-top:6px; font-weight:bold;"></div>
          </fieldset>

          <fieldset style="border:1px solid rgba(255,255,255,0.15); border-radius:6px; padding:8px 10px;">
            <legend style="font-size:12px; font-weight:bold; padding:0 6px; color:#c084fc;"><i class="fas fa-bahai"></i> Configuración de Aura</legend>
            <label style="display:flex; align-items:center; gap:8px; cursor:pointer; margin:4px 0 8px 0; font-size:12px;">
              <input type="checkbox" name="auraEnabled" />
              <span>Activar Aura en esta skin</span>
            </label>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
              <div>
                <label style="font-size:11px; display:block; margin-bottom:2px;">Radio (Casillas)</label>
                <input type="number" name="auraDistance" min="0" max="50" step="0.5" style="width:100%;" />
              </div>
              <div>
                <label class="aura-opacity-label" style="font-size:11px; display:block; margin-bottom:2px;"></label>
                <input type="range" name="auraOpacity" min="5" max="95" step="1" style="width:100%;" />
              </div>
              <div>
                <label style="font-size:11px; display:block; margin-bottom:2px;">Color de Relleno</label>
                <input type="color" name="auraColor" style="width:100%; height:28px; padding:0; border:none;" />
              </div>
              <div>
                <label style="font-size:11px; display:block; margin-bottom:2px;">Color de Borde</label>
                <input type="color" name="auraBorderColor" style="width:100%; height:28px; padding:0; border:none;" />
              </div>
            </div>
          </fieldset>
        </div>
      `;

      const result = await foundry.applications.api.DialogV2.wait({
        window: { title: "Configurar Apariencia y Aura", icon: "fas fa-sliders" },
        position: { width: 380 },
        content,
        render: (event, dialog) => {
          const el = dialog?.element || event?.target?.element;
          if (!el) return;

          const safeTargetSrc = easyUrlPickerSafeImageSource(targetSkin.src || (targetSkin.recipe ? eupEncodeSource(targetSkin.recipe) : "")) || EASY_URL_PICKER_FALLBACK_IMAGE;
          const safeAuraColor = easyUrlPickerSafeColor(aura.color, "#eab308");
          const safeAuraBorderColor = easyUrlPickerSafeColor(aura.borderColor, "#facc15");

          const preview = el.querySelector(".skin-config-preview");
          const kind = el.querySelector(".skin-config-kind");
          const sizeInput = el.querySelector('input[name="sizeDelta"]');
          const sizePreview = el.querySelector('.eup-size-preview');
          const enabledInput = el.querySelector('input[name="auraEnabled"]');
          const distanceInput = el.querySelector('input[name="auraDistance"]');
          const slider = el.querySelector('input[name="auraOpacity"]');
          const label = el.querySelector(".aura-opacity-label");
          const colorInput = el.querySelector('input[name="auraColor"]');
          const borderColorInput = el.querySelector('input[name="auraBorderColor"]');

          if (preview) preview.src = safeTargetSrc;
          if (kind) kind.textContent = targetSkin.isBase ? "Skin Base" : "Skin Alternativa";
          if (sizeInput && sizePreview) {
            sizeInput.value = String(targetSkin.sizeDelta ?? 0);
            const showSize = () => { const size = eupSizeForDelta(baseSize,sizeInput.value); sizePreview.textContent = `${size.width} × ${size.height} casillas`; };
            sizeInput.addEventListener("input",showSize); showSize();
          }
          if (enabledInput) enabledInput.checked = Boolean(aura.enabled);
          if (distanceInput) distanceInput.value = String(easyUrlPickerNumber(aura.distance, 2, 0, 50));
          if (slider) slider.value = String(transparencyPercent);
          if (label) label.textContent = `Transparencia (${transparencyPercent}%)`;
          if (colorInput) colorInput.value = safeAuraColor;
          if (borderColorInput) borderColorInput.value = safeAuraBorderColor;

          if (slider && label) {
            slider.addEventListener("input", () => {
              label.textContent = `Transparencia (${slider.value}%)`;
            });
          }
        },
        buttons: [
          {
            action: "save",
            label: "Guardar y Aplicar",
            icon: "fas fa-check",
            default: true,
            callback: (event, button, dialog) => {
              const form = dialog.element.querySelector(".skin-config-form");
              const fd = new FormData();
              for (const input of form.querySelectorAll("input[name]")) {
                if (input.type !== "checkbox" || input.checked) fd.set(input.name,input.value);
              }
              return {
                sizeDelta: easyUrlPickerNumber(fd.get("sizeDelta"),0,-100,49.5),
                aura: {
                  enabled: fd.get("auraEnabled") === "on",
                  distance: Math.max(0, Number(fd.get("auraDistance")) || 0),
                  opacity: 1 - easyUrlPickerNumber(fd.get("auraOpacity") ?? 75, 75, 5, 95) / 100,
                  color: easyUrlPickerSafeColor(fd.get("auraColor"), "#eab308"),
                  borderColor: easyUrlPickerSafeColor(fd.get("auraBorderColor"), "#facc15")
                }
              };
            }
          },
          {
            action: "cancel",
            label: "Cancelar",
            icon: "fas fa-times"
          }
        ],
        rejectClose: false
      });

      if (!result || result === "cancel") return;

      if (eupLocks.has(storageDoc.uuid || storageDoc.id)) return;
      await persistBaseline();
      if (targetSkin.isBase) {
        baseSkinConfig = { ...baseSkinConfig, ...result };
        await storageDoc.setFlag("world", "baseSkinConfig", baseSkinConfig);
        targetSkin = {...baseSkinConfig, src:baseImg,isBase:true,skinId:EUP_BASE};
      } else {
        const idx = extraSkins.findIndex((s) => s.skinId === targetSkin.skinId);
        if (idx !== -1) {
          extraSkins[idx] = { ...extraSkins[idx], ...result };
          await storageDoc.setFlag("world", "tokenSkins", extraSkins);
          targetSkin = extraSkins[idx];
        }
      }

      if (await applySkinToToken(targetSkin)) {
        renderSkinThumbnails();
        ui.notifications.info("Configuración de skin guardada en la ficha.");
      }
    });
  }
});

/**
 * ============================================================
 * 3. FILEPICKER EXTENSION: EASY URL PICKER
 * ============================================================
 */
// Resolve exclusivamente el documento relacionado con este selector. Las
// fichas de sistemas personalizados pueden proporcionar solo un callback.
function eupPickerDocument(value) {
  return value?.uuid && typeof value.getFlag === "function" && typeof value.setFlag === "function" ? value : null;
}
function eupPickerElement(value) {
  if (value instanceof HTMLElement) return value;
  return value?.[0] instanceof HTMLElement ? value[0] : null;
}
function eupComposedAncestors(element) {
  const result = [];
  for (let node = element; node; node = node.parentElement || node.getRootNode?.()?.host || null) {
    if (result.includes(node)) break;
    result.push(node);
  }
  return result;
}
function eupResolvePickerTarget(app) {
  const field = eupPickerElement(app.field) || eupPickerElement(app.options?.field);
  const button = eupPickerElement(app.button) || eupPickerElement(app.options?.button);
  const targetPath = app._isAddingNewSkin ? "token.skin" : String(field?.name || field?.getAttribute?.("name") || button?.dataset?.target || (typeof app.options?.field === "string" ? app.options.field : "") || "");
  const direct = [app._skinTargetDoc, app.document, app.options?.document, app.object,
    app.parent?.document, app.parent?.object, app.options?.parent?.document, app.options?.parent?.object];
  let doc = direct.map(eupPickerDocument).find(Boolean) || null;
  if (!doc) {
    const anchors = [field, button].filter(Boolean);
    const ancestors = anchors.flatMap(eupComposedAncestors);
    const apps = [...Object.values(ui.windows || {})];
    // V14 ofrece instances(); en versiones anteriores puede no existir.
    const AppV2 = foundry.applications?.api?.ApplicationV2;
    if (typeof AppV2?.instances === "function") apps.push(...AppV2.instances());
    else if (foundry.applications?.instances instanceof Map) apps.push(...foundry.applications.instances.values());
    // Preferir la aplicación más cercana al control que abrió el selector.
    const candidates = apps.filter(a=>a && a !== app).map(a=>({
      doc:eupPickerDocument(a.document) || eupPickerDocument(a.object),
      depth:ancestors.indexOf(eupPickerElement(a.element))
    })).filter(a=>a.doc && a.depth >= 0).sort((a,b)=>a.depth-b.depth);
    doc = candidates[0]?.doc || null;
    if (!doc) {
      for (const el of ancestors) {
        const id = el.id?.match(/^actor-([a-zA-Z0-9]+)$/)?.[1];
        if (id) { doc = eupPickerDocument(game.actors?.get(id)); if (doc) break; }
      }
    }
  }
  return {doc,field,targetPath};
}

Hooks.on("renderFilePicker", async (app, html, data) => {
  const root = html instanceof HTMLElement ? html : html[0];
  if (!root) return;

  if (root.querySelector(".url-picker-container")) return;
  if (app.type && !["image","imagevideo","any"].includes(app.type)) return;

  const target = eupResolvePickerTarget(app);
  const {doc, field, targetPath} = target;
  const isTokenField = app._isAddingNewSkin || /prototypeToken|token|texture\.src/i.test(targetPath) || doc?.documentName === "Token";
  const isActorBase = isTokenField && doc?.documentName === "Actor" && !app._isAddingNewSkin;
  const slot = isActorBase ? "base" : `field:${targetPath || "image"}`;
  const identifiedSlot = Boolean(doc && (targetPath || isActorBase));
  const configKey = `recipe_${eupPathPart(slot)}`;
  const currentImage = field?.value || app.current || app.options?.current || "";
  const embedded = eupDecodeSource(currentImage);
  let savedConfig = app._isAddingNewSkin ? {} : (embedded || (identifiedSlot ? doc.getFlag(EUP_ID,configKey) || {} : {}));
  // Solo recuperar recetas antiguas si corresponden a la imagen del campo.
  const legacyName = doc?.uuid && game.world?.id ? `${eupPathPart(game.world.id)}-${eupPathPart(doc.uuid)}-${eupPathPart(slot)}.png` : "";
  const legacyMatches = legacyName && eupImageKey(currentImage).endsWith("/" + legacyName);
  if (!embedded && savedConfig.rawUrl && savedConfig.rawUrl !== currentImage && !legacyMatches) savedConfig = {};
  if (!savedConfig.rawUrl && !app._isAddingNewSkin) {
    const old = doc?.getFlag("world","easyUrlPickerConfig");
    if (old?.rawUrl && (old.rawUrl === currentImage || (old.isTok && typeof currentImage === "string" && currentImage.includes("/assets/actors/") && currentImage.includes(`/${old.fileName}.png`)))) savedConfig = old;
  }
  if (!savedConfig || typeof savedConfig !== "object" || Array.isArray(savedConfig)) savedConfig = {};

  // 3. Obtener la URL (si es una nueva skin desde el HUD, iniciar limpio para pegar la nueva URL)
  const isAddingNewSkin = targetPath === "token.skin";
  let rawUrl = isAddingNewSkin ? "" : (easyUrlPickerSafeImageSource(savedConfig.rawUrl) || "");

  if (!rawUrl && !isAddingNewSkin) rawUrl = easyUrlPickerSafeImageSource(currentImage) || "";

  // Restaurar estado guardado
  let offsetX = easyUrlPickerNumber(savedConfig.offX, 0, -4096, 4096);
  let offsetY = easyUrlPickerNumber(savedConfig.offY, 0, -4096, 4096);
  let scale = easyUrlPickerNumber(savedConfig.sc, 1.0, 0.5, 2.5);
  let borderWidth = easyUrlPickerNumber(savedConfig.bw, 10, 4, 22);
  let borderStyle = EASY_URL_PICKER_BORDER_STYLES.has(savedConfig.st) ? savedConfig.st : "monocle";
  let borderColor = easyUrlPickerSafeColor(savedConfig.col, "#eab308");
  let isTokenMode = savedConfig.isTok ?? isTokenField;

  let isDragging = false;
  let startX = 0;
  let startY = 0;

  const formGroup = document.createElement("div");
  formGroup.className = "url-picker-container";
  formGroup.innerHTML = `
    <label class="url-picker-label">
      <i class="fas fa-link"></i> Image Link (URL):
      <span class="url-picker-target-badge"></span>
    </label>
    
    <div class="url-picker-input-group">
      <input type="text" class="url-picker-input" placeholder="https://example.com/image.png" />
      <button type="button" class="url-picker-clear-btn" title="Clear URL" style="padding: 0 8px; margin-right: 4px;"><i class="fas fa-times"></i></button>
      <button type="button" class="url-picker-btn" title="Apply URL"><i class="fas fa-check"></i> Apply</button>
    </div>

    <div class="url-picker-token-options" style="display:flex;">
      <label class="url-picker-checkbox-label">
        <input type="checkbox" class="url-picker-as-token">
        <i class="fas fa-coins"></i> Format as Circular Token
      </label>

      <div class="url-picker-border-controls">
        <div class="url-picker-control-row">
          <label><i class="fas fa-shield-alt"></i> RPG Themed Designs:</label>
          <select class="url-picker-border-style">
            <option value="monocle">Monocle / High Society Gold</option>
            <option value="none">No Border</option>
            <option value="spikes">Iron Spikes / Thorns</option>
            <option value="fire">Fire / Flaming Aura</option>
            <option value="nature">Vines & Druidic Leaves</option>
            <option value="ice">Ice Crystal / Frost</option>
            <option value="stone">Stone / Ancient Rocks</option>
            <option value="rivets">Bronze Rivets / Plates</option>
            <option value="elven">Elven Filigree / Gold</option>
            <option value="water">Water / Fluid Waves</option>
            <option value="solid">Simple Classic Border</option>
            <option value="double">Double Astrological Ring</option>
            <option value="cogwheel">Arcane Cogwheel</option>
          </select>
        </div>

        <div class="url-picker-control-row">
          <label><i class="fas fa-palette"></i> Color Tone:</label>
          <div class="url-picker-color-group">
            <input type="color" class="url-picker-border-color" />
            <span class="url-picker-color-val"></span>
          </div>
        </div>

        <div class="url-picker-control-row">
          <label><i class="fas fa-arrows-alt-h"></i> Thickness / Relief:</label>
          <div class="url-picker-scale-group">
            <input type="range" class="url-picker-border-width" min="4" max="22" step="1" />
            <span class="url-picker-width-val"></span>
          </div>
        </div>

        <div class="url-picker-control-row">
          <label><i class="fas fa-search-plus"></i> Zoom / Scale:</label>
          <div class="url-picker-scale-group">
            <input type="range" class="url-picker-zoom" min="0.5" max="2.5" step="0.05" />
            <button type="button" class="url-picker-reset-pos" title="Center Position"><i class="fas fa-sync-alt"></i></button>
          </div>
        </div>
        <small class="url-picker-drag-hint"><i class="fas fa-hand-pointer"></i> Click and drag preview to position image</small>
      </div>
    </div>

    <div class="url-picker-preview-wrapper" style="display:flex; flex-direction:column; align-items:center;">
      <img class="url-picker-preview" alt="Preview" />
      <small class="eup-storage-note">Dynamic borders are rendered in memory. No image files are uploaded.</small>
    </div>
  `;

  const targetContainer = root.querySelector(".filepicker-body") || root.querySelector("form") || root;
  targetContainer.insertBefore(formGroup, targetContainer.firstChild);

  const targetBadge = formGroup.querySelector(".url-picker-target-badge");
  const inputUrl = formGroup.querySelector(".url-picker-input");
  const btnClear = formGroup.querySelector(".url-picker-clear-btn");
  const btnApply = formGroup.querySelector(".url-picker-btn");
  const imgPreview = formGroup.querySelector(".url-picker-preview");
  const chkAsToken = formGroup.querySelector(".url-picker-as-token");
  const selectBorder = formGroup.querySelector(".url-picker-border-style");
  const inputColor = formGroup.querySelector(".url-picker-border-color");
  const colorValLabel = formGroup.querySelector(".url-picker-color-val");
  const inputBorderWidth = formGroup.querySelector(".url-picker-border-width");
  const widthValLabel = formGroup.querySelector(".url-picker-width-val");
  const borderControls = formGroup.querySelector(".url-picker-border-controls");
  const inputZoom = formGroup.querySelector(".url-picker-zoom");
  const btnResetPos = formGroup.querySelector(".url-picker-reset-pos");

  targetBadge.textContent = isAddingNewSkin ? "NEW SKIN" : (isTokenField ? "TOKEN" : "PORTRAIT");
  inputUrl.value = rawUrl;
  chkAsToken.checked = Boolean(isTokenMode);
  borderControls.style.display = isTokenMode ? "flex" : "none";
  selectBorder.value = borderStyle;
  inputColor.value = borderColor;
  colorValLabel.textContent = borderColor.toUpperCase();
  inputBorderWidth.value = String(borderWidth);
  widthValLabel.textContent = `${borderWidth}px`;
  inputZoom.value = String(scale);

  inputUrl.addEventListener("click", () => inputUrl.select());

  btnClear.addEventListener("click", () => {
    inputUrl.value = "";
    updatePreview("");
    inputUrl.focus();
  });

  chkAsToken.addEventListener("change", (e) => {
    borderControls.style.display = e.target.checked ? "flex" : "none";
    updatePreview(inputUrl.value.trim());
  });

  imgPreview.addEventListener("pointerdown", (e) => {
    if (!chkAsToken.checked || e.button !== 0) return;
    e.preventDefault(); isDragging = true;
    const ratio = 512 / Math.max(1,imgPreview.getBoundingClientRect().width);
    startX = e.clientX * ratio - offsetX; startY = e.clientY * ratio - offsetY;
    imgPreview.setPointerCapture(e.pointerId); imgPreview.style.cursor = "grabbing";
  });
  imgPreview.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    const ratio = 512 / Math.max(1,imgPreview.getBoundingClientRect().width);
    offsetX = easyUrlPickerNumber(e.clientX * ratio - startX,0,-4096,4096);
    offsetY = easyUrlPickerNumber(e.clientY * ratio - startY,0,-4096,4096);
    updatePreview(inputUrl.value.trim());
  });
  const stopDrag = () => {isDragging = false;imgPreview.style.cursor = "grab";};
  imgPreview.addEventListener("pointerup",stopDrag);
  imgPreview.addEventListener("pointercancel",stopDrag);
  imgPreview.addEventListener("lostpointercapture",stopDrag);

  inputZoom.addEventListener("input", (e) => {
    scale = parseFloat(e.target.value);
    updatePreview(inputUrl.value.trim());
  });

  inputBorderWidth.addEventListener("input", (e) => {
    borderWidth = parseInt(e.target.value, 10);
    widthValLabel.textContent = `${borderWidth}px`;
    updatePreview(inputUrl.value.trim());
  });

  btnResetPos.addEventListener("click", () => {
    offsetX = 0;
    offsetY = 0;
    scale = 1.0;
    inputZoom.value = 1.0;
    updatePreview(inputUrl.value.trim());
  });

  selectBorder.addEventListener("change", () => updatePreview(inputUrl.value.trim()));
  
  inputColor.addEventListener("input", (e) => {
    colorValLabel.textContent = e.target.value.toUpperCase();
    updatePreview(inputUrl.value.trim());
  });

  const processImageToken = (srcUrl, style, colorHex, bWidth) =>
    easyUrlPickerRender(srcUrl, style, colorHex, bWidth, scale, offsetX, offsetY);

  let previewRevision = 0;
  const updatePreview = async (url) => {
    const revision = ++previewRevision;
    const safeUrl = eupDecodeSource(url)?.rawUrl || easyUrlPickerSafeImageSource(url);
    if (safeUrl && safeUrl.length > 2) {
      if (chkAsToken.checked) {
        imgPreview.classList.add("token-style");
        imgPreview.style.cursor = "grab";
        const canvas = await processImageToken(safeUrl, selectBorder.value, inputColor.value, borderWidth);
        if (revision !== previewRevision || !formGroup.isConnected) return;
        if (canvas) {
          try {imgPreview.src = canvas.toDataURL("image/png");imgPreview.classList.add("visible");}
          catch {imgPreview.removeAttribute("src");imgPreview.classList.remove("visible");}
        } else {
          imgPreview.classList.remove("visible");
          imgPreview.src = "";
        }
      } else {
        imgPreview.classList.remove("token-style");
        imgPreview.style.cursor = "default";
        imgPreview.src = safeUrl;
        imgPreview.classList.add("visible");
      }
    } else {
      imgPreview.classList.remove("visible");
      imgPreview.src = "";
    }
  };

  if (rawUrl) {
    updatePreview(rawUrl);
  }

  inputUrl.addEventListener("input", (ev) => {
    updatePreview(ev.target.value.trim());
  });

  btnApply.addEventListener("click", async (ev) => {
    ev.preventDefault(); ev.stopPropagation();
    if (btnApply.disabled) return;
    const config = eupRecipe({rawUrl:eupDecodeSource(inputUrl.value.trim())?.rawUrl || inputUrl.value.trim(),offX:offsetX,offY:offsetY,sc:scale,bw:borderWidth,st:selectBorder.value,col:inputColor.value,isTok:chkAsToken.checked});
    if (!config) {ui.notifications.warn("Please enter a valid HTTP/HTTPS URL or Foundry image path.");return;}
    const callback = typeof app.callback === "function" ? app.callback : app.options?.callback;
    const hasTarget = (field && "value" in field) || typeof callback === "function";
    if (!hasTarget) {ui.notifications.warn("This image picker has no target field or callback.");return;}
    if (doc && !doc.isOwner) {ui.notifications.warn("You do not have permission to edit this document.");return;}
    if (isAddingNewSkin && !doc?.isOwner) {ui.notifications.warn("Could not identify the editable actor for this skin.");return;}
    btnApply.disabled = true;
    try {
      const finalUrl = await eupGenerate(config);
      if (isAddingNewSkin) {
        app._eupPendingRecipe = config;
      } else {
        if (identifiedSlot && doc?.isOwner) {
          await doc.setFlag(EUP_ID,configKey,config);
          if (isActorBase && !doc.getFlag(EUP_ID,"originalSize") && !doc.getFlag("world","baseTokenImg")) {
            await doc.setFlag(EUP_ID,"originalSize",eupBaseSize(doc));
          }
          // El hook updateActor actualiza la base cuando se guarda el formulario del prototipo.
        }
      }
      if (field && "value" in field) {
        field.value = finalUrl;
        field.dispatchEvent(new Event("change",{bubbles:true}));
      }
      if (typeof callback === "function") await callback.call(app,finalUrl);
      app.close();
    } catch(err) {
      console.error("Easy URL Picker | Apply:",err);
      ui.notifications.error(err.message || "Could not apply the image.");
    } finally { btnApply.disabled = false; }
  });
});
