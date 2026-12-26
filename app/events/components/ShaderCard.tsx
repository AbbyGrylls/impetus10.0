
"use client";

import React, {
    CSSProperties,
    PropsWithChildren,
    useEffect,
    useRef,
} from "react";

type ShaderCardProps = PropsWithChildren<{
    className?: string;
    style?: CSSProperties;
    width?: number | string;
    height?: number | string;
    borderRadius?: number | string;
    color?: string;
    highlightColor?: string;
    backgroundColor?: string;
    speed?: number;
    intensity?: number;
    bloom?: number;
    grain?: number;
    opacity?: number;
    interactive?: boolean;
    tiltStrength?: number;
    hoverRise?: number;
    paused?: boolean;
    autoPlay?: boolean;
    placement?: "behind" | "overlay";
}>;

const vertexShader = `
attribute vec2 a_position;

void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const fragmentShader = `
precision highp float;

uniform vec2 u_resolution;
uniform float u_time;
uniform vec3 u_color;
uniform vec3 u_highlight;
uniform float u_intensity;
uniform float u_bloom;
uniform float u_grain;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);

  f = f * f * (3.0 - 2.0 * f);

  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;

  for (int i = 0; i < 5; i++) {
    value += amplitude * noise(p);
    p *= 2.03;
    amplitude *= 0.5;
  }

  return value;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution.xy;

  float aspect = u_resolution.x / max(u_resolution.y, 1.0);

  vec2 p = uv;
  p.x = (p.x - 0.5) * aspect;

  float t = u_time;

  float flow = fbm(vec2(
    p.x * 3.2,
    p.y * 2.0 - t * 0.55
  ));

  float turbulence = fbm(vec2(
    p.x * 7.0 + flow,
    p.y * 4.0 - t * 0.9
  ));

  float tongues = sin(
    p.x * 11.0 +
    flow * 5.0 +
    turbulence * 4.0 +
    t * 1.6
  );

  float base = 1.0 - smoothstep(0.02, 0.88, p.y);

  float flameShape =
    base +
    (flow - 0.48) * 0.85 +
    tongues * 0.10 +
    (turbulence - 0.5) * 0.38;

  flameShape *= smoothstep(
    0.62,
    0.05,
    abs(p.x) / max(aspect * 0.5, 0.1)
  );

  float flame = smoothstep(0.18, 0.78, flameShape) * base;
  float core = smoothstep(0.52, 0.95, flameShape) * base;

  float halo =
    exp(-abs(p.x) * 3.6) *
    exp(-max(p.y, 0.0) * 2.0) *
    0.35;

  vec3 col = u_color * flame;

  col = mix(
    col,
    u_highlight,
    clamp(core * 0.88, 0.0, 1.0)
  );

  col += u_highlight * halo * u_bloom * 0.42;

  float grain =
    (hash(gl_FragCoord.xy + t) - 0.5) *
    u_grain * 0.08;

  col += grain;

  float alpha = clamp(
    (flame * 0.92 + halo * 0.42) * u_intensity,
    0.0,
    1.0
  );

  gl_FragColor = vec4(col, alpha);
}
`;

function hexToRgb(hex: string): [number, number, number] {
    const clean = hex.replace("#", "");
    const full =
        clean.length === 3
            ? clean.split("").map((c) => c + c).join("")
            : clean;

    const value = parseInt(full, 16);

    if (!Number.isFinite(value)) {
        return [0.32, 0.15, 1];
    }

    return [
        ((value >> 16) & 255) / 255,
        ((value >> 8) & 255) / 255,
        (value & 255) / 255,
    ];
}

function compileShader(
    gl: WebGLRenderingContext,
    type: number,
    source: string
) {
    const shader = gl.createShader(type);

    if (!shader) return null;

    gl.shaderSource(shader, source);
    gl.compileShader(shader);

    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error(gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
    }

    return shader;
}

export default function ShaderCard({
    children,
    className = "",
    style,
    width = "100%",
    height = 360,
    borderRadius = 18,
    color = "#5227FF",
    highlightColor = "#FFD6A5",
    backgroundColor = "transparent",
    speed = 0.55,
    intensity = 1,
    bloom = 0.8,
    grain = 0.25,
    opacity = 1,
    interactive = true,
    tiltStrength = 7,
    hoverRise = 3,
    paused = false,
    autoPlay = true,
    placement = "behind",
}: ShaderCardProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const gl = canvas.getContext("webgl", {
            alpha: true,
            antialias: true,
            premultipliedAlpha: false,
        });

        if (!gl) {
            console.warn("WebGL is not supported.");
            return;
        }

        const vs = compileShader(gl, gl.VERTEX_SHADER, vertexShader);
        const fs = compileShader(gl, gl.FRAGMENT_SHADER, fragmentShader);

        if (!vs || !fs) return;

        const program = gl.createProgram();

        if (!program) return;

        gl.attachShader(program, vs);
        gl.attachShader(program, fs);
        gl.linkProgram(program);

        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
            console.error(gl.getProgramInfoLog(program));
            gl.deleteProgram(program);
            gl.deleteShader(vs);
            gl.deleteShader(fs);
            return;
        }

        gl.useProgram(program);

        const buffer = gl.createBuffer();

        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);

        gl.bufferData(
            gl.ARRAY_BUFFER,
            new Float32Array([
                -1, -1,
                1, -1,
                -1, 1,
                -1, 1,
                1, -1,
                1, 1,
            ]),
            gl.STATIC_DRAW
        );

        const position = gl.getAttribLocation(program, "a_position");

        gl.enableVertexAttribArray(position);
        gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

        const resolutionLoc = gl.getUniformLocation(program, "u_resolution");
        const timeLoc = gl.getUniformLocation(program, "u_time");
        const colorLoc = gl.getUniformLocation(program, "u_color");
        const highlightLoc = gl.getUniformLocation(program, "u_highlight");
        const intensityLoc = gl.getUniformLocation(program, "u_intensity");
        const bloomLoc = gl.getUniformLocation(program, "u_bloom");
        const grainLoc = gl.getUniformLocation(program, "u_grain");

        gl.uniform3fv(colorLoc, hexToRgb(color));
        gl.uniform3fv(highlightLoc, hexToRgb(highlightColor));
        gl.uniform1f(intensityLoc, intensity);
        gl.uniform1f(bloomLoc, bloom);
        gl.uniform1f(grainLoc, grain);

        let animationId = 0;
        const startTime = performance.now();

        const resize = () => {
            const rect = canvas.getBoundingClientRect();
            const dpr = Math.min(window.devicePixelRatio || 1, 2);

            const w = Math.max(1, Math.floor(rect.width * dpr));
            const h = Math.max(1, Math.floor(rect.height * dpr));

            if (canvas.width !== w || canvas.height !== h) {
                canvas.width = w;
                canvas.height = h;

                gl.viewport(0, 0, w, h);
                gl.uniform2f(resolutionLoc, w, h);
            }
        };

        const observer = new ResizeObserver(resize);
        observer.observe(canvas);
        resize();

        const draw = (now: number) => {
            gl.clearColor(0, 0, 0, 0);
            gl.clear(gl.COLOR_BUFFER_BIT);

            const elapsed =
                !paused && autoPlay
                    ? ((now - startTime) / 1000) * speed
                    : 0;

            gl.uniform1f(timeLoc, elapsed);
            gl.drawArrays(gl.TRIANGLES, 0, 6);

            if (!paused && autoPlay) {
                animationId = requestAnimationFrame(draw);
            }
        };

        draw(performance.now());

        return () => {
            cancelAnimationFrame(animationId);
            observer.disconnect();

            gl.deleteBuffer(buffer);
            gl.deleteProgram(program);
            gl.deleteShader(vs);
            gl.deleteShader(fs);
        };
    }, [
        color,
        highlightColor,
        speed,
        intensity,
        bloom,
        grain,
        paused,
        autoPlay,
    ]);

    const handlePointerMove = (
        event: React.PointerEvent<HTMLDivElement>
    ) => {
        if (!interactive) return;

        const rect = event.currentTarget.getBoundingClientRect();

        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;

        event.currentTarget.style.setProperty(
            "--shader-rx",
            `${-y * tiltStrength}deg`
        );

        event.currentTarget.style.setProperty(
            "--shader-ry",
            `${x * tiltStrength}deg`
        );
    };

    const handlePointerLeave = (
        event: React.PointerEvent<HTMLDivElement>
    ) => {
        event.currentTarget.style.setProperty("--shader-rx", "0deg");
        event.currentTarget.style.setProperty("--shader-ry", "0deg");
    };

    const cardStyle: CSSProperties = {
        width,
        height,
        borderRadius,
        background: backgroundColor,
        opacity,
        transform:
            "perspective(1000px) rotateX(var(--shader-rx, 0deg)) rotateY(var(--shader-ry, 0deg))",
        transition: "transform 220ms ease, box-shadow 220ms ease",
        ...style,
    };

    return (
        <div
            className={`relative isolate overflow-hidden hover:shadow-[0_12px_35px_rgba(82,39,255,0.2)] ${className}`}
            style={cardStyle}
            onPointerMove={interactive ? handlePointerMove : undefined}
            onPointerLeave={interactive ? handlePointerLeave : undefined}
        >
            <canvas
                ref={canvasRef}
                aria-hidden="true"
                className={`absolute inset-0 h-full w-full ${placement === "behind" ? "z-0" : "z-20"
                    }`}
                style={{
                    pointerEvents: "none",
                    opacity: placement === "overlay" ? 0.28 : 1,
                }}
            />

            <div className="relative z-10 h-full w-full">
                {children}
            </div>
        </div>
    );
}
