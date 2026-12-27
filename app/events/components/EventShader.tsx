"use client";

import { useEffect, useRef } from "react";

const presets = ["robowars", "cadathon", "hackathon", "line-follower", "bridge-design"];

const fragment = `
precision highp float;
varying vec2 uv;
uniform float time, mode, aspect;
uniform vec3 pointer;
uniform vec3 color;
uniform float intensity, speed, dome;

// Smooth, rotating noise octaves avoid aligned bands.
float hash(vec2 p) {
  vec3 q = fract(p.xyx * vec3(.1031,.1030,.0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
float noise(vec2 p) {
  vec2 i=floor(p), f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
             mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
float cloud(vec2 p){
  mat2 rotate=mat2(1.6,1.2,-1.2,1.6);
  float v=.55*noise(p);
  p=rotate*p+13.2;
  v+=.28*noise(p);
  p=rotate*p+9.7;
  return v+.17*noise(p);
}
void main(){
  vec3 base=vec3(.0235,.0235,.0314);
  if(dome>.5) base=vec3(8.,8.,10.)/255.;
  if(uv.y>=mix(.66,.70,dome)){gl_FragColor=vec4(base,1.);return;}
  float t=time*speed+mode*5.;
  vec2 p=vec2((uv.x-.5)*aspect,uv.y);
  vec2 mouse=(uv-pointer.xy)*vec2(aspect,1.);
  float hover=pointer.z*exp(-dot(mouse,mouse)*10.);
  vec2 q=mix(4.,3.1,dome)*p-vec2(0.,t*.47);
  vec2 wind=vec2(cloud(q*.83+vec2(t*.12,4.)),
                 cloud(q*.91+vec2(7.,-t*.18)))-.5;
  vec2 flow=q+wind*mix(2.,1.25,dome)+mouse*hover*1.5;
  float billow=cloud(flow);
  float folds=cloud(flow*1.7+vec2(3.,-.23*t)+billow*1.8);
  float density=.68*billow+.32*folds;
  if(dome>.5){
    // Keep the foot continuous. Let the turbulence shape the crown instead.
    float y=p.y;
    float x=p.x+.065*wind.x;
    float crest=smoothstep(.02,.34,y);
    float h=max(0.,y-.095+crest*(.19*(.5-density)+.06*wind.y+.52*x*x));
    float fog=exp(-3.55*h*h);
    float feather=1.-smoothstep(.38,.70,y);
    float volume=mix(.94,.68+.62*density,smoothstep(.0,.18,y));
    float light=fog*volume*feather*intensity*(1.+.1*hover);
    if(light>.72) light=.72+.48*(1.-exp(-2.1*(light-.72)));
    vec3 low=color*vec3(.63,.52,.98);
    vec3 high=color*vec3(1.21,1.50,1.02);
    vec3 rgb=mix(low,high,smoothstep(.34,1.16,light))*light;
    gl_FragColor=vec4(base+min(rgb,vec3(.72,.45,.96)),1.);
    return;
  }
  float x=p.x+.12*wind.x;
  float height=p.y+.32*(.5-density)+.12*wind.y;
  float fade=1.-smoothstep(.20,.66,p.y);
  float plume=exp(-6.*x*x-5.5*max(height,0.)*max(height,0.));
  float mass=plume*(.45+1.15*density)+.16*exp(-6.*p.y);
  float light=fade*(.84+.16*hover)*intensity*mass;
  vec3 indigo=color*vec3(.40,.48,.87);
  vec3 violet=color*vec3(1.29,1.35,1.04);
  vec3 rgb=mix(indigo,violet,smoothstep(.25,1.12,light))*light;
  gl_FragColor=vec4(base+min(rgb,vec3(.66,.36,.94)),1.);
}
`;

function createRenderer() {
    const surface = document.createElement("canvas");
    const gl = surface.getContext("webgl", { alpha: true, premultipliedAlpha: false, antialias: false });
    if (!gl) return;
    const program = gl.createProgram()!;
    function attach(type: number, source: string) {
        const shader = gl!.createShader(type)!;
        gl!.shaderSource(shader, source);
        gl!.compileShader(shader);
        gl!.attachShader(program, shader);
        gl!.deleteShader(shader);
    }
    attach(gl.VERTEX_SHADER, "attribute vec2 pos; varying vec2 uv; void main(){uv=.5+.5*pos;gl_Position=vec4(pos,0.,1.);}");
    attach(gl.FRAGMENT_SHADER, fragment);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        console.warn(gl.getProgramInfoLog(program));
        gl.deleteProgram(program);
        return;
    }
    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const pos = gl.getAttribLocation(program, "pos");
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);
    const loc = (key: string) => gl.getUniformLocation(program, key);
    const time = loc("time"), mode = loc("mode"), aspect = loc("aspect"), pointer = loc("pointer");
    const dome = loc("dome");
    const tint = loc("color"), gain = loc("intensity"), rate = loc("speed");
    // One scratch surface for the entire grid. Only draw the lower cloud region.
    surface.width = 448;
    surface.height = 336;
    return (ctx: CanvasRenderingContext2D, t: number, m: number, ratio: number, p: Float32Array,
        rgb: Float32Array, intensity: number, speed: number, wide: boolean) => {
        const w = Math.min(448, ctx.canvas.width), h = Math.min(480, ctx.canvas.height);
        const rows = Math.ceil(h * (wide ? .70 : .66));
        gl.uniform1f(dome, wide ? 1 : 0);
        gl.viewport(0, 0, w, h);
        gl.uniform3fv(tint, rgb);
        gl.uniform1f(gain, intensity);
        gl.uniform1f(rate, speed);
        gl.uniform1f(time, t);
        gl.uniform1f(mode, m);
        gl.uniform1f(aspect, ratio);
        gl.uniform3fv(pointer, p);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        ctx.globalCompositeOperation = "copy";
        ctx.drawImage(surface, 0, surface.height - rows, w, rows, 0, ctx.canvas.height * (1 - rows / h),
            ctx.canvas.width, ctx.canvas.height * rows / h);
    };
}

let render: ReturnType<typeof createRenderer>;
export default function EventShader({ id, title, subtitle, location, description, layerRef,
    registrationUrl = `/events/${id}/register`,
    rulebookUrl = `/rulebooks/${id}.pdf`, actionsFocusable = true,
    color = "#984aff", intensity = 1.14, speed = 0.7 }: {
        /** Hex RGB, e.g. #782fff */
        color?: string; intensity?: number; speed?: number;
        id: string; title?: string; subtitle?: string; location?: string; description?: string;
        registrationUrl?: string; rulebookUrl?: string; actionsFocusable?: boolean;
        layerRef?: (el: HTMLSpanElement | null) => void;
    }) {
    const ref = useRef<HTMLCanvasElement>(null);
    useEffect(() => {
        const canvas = ref.current;
        const parent = canvas?.parentElement?.parentElement?.parentElement;
        const ctx = canvas?.getContext("2d");
        if (!canvas || !parent || !ctx) return;
        const hex = /^#[0-9a-f]{6}$/i.test(color) ? color : "#782fff";
        const rgb = new Float32Array([1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255));
        const mode = Math.max(0, presets.indexOf(id));
        const pointer = new Float32Array([.5, .5, 0]);
        const motion = matchMedia("(prefers-reduced-motion: reduce)");
        let frame = 0, visible = false, last = -100, ratio = 1, dpr = 0;
        function draw(now: number) {
            if (!visible || !ctx) return;
            if (now - last >= 15 || motion.matches || speed === 0) {
                if (dpr !== window.devicePixelRatio) resize();
                render ??= createRenderer();
                if (!render) return;
                render(ctx, motion.matches ? 0 : now / 1000, mode, ratio, pointer, rgb, Math.max(0, intensity), speed, true);
                last = now;
            }
            if (!motion.matches && speed !== 0) frame = requestAnimationFrame(draw);
        }
        function restart() {
            cancelAnimationFrame(frame);
            last = -100;
            if (visible) frame = requestAnimationFrame(draw);
        }
        const io = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            restart();
        });
        io.observe(canvas);
        function resize() {
            if (!canvas) return;
            dpr = window.devicePixelRatio || 1;
            const w = canvas.clientWidth, h = canvas.clientHeight;
            ratio = w / Math.max(1, h);
            const scale = Math.min(2, dpr, 800 / Math.max(1, w, h));
            canvas.width = Math.max(1, Math.round(w * scale));
            canvas.height = Math.max(1, Math.round(h * scale));
        }
        const ro = new ResizeObserver(() => { resize(); restart(); });
        ro.observe(canvas);
        const move = (e: PointerEvent) => {
            const box = canvas.getBoundingClientRect();
            pointer.set([(e.clientX - box.left) / box.width, 1 - (e.clientY - box.top) / box.height, 1]);
        };
        const leave = () => { pointer[2] = 0; };
        parent.addEventListener("pointermove", move);
        parent.addEventListener("pointerleave", leave);
        parent.addEventListener("pointercancel", leave);
        motion.addEventListener("change", restart);
        return () => {
            cancelAnimationFrame(frame);
            last = -100;
            io.disconnect();
            ro.disconnect();
            parent.removeEventListener("pointermove", move);
            parent.removeEventListener("pointerleave", leave);
            parent.removeEventListener("pointercancel", leave);
            motion.removeEventListener("change", restart);
        };
    }, [id, color, intensity, speed]);
    return <span className="pointer-events-none absolute inset-0 block overflow-hidden rounded-[inherit] text-left text-white"
        style={{ containerType: "size", background: "radial-gradient(ellipse at 50% 110%,#7130d7,#362085 23%,#060608 62%)" }}>
        <span ref={layerRef} className="absolute inset-y-0 -inset-x-[11%]">
            <canvas ref={ref} width={384} height={384} aria-hidden="true" style={{ background: "#08080a" }} className="absolute inset-0 h-full w-full" />
        </span>
        <span className="absolute inset-0 rounded-[inherit] border border-white/20" style={{ padding: "8cqw", textShadow: "0 1px 6px #080515" }}>
            <span className="flex justify-between font-mono uppercase tracking-wider text-white/80" style={{ fontSize: "3.4cqw" }}>
                {subtitle}<span aria-hidden="true">↗</span>
            </span>
            <span className="block font-semibold tracking-tight" style={{ fontSize: "10cqw", marginTop: "8cqw", lineHeight: 1.1 }}>{title}</span>
            <span className="mt-2 block text-white/80" style={{ fontSize: "4.4cqw", lineHeight: 1.45 }}>{description}</span>
            <span className="mt-3 block font-medium" style={{ fontSize: "4cqw" }}>{location}</span>
            <span
                className="pointer-events-auto absolute grid grid-cols-2 items-stretch font-medium"
                style={{
                    insetInline: "6cqw", bottom: "6cqw", gap: "2.5cqw",
                    fontSize: "clamp(10px, 4cqw, 15px)", textShadow: "none"
                }}
                onPointerDown={e => e.stopPropagation()}
                onPointerUp={e => e.stopPropagation()}
                onKeyDown={e => e.stopPropagation()}
                onClick={e => e.stopPropagation()}
            >
                <a href={registrationUrl} tabIndex={actionsFocusable ? 0 : -1}
                    aria-label={`Register for ${title || id}`}
                    className="flex min-w-0 items-center justify-center gap-1 rounded-full bg-white font-bold text-black shadow-[0_3px_14px_rgba(0,0,0,0.32)] transition-shadow hover:shadow-[0_0_16px_rgba(255,255,255,0.65)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    style={{ minHeight: "clamp(32px,14cqw,48px)" }}>
                    Register <span aria-hidden="true">→</span>
                </a>
                <a href={rulebookUrl} target="_blank" rel="noopener noreferrer"
                    tabIndex={actionsFocusable ? 0 : -1}
                    aria-label={`View rulebook for ${title || id} (opens in new tab)`}
                    className="flex min-w-0 items-center justify-center rounded-full border border-white/60 bg-black/85 text-center leading-tight text-white hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                    View Rulebook
                </a>
            </span>
        </span>
    </span>;
}
