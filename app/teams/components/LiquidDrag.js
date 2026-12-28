'use client';
import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react';
import './LiquidDrag.css';

const vertex = `#version 300 es
out vec2 uv;
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  uv = vec2(p.x, 1.0 - p.y);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

const fragment = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 fragColor;
uniform sampler2D titleA, titleB, imageA, imageB;
uniform vec2 sizes;
uniform bool rotateImages;
uniform vec3 layoutA, layoutB;
uniform vec3 effects;
uniform float aspect, progress, velocity, pointerY;

float bell(float x) { return exp(-x * x); }

vec4 layerAlpha(sampler2D tex, vec2 p, float split, vec4 base) {
  vec2 dx = dFdx(p), dy = dFdy(p);
  vec4 c = textureGrad(tex, p, dx, dy);
  if (split < 0.00005) {
    return vec4(c.rgb + base.rgb * (1.0 - c.a), c.a + base.a * (1.0 - c.a));
  }
  vec4 r = textureGrad(tex, p - vec2(split, 0.0), dx, dy);
  vec4 b = textureGrad(tex, p + vec2(split, 0.0), dx, dy);
  vec3 maxA = vec3(r.a, c.a, b.a);
  float ca = max(max(r.a, c.a), b.a);
  vec3 rgb = vec3(r.r, c.g, b.b) + base.rgb * (1.0 - maxA);
  float a = ca + base.a * (1.0 - ca);
  return vec4(rgb, a);
}

vec4 slide(vec2 p, float offset, sampler2D title, sampler2D product, vec3 metrics, float split) {
  float scale = min(1.0, aspect / 1.9);
  vec4 color = vec4(0.0);

  vec2 t = (p - vec2(0.5 - offset * 0.2422, 0.185 + 0.02 * (1.0 - scale) + 0.03 * abs(offset))) * vec2(aspect, 1.0);
  t.y += 0.045 * offset * t.x;
  float textWidth = min(0.105 * scale * metrics.x * sizes.x, 0.56 * aspect);
  vec2 q = t / max(0.001, textWidth) * vec2(1.0, metrics.y) + 0.5;
  color = layerAlpha(title, q, split / max(0.001, textWidth), color);

  vec2 i = (p - vec2(0.5 - offset * 0.26, 0.535 + 0.01 * (1.0 - scale))) * vec2(aspect, 1.0);
  if (rotateImages) {
    float a = offset * 0.45;
    i = mat2(cos(a), -0.74 * sin(a), 1.35 * sin(a), cos(a)) * i;
  }
  float sheetAspect = max(0.2, metrics.z);
  float fitH = min(0.45, (0.62 * aspect) / sheetAspect) * sizes.y;
  vec2 box = vec2(max(0.001, fitH * sheetAspect), max(0.001, fitH));
  return layerAlpha(product, i / box + 0.5, split / box.x, color);
}

void main() {
  float amount = smoothstep(0.0, 0.18, min(progress, 1.0 - progress));
  float speed = clamp(velocity, -3.0, 3.0);
  float y = uv.y - pointerY;
  float bow = bell(y * 3.45);
  float curl = cos(uv.y * 6.28 - 0.45) * 0.017;
  float edge = 1.125 - 1.25 * progress + amount * (curl + 0.035 * speed - 0.185 * tanh(speed * 0.62) * bow);
  float d = uv.x - edge;
  float w = 1.0 + 0.08 * sin(uv.y * 5.4 - progress * 4.0) - 0.16 * bow;
  float x = d / w;
  float lens = bell(x * (14.0 + 2.0 * bow));
  float band = bell(x * 6.2);
  vec2 p = uv;
  p.x += (x * 1.22 * lens - 0.004 * sin(x * 48.0) * band + 0.012 * speed * band) * amount * effects.x;
  p.y += (y * 0.023 * lens + 0.013 * sin(uv.y * 7.5 + x * 21.0) * band) * amount * effects.x;
  float split = (0.006 * lens + 0.0018 * band) * effects.y * amount;
  float mixEdge = smoothstep(-0.014, 0.014, d);

  vec4 color = vec4(0.0);
  if (mixEdge < 1.0) color = slide(p, progress, titleA, imageA, layoutA, split);
  if (mixEdge > 0.0) {
    vec4 other = slide(p, progress - 1.0, titleB, imageB, layoutB, split);
    color = mixEdge == 1.0 ? other : mix(color, other, mixEdge);
  }

  float ridge = x + 0.023 * cos(uv.y * 6.28) + 0.008 + 0.008 * sin(uv.y * 14.0);
  float glint = smoothstep(-1.25, 1.25, speed);
  float gleam = 0.22 * bell(ridge * 63.0) + 0.11 * bell(ridge * 34.0);
  gleam += mix(0.25, 0.04, glint) * bell((ridge + 0.083) * 90.0);
  gleam += mix(0.055, 0.24, glint) * bell((ridge - 0.134) * 92.0);
  gleam += 0.08 * bell((ridge - 0.207) * 52.0) + 0.065 * bell((ridge + 0.174) * 44.0);

  // Fade the ambient edge wave smoothly near top/bottom viewport edges so it never hard-clips
  float verticalSoft = smoothstep(0.0, 0.14, uv.y) * smoothstep(1.0, 0.86, uv.y);
  float sheen = clamp(amount * effects.z * verticalSoft * (gleam * 0.8 + 0.13 * band), 0.0, 1.0);
  vec3 tint = mix(vec3(0.95, 0.94, 1.0), vec3(0.76, 0.56, 1.0), 0.35 * band);
  float outA = clamp(color.a + sheen * (1.0 - color.a), 0.0, 1.0);
  vec3 outRgb = color.rgb + tint * sheen * (1.0 - color.a * 0.45);
  fragColor = vec4(clamp(outRgb, 0.0, outA), outA);
}`;

const clamp = (n, min, max) => Math.min(max, Math.max(min, n));

function makeProgram(gl) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment]
  ]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  gl.useProgram(program);
  return program;
}

function traceRoundRect(ctx, x, y, w, h, radius) {
  ctx.beginPath();
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(x, y, w, h, radius);
  } else {
    const r = Math.min(radius, w / 2, h / 2);
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
}

function drawImageCover(ctx, image, x, y, w, h, focusY = 0.2) {
  const imgRatio = image.naturalWidth / Math.max(1, image.naturalHeight);
  const boxRatio = w / Math.max(1, h);
  let sx = 0;
  let sy = 0;
  let sw = image.naturalWidth;
  let sh = image.naturalHeight;

  if (imgRatio > boxRatio) {
    sw = image.naturalHeight * boxRatio;
    sx = (image.naturalWidth - sw) / 2;
  } else {
    sh = image.naturalWidth / boxRatio;
    sy = (image.naturalHeight - sh) * focusY;
  }
  ctx.drawImage(image, sx, sy, sw, sh, x, y, w, h);
}

function getInitials(name) {
  const parts = (name || '')
    .replace(/\(.*?\)/g, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (!parts.length) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function isLeaderPost(post) {
  const p = (post || '').toLowerCase();
  return p === 'coordinator' || p === 'joint coordinator' || p.includes('head') || p.includes('lead');
}

function drawFittedText(ctx, text, x, y, maxWidth, fontWeight, initialSize, fontFamily, color) {
  let size = initialSize;
  ctx.font = `${fontWeight} ${size}px ${fontFamily}`;
  while (size > 14 && ctx.measureText(text).width > maxWidth) {
    size -= 2;
    ctx.font = `${fontWeight} ${size}px ${fontFamily}`;
  }
  let out = text;
  if (ctx.measureText(out).width > maxWidth) {
    while (out.length > 3 && ctx.measureText(`${out}…`).width > maxWidth) {
      out = out.slice(0, -1);
    }
    out = `${out}…`;
  }
  ctx.fillStyle = color;
  ctx.fillText(out, x, y);
}

function computeMemberLayout(members, sheetW, sheetH, isCompact) {
  const count = members.length;
  const padX = isCompact ? 32 : 64;
  const padY = isCompact ? 24 : 34;
  const availW = sheetW - padX * 2;
  const availH = sheetH - padY * 2;
  const gapX = isCompact ? 24 : 44;
  const gapY = isCompact ? 24 : 28;

  const leaders = members.filter(m => isLeaderPost(m.post));
  const others = members.filter(m => !isLeaderPost(m.post));

  if (count <= 2) {
    if (isCompact && count === 2) {
      const cardH = Math.min((availH - gapY) / 2, availW * 0.85);
      const cardW = Math.min(availW * 0.72, cardH * 0.82);
      const totalH = cardH * 2 + gapY;
      const startY = (sheetH - totalH) / 2;
      return members.map((member, i) => ({
        member,
        x: (sheetW - cardW) / 2,
        y: startY + i * (cardH + gapY),
        w: cardW,
        h: cardH
      }));
    }
    const cardH = availH;
    const cardW = Math.min(cardH * 0.78, (availW - gapX * (count - 1)) / count);
    const totalW = cardW * count + gapX * (count - 1);
    const startX = (sheetW - totalW) / 2;
    const startY = (sheetH - cardH) / 2;
    return members.map((member, i) => ({
      member,
      x: startX + i * (cardW + gapX),
      y: startY,
      w: cardW,
      h: cardH
    }));
  }

  const rows =
    leaders.length > 0 && others.length > 0
      ? [leaders, others]
      : (() => {
          const perRow = isCompact ? 2 : Math.min(4, Math.ceil(count / Math.ceil(count / 4)));
          const r = [];
          for (let i = 0; i < count; i += perRow) r.push(members.slice(i, i + perRow));
          return r;
        })();

  const rowH = (availH - gapY * (rows.length - 1)) / rows.length;
  const maxCols = Math.max(...rows.map(r => r.length));
  const cardW = Math.min(rowH * 0.78, (availW - gapX * (maxCols - 1)) / maxCols);
  const cardH = Math.min(rowH, cardW / 0.76);
  const totalH = rows.length * cardH + gapY * (rows.length - 1);
  const startY = (sheetH - totalH) / 2;

  const rects = [];
  rows.forEach((row, rIdx) => {
    const rowW = row.length * cardW + gapX * (row.length - 1);
    const startX = (sheetW - rowW) / 2;
    row.forEach((member, cIdx) => {
      rects.push({
        member,
        x: startX + cIdx * (cardW + gapX),
        y: startY + rIdx * (cardH + gapY),
        w: cardW,
        h: cardH
      });
    });
  });
  return rects;
}

function createRenderer(canvas, teams, refresh) {
  const context = canvas.getContext('webgl2', {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    depth: false
  });
  if (!context) return null;
  const gl = context;
  const program = makeProgram(gl);
  if (!program) return null;
  const uniforms = {};
  for (const key of [
    'aspect',
    'progress',
    'velocity',
    'pointerY',
    'layoutA',
    'layoutB',
    'sizes',
    'rotateImages',
    'effects'
  ]) {
    uniforms[key] = gl.getUniformLocation(program, key);
  }
  ['titleA', 'imageA', 'titleB', 'imageB'].forEach((name, i) => gl.uniform1i(gl.getUniformLocation(program, name), i));
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.clearColor(0, 0, 0, 0);

  const buffer = document.createElement('canvas');
  const ctx = buffer.getContext('2d');
  const cache = new Map();
  let lastFont = '';
  let lastCompact = null;

  function upload(texture) {
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, buffer);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.generateMipmap(gl.TEXTURE_2D);
  }

  function paintTitle(index, entry) {
    const { title, color } = teams[index];
    const text = (title || '').toUpperCase();
    buffer.width = Math.round(clamp(canvas.width * 1.4, 1024, 1792));
    buffer.height = Math.round(buffer.width / 4.2);
    ctx.clearRect(0, 0, buffer.width, buffer.height);
    ctx.font = lastFont;
    if ('letterSpacing' in ctx) ctx.letterSpacing = '-2px';
    const width = ctx.measureText(text).width;
    const fullWidth = Math.max(1080, width + 80);
    const h = ctx.measureText('H').actualBoundingBoxAscent || 140;
    const scale = buffer.width / fullWidth;
    ctx.save();
    ctx.translate(buffer.width / 2, buffer.height / 2);
    ctx.scale(scale, scale);
    ctx.shadowColor = 'rgba(0, 0, 0, 0.65)';
    ctx.shadowBlur = 28;
    ctx.shadowOffsetY = 8;
    ctx.fillStyle = color || '#f5f5f5';
    ctx.fillText(text, -width / 2, h / 2);
    ctx.restore();
    entry.metrics = [fullWidth / 200, buffer.width / buffer.height, entry.sheetAspect || 1.9];
    upload(entry.title);
  }

  function paintMembersSheet(index, entry, isCompact, fontFamily) {
    const team = teams[index];
    const members = team.members || [];
    const sheetW = isCompact ? 900 : 1440;
    const sheetH = isCompact ? 980 : 720;
    entry.sheetAspect = sheetW / sheetH;
    entry.metrics = [entry.metrics[0] || 4, entry.metrics[1] || 4, entry.sheetAspect];

    buffer.width = sheetW;
    buffer.height = sheetH;
    ctx.clearRect(0, 0, sheetW, sheetH);

    const rects = computeMemberLayout(members, sheetW, sheetH, isCompact);

    rects.forEach(({ member, x, y, w, h }) => {
      const r = Math.max(12, Math.min(22, w * 0.045));
      const isLeader = isLeaderPost(member.post);
      const loadedImg = entry.images.get(member.image);

      // Soft floating shadow under each profile card only
      ctx.save();
      ctx.shadowColor = 'rgba(0, 0, 0, 0.62)';
      ctx.shadowBlur = 42;
      ctx.shadowOffsetY = 22;
      traceRoundRect(ctx, x, y, w, h, r);
      ctx.fillStyle = '#0c0c12';
      ctx.fill();
      ctx.restore();

      // Clipped card contents
      ctx.save();
      traceRoundRect(ctx, x, y, w, h, r);
      ctx.clip();

      ctx.fillStyle = '#0f0f15';
      ctx.fillRect(x, y, w, h);

      if (loadedImg && loadedImg.complete && loadedImg.naturalWidth > 0) {
        drawImageCover(ctx, loadedImg, x, y, w, h, 0.16);
      } else {
        ctx.fillStyle = '#14141c';
        ctx.fillRect(x, y, w, h);
        ctx.font = `600 ${Math.round(w * 0.22)}px ${fontFamily}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
        ctx.fillText(getInitials(member.name), x + w / 2, y + h * 0.44);
        ctx.textAlign = 'left';
        ctx.textBaseline = 'alphabetic';
      }

      const grad = ctx.createLinearGradient(0, y + h * 0.48, 0, y + h);
      grad.addColorStop(0, 'rgba(5, 5, 9, 0)');
      grad.addColorStop(0.55, 'rgba(5, 5, 9, 0.72)');
      grad.addColorStop(1, 'rgba(5, 5, 9, 0.96)');
      ctx.fillStyle = grad;
      ctx.fillRect(x, y + h * 0.45, w, h * 0.55);

      if (isLeader) {
        const lineGrad = ctx.createLinearGradient(x, 0, x + w, 0);
        lineGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
        lineGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.85)');
        lineGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = lineGrad;
        ctx.fillRect(x, y, w, 3);
      }

      const textPadX = Math.round(w * 0.075);
      const textMaxW = w - textPadX * 2;
      const postY = y + h - Math.round(h * 0.07);
      const nameY = postY - Math.round(Math.max(22, w * 0.085));

      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      drawFittedText(
        ctx,
        (member.name || '').toUpperCase(),
        x + textPadX,
        nameY,
        textMaxW,
        700,
        Math.round(clamp(w * 0.082, 20, 38)),
        fontFamily,
        '#ffffff'
      );

      drawFittedText(
        ctx,
        (member.post || '').toUpperCase(),
        x + textPadX,
        postY,
        textMaxW,
        500,
        Math.round(clamp(w * 0.044, 13, 21)),
        'Space Mono, monospace',
        isLeader ? 'rgba(255, 255, 255, 0.92)' : 'rgba(255, 255, 255, 0.68)'
      );

      ctx.restore();

      ctx.save();
      traceRoundRect(ctx, x + 0.5, y + 0.5, w - 1, h - 1, r);
      ctx.strokeStyle = isLeader ? 'rgba(255, 255, 255, 0.3)' : 'rgba(255, 255, 255, 0.14)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
    });

    upload(entry.product);
  }

  function load(index, isCompact, fontFamily) {
    const cached = cache.get(index);
    if (cached) return cached;
    const entry = {
      title: gl.createTexture(),
      product: gl.createTexture(),
      images: new Map(),
      metrics: [4, 4, isCompact ? 900 / 980 : 1440 / 720],
      sheetAspect: isCompact ? 900 / 980 : 1440 / 720,
      pending: 0,
      ready: false
    };
    cache.set(index, entry);
    paintTitle(index, entry);
    paintMembersSheet(index, entry, isCompact, fontFamily);

    const uniqueSrcs = [...new Set((teams[index].members || []).map(m => m.image).filter(Boolean))];
    if (uniqueSrcs.length === 0) {
      entry.ready = true;
      return entry;
    }

    entry.pending = uniqueSrcs.length;
    uniqueSrcs.forEach(src => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.decoding = 'async';
      entry.images.set(src, img);
      const finalize = () => {
        if (!cache.has(index)) return;
        entry.pending = Math.max(0, entry.pending - 1);
        paintMembersSheet(index, entry, lastCompact ?? isCompact, fontFamily);
        if (entry.pending === 0) entry.ready = true;
        refresh();
      };
      img.onload = finalize;
      img.onerror = finalize;
      img.src = src;
    });

    entry.ready = true;
    return entry;
  }

  function remove(entry, index) {
    entry.images.forEach(img => {
      img.onload = null;
      img.onerror = null;
    });
    gl.deleteTexture(entry.title);
    gl.deleteTexture(entry.product);
    cache.delete(index);
  }

  function bind(entry, start) {
    gl.activeTexture(gl.TEXTURE0 + start);
    gl.bindTexture(gl.TEXTURE_2D, entry.title);
    gl.activeTexture(gl.TEXTURE0 + start + 1);
    gl.bindTexture(gl.TEXTURE_2D, entry.product);
  }

  return {
    resetFont() {
      lastFont = '';
    },
    draw(position, speed, y, options, at, overridePair) {
      const { distortion, dispersion, shine, titleSize, imageSize, fontFamily, fontWeight } = options;
      const aspect = canvas.width / Math.max(1, canvas.height);
      const isCompact = aspect < 1.08;
      const font = `${fontWeight} 200px ${fontFamily}`;

      if (lastFont !== font || lastCompact !== isCompact) {
        lastFont = font;
        lastCompact = isCompact;
        cache.forEach((entry, index) => {
          paintTitle(index, entry);
          paintMembersSheet(index, entry, isCompact, fontFamily);
        });
      }

      const base = Math.floor(position);
      const progress = overridePair ? overridePair.progress : position - base;
      const current = overridePair ? overridePair.from : at(base);
      const next = overridePair ? overridePair.to : at(base + 1);
      const prev = at(current - 1);
      const a = load(current, isCompact, fontFamily);
      const b = progress > 0 ? load(next, isCompact, fontFamily) : a;

      if (!progress && !overridePair) {
        load(at(current + 1), isCompact, fontFamily);
        load(prev, isCompact, fontFamily);
        cache.forEach((entry, index) => {
          if (index !== current && index !== at(current + 1) && index !== prev) remove(entry, index);
        });
      }

      if (!a.ready || !b.ready) return false;
      bind(a, 0);
      bind(b, 2);
      gl.uniform3fv(uniforms.layoutA, a.metrics);
      gl.uniform3fv(uniforms.layoutB, b.metrics);
      gl.uniform2f(uniforms.sizes, titleSize, imageSize);
      gl.uniform1i(uniforms.rotateImages, options.rotateImages ? 1 : 0);
      gl.uniform3f(uniforms.effects, distortion, dispersion, shine);
      gl.uniform1f(uniforms.aspect, aspect);
      gl.uniform1f(uniforms.progress, progress);
      gl.uniform1f(uniforms.velocity, speed);
      gl.uniform1f(uniforms.pointerY, y);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      return true;
    },
    dispose() {
      cache.forEach(remove);
      gl.deleteProgram(program);
    }
  };
}

const LiquidDrag = forwardRef(function LiquidDrag(
  {
    items = [],
    initialIndex = 0,
    draggable = true,
    rotateImages = false,
    keyboard = true,
    showArrows = true,
    loop = true,
    duration = 0.85,
    dragSensitivity = 1,
    distortion = 1,
    dispersion = 1,
    shine = 1,
    titleSize = 1,
    imageSize = 1,
    fontFamily = 'Space Grotesk, Helvetica Neue, Arial, sans-serif',
    fontWeight = 600,
    maxDpr = 2,
    onIndexChange,
    className = '',
    style,
    ariaLabel = 'Teams carousel'
  },
  forwardedRef
) {
  const root = useRef(null);
  const surface = useRef(null);
  const controls = useRef(null);
  const options = {
    draggable,
    rotateImages,
    loop,
    duration,
    dragSensitivity,
    distortion,
    dispersion,
    shine,
    titleSize,
    imageSize,
    fontFamily,
    fontWeight,
    maxDpr,
    onIndexChange
  };
  const latest = useRef(options);
  const count = items.length;
  const start = clamp(Math.round(initialIndex), 0, Math.max(0, count - 1));
  const [index, setIndex] = useState(start);
  const [fallback, setFallback] = useState(true);
  const playlist = JSON.stringify(items);

  useImperativeHandle(forwardedRef, () => ({
    go: step => controls.current?.go(step),
    goTo: targetIdx => controls.current?.goTo(targetIdx)
  }));

  useEffect(() => {
    latest.current = options;
  });

  useEffect(() => {
    controls.current?.refresh();
  }, [loop, titleSize, imageSize, rotateImages, distortion, dispersion, shine, fontFamily, fontWeight, maxDpr]);

  useEffect(() => {
    if (!count) return;
    const host = root.current;
    const canvas = surface.current;
    const slides = JSON.parse(playlist);
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const at = n => (latest.current.loop ? ((n % count) + count) % count : clamp(n, 0, count - 1));
    let frame = 0;
    let last = 0;
    let selected = start;
    let position = start;
    let target = start;
    let velocity = 0;
    let pointerY = 0.5;
    let drag = null;
    let tween = null;
    let directJump = null;

    function refresh() {
      if (!frame) frame = requestAnimationFrame(tick);
    }

    let renderer = createRenderer(canvas, slides, refresh);

    function tick(now) {
      frame = 0;
      const dt = clamp((now - last) / 1000, 0.001, 0.05);
      last = now;
      const opts = latest.current;
      const before = position;
      let overridePair = null;

      if (directJump) {
        const t =
          !renderer || motion.matches || directJump.length <= 0
            ? 1
            : clamp((now - directJump.start) / directJump.length, 0, 1);
        const ease = t * t * (3 - 2 * t);
        const virtualPos = directJump.dir > 0 ? ease : 1 - ease;
        velocity += ((virtualPos - directJump.prev) / dt - velocity) * (1 - Math.exp(-dt / 0.035));
        directJump.prev = virtualPos;
        overridePair = {
          from: directJump.from,
          to: directJump.to,
          progress: virtualPos
        };
        if (t === 1) {
          selected = position = target = directJump.targetIdx;
          directJump = null;
          velocity = 0;
          overridePair = null;
        }
      } else if (drag && renderer && !motion.matches) {
        const offset = position - target;
        const decay = Math.exp(-20 * dt);
        const travel = (velocity + 20 * offset) * dt;
        position = target + (offset + travel) * decay;
        velocity = (velocity - 20 * travel) * decay;
        if (Math.abs(target - position) < 0.0001 && Math.abs(velocity) < 0.001) {
          position = target;
          velocity = 0;
        }
      } else if (tween) {
        const t =
          !renderer || motion.matches || tween.length <= 0 ? 1 : clamp((now - tween.start) / tween.length, 0, 1);
        let ease = t * t * (3 - 2 * t);
        if (tween.momentum !== null) {
          const slope = 1 - tween.momentum;
          ease = (1 - (1 + 7 * t * slope) * Math.exp(-7 * t)) / (1 - (1 + 7 * slope) * Math.exp(-7));
        }
        position = tween.from + (tween.to - tween.from) * ease;
        velocity += ((position - before) / dt - velocity) * (1 - Math.exp(-dt / 0.035));
        if (t === 1) {
          selected = position = target = at(tween.to);
          tween = null;
          velocity = 0;
        }
      }

      const width = host.clientWidth;
      const height = host.clientHeight;
      if (width && height && renderer) {
        const dpr = Math.min(
          window.devicePixelRatio || 1,
          Math.max(0.5, opts.maxDpr),
          Math.sqrt(2400000 / (width * height))
        );
        const w = Math.round(width * dpr);
        const h = Math.round(height * dpr);
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
        const ready = renderer.draw(position, velocity, pointerY, opts, at, overridePair);
        if (!tween && !drag && !directJump) setFallback(!ready);
      } else if (!renderer) {
        setFallback(true);
      }
      if (
        directJump ||
        tween ||
        (drag && renderer && !motion.matches && (position !== target || Math.abs(velocity) > 0.001))
      ) {
        refresh();
      }
    }

    function animate(to, release) {
      const opts = latest.current;
      const lead = target - position;
      directJump = null;
      target = opts.loop ? to : at(to);
      const next = at(target);
      const distance = Math.min(1, Math.abs(target - position));
      const length = Math.max(0, opts.duration) * (release ? 800 : 1000 * Math.sqrt(distance));
      tween = {
        from: position,
        to: target,
        start: performance.now(),
        length: position === target ? 0 : length,
        momentum: release && distance > 0 ? clamp((1.38 * lead) / (target - position), 0, 1) : null
      };
      if (next !== selected) {
        selected = next;
        setIndex(next);
        opts.onIndexChange?.(next);
      }
      refresh();
    }

    function go(step) {
      if (count < 2 || drag || directJump) return;
      pointerY = 0.5;
      const next = (tween?.to ?? selected) + step;
      if (Math.abs(next - position) > 2 || (!latest.current.loop && at(next) !== next)) return;
      animate(next, false);
    }

    function goTo(rawTarget) {
      const targetIdx = at(rawTarget);
      if (count < 2 || targetIdx === selected) return;
      pointerY = 0.5;
      const diff = targetIdx - selected;
      if (Math.abs(diff) === 1 && !directJump) {
        go(diff);
        return;
      }
      const dir = diff > 0 ? 1 : -1;
      tween = null;
      drag = null;
      velocity = 0;
      const fromIdx = selected;
      selected = targetIdx;
      setIndex(targetIdx);
      latest.current.onIndexChange?.(targetIdx);
      directJump = {
        from: dir > 0 ? fromIdx : targetIdx,
        to: dir > 0 ? targetIdx : fromIdx,
        targetIdx,
        dir,
        prev: dir > 0 ? 0 : 1,
        start: performance.now(),
        length: Math.max(0, latest.current.duration) * 1000
      };
      refresh();
    }

    function down(e) {
      if (
        !e.isPrimary ||
        e.button !== 0 ||
        !latest.current.draggable ||
        count < 2 ||
        directJump ||
        e.target.closest('button')
      ) {
        return;
      }
      const bounds = host.getBoundingClientRect();
      host.setPointerCapture(e.pointerId);
      host.style.cursor = 'grabbing';
      host.focus({ preventScroll: true });
      drag = { id: e.pointerId, x: e.clientX, origin: position, time: e.timeStamp, speed: 0, bounds };
      tween = null;
      velocity = 0;
      target = position;
      pointerY = clamp((e.clientY - bounds.top) / bounds.height, 0, 1);
    }

    function move(e) {
      if (!drag || drag.id !== e.pointerId) return;
      const { bounds, origin, x } = drag;
      const delta = ((x - e.clientX) * latest.current.dragSensitivity) / bounds.width;
      const value = clamp(origin + delta, Math.ceil(origin) - 1, Math.floor(origin) + 1);
      const next = latest.current.loop ? value : at(value);
      const speed = ((next - target) * 1000) / Math.max(8, e.timeStamp - drag.time);
      drag.speed = 0.4 * drag.speed + 0.6 * speed;
      drag.time = e.timeStamp;
      pointerY = clamp((e.clientY - bounds.top) / bounds.height, 0, 1);
      target = next;
      refresh();
    }

    function up(e) {
      if (!drag || drag.id !== e.pointerId) return;
      const { origin, speed, time } = drag;
      const delta = target - origin;
      const flick = e.timeStamp - time < 100 && Math.abs(speed) > 0.55 && Math.abs(delta) > 0.025;
      const advance = e.type === 'pointerup' && (Math.abs(delta) > 0.15 || flick);
      const to = advance ? (delta > 0 ? Math.floor(origin) + 1 : Math.ceil(origin) - 1) : Math.round(origin);
      drag = null;
      host.style.cursor = latest.current.draggable ? 'grab' : '';
      animate(to, true);
    }

    function lost(event) {
      event.preventDefault();
      renderer?.dispose();
      renderer = null;
      setFallback(true);
    }

    function restored() {
      renderer = createRenderer(canvas, slides, refresh);
      refresh();
    }

    function fontsReady() {
      renderer?.resetFont();
      refresh();
    }

    controls.current = { go, goTo, refresh };
    const observer = new ResizeObserver(refresh);
    observer.observe(host);
    document.fonts?.addEventListener('loadingdone', fontsReady);
    host.addEventListener('pointerdown', down);
    host.addEventListener('pointermove', move);
    host.addEventListener('pointerup', up);
    host.addEventListener('pointercancel', up);
    host.addEventListener('lostpointercapture', up);
    canvas.addEventListener('webglcontextlost', lost);
    canvas.addEventListener('webglcontextrestored', restored);
    refresh();

    return () => {
      controls.current = null;
      if (drag) host.style.cursor = latest.current.draggable ? 'grab' : '';
      observer.disconnect();
      document.fonts?.removeEventListener('loadingdone', fontsReady);
      host.removeEventListener('pointerdown', down);
      host.removeEventListener('pointermove', move);
      host.removeEventListener('pointerup', up);
      host.removeEventListener('pointercancel', up);
      host.removeEventListener('lostpointercapture', up);
      canvas.removeEventListener('webglcontextlost', lost);
      canvas.removeEventListener('webglcontextrestored', restored);
      cancelAnimationFrame(frame);
      renderer?.dispose();
    };
  }, [playlist, count, start]);

  const handleArrowClick = useCallback(e => {
    const step = Number(e.currentTarget.dataset.step);
    controls.current?.go(step);
  }, []);

  if (!count) return null;
  const item = items[index] ?? items[start];
  const canDrag = draggable && count > 1;

  return (
    <div
      ref={root}
      className={`liquid-drag ${className}`}
      role="region"
      aria-label={ariaLabel}
      aria-roledescription="carousel"
      tabIndex={keyboard && count > 1 ? 0 : undefined}
      onKeyDown={e => {
        if (!keyboard || count < 2 || e.altKey || e.ctrlKey || e.metaKey || e.repeat) return;
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          controls.current?.go(e.key === 'ArrowRight' ? 1 : -1);
        }
      }}
      style={{
        touchAction: canDrag ? 'pan-y pinch-zoom' : 'auto',
        cursor: canDrag ? 'grab' : undefined,
        ...style
      }}
    >
      <canvas
        ref={surface}
        aria-hidden="true"
        className="liquid-drag__canvas"
        style={{ visibility: fallback ? 'hidden' : 'visible' }}
      />
      {fallback && (
        <div className="liquid-drag__fallback" aria-hidden="true">
          <span
            className="liquid-drag__fallback-title"
            style={{ fontFamily, fontWeight, color: item.color || '#f5f5f5' }}
          >
            {item.title}
          </span>
          <div className="liquid-drag__fallback-grid">
            {(item.members || []).map((member, mIdx) => (
              <div key={`${member.name}-${mIdx}`} className="liquid-drag__fallback-card">
                {member.image && (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img alt="" src={member.image} draggable={false} />
                )}
                <div className="liquid-drag__fallback-meta">
                  <span className="liquid-drag__fallback-name">{member.name}</span>
                  <span className="liquid-drag__fallback-post">{member.post}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      <span className="liquid-drag__status" aria-live="polite" aria-atomic="true">
        {index + 1} of {count}. {item.title}
      </span>
      {showArrows &&
        count > 1 &&
        [-1, 1].map(step => (
          <button
            key={step}
            type="button"
            className={`liquid-drag__arrow liquid-drag__${step < 0 ? 'prev' : 'next'}`}
            aria-label={step < 0 ? 'Previous team' : 'Next team'}
            disabled={!loop && (index + step < 0 || index + step >= count)}
            data-step={step}
            onClick={handleArrowClick}
          >
            <span className="liquid-drag__arrow-icon" aria-hidden="true">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ transform: step < 0 ? 'rotate(180deg)' : undefined }}
              >
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </span>
          </button>
        ))}
    </div>
  );
});

export default LiquidDrag;
