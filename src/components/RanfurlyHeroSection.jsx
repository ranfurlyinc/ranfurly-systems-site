'use client';

import React, { useState, useEffect, useLayoutEffect, useRef, useCallback } from 'react';

/**
 * ============================================================================
 * 1. CAPABILITY <-> 7-STAGE ENGINEERING LIFECYCLE DATA MODEL
 * ============================================================================
 */
const CAPABILITIES = [
  {
    id: 0,
    title: 'Software & SaaS',
    desc: 'Custom software, SaaS products, APIs, and product interfaces shaped around your project requirements.',
    stages: ['Plan', 'Design', 'Build'],
  },
  {
    id: 1,
    title: 'AI & Automation',
    desc: 'AI features and automated workflows connected to your products and business systems.',
    stages: ['Design', 'Build', 'Integrate'],
  },
  {
    id: 2,
    title: 'Security',
    desc: 'Security-conscious development supported by ranfurly’s in-house security engineers.',
    stages: ['Integrate', 'Secure', 'Maintain'],
  },
  {
    id: 3,
    title: 'Cloud & DevOps',
    desc: 'Cloud architecture, containers, deployment automation, and CI/CD tailored to your application.',
    stages: ['Deploy', 'Maintain'],
  },
];

const LIFECYCLE_STAGES = [
  { index: '01', name: 'Plan' },
  { index: '02', name: 'Design' },
  { index: '03', name: 'Build' },
  { index: '04', name: 'Integrate' },
  { index: '05', name: 'Secure' },
  { index: '06', name: 'Deploy' },
  { index: '07', name: 'Maintain' },
];


const routeCircuit = (start, end) => {
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  if (Math.abs(dx) < 28) {
    return {
      d: `M ${start.x} ${start.y} C ${start.x + dx * 0.6} ${start.y + dy * 0.28}, ${end.x - dx * 0.6} ${end.y - dy * 0.32}, ${end.x} ${end.y}`,
      port: { x: start.x + dx * 0.5, y: start.y + dy * 0.3 },
    };
  }
  const directionX = Math.sign(dx);
  const directionY = Math.sign(dy);
  const radius = Math.min(11, Math.abs(dx) * 0.12, Math.abs(dy) * 0.1);
  const elbowX = start.x + dx * 0.34;
  const elbowY = start.y + dy * 0.62;
  return {
    d: `M ${start.x} ${start.y} L ${elbowX - directionX * radius} ${start.y} Q ${elbowX} ${start.y} ${elbowX} ${start.y + directionY * radius} L ${elbowX} ${elbowY - directionY * radius} Q ${elbowX} ${elbowY} ${elbowX + directionX * radius} ${elbowY} L ${end.x - directionX * radius} ${elbowY} Q ${end.x} ${elbowY} ${end.x} ${elbowY + directionY * radius} L ${end.x} ${end.y}`,
    port: { x: elbowX, y: start.y + directionY * 18 },
  };
};

/**
 * ============================================================================
 * 2. SCOPED COMPONENT STYLES (.rf-hero-root)
 * All selectors and variables are scoped under `.rf-hero-root` so they never
 * override your existing React app's global styles, resets, or Tailwind classes.
 * ============================================================================
 */
const SCOPED_CSS = `
  .rf-hero-root {
    --rf-bg-obsidian: #0d0d0c;
    --rf-bg-radial: #171615;
    --rf-surface-glass: rgba(23,22,21,0.72);
    --rf-surface-glass-hover: rgba(30,29,27,0.88);
    --rf-border-hairline: rgba(218,120,96,0.09);
    --rf-border-active: rgba(183,71,42,0.42);
    --rf-specular-top: rgba(183,71,42,0.18);

    --rf-lime: #B7472A;
    --rf-emerald: #963820;
    --rf-slate-mist: #9d9c9a;
    --rf-slate-dim: #686765;
    --rf-off-white: #f5f5f5;

    --rf-font-sans: var(--sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif);
    --rf-font-mono: var(--sans, "Montserrat", sans-serif);

    --rf-ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
    --rf-ease-spring: cubic-bezier(0.22, 1, 0.36, 1);

    position: relative;
    width: 100%;
    color: var(--rf-off-white);
    font-family: var(--rf-font-sans);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    box-sizing: border-box;
  }

  .rf-hero-root *,
  .rf-hero-root *::before,
  .rf-hero-root *::after {
    box-sizing: border-box;
  }

  .rf-hero-root :focus-visible {
    outline: 2px solid var(--rf-lime);
    outline-offset: 3px;
  }

  /* Full-bleed standalone shell */
  .rf-hero-shell {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    background:
      radial-gradient(ellipse 65% 65% at 50% 45%, rgba(23,22,21,0.95) 0%, rgba(13,13,12,0.99) 74%),
      var(--rf-bg-obsidian);
    overflow: hidden;
  }

  /* Embedded mode (when placed inside your existing 2-column Hero grid) */
  .rf-hero-embedded {
    background: transparent;
    overflow: visible;
  }

  .rf-blueprint-canvas {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 0;
  }

  .rf-noise-overlay {
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 1;
    opacity: 0.03;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  }

  .rf-stage-wrapper {
    position: relative;
    z-index: 10;
    flex: 1;
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    padding: 24px 24px 28px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }

  .rf-hero-embedded .rf-stage-wrapper {
    padding: 8px 0;
  }

  /* Interactive Stage Canvas */
  .rf-kinetic-stage {
    position: relative;
    width: 100%;
    max-width: 680px;
    height: 490px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  /* 45-Degree Orthogonal SVG Circuit Pathways */
  .rf-circuit-svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 4;
    overflow: visible;
  }

  .rf-circuit-base {
    fill: none;
    stroke: rgba(218,120,96,0.12);
    stroke-width: 1.25;
    stroke-linejoin: round;
    transition: stroke 0.35s ease, opacity 0.35s ease;
  }

  .rf-circuit-active-line {
    fill: none;
    stroke: var(--rf-lime);
    stroke-width: 1.75;
    stroke-linejoin: round;
    opacity: 0;
    filter: drop-shadow(0 0 6px rgba(183,71,42,0.55));
    transition: opacity 0.35s ease;
  }

  .rf-circuit-packet {
    fill: none;
    stroke: #d5694e;
    stroke-width: 2.8;
    stroke-linecap: round;
    stroke-dasharray: 22 240;
    stroke-dashoffset: 262;
    opacity: 0;
    filter: drop-shadow(0 0 8px var(--rf-lime));
  }

  .rf-circuit-group.is-focused .rf-circuit-active-line {
    opacity: 0.9;
  }

  .rf-circuit-group.is-focused .rf-circuit-packet {
    opacity: 1;
    animation: rfPacketTravel 2.1s cubic-bezier(0.4, 0, 0.2, 1) infinite;
  }

  .rf-circuit-port {
    fill: var(--rf-bg-obsidian);
    stroke: rgba(218,120,96,0.22);
    stroke-width: 1.25;
    transition: fill 0.3s ease, stroke 0.3s ease, filter 0.3s ease;
  }

  .rf-circuit-group.is-focused .rf-circuit-port {
    fill: var(--rf-lime);
    stroke: #d5694e;
    filter: drop-shadow(0 0 6px var(--rf-lime));
  }

  /* Central 3D Isometric Layered Software Monument ('R' Prism) */
  .rf-prism-viewport {
    --rf-prism-scale: 0.72;
    --rf-prism-start-scale: 0.68;
    position: relative;
    width: 250px;
    height: 250px;
    z-index: 10;
    perspective: 1100px;
    display: flex;
    align-items: center;
    justify-content: center;
    animation: rfPrismRise 0.9s var(--rf-ease-out-expo) both;
  }

  .rf-prism-tilt-wrapper {
    width: 184px;
    height: 184px;
    transform-style: preserve-3d;
    will-change: transform;
  }

  .rf-prism-iso-root {
    position: relative;
    width: 100%;
    height: 100%;
    transform-style: preserve-3d;
    transform: rotateX(56deg) rotateZ(-45deg);
  }

  .rf-prism-floor-glow {
    position: absolute;
    inset: -35px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(183,71,42,0.22) 0%, rgba(145,56,34,0.06) 45%, transparent 72%);
    transform: translateZ(-76px);
    filter: blur(18px);
    pointer-events: none;
  }

  .rf-iso-slab {
    position: absolute;
    inset: 0;
    border-radius: 22px;
    transform-style: preserve-3d;
    transition: transform 0.65s var(--rf-ease-spring), border-color 0.4s ease, box-shadow 0.4s ease;
    cursor: pointer;
    padding: 0;
    color: inherit;
    font: inherit;
    text-align: left;
    appearance: none;
  }

  .rf-slab-base {
    transform: translateZ(-54px);
    background: linear-gradient(135deg, rgba(27,26,25,0.92) 0%, rgba(15,14,13,0.95) 100%);
    border: 1px solid rgba(218,120,96,0.14);
    box-shadow: -12px 12px 32px rgba(5,5,5,0.78), inset 1px 1px 0 rgba(218,120,96,0.14);
  }

  .rf-slab-mid {
    transform: translateZ(0px);
    background: linear-gradient(135deg, rgba(37,36,34,0.92) 0%, rgba(19,19,18,0.96) 100%);
    border: 1px solid rgba(183,71,42,0.34);
    box-shadow: -16px 16px 36px rgba(5,5,5,0.75), inset 1px 1px 0 rgba(183,71,42,0.28);
  }

  .rf-slab-top {
    transform: translateZ(54px);
    background: linear-gradient(135deg, rgba(45,43,41,0.76) 0%, rgba(23,22,21,0.72) 100%);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    border: 1px solid rgba(218,120,96,0.22);
    box-shadow: -18px 18px 34px rgba(5,5,5,0.6), inset 1px 1px 0 rgba(255, 255, 255, 0.2);
  }

  /* Context-Aware Layer Choreography */
  .rf-kinetic-stage[data-pillar="0"] .rf-slab-top {
    transform: translateZ(72px);
    border-color: var(--rf-lime);
    box-shadow: -20px 20px 42px rgba(5,5,5,0.72), 0 0 28px rgba(183,71,42,0.26), inset 1px 1px 0 rgba(183,71,42,0.5);
  }

  .rf-kinetic-stage[data-pillar="1"] .rf-slab-mid {
    transform: translateZ(78px) scale(1.03);
    border-color: var(--rf-lime);
    box-shadow: -18px 18px 42px rgba(5,5,5,0.8), 0 0 38px rgba(183,71,42,0.34), inset 1px 1px 0 rgba(183,71,42,0.55);
  }

  .rf-security-shield-ring {
    position: absolute;
    inset: -34px;
    pointer-events: none;
    transform: translateZ(4px);
    opacity: 0;
    transition: opacity 0.45s ease;
  }

  .rf-kinetic-stage[data-pillar="2"] .rf-security-shield-ring {
    opacity: 1;
  }

  .rf-security-shield-ring svg {
    width: 100%;
    height: 100%;
    animation: rfSlowSpin 16s linear infinite;
  }

  .rf-kinetic-stage[data-pillar="3"] .rf-slab-base {
    transform: translateZ(-64px) scale(1.03);
    border-color: var(--rf-lime);
    box-shadow: -14px 14px 40px rgba(5,5,5,0.85), 0 0 34px rgba(183,71,42,0.28), inset 1px 1px 0 rgba(183,71,42,0.45);
  }

  .rf-slab-svg {
    width: 100%;
    height: 100%;
    display: block;
    border-radius: 21px;
  }

  .rf-neural-ring {
    transform-origin: 92px 92px;
    opacity: 0;
  }

  .rf-kinetic-stage[data-pillar="1"] .rf-neural-ring {
    animation: rfNeuralPulse 2.2s cubic-bezier(0, 0, 0.2, 1) infinite;
  }

  .rf-kinetic-stage[data-pillar="1"] .rf-neural-ring.delay {
    animation-delay: 1.1s;
  }

  .rf-cloud-ping {
    transform-origin: center;
    opacity: 0;
  }

  .rf-kinetic-stage[data-pillar="3"] .rf-cloud-ping {
    animation: rfCloudPing 2s ease-out infinite;
  }
  .rf-kinetic-stage[data-pillar="3"] .rf-cloud-ping.d2 { animation-delay: 0.65s; }
  .rf-kinetic-stage[data-pillar="3"] .rf-cloud-ping.d3 { animation-delay: 1.3s; }

  .rf-fiber-conduit {
    position: absolute;
    width: 2px;
    height: 112px;
    background: linear-gradient(180deg, rgba(183,71,42,0.65), rgba(183,71,42,0.12), rgba(183,71,42,0.55));
    transform-origin: top center;
    pointer-events: none;
    opacity: 0.55;
  }

  /* 4 Capability Nodes */
  .rf-cap-node {
    position: absolute;
    z-index: 16;
    width: 168px;
    min-height: 60px;
    padding: 10px 12px;
    border-radius: 14px;
    background: var(--rf-surface-glass);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    border: 1px solid var(--rf-border-hairline);
    box-shadow: 0 14px 32px -10px rgba(5,5,5,0.72);
    display: flex;
    align-items: center;
    gap: 10px;
    text-align: left;
    cursor: pointer;
    transition:
      transform 0.35s var(--rf-ease-out-expo),
      border-color 0.3s ease,
      background 0.3s ease,
      box-shadow 0.35s ease,
      opacity 0.35s ease;
  }

  .rf-cap-node[data-id="0"] { top: 44px; left: 4px; }
  .rf-cap-node[data-id="1"] { top: 44px; right: 4px; }
  .rf-cap-node[data-id="2"] { bottom: 44px; left: 4px; }
  .rf-cap-node[data-id="3"] { bottom: 44px; right: 4px; }

  .rf-cap-node.is-dimmed {
    opacity: 0.56;
  }

  .rf-cap-node:hover,
  .rf-cap-node.is-active {
    opacity: 1;
    background: var(--rf-surface-glass-hover);
    border-color: var(--rf-border-active);
    box-shadow:
      0 18px 40px -10px rgba(5,5,5,0.85),
      0 0 24px rgba(183,71,42,0.14),
      inset 0 1px 0 var(--rf-specular-top);
    transform: translateY(-3px);
  }

  .rf-node-icon-box {
    position: relative;
    width: 34px;
    height: 34px;
    border-radius: 8px;
    background: transparent;
    border: 0;
    display: grid;
    place-items: center;
    color: var(--rf-lime);
    flex-shrink: 0;
    overflow: hidden;
  }

  .rf-node-icon-box svg {
    position: relative;
    z-index: 1;
    transform-origin: center;
  }

  .rf-cap-node[data-id="0"] .rf-node-icon-box svg {
    animation: rfCodePulse 2.4s ease-in-out infinite;
  }

  .rf-code-slash {
    stroke-dasharray: 12;
    animation: rfCodeTrace 2.4s ease-in-out infinite;
  }

  .rf-neural-wire {
    stroke-dasharray: 2 16;
    animation: rfNeuralSignal 2.4s linear infinite;
  }

  .rf-cap-node[data-id="1"] .rf-brain-node {
    transform-box: fill-box;
    transform-origin: center;
    animation: rfNeuronPulse 1.8s ease-in-out infinite;
  }

  .rf-cap-node[data-id="1"] .rf-brain-node.delay-1 { animation-delay: 0.45s; }
  .rf-cap-node[data-id="1"] .rf-brain-node.delay-2 { animation-delay: 0.9s; }

  .rf-cap-node[data-id="2"] .rf-node-icon-box svg {
    animation: rfShieldGlow 3s ease-in-out infinite;
  }

  .rf-cap-node[data-id="2"] .rf-radar-sweep {
    animation: rfRadarMove 2s ease-in-out infinite;
  }

  .rf-cloud-sync-path {
    stroke-dasharray: 12 24;
    animation: rfSyncFlow 2.6s linear infinite;
  }
  .rf-cloud-sync-path.delay { animation-delay: -1.3s; }

  .rf-node-meta {
    min-width: 0;
    flex: 1;
    display: flex;
    align-items: center;
  }

  .rf-node-title {
    font-size: 14px;
    font-weight: 700;
    color: var(--rf-off-white);
    letter-spacing: -0.01em;
    margin: 0;
    white-space: nowrap;
  }

  .rf-radar-sweep {
    position: absolute;
    left: 3px;
    right: 3px;
    top: 50%;
    height: 1.5px;
    margin-top: -1px;
    background: var(--rf-lime);
    box-shadow: 0 0 8px var(--rf-lime);
    opacity: 0;
  }


  /* Full-Width 7-Stage Lifecycle Rail */
  .rf-lifecycle-rail {
    position: relative;
    z-index: 20;
    width: 100%;
    border-top: 1px solid var(--rf-border-hairline);
    background: rgba(13,13,12,0.78);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
  }

  .rf-lifecycle-inner {
    max-width: 1400px;
    margin: 0 auto;
    padding: 0 32px;
    display: grid;
    grid-template-columns: repeat(7, 1fr);
  }

  .rf-stage-btn {
    position: relative;
    background: transparent;
    border: none;
    padding: 15px 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    cursor: pointer;
    color: var(--rf-slate-dim);
    font-family: inherit;
    font-size: 13px;
    font-weight: 500;
    transition: color 0.25s ease, background 0.25s ease;
  }

  .rf-stage-btn::before {
    content: '';
    position: absolute;
    top: -1px;
    left: 14%;
    right: 14%;
    height: 2px;
    background: var(--rf-lime);
    box-shadow: 0 0 12px var(--rf-lime);
    transform: scaleX(0);
    transition: transform 0.35s var(--rf-ease-out-expo);
  }

  .rf-stage-btn:hover {
    color: var(--rf-off-white);
    background: rgba(218,120,96,0.025);
  }

  .rf-stage-btn.is-synced {
    color: var(--rf-off-white);
  }

  .rf-stage-btn.is-synced .rf-stage-idx {
    color: var(--rf-lime);
  }

  .rf-stage-btn.is-synced::before {
    transform: scaleX(1);
  }

  .rf-stage-idx {
    font-family: var(--rf-font-mono);
    font-size: 12px;
    color: var(--rf-slate-dim);
    transition: color 0.25s ease;
  }

  /* Keyframes */
  @keyframes rfPrismRise {
    from { opacity: 0; transform: translateY(20px) scale(var(--rf-prism-start-scale)); }
    to { opacity: 1; transform: translateY(0) scale(var(--rf-prism-scale)); }
  }
  @keyframes rfPingRing {
    0% { transform: scale(0.9); opacity: 0.9; }
    100% { transform: scale(2.2); opacity: 0; }
  }
  @keyframes rfPacketTravel {
    0% { stroke-dashoffset: 262; }
    100% { stroke-dashoffset: 0; }
  }
  @keyframes rfCodePulse {
    0%, 100% { transform: translateY(0); filter: drop-shadow(0 0 0 rgba(183,71,42,0)); }
    50% { transform: translateY(-1px); filter: drop-shadow(0 0 4px rgba(183,71,42,0.8)); }
  }
  @keyframes rfCodeTrace {
    0% { stroke-dashoffset: 12; opacity: 0.45; }
    35%, 80% { stroke-dashoffset: 0; opacity: 1; }
    100% { stroke-dashoffset: -12; opacity: 0.45; }
  }
  @keyframes rfNeuralSignal {
    from { stroke-dashoffset: 0; }
    to { stroke-dashoffset: -36; }
  }
  @keyframes rfNeuronPulse {
    0%, 100% { transform: scale(0.72); opacity: 0.55; }
    50% { transform: scale(1.2); opacity: 1; }
  }
  @keyframes rfShieldGlow {
    0%, 100% { filter: drop-shadow(0 0 0 rgba(183,71,42,0)); }
    50% { filter: drop-shadow(0 0 4px rgba(183,71,42,0.8)); }
  }
  @keyframes rfSyncFlow {
    from { stroke-dashoffset: 0; opacity: 0.45; }
    50% { opacity: 1; }
    to { stroke-dashoffset: -36; opacity: 0.45; }
  }
  @keyframes rfRadarMove {
    0% { transform: translateY(-9px); opacity: 0; }
    15%, 75% { opacity: 1; }
    100% { transform: translateY(9px); opacity: 0; }
  }
  @keyframes rfSlowSpin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  @keyframes rfNeuralPulse {
    0% { transform: scale(0.55); opacity: 0.85; }
    100% { transform: scale(1.45); opacity: 0; }
  }
  @keyframes rfCloudPing {
    0% { r: 3; opacity: 0.95; }
    100% { r: 18; opacity: 0; }
  }

  @media (prefers-reduced-motion: reduce) {
    .rf-hero-root *,
    .rf-hero-root *::before,
    .rf-hero-root *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }

  @media (max-width: 720px) {
    .rf-kinetic-stage {
      height: 430px;
    }
    .rf-prism-viewport {
      --rf-prism-scale: 0.6;
      --rf-prism-start-scale: 0.56;
    }
    .rf-cap-node {
      width: 40%;
      min-height: 58px;
      padding: 8px 9px;
      gap: 7px;
    }
    .rf-node-icon-box {
      width: 28px;
      height: 28px;
    }
    .rf-node-title {
      font-size: 12px;
      line-height: 1.2;
      white-space: normal;
      overflow-wrap: anywhere;
    }
    .rf-lifecycle-inner {
      padding: 0 12px;
      display: flex;
      overflow-x: auto;
      scrollbar-width: none;
    }
    .rf-lifecycle-inner::-webkit-scrollbar {
      display: none;
    }
    .rf-stage-btn {
      flex: 0 0 auto;
      padding: 14px;
    }
  }
`;

/**
 * ============================================================================
 * 3. REUSABLE REACT COMPONENT: <RanfurlyHeroSection />
 *
 * Props:
 * - embedded (boolean): Set `true` when placing inside your existing 2-column
 *   hero grid so it omits the full-viewport backdrop and bottom lifecycle rail.
 * - initialPillar (number): 0 = Software, 1 = AI, 2 = Security, 3 = Cloud.
 * - onPillarChange (function): Optional callback fired when active pillar changes.
 * ============================================================================
 */
export function RanfurlyHeroSection({
  embedded = false,
  initialPillar = 1,
  onPillarChange,
}) {
  const [activeId, setActiveId] = useState(initialPillar);
  const [circuit, setCircuit] = useState({ width: 680, height: 490, paths: null });

  // Refs for 60fps imperative updates (zero React re-render overhead)
  const rootRef = useRef(null);
  const canvasRef = useRef(null);
  const stageRef = useRef(null);
  const prismTiltRef = useRef(null);
  const nodeButtonRefs = useRef([]);
  const stageButtonRefs = useRef([]);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;

    const updateCircuit = () => {
      const stageRect = stage.getBoundingClientRect();
      const nodes = nodeButtonRefs.current;
      const prism = prismTiltRef.current?.parentElement;
      if (!stageRect.width || !stageRect.height || nodes.some((node) => !node) || !prism) return;

      const edgePoint = (node, edge) => {
        const rect = node.getBoundingClientRect();
        return {
          x: edge === 'right' ? rect.right - stageRect.left : rect.left - stageRect.left,
          y: rect.top - stageRect.top + rect.height / 2,
        };
      };
      const scale = Number.parseFloat(getComputedStyle(prism).getPropertyValue('--rf-prism-scale')) || 1;
      const center = { x: stageRect.width / 2, y: stageRect.height / 2 };
      const offsetX = 250 * scale * 0.224;
      const offsetY = 250 * scale * 0.276;
      const paths = [
        routeCircuit(edgePoint(nodes[0], 'right'), { x: center.x - offsetX, y: center.y - offsetY }),
        routeCircuit(edgePoint(nodes[1], 'left'), { x: center.x + offsetX, y: center.y - offsetY }),
        routeCircuit(edgePoint(nodes[2], 'right'), { x: center.x - offsetX, y: center.y + offsetY }),
        routeCircuit(edgePoint(nodes[3], 'left'), { x: center.x + offsetX, y: center.y + offsetY }),
      ];
      const next = { width: stageRect.width, height: stageRect.height, paths };
      setCircuit((current) => {
        if (Math.abs(current.width - next.width) < 0.5 && Math.abs(current.height - next.height) < 0.5 && current.paths?.every((path, index) => path.d === next.paths[index].d)) return current;
        return next;
      });
    };

    const observer = new ResizeObserver(updateCircuit);
    observer.observe(stage);
    nodeButtonRefs.current.forEach((node) => node && observer.observe(node));
    if (prismTiltRef.current?.parentElement) observer.observe(prismTiltRef.current.parentElement);
    window.addEventListener('resize', updateCircuit);
    updateCircuit();
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateCircuit);
    };
  }, []);

  // Mutable animation loop state stored in a single ref
  const animState = useRef({
    activeId: initialPillar,
    lastFrameTime: 0,
    tilt: { targetX: 0, targetY: 0, currentX: 0, currentY: 0 },
    pointer: { x: -999, y: -999, smoothX: -999, smoothY: -999 },
  });

  // Keep ref in sync with React state
  useEffect(() => {
    animState.current.activeId = activeId;
  }, [activeId]);

  const selectPillar = useCallback(
    (id) => {
      setActiveId(id);
      animState.current.activeId = id;
      if (typeof onPillarChange === 'function') {
        onPillarChange(CAPABILITIES[id]);
      }
    },
    [onPillarChange]
  );

  // Master rAF loop + Canvas ResizeObserver (StrictMode-safe cleanup)
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canvas = canvasRef.current;
    const rootEl = rootRef.current;
    const ctx = canvas ? canvas.getContext('2d') : null;

    let rafId = 0;
    let visible = true;
    let disposed = false;
    animState.current.lastFrameTime = performance.now();

    const resizeCanvas = () => {
      if (!canvas || !rootEl) return;
      const rect = rootEl.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };

    const resizeObserver = new ResizeObserver(resizeCanvas);
    if (rootEl) resizeObserver.observe(rootEl);
    resizeCanvas();

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      rootEl?.classList.toggle("rf-motion-paused", !visible);
      cancelAnimationFrame(rafId);
      if (visible && !disposed && !prefersReducedMotion && !document.hidden) {
        animState.current.lastFrameTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    });
    if (rootEl) visibilityObserver.observe(rootEl);

    const handleWindowMouseMove = (e) => {
      if (!rootEl) return;
      const rect = rootEl.getBoundingClientRect();
      animState.current.pointer.x = e.clientX - rect.left;
      animState.current.pointer.y = e.clientY - rect.top;
    };

    if (!embedded) {
      window.addEventListener('mousemove', handleWindowMouseMove, { passive: true });
    }

    const drawBlueprintGrid = () => {
      if (!ctx || !rootEl) return;
      const w = rootEl.clientWidth;
      const h = rootEl.clientHeight;
      const { pointer } = animState.current;

      ctx.clearRect(0, 0, w, h);

      if (pointer.x > -500) {
        pointer.smoothX += (pointer.x - pointer.smoothX) * 0.08;
        pointer.smoothY += (pointer.y - pointer.smoothY) * 0.08;
      }

      if (!prefersReducedMotion && pointer.smoothX > -400) {
        const grad = ctx.createRadialGradient(
          pointer.smoothX,
          pointer.smoothY,
          0,
          pointer.smoothX,
          pointer.smoothY,
          280
        );
        grad.addColorStop(0, 'rgba(183,71,42,0.055)');
        grad.addColorStop(0.5, 'rgba(145,56,34,0.02)');
        grad.addColorStop(1, 'rgba(13,13,12,0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      }

      const step = 64;
      ctx.strokeStyle = 'rgba(218,120,96,0.032)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x <= w; x += step) {
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, h);
      }
      for (let y = 0; y <= h; y += step) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(w, y + 0.5);
      }
      ctx.stroke();

      ctx.strokeStyle = 'rgba(183,71,42,0.14)';
      ctx.beginPath();
      for (let x = 0; x <= w; x += step) {
        for (let y = 0; y <= h; y += step) {
          const dist = Math.hypot(x - pointer.smoothX, y - pointer.smoothY);
          if (dist < 220) {
            const len = 3.5;
            ctx.moveTo(x - len, y + 0.5);
            ctx.lineTo(x + len, y + 0.5);
            ctx.moveTo(x + 0.5, y - len);
            ctx.lineTo(x + 0.5, y + len);
          }
        }
      }
      ctx.stroke();
    };

    const tick = (now) => {
      const state = animState.current;
      state.lastFrameTime = now;

      // 1. Weighted 3D Prism Lerp Tilt
      if (!prefersReducedMotion && prismTiltRef.current) {
        state.tilt.currentX += (state.tilt.targetX - state.tilt.currentX) * 0.08;
        state.tilt.currentY += (state.tilt.targetY - state.tilt.currentY) * 0.08;
        prismTiltRef.current.style.transform = `rotateX(${state.tilt.currentX.toFixed(
          2
        )}deg) rotateY(${state.tilt.currentY.toFixed(2)}deg)`;
      }

      // 3. Draw Blueprint Canvas (when not embedded)
      if (!embedded) {
        drawBlueprintGrid();
      }

      if (visible && !document.hidden && !disposed) rafId = requestAnimationFrame(tick);
    };

    const handleVisibilityChange = () => {
      cancelAnimationFrame(rafId);
      if (!document.hidden && visible && !prefersReducedMotion && !disposed) {
        animState.current.lastFrameTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);
    if (!prefersReducedMotion) rafId = requestAnimationFrame(tick);
    else if (!embedded) drawBlueprintGrid();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      visibilityObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      resizeObserver.disconnect();
      if (!embedded) {
        window.removeEventListener('mousemove', handleWindowMouseMove);
      }
    };
  }, [embedded, selectPillar]);

  const handleStageMouseMove = (e) => {
    if (window.innerWidth < 1024 || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    animState.current.tilt.targetY = nx * 12;
    animState.current.tilt.targetX = -ny * 12;
  };

  const handleStageMouseLeave = () => {
    animState.current.tilt.targetX = 0;
    animState.current.tilt.targetY = 0;
  };

  const handleNodeKeyDown = (e, id) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      const next = (id + 1) % CAPABILITIES.length;
      selectPillar(next);
      nodeButtonRefs.current[next]?.focus();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = (id - 1 + CAPABILITIES.length) % CAPABILITIES.length;
      selectPillar(prev);
      nodeButtonRefs.current[prev]?.focus();
    }
  };

  const handleStageKeyDown = (e, idx) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      stageButtonRefs.current[(idx + 1) % LIFECYCLE_STAGES.length]?.focus();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stageButtonRefs.current[(idx - 1 + LIFECYCLE_STAGES.length) % LIFECYCLE_STAGES.length]?.focus();
    }
  };

  const activeCapability = CAPABILITIES[activeId];

  return (
    <section
      ref={rootRef}
      className={`rf-hero-root ${embedded ? 'rf-hero-embedded' : 'rf-hero-shell'}`}
      aria-label="Interactive ranfurly engineering architecture"
    >
      {/* Scoped Component Styles */}
      <style>{SCOPED_CSS}</style>

      {/* Atmospheric Blueprint Canvas & Film Grain (Standalone Mode) */}
      {!embedded && (
        <>
          <canvas ref={canvasRef} className="rf-blueprint-canvas" aria-hidden="true" />
          <div className="rf-noise-overlay" aria-hidden="true" />
        </>
      )}

      {/* Main Kinetic Stage + Docked Telemetry HUD */}
      <div className="rf-stage-wrapper">
        <div
          ref={stageRef}
          className="rf-kinetic-stage"
          data-pillar={activeId}
          onMouseMove={handleStageMouseMove}
          onMouseLeave={handleStageMouseLeave}
        >
          {/* 45-Degree Orthogonal SVG Circuit Pathways */}
          <svg
            className="rf-circuit-svg"
            viewBox={`0 0 ${circuit.width} ${circuit.height}`}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <g className={`rf-circuit-group ${activeId === 0 ? 'is-focused' : ''}`}>
              <path className="rf-circuit-base" d={circuit.paths?.[0]?.d || 'M 200 76 L 232 76 L 232 130 L 296 191'} />
              <path className="rf-circuit-active-line" d={circuit.paths?.[0]?.d || 'M 200 76 L 232 76 L 232 130 L 296 191'} />
              <path className="rf-circuit-packet" d={circuit.paths?.[0]?.d || 'M 200 76 L 232 76 L 232 130 L 296 191'} />
              <circle className="rf-circuit-port" cx={circuit.paths?.[0]?.port.x ?? 232} cy={circuit.paths?.[0]?.port.y ?? 76} r="3" />
            </g>

            <g className={`rf-circuit-group ${activeId === 1 ? 'is-focused' : ''}`}>
              <path className="rf-circuit-base" d={circuit.paths?.[1]?.d || 'M 480 76 L 448 76 L 448 130 L 384 191'} />
              <path className="rf-circuit-active-line" d={circuit.paths?.[1]?.d || 'M 480 76 L 448 76 L 448 130 L 384 191'} />
              <path className="rf-circuit-packet" d={circuit.paths?.[1]?.d || 'M 480 76 L 448 76 L 448 130 L 384 191'} />
              <circle className="rf-circuit-port" cx={circuit.paths?.[1]?.port.x ?? 448} cy={circuit.paths?.[1]?.port.y ?? 76} r="3" />
            </g>

            <g className={`rf-circuit-group ${activeId === 2 ? 'is-focused' : ''}`}>
              <path className="rf-circuit-base" d={circuit.paths?.[2]?.d || 'M 200 414 L 232 414 L 232 360 L 296 299'} />
              <path className="rf-circuit-active-line" d={circuit.paths?.[2]?.d || 'M 200 414 L 232 414 L 232 360 L 296 299'} />
              <path className="rf-circuit-packet" d={circuit.paths?.[2]?.d || 'M 200 414 L 232 414 L 232 360 L 296 299'} />
              <circle className="rf-circuit-port" cx={circuit.paths?.[2]?.port.x ?? 232} cy={circuit.paths?.[2]?.port.y ?? 414} r="3" />
            </g>

            <g className={`rf-circuit-group ${activeId === 3 ? 'is-focused' : ''}`}>
              <path className="rf-circuit-base" d={circuit.paths?.[3]?.d || 'M 480 414 L 448 414 L 448 360 L 384 299'} />
              <path className="rf-circuit-active-line" d={circuit.paths?.[3]?.d || 'M 480 414 L 448 414 L 448 360 L 384 299'} />
              <path className="rf-circuit-packet" d={circuit.paths?.[3]?.d || 'M 480 414 L 448 414 L 448 360 L 384 299'} />
              <circle className="rf-circuit-port" cx={circuit.paths?.[3]?.port.x ?? 448} cy={circuit.paths?.[3]?.port.y ?? 414} r="3" />
            </g>
          </svg>

          {/* Central 3D Isometric Layered Software Monument ('R' Prism) */}
          <div className="rf-prism-viewport">
            <div ref={prismTiltRef} className="rf-prism-tilt-wrapper">
              <div className="rf-prism-iso-root">
                <div className="rf-prism-floor-glow" />

                {/* Vertical Fiber-Optic Conduits */}
                <div className="rf-fiber-conduit" style={{ left: 28, top: 28, transform: 'translateZ(54px) rotateX(-90deg)' }} />
                <div className="rf-fiber-conduit" style={{ right: 28, top: 28, transform: 'translateZ(54px) rotateX(-90deg)' }} />
                <div className="rf-fiber-conduit" style={{ left: 28, bottom: 28, transform: 'translateZ(54px) rotateX(-90deg)' }} />
                <div className="rf-fiber-conduit" style={{ right: 28, bottom: 28, transform: 'translateZ(54px) rotateX(-90deg)' }} />

                {/* Animated security perimeter */}
                <div className="rf-security-shield-ring" aria-hidden="true">
                  <svg viewBox="0 0 252 252" fill="none">
                    <polygon
                      points="78,12 174,12 240,78 240,174 174,240 78,240 12,174 12,78"
                      stroke="#B7472A"
                      strokeWidth="1.5"
                      strokeDasharray="10 6"
                      opacity="0.8"
                    />
                    <polygon
                      points="84,22 168,22 230,84 230,168 168,230 84,230 22,168 22,84"
                      stroke="#963820"
                      strokeWidth="1"
                      opacity="0.45"
                    />
                  </svg>
                </div>

                {/* Base Plane: Cloud & Infrastructure */}
                <div
                  className="rf-iso-slab rf-slab-base"
                  onClick={() => selectPillar(3)}
                  title="Cloud & Infrastructure"
                  role="button"
                  tabIndex={0}
                  aria-label="Select Cloud and DevOps"
                  aria-pressed={activeId === 3}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectPillar(3); } }}
                >
                  <svg className="rf-slab-svg" viewBox="0 0 184 184" fill="none">
                    <path d="M24 46H160 M24 92H160 M24 138H160 M46 24V160 M92 24V160 M138 24V160" stroke="rgba(218,120,96,0.12)" strokeWidth="1" />
                    <rect x="16" y="16" width="152" height="152" rx="14" stroke="rgba(145,56,34,0.35)" strokeDasharray="4 4" strokeWidth="1" />
                    <circle cx="46" cy="46" r="3" fill="#B7472A" />
                    <circle className="rf-cloud-ping" cx="46" cy="46" r="3" stroke="#B7472A" strokeWidth="1.2" />
                    <circle cx="138" cy="46" r="3" fill="#963820" />
                    <circle className="rf-cloud-ping d2" cx="138" cy="46" r="3" stroke="#963820" strokeWidth="1.2" />
                    <circle cx="92" cy="138" r="3" fill="#B7472A" />
                    <circle className="rf-cloud-ping d3" cx="92" cy="138" r="3" stroke="#B7472A" strokeWidth="1.2" />
                  </svg>
                </div>

                {/* Middle Plane: ranfurly engineering core */}
                <div
                  className="rf-iso-slab rf-slab-mid"
                  onClick={() => selectPillar(1)}
                  title="ranfurly engineering core"
                  role="button"
                  tabIndex={0}
                  aria-label="Select AI and automation"
                  aria-pressed={activeId === 1}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectPillar(1); } }}
                >
                  <svg className="rf-slab-svg" viewBox="0 0 184 184" fill="none">
                    <rect x="14" y="14" width="156" height="156" rx="14" stroke="rgba(183,71,42,0.22)" strokeWidth="1" />
                    <circle className="rf-neural-ring" cx="92" cy="92" r="46" stroke="#B7472A" strokeWidth="1.5" />
                    <circle className="rf-neural-ring delay" cx="92" cy="92" r="46" stroke="#963820" strokeWidth="1.2" />
                    <rect x="20" y="62" width="144" height="60" rx="16" fill="rgba(13,13,12,0.9)" stroke="#B7472A" strokeWidth="1.6" />
                    <image
                      href="/brand/ranfurly-on-dark.svg"
                      x="27"
                      y="77"
                      width="130"
                      height="30"
                      preserveAspectRatio="xMidYMid meet"
                    />
                  </svg>
                </div>

                {/* Top Plane: Interface & Product Layer */}
                <div
                  className="rf-iso-slab rf-slab-top"
                  onClick={() => selectPillar(0)}
                  title="Interface & Product Layer"
                  role="button"
                  tabIndex={0}
                  aria-label="Select software and SaaS"
                  aria-pressed={activeId === 0}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectPillar(0); } }}
                >
                  <svg className="rf-slab-svg" viewBox="0 0 184 184" fill="none">
                    <rect x="20" y="20" width="144" height="22" rx="6" fill="rgba(183,71,42,0.14)" stroke="rgba(183,71,42,0.4)" strokeWidth="1" />
                    <circle cx="32" cy="31" r="2.5" fill="#B7472A" />
                    <circle cx="42" cy="31" r="2.5" fill="rgba(245,245,245,0.45)" />
                    <rect x="20" y="52" width="66" height="112" rx="8" fill="rgba(245,245,245,0.05)" stroke="rgba(218,120,96,0.22)" strokeWidth="1" />
                    <rect x="96" y="52" width="68" height="50" rx="8" fill="rgba(183,71,42,0.09)" stroke="rgba(183,71,42,0.34)" strokeWidth="1" />
                    <rect x="96" y="112" width="68" height="52" rx="8" fill="rgba(245,245,245,0.04)" stroke="rgba(218,120,96,0.18)" strokeWidth="1" />
                    <circle cx="152" cy="64" r="3" fill="#B7472A" />
                    <circle cx="74" cy="152" r="3" fill="#963820" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* 4 Capability Nodes */}
          {CAPABILITIES.map((cap, idx) => {
            const isCurrent = activeId === cap.id;
            return (
              <button
                key={cap.id}
                ref={(el) => {
                  nodeButtonRefs.current[idx] = el;
                }}
                type="button"
                className={`rf-cap-node ${isCurrent ? 'is-active' : 'is-dimmed'}`}
                data-id={cap.id}
                aria-label={`${cap.title}. ${cap.desc}`}
                aria-pressed={isCurrent}
                onMouseEnter={() => selectPillar(cap.id)}
                onClick={() => selectPillar(cap.id)}
                onKeyDown={(e) => handleNodeKeyDown(e, cap.id)}
              >
                <div className="rf-node-icon-box">
                  {cap.id === 0 && (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l-3 3 3 3m8-6l3 3-3 3" />
                      <path className="rf-code-slash" strokeLinecap="round" d="M11 17l2-10" />
                    </svg>
                  )}
                  {cap.id === 1 && (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 19V5a3 3 0 0 0-5.98-.4A3.5 3.5 0 0 0 4 11a3.5 3.5 0 0 0 2.5 6A3 3 0 0 0 12 19Z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 19V5a3 3 0 0 1 5.98-.4A3.5 3.5 0 0 1 20 11a3.5 3.5 0 0 1-2.5 6A3 3 0 0 1 12 19Z" />
                      <path className="rf-neural-wire" strokeLinecap="round" d="M7.2 8.2 10 10m-2.6 3.8 2.8-1.6m6.6-4L14 10m2.6 3.8-2.8-1.6" />
                      <circle className="rf-brain-node" cx="7.2" cy="8.2" r="1.15" fill="currentColor" stroke="none" />
                      <circle className="rf-brain-node delay-1" cx="7.4" cy="13.8" r="1.15" fill="currentColor" stroke="none" />
                      <circle className="rf-brain-node delay-2" cx="16.8" cy="8.2" r="1.15" fill="currentColor" stroke="none" />
                      <circle className="rf-brain-node delay-1" cx="16.6" cy="13.8" r="1.15" fill="currentColor" stroke="none" />
                    </svg>
                  )}
                  {cap.id === 2 && (
                    <>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l7 3v6c0 4.5-3 8.2-7 9-4-.8-7-4.5-7-9V6l7-3z" />
                      </svg>
                      <span className="rf-radar-sweep" aria-hidden="true" />
                    </>
                  )}
                  {cap.id === 3 && (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                      <path className="rf-cloud-sync-path" strokeLinecap="round" strokeLinejoin="round" d="M7 6.8a7 7 0 0 1 10.2 1.1" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="m15.8 5.8 2 2.3-3 .2" />
                      <path className="rf-cloud-sync-path delay" strokeLinecap="round" strokeLinejoin="round" d="M17 17.2a7 7 0 0 1-10.2-1.1" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="m8.2 18.2-2-2.3 3-.2" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6.5 19h11a4.5 4.5 0 00.9-8.9A6 6 0 006.3 8.5 4 4 0 006.5 19z" />
                    </svg>
                  )}
                </div>

                <div className="rf-node-meta">
                  <div className="rf-node-title">{cap.title}</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Docked Precision Telemetry HUD */}
      </div>

      {/* Full-Width Interactive 7-Stage Engineering Lifecycle Rail (Standalone Mode) */}
      {!embedded && (
        <footer className="rf-lifecycle-rail" aria-label="7-Stage Engineering Lifecycle">
          <div className="rf-lifecycle-inner" role="tablist">
            {LIFECYCLE_STAGES.map((stage, idx) => {
              const isSynced = activeCapability.stages.includes(stage.name);
              return (
                <button
                  key={stage.name}
                  ref={(el) => {
                    stageButtonRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isSynced}
                  className={`rf-stage-btn ${isSynced ? 'is-synced' : ''}`}
                  onClick={() => {
                    const match = CAPABILITIES.find((c) => c.stages.includes(stage.name));
                    if (match) selectPillar(match.id);
                  }}
                  onKeyDown={(e) => handleStageKeyDown(e, idx)}
                >
                  <span className="rf-stage-idx">{stage.index}</span>
                  <span>{stage.name}</span>
                </button>
              );
            })}
          </div>
        </footer>
      )}
    </section>
  );
}

