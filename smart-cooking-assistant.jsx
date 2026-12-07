/* eslint-disable */
// @ts-nocheck
// ============================================================
// SMART COOKING ASSISTANT - Complete Full-Stack Application
// Single-file React demo with simulated backend + AI via
// Anthropic API. Deploy the backend separately (see README).
// ============================================================

import { useState, useEffect, useRef, useCallback } from "react";

// ─── THEME & DESIGN TOKENS ───────────────────────────────────
const FONTS = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Fira+Code:wght@400;500;700&display=swap');
`;

const CSS = `
  :root {
    --cream: #0F172A;   /* Page Background - Midnight Navy */
    --warm: rgba(30, 41, 59, 0.6);    /* Card Background - Translucent Navy */
    --paper: rgba(15, 23, 42, 0.7);
    --ink: #F8FAFC;     /* Bright Slate Text */
    --ink2: #E2E8F0;
    --muted: #94A3B8;   /* Muted Slate Gray */
    --accent: #FB923C;  /* Vibrant Saffron Orange Accent */
    --accent2: #F97316; /* Hover Orange */
    --green: #BEF264;   /* Neon-Acid Lime Accent */
    --gold: #FB923C;    /* Active Orange Accent */
    --border: rgba(148, 163, 184, 0.15); /* Translucent Glass Border */
    --shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.3);
    --r: 24px;          /* Generous rounded border-radius */
    --font-display: 'Inter', system-ui, sans-serif;
    --font-body: 'Inter', system-ui, sans-serif;
    --font-mono: 'Fira Code', monospace;
  }
  .dark {
    --cream: #090D16;   /* Even deeper midnight navy */
    --warm: rgba(15, 23, 42, 0.65);
    --paper: rgba(9, 13, 22, 0.75);
    --ink: #F8FAFC;
    --ink2: #E2E8F0;
    --muted: #64748B;
    --border: rgba(190, 242, 100, 0.15); /* Electric lime subtle border glow */
    --shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.5);
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body {
    font-family: var(--font-body);
    background: var(--cream);
    color: var(--ink);
    transition: background 0.3s, color 0.3s;
    min-height: 100vh;
    line-height: 1.65;
  }
  h1,h2,h3,h4 {
    font-family: var(--font-display);
    font-weight: 800;
    letter-spacing: -0.04em;
    color: var(--ink);
  }

  /* Layout */
  .app { display: flex; flex-direction: column; min-height: 100vh; }
  .nav {
    position: sticky; top: 0; z-index: 100;
    background: var(--cream);
    border-bottom: 1px solid var(--border);
    backdrop-filter: blur(12px);
    padding: 0 24px;
    display: flex; align-items: center; gap: 16px;
    height: 64px;
  }
  .nav-logo {
    font-family: var(--font-display);
    font-size: 1.4rem; font-weight: 800;
    color: var(--accent); cursor: pointer;
    letter-spacing: -0.04em;
    white-space: nowrap;
  }
  .nav-logo span { color: var(--ink); }
  .nav-links { display: flex; gap: 4px; flex: 1; overflow-x: auto; padding: 4px 0; }
  .nav-links::-webkit-scrollbar { display: none; }
  
  .nav-btn {
    padding: 8px 16px; border-radius: 20px;
    border: none; cursor: pointer;
    font-family: var(--font-body); font-size: 0.85rem; font-weight: 600;
    background: transparent; color: var(--muted);
    transition: all 0.2s; white-space: nowrap;
  }
  .nav-btn:hover { color: var(--ink); background: var(--warm); }
  .nav-btn.active { background: var(--accent); color: white; }
  
  .nav-actions { display: flex; gap: 8px; align-items: center; margin-left: auto; }
  .icon-btn {
    width: 36px; height: 36px; border-radius: 50%;
    border: 1px solid var(--border); background: var(--warm);
    cursor: pointer; display: flex; align-items: center; justify-content: center;
    font-size: 1rem; transition: all 0.2s; color: var(--ink);
    flex-shrink: 0;
  }
  .icon-btn:hover { background: var(--cream); transform: scale(1.05); }
  .main { flex: 1; padding: 32px 24px; max-width: 1100px; margin: 0 auto; width: 100%; }

  /* Cards & Glassmorphism */
  .card {
    background: var(--warm);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid var(--border);
    border-radius: var(--r);
    padding: 24px;
    box-shadow: var(--shadow), inset 0 1px 1px rgba(255, 255, 255, 0.08);
  }
  .card-sm { padding: 16px; }
  
  /* Glassmorphism Overlays */
  .glass-overlay {
    position: absolute;
    bottom: 12px;
    right: 12px;
    background: rgba(255, 255, 255, 0.7);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    border: 1px solid rgba(255, 255, 255, 0.4);
    padding: 4px 12px;
    border-radius: 20px;
    font-size: 0.75rem;
    font-weight: 700;
    color: #1F2937;
    z-index: 10;
  }
  .dark .glass-overlay {
    background: rgba(31, 41, 55, 0.7);
    border: 1px solid rgba(255, 255, 255, 0.1);
    color: #F9FAFB;
  }

  .recipe-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 24px; }
  
  /* Recipe Card Flip */
  .recipe-card {
    background: transparent;
    border: none;
    box-shadow: none;
    perspective: 1000px;
    height: 290px;
    cursor: pointer;
  }
  .recipe-card-inner {
    position: relative;
    width: 100%;
    height: 100%;
    text-align: center;
    transition: transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1);
    transform-style: preserve-3d;
    border-radius: var(--r);
    box-shadow: var(--shadow);
  }
  .recipe-card:hover .recipe-card-inner {
    transform: rotateY(180deg);
  }
  .recipe-card-front, .recipe-card-back {
    position: absolute;
    width: 100%;
    height: 100%;
    -webkit-backface-visibility: hidden;
    backface-visibility: hidden;
    border-radius: var(--r);
    border: 1px solid var(--border);
    display: flex;
    flex-direction: column;
    overflow: hidden;
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
  }
  .recipe-card-front {
    background: var(--warm);
    color: var(--ink);
  }
  .recipe-card-back {
    background: var(--warm);
    color: var(--ink);
    transform: rotateY(180deg);
    justify-content: center;
    align-items: center;
    padding: 24px;
    border: 1px solid var(--border);
  }
  .recipe-card-back-content {
    width: 100%;
  }
  
  .recipe-card-img {
    width: 100%; height: 160px;
    display: flex; align-items: center; justify-content: center;
    font-size: 3.5rem;
    background: linear-gradient(135deg, rgba(251, 146, 60, 0.12) 0%, rgba(190, 242, 100, 0.12) 100%);
    position: relative;
  }
  .recipe-card-body { padding: 16px; text-align: left; }
  .recipe-card-title { font-size: 1.1rem; font-weight: 700; margin-bottom: 6px; color: var(--ink); }
  .recipe-card-meta { display: flex; gap: 8px; flex-wrap: wrap; }
  .badge {
    padding: 4px 10px; border-radius: 20px;
    font-size: 0.72rem; font-weight: 600;
    background: var(--cream); color: var(--muted);
  }
  .badge-green { background: rgba(16, 185, 129, 0.1); color: #059669; }
  .badge-orange { background: rgba(245, 158, 11, 0.1); color: #D97706; }
  .badge-blue { background: rgba(37, 99, 235, 0.1); color: #1D4ED8; }
  .badge-red { background: rgba(239, 68, 68, 0.1); color: #DC2626; }

  /* Inputs */
  .input {
    width: 100%; padding: 12px 16px;
    border: 1px solid var(--border); border-radius: 12px;
    background: var(--warm); color: var(--ink);
    font-family: var(--font-body); font-size: 0.9rem;
    transition: border-color 0.20s ease, box-shadow 0.20s ease;
    outline: none;
  }
  .input:focus { border-color: var(--accent); box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.15); }
  .input-group { display: flex; flex-direction: column; gap: 6px; }
  .label { font-size: 0.8rem; font-weight: 700; color: var(--muted); text-transform: uppercase; letter-spacing: 0.06em; }
  .textarea { resize: vertical; min-height: 80px; }

  /* Buttons */
  .btn {
    padding: 10px 22px; border-radius: 12px;
    border: none; cursor: pointer;
    font-family: var(--font-body); font-size: 0.88rem; font-weight: 700;
    transition: all 0.15s ease; display: inline-flex; align-items: center; gap: 8px;
    justify-content: center;
  }
  .btn:active {
    transform: scale(0.97);
    filter: brightness(0.95);
  }
  .btn-primary { background: var(--accent); color: white; }
  .btn-primary:hover { background: var(--accent2); transform: translateY(-2px); box-shadow: 0 8px 20px -6px rgba(16, 185, 129, 0.4); }
  .btn-secondary { background: var(--warm); color: var(--ink); border: 1px solid var(--border); }
  .btn-secondary:hover { background: var(--cream); }
  .btn-ghost { background: transparent; color: var(--accent); border: 1px solid var(--accent); }
  .btn-ghost:hover { background: var(--accent); color: white; }
  .btn-sm { padding: 6px 14px; font-size: 0.8rem; border-radius: 8px; }
  .btn-icon { padding: 8px; border-radius: 10px; }
  .btn:disabled { opacity: 0.5; cursor: not-allowed; transform: none !important; }

  /* Sections */
  .section-title {
    font-size: 2rem; font-weight: 800;
    letter-spacing: -0.04em;
    margin-bottom: 8px;
  }
  .section-subtitle { color: var(--muted); font-size: 0.95rem; margin-bottom: 24px; }
  .divider { border: none; border-top: 1px solid var(--border); margin: 24px 0; }
  .row { display: flex; gap: 24px; align-items: flex-start; }
  .col { flex: 1; }
  .flex { display: flex; }
  .flex-center { display: flex; align-items: center; justify-content: center; }
  .gap-8 { gap: 8px; }
  .gap-12 { gap: 12px; }
  .gap-16 { gap: 16px; }
  .gap-24 { gap: 24px; }
  .wrap { flex-wrap: wrap; }
  .mt-8 { margin-top: 8px; }
  .mt-12 { margin-top: 12px; }
  .mt-16 { margin-top: 16px; }
  .mt-24 { margin-top: 24px; }
  .mb-8 { margin-bottom: 8px; }
  .mb-12 { margin-bottom: 12px; }
  .mb-16 { margin-bottom: 16px; }
  .mb-20 { margin-bottom: 20px; }
  .mb-24 { margin-bottom: 24px; }
  .text-center { text-align: center; }
  .text-sm { font-size: 0.82rem; }
  .text-muted { color: var(--muted); }
  .text-accent { color: var(--accent); }
  .fw-600 { font-weight: 600; }
  .full-width { width: 100%; }

  /* Timer Display exclusively Fira Code */
  @keyframes glow {
    0% { text-shadow: 0 0 5px #FB923C; }
    50% { text-shadow: 0 0 20px #FB923C, 0 0 10px #F59E0B; }
    100% { text-shadow: 0 0 5px #FB923C; }
  }
  .timer-ring {
    width: 110px; height: 110px;
    border-radius: 50%;
    background: conic-gradient(var(--accent) 0%, var(--border) 0%);
    display: flex; align-items: center; justify-content: center;
    position: relative; flex-shrink: 0;
    box-shadow: 0 0 15px rgba(251, 146, 60, 0.2);
  }
  .timer-ring-inner {
    width: 88px; height: 88px; border-radius: 50%;
    background: #0F172A; /* Solid dark background inside the ring */
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    position: relative; z-index: 1;
    border: 1px solid var(--border);
  }
  .timer-time { 
    font-family: var(--font-mono); 
    font-size: 1.3rem; 
    font-weight: 700; 
    color: var(--accent) !important; 
    letter-spacing: -0.05em; 
    animation: glow 2s infinite; 
  }
  .timer-name { font-size: 0.65rem; color: var(--muted); font-weight: 600; text-transform: uppercase; }

  /* Toast Notification */
  .toast-container {
    position: fixed; top: 76px; right: 20px; z-index: 9999;
    display: flex; flex-direction: column; gap: 8px;
    pointer-events: none;
  }
  .toast {
    padding: 14px 20px; border-radius: 12px;
    background: var(--ink); color: var(--cream);
    font-size: 0.85rem; font-weight: 600;
    box-shadow: 0 10px 25px rgba(0,0,0,0.15);
    animation: toastSlideIn 0.3s ease forwards;
    pointer-events: all;
    max-width: 320px;
    display: flex; align-items: center; gap: 10px;
  }
  .toast-success { background: var(--accent); color: white; }
  .toast-error { background: #EF4444; color: white; }
  .toast-warning { background: var(--gold); color: white; }
  @keyframes toastSlideIn { 
    from { opacity: 0; transform: translateX(40px) translateY(-10px); } 
    to { opacity: 1; transform: translateX(0) translateY(0); } 
  }

  /* Loading Spinner */
  .spinner {
    width: 32px; height: 32px; border-radius: 50%;
    border: 3px solid var(--border);
    border-top-color: var(--accent);
    animation: spin 0.7s linear infinite;
    margin: 0 auto;
  }
  @keyframes spin { to { transform: rotate(360deg); } }
  .pulse { animation: pulse 2s ease-in-out infinite; }
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }

  /* Skeleton Shimmer */
  .skeleton {
    background: linear-gradient(90deg, var(--cream) 25%, var(--border) 75%);
    background-size: 200% 100%;
    animation: shimmer 1.5s infinite linear;
    border-radius: 8px;
  }
  @keyframes shimmer {
    0% { background-position: 200% 0; }
    100% { background-position: -200% 0; }
  }
  .skeleton-card { pointer-events: none; }
  .skeleton-img { width: 100%; height: 160px; border-radius: var(--r) var(--r) 0 0; }
  .skeleton-title { height: 20px; width: 70%; margin: 16px 0 8px 16px; }
  .skeleton-badge { height: 16px; width: 60px; border-radius: 20px; margin-left: 16px; display: inline-block; }
  .skeleton-text { height: 14px; width: 40%; margin: 12px 16px; }
  .skeleton-circle { border-radius: 50%; }

  /* AI Response */
  .ai-response {
    background: var(--cream);
    border-left: 4px solid var(--accent);
    padding: 16px 20px;
    border-radius: 0 var(--r) var(--r) 0;
    font-size: 0.88rem;
    line-height: 1.7;
    color: var(--ink2);
    white-space: pre-wrap;
  }

  /* Steps */
  .step-item {
    display: flex; gap: 16px; padding: 16px 0;
    border-bottom: 1px solid var(--border);
  }
  .step-num {
    width: 32px; height: 32px; border-radius: 50%;
    background: var(--accent); color: white;
    display: flex; align-items: center; justify-content: center;
    font-weight: 700; font-size: 0.85rem; flex-shrink: 0;
  }
  .step-num.done { background: var(--green); }
  .step-num.current { box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.2); }

  /* Modals with Spring Scale-In */
  .modal-overlay {
    position: fixed; inset: 0; z-index: 200;
    background: rgba(17, 24, 39, 0.6);
    backdrop-filter: blur(8px);
    display: flex; align-items: center; justify-content: center;
    padding: 20px;
  }
  .modal {
    background: var(--warm); border-radius: var(--r);
    padding: 32px; max-width: 500px; width: 100%;
    box-shadow: var(--shadow);
    transform-origin: center;
    animation: modalIn 300ms cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
    max-height: 90vh; overflow-y: auto;
    border: 1px solid var(--border);
  }
  @keyframes modalIn { 
    from { opacity: 0; transform: scale(0.9) translateY(10px); } 
    to { opacity: 1; transform: scale(1) translateY(0); } 
  }
  .modal-title { font-size: 1.5rem; margin-bottom: 20px; }
  .modal-close { position: absolute; top: 16px; right: 16px; }

  /* Hero Section & Morphing Shape */
  .hero {
    text-align: center; padding: 60px 20px 40px;
    background: linear-gradient(135deg, var(--warm) 0%, var(--cream) 100%);
    border-radius: var(--r); margin-bottom: 40px;
    position: relative; overflow: hidden;
    border: 1px solid var(--border);
  }
  .hero::before {
    content: '🍳';
    position: absolute; font-size: 12rem; opacity: 0.03;
    right: -30px; top: -20px; transform: rotate(15deg);
    z-index: 1;
  }
  .morph-shape {
    position: absolute;
    top: -40px;
    left: -40px;
    width: 180px;
    height: 180px;
    background: linear-gradient(135deg, rgba(16, 185, 129, 0.15), rgba(245, 158, 11, 0.15));
    animation: morph 8s ease-in-out infinite alternate;
    pointer-events: none;
    z-index: 1;
  }
  @keyframes morph {
    0% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
    50% { border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%; transform: rotate(45deg); }
    100% { border-radius: 50% 50% 50% 50% / 50% 50% 50% 50%; }
  }
  .hero-title { font-size: clamp(2rem, 5vw, 3.2rem); line-height: 1.15; margin-bottom: 14px; position: relative; z-index: 2; }
  .hero-title em { color: var(--accent); font-style: italic; }
  .hero-sub { color: var(--muted); font-size: 1rem; max-width: 480px; margin: 0 auto 28px; position: relative; z-index: 2; }
  .hero-chips { display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; position: relative; z-index: 2; }
  
  .chip {
    padding: 8px 18px; border-radius: 24px;
    background: var(--warm); border: 1px solid var(--border);
    font-size: 0.82rem; font-weight: 700; color: var(--ink);
    cursor: pointer; transition: all 0.2s;
    display: inline-flex; align-items: center; gap: 6px;
  }
  .chip:hover, .chip.active { background: var(--accent); color: white; border-color: var(--accent); }

  /* Interactive Cooking Mode distration-free container */
  .cooking-mode-container {
    position: fixed; inset: 0; z-index: 2000;
    background: var(--cream); color: var(--ink);
    display: flex; flex-direction: column; padding: 40px;
    overflow-y: auto;
    animation: fadeIn 0.4s ease-out;
  }
  .cooking-step-giant {
    font-size: clamp(1.8rem, 4vw, 3rem);
    font-weight: 800; line-height: 1.3;
    margin: 30px 0; color: var(--ink); text-align: center;
  }

  /* Voice Indicator & Equalizer Ripple */
  .voice-indicator {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 10px 20px;
    border-radius: 24px;
    background: var(--warm);
    border: 2px solid var(--border);
    font-size: 0.85rem; font-weight: 700;
    color: var(--muted); cursor: pointer;
    transition: all 0.2s;
    overflow: visible;
  }
  .voice-indicator.listening {
    border-color: #BEF264; color: #BEF264; background: rgba(190, 242, 100, 0.05);
    box-shadow: 0 0 15px rgba(190, 242, 100, 0.2);
  }
  .voice-ripple {
    position: absolute; top: 50%; left: 50%; width: 100%; height: 100%;
    transform: translate(-50%, -50%);
    border: 2px solid #BEF264; border-radius: 50%;
    animation: ripple 1.5s ease-out infinite;
    pointer-events: none;
  }
  @keyframes ripple {
    0% { transform: translate(-50%, -50%) scale(1); opacity: 0.5; }
    100% { transform: translate(-50%, -50%) scale(2.2); opacity: 0; }
  }
  .voice-wave-bars { display: flex; align-items: flex-end; gap: 3px; height: 18px; }
  .voice-wave-bars .bar {
    width: 4px; height: 100%;
    background: linear-gradient(to top, #BEF264, #FB923C);
    border-radius: 2px;
    animation: equalize 0.6s alternate infinite cubic-bezier(0.4, 0, 0.2, 1);
  }
  .voice-wave-bars .bar:nth-child(1) { animation-duration: 0.5s; animation-delay: -0.15s; }
  .voice-wave-bars .bar:nth-child(2) { animation-duration: 0.75s; animation-delay: -0.3s; }
  .voice-wave-bars .bar:nth-child(3) { animation-duration: 0.6s; animation-delay: -0.05s; }
  .voice-wave-bars .bar:nth-child(4) { animation-duration: 0.8s; animation-delay: -0.22s; }
  @keyframes equalize {
    0% { height: 4px; transform: scaleY(1); }
    100% { height: 18px; transform: scaleY(1.2); }
  }

  /* Progress Bar & Stagger Chart Bars */
  .progress-bar { height: 8px; border-radius: 4px; background: var(--border); overflow: hidden; }
  .progress-fill { height: 100%; background: var(--accent); transition: width 0.4s ease; border-radius: 4px; }
  
  .stagger-bar { transform-origin: left; animation: scaleXIn 0.4s ease-out forwards; transform: scaleX(0); }
  @keyframes scaleXIn { to { transform: scaleX(1); } }

  /* Auth UI */
  .auth-page { max-width: 420px; margin: 40px auto; }
  .auth-logo { text-align: center; font-family: var(--font-display); font-size: 2.2rem; font-weight: 800; margin-bottom: 8px; }
  .auth-logo span { color: var(--accent); }
  .tab-row { display: flex; background: var(--cream); border-radius: 12px; padding: 4px; margin-bottom: 24px; border: 1px solid var(--border); }
  .tab-btn {
    flex: 1; padding: 10px; border: none; border-radius: 10px;
    background: transparent; cursor: pointer;
    font-family: var(--font-body); font-size: 0.85rem; font-weight: 700;
    color: var(--muted); transition: all 0.2s;
  }
  .tab-btn.active { background: var(--warm); color: var(--accent); box-shadow: 0 2px 8px rgba(0,0,0,0.06); }

  /* Mobile Responsive */
  @media (max-width: 640px) {
    .main { padding: 20px 16px; }
    .row { flex-direction: column; }
    .nav { padding: 0 12px; gap: 8px; }
    .recipe-grid { grid-template-columns: 1fr 1fr; gap: 16px; }
    .hero { padding: 40px 16px 28px; }
  }
  @media (max-width: 400px) {
    .recipe-grid { grid-template-columns: 1fr; }
  }

  /* Fade transitions */
  .fade { animation: fadeUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
  @keyframes fadeUp { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }

  /* Select */
  select.input { appearance: none; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath d='M6 8L1 3h10z' fill='%238a7f77'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 12px center; padding-right: 32px; cursor: pointer; }

  /* Calorie & macro items */
  .macro-ring { display: flex; gap: 12px; flex-wrap: wrap; justify-content: center; }
  .macro-item { text-align: center; }
  .macro-circle { width: 64px; height: 64px; border-radius: 50%; display: flex; flex-direction: column; align-items: center; justify-content: center; font-size: 0.9rem; font-weight: 700; margin: 0 auto 6px; }

  /* Comments */
  .comment-item { padding: 12px 0; border-bottom: 1px solid var(--border); display: flex; gap: 12px; text-align: left; }
  .comment-avatar { width: 32px; height: 32px; border-radius: 50%; background: var(--accent); color: white; display: flex; align-items: center; justify-content: center; font-size: 0.8rem; font-weight: 700; flex-shrink: 0; }

  /* Trending Rank styles */
  .trend-item { display: flex; align-items: center; gap: 14px; padding: 12px 0; border-bottom: 1px solid var(--border); cursor: pointer; }
  .trend-rank { font-family: var(--font-display); font-size: 1.4rem; font-weight: 800; color: var(--warm); width: 32px; flex-shrink: 0; text-align: center; -webkit-text-stroke: 1.5px var(--muted); }
  .trend-rank.top { -webkit-text-stroke: 1.5px var(--accent); color: var(--accent); }

  /* Tags */
  .tag-input-row { display: flex; gap: 8px; }
  .tags-wrap { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
  .tag { display: inline-flex; align-items: center; gap: 6px; padding: 4px 12px; border-radius: 20px; background: var(--warm); border: 1px solid var(--border); font-size: 0.8rem; }
  .tag-remove { cursor: pointer; color: var(--muted); line-height: 1; font-size: 1rem; }
  .tag-remove:hover { color: var(--accent); }
`;

// ─── SAMPLE DATA ─────────────────────────────────────────────
const SAMPLE_RECIPES = [
  { id: 1, title: "Spaghetti Aglio e Olio", emoji: "🍝", type: "veg", time: 20, difficulty: "easy", calories: 420, mood: ["lazy", "quick"], ingredients: ["spaghetti", "garlic", "olive oil", "parsley", "red chili flakes"], steps: ["Boil spaghetti in salted water until al dente.", "While pasta cooks, slice garlic thinly.", "Heat olive oil, add garlic and chili. Cook until golden.", "Toss pasta in garlic oil. Add parsley and pasta water.", "Season and serve immediately."], likes: 142, comments: [], saved: false },
  { id: 2, title: "Avocado Toast & Egg", emoji: "🥑", type: "veg", time: 10, difficulty: "easy", calories: 310, mood: ["healthy", "quick"], ingredients: ["bread", "avocado", "eggs", "lemon", "salt", "pepper"], steps: ["Toast bread until golden.", "Mash avocado with lemon, salt and pepper.", "Fry or poach an egg.", "Spread avocado on toast, top with egg.", "Garnish with red pepper flakes."], likes: 98, comments: [], saved: true },
  { id: 3, title: "Butter Chicken", emoji: "🍗", type: "non-veg", time: 45, difficulty: "medium", calories: 580, mood: ["party", "comfort"], ingredients: ["chicken", "butter", "tomato", "cream", "spices", "onion", "garlic"], steps: ["Marinate chicken in yogurt and spices for 30 min.", "Sear chicken in butter until golden.", "Make tomato-onion gravy.", "Add cream and spices.", "Simmer chicken in gravy for 15 min.", "Garnish with cream and serve with naan."], likes: 211, comments: [], saved: false },
  { id: 4, title: "Greek Salad", emoji: "🥗", type: "veg", time: 15, difficulty: "easy", calories: 220, mood: ["healthy", "lazy"], ingredients: ["cucumber", "tomato", "olives", "feta", "red onion", "olive oil"], steps: ["Chop cucumber, tomato, onion into chunks.", "Add olives and crumbled feta.", "Drizzle with olive oil.", "Season with oregano, salt, pepper.", "Toss gently and serve."], likes: 76, comments: [], saved: false },
  { id: 5, title: "Mushroom Risotto", emoji: "🍄", type: "veg", time: 40, difficulty: "medium", calories: 490, mood: ["party", "comfort"], ingredients: ["arborio rice", "mushrooms", "parmesan", "onion", "white wine", "vegetable stock"], steps: ["Sauté onions until translucent.", "Add rice, toast for 2 minutes.", "Add wine and stir until absorbed.", "Add warm stock ladle by ladle, stirring.", "Fold in mushrooms and parmesan.", "Rest 2 min, then serve."], likes: 134, comments: [], saved: false },
  { id: 6, title: "Tacos al Pastor", emoji: "🌮", type: "non-veg", time: 30, difficulty: "medium", calories: 640, mood: ["party", "comfort"], ingredients: ["pork", "pineapple", "corn tortillas", "onion", "cilantro", "salsa"], steps: ["Marinate pork in achiote and citrus overnight.", "Grill or pan-fry pork until caramelized.", "Warm tortillas on dry pan.", "Slice pork and pineapple.", "Assemble tacos with onion, cilantro, salsa."], likes: 189, comments: [], saved: false },
];

const SAMPLE_USERS_DB = [
  { id: 1, name: "Chef Maria", email: "maria@example.com", password: "password123", savedRecipes: [2] },
];

// ─── UTILS ───────────────────────────────────────────────────
function formatTime(sec) {
  const m = Math.floor(sec / 60).toString().padStart(2, "0");
  const s = (sec % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}
function simpleHash(str) {
  let h = 0;
  for (let c of str) h = ((h << 5) - h) + c.charCodeAt(0);
  return Math.abs(h).toString(36).slice(0, 8);
}

// ─── TOAST CONTEXT ───────────────────────────────────────────
function useToasts() {
  const [toasts, setToasts] = useState([]);
  const add = useCallback((msg, type = "default") => {
    const id = Date.now();
    setToasts(p => [...p, { id, msg, type }]);
    setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 3500);
  }, []);
  return { toasts, add };
}

// ─── AI CALL ─────────────────────────────────────────────────
// ─── AI CALL ─────────────────────────────────────────────────
function simulateAI(prompt) {
  const p = prompt.toLowerCase();

  // 1. Chef's Tip
  if (p.includes("expert cooking tip") || p.includes("pro cooking tip")) {
    if (p.includes("spaghetti")) {
      return `💡 **Chef's Tip:** Emulsify the sauce by adding 1/2 cup of starchy pasta water to the oil-garlic mixture before tossing. This binds the oil and water into a silky sauce instead of a puddle at the bottom.
✨ **Creative Variation:** Stir in some fresh lemon zest and toasted pine nuts at the end to add brightness and texture.`;
    }
    if (p.includes("avocado")) {
      return `💡 **Chef's Tip:** Lightly rub a halved raw garlic clove over the toasted bread before adding the mashed avocado. The warmth of the bread melts the garlic oils for a subtle, savory base.
✨ **Creative Variation:** Top with a drizzle of chili crunch oil, pickled red onions, or crumbled feta cheese.`;
    }
    if (p.includes("butter chicken")) {
      return `💡 **Chef's Tip:** Butter chicken depends on 'blooming' the spices. Fry your garam masala and chili powder in butter for 30 seconds before adding tomatoes to unlock fat-soluble flavors.
✨ **Creative Variation:** Swap heavy cream for coconut milk and garnish with fresh mint for a lighter, fragrant twist.`;
    }
    if (p.includes("greek salad")) {
      return `💡 **Chef's Tip:** Let the sliced red onion marinate in olive oil and lemon juice for 10 minutes before assembling. This mellows the sharp raw bite and sweetens the onions.
✨ **Creative Variation:** Add capers or chopped fresh dill, and serve with warm, garlic-rubbed pita wedges.`;
    }
    if (p.includes("risotto")) {
      return `💡 **Chef's Tip:** Keep your broth simmering on a separate burner. Adding cold broth cools the pan and shocks the rice starch, ruining the creamy consistency.
✨ **Creative Variation:** Fold in sautéed asparagus spears and a splash of truffle oil right before serving.`;
    }
    if (p.includes("tacos")) {
      return `💡 **Chef's Tip:** Cook your marinated pork in a roaring hot cast-iron skillet. The char mimics the traditional vertical rotisserie (trompo) flavor beautifully.
✨ **Creative Variation:** Top with pickled habanero onions and a squeeze of fresh lime juice.`;
    }
    // Generic fallback for custom recipes
    return `💡 **Chef's Tip:** Ensure all ingredients are prepped before turning on the heat (mise en place). Cooking at high heat benefits from swift, confident additions.
✨ **Creative Variation:** Balance the dish at the end with a splash of acid (lemon juice, lime, or vinegar) and fresh green herbs.`;
  }

  // 2. AI Recommendations (Mood / Time / Skill)
  if (p.includes("feeling") || p.includes("mood")) {
    let recs = [];
    if (p.includes("lazy") || p.includes("quick")) {
      recs = [
        { title: "Avocado Toast & Egg", emoji: "🥑", desc: "Since you want something quick and low-effort, this taking only 10 minutes is ideal. Simple assembly with zero cleanup!" },
        { title: "Greek Salad", emoji: "🥗", desc: "No stove required. Just quick chopping and mixing makes it perfect when feeling relaxed or lazy." }
      ];
    } else if (p.includes("healthy")) {
      recs = [
        { title: "Greek Salad", emoji: "🥗", desc: "Ultra-nutritious, packed with raw vegetables, healthy fats from olive oil, and premium feta cheese." },
        { title: "Avocado Toast & Egg", emoji: "🥑", desc: "Rich in healthy monounsaturated fats, dietary fiber, and high-quality protein from the egg." }
      ];
    } else if (p.includes("party") || p.includes("comfort")) {
      recs = [
        { title: "Butter Chicken", emoji: "🍗", desc: "A rich, creamy classic that represents the ultimate comfort food. Perfect for sharing or hosting a dinner party!" },
        { title: "Mushroom Risotto", emoji: "🍄", desc: "An elegant, velvety dish that feels luxurious. Great for impressing guests at a cozy get-together." }
      ];
    } else {
      recs = [
        { title: "Spaghetti Aglio e Olio", emoji: "🍝", desc: "A timeless, simple classic that uses basic pantry staples and takes under 20 minutes." },
        { title: "Tacos al Pastor", emoji: "🌮", desc: "A flavor-packed crowd-pleaser that is dynamic, aromatic, and fun to assemble." }
      ];
    }

    return `Based on your mood, time, and cooking skill, here are my top recommendations:

${recs.map((r, i) => `${i + 1}. ${r.emoji} **${r.title}**
   - **Why:** ${r.desc}`).join("\n\n")}`;
  }

  // 3. Leftover Converter
  if (p.includes("leftover ingredients") || p.includes("leftovers")) {
    const match = prompt.match(/ingredients:\s*([^.]+)/i);
    const ingList = match ? match[1] : "your leftovers";
    return `Here are 3 zero-waste recipe ideas to transform **${ingList}**:

1. 🍳 **Chef's Leftover Frritata** (15 mins)
   - **Steps:** Sauté your leftover ingredients in a pan with butter. Pour over 3 whisked eggs, cook until edges set, then grill or flip until cooked through.
   - **Tip:** Top with shredded cheese or fresh herbs.

2. 🥘 **Gourmet Skillet Stir-Fry** (15 mins)
   - **Steps:** Chop ingredients evenly. Stir-fry over high heat in a wok with oil, minced garlic, soy sauce, and a touch of vinegar.
   - **Tip:** Serve over boiled rice or instant noodles.

3. 🥪 **Crispy Stuffed Bread Melt** (10 mins)
   - **Steps:** Dice ingredients. Mix with a little mayonnaise or cheese, stuff inside hollowed bread slices, and pan-toast in butter until golden brown.
   - **Tip:** Serve hot with ketchup or hot sauce.`;
  }

  // 4. Recipe Generator (Find recipes)
  if (p.includes("i have:") && p.includes("suggest 2-3 quick recipe")) {
    return `Based on the ingredients you have on hand, here are 3 quick ideas:

1. 🍜 **Express Garlic-Infused Noodle/Pasta Bowls** (15 mins)
   - Combine boiled pasta/noodles with sautéed garlic, chili flakes, and any chopped greens.
   - **Tip:** Drizzle with sesame or olive oil before serving.

2. 🥘 **Rustic Skillet Hash** (20 mins)
   - Dice your available vegetables and proteins. Pan-fry in hot oil with salt and pepper until crispy and browned.
   - **Tip:** Crack an egg directly over the pan in the last 3 minutes and cover to steam.

3. 🥙 **Warm Wraps / Quesadillas** (10 mins)
   - Sauté ingredients briefly, place onto a flat tortilla or flatbread, add cheese if available, and fold over. Sear on both sides until crispy.
   - **Tip:** Slice into wedges and serve with salsa or dipping sauce.`;
  }

  // 5. Recipe Enhancer (Create recipe page)
  if (p.includes("creating a recipe called")) {
    const match = prompt.match(/recipe called "([^"]+)"/i);
    const title = match ? match[1] : "your dish";
    return `Here are 4 culinary recommendations to elevate **"${title}"**:

1. 🏷️ **Refined Title Idea:** "Signature Herb-Crusted ${title.replace(/spicy|Thai|Basil|Chicken|Simple/gi, '').trim() || 'Fusion Delicacy'}"
2. 🧂 **Flavor Balancer:** Add a pinch of brown sugar and a splash of rice vinegar or lime juice to create depth (umami-sweet-acid balance).
3. 👨‍🍳 **Pro Chef Tip:** Add the fresh ingredients (like basil leaves) at the absolute end off the heat to preserve their bright color and essential oils.
4. 🍽️ **Plating Recommendation:** Serve on a wide, dark plate. Pile ingredients high in the center, drizzle sauce around the perimeter, and garnish with fresh sprigs of microgreens.`;
  }

  return `Sure, here is an AI suggestion for you:
  - Focus on fresh ingredients.
  - Heat the pan before adding oil.
  - Season each layer of your dish separately.`;
}

async function callAI(prompt, systemMsg = "You are a helpful cooking assistant. Be concise and practical.") {
  // Simulated AI response delay (1.2 seconds) to display nice loading state
  await new Promise(resolve => setTimeout(resolve, 1200));

  try {
    const apiKey = import.meta.env?.VITE_ANTHROPIC_API_KEY;
    if (!apiKey) {
      return simulateAI(prompt);
    }

    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
        "dangerouslyAllowBrowser": "true"
      },
      body: JSON.stringify({
        model: "claude-3-5-sonnet-20241022",
        max_tokens: 1000,
        system: systemMsg,
        messages: [{ role: "user", content: prompt }]
      })
    });
    const data = await res.json();
    if (data.error) throw new Error(data.error.message);
    return data.content?.map(b => b.text || "").join("\n") || "";
  } catch (err) {
    console.warn("Anthropic API failed, falling back to simulated response:", err);
    return simulateAI(prompt);
  }
}

// ═══════════════════════════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════════════════════════
// ─── SKELETON COMPONENT FOR SHIMMER LOADERS ──────────────────
function RecipeGridSkeleton() {
  return (
    <div className="recipe-grid">
      {[1, 2, 3, 4].map(i => (
        <div key={i} className="recipe-card skeleton-card">
          <div className="recipe-card-inner" style={{ transform: "none" }}>
            <div className="recipe-card-front">
              <div className="skeleton skeleton-img"></div>
              <div className="recipe-card-body">
                <div className="skeleton skeleton-title"></div>
                <div className="flex gap-8" style={{ marginTop: 8 }}>
                  <div className="skeleton skeleton-badge"></div>
                  <div className="skeleton skeleton-badge"></div>
                </div>
                <div className="flex" style={{ justifyContent: "space-between", marginTop: 12 }}>
                  <div className="skeleton skeleton-text" style={{ width: "40%" }}></div>
                  <div className="skeleton skeleton-text" style={{ width: "30%" }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function ProfileSkeleton() {
  return (
    <div className="fade" style={{ width: "100%" }}>
      <div className="card mb-24 text-center" style={{ padding: "40px", display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div className="skeleton skeleton-circle" style={{ width: 80, height: 80, borderRadius: "50%", marginBottom: 16 }}></div>
        <div className="skeleton skeleton-title" style={{ width: "150px", height: "20px" }}></div>
        <div className="skeleton skeleton-text" style={{ width: "200px", height: "14px", marginTop: 8 }}></div>
      </div>
    </div>
  );
}

export default function App() {
  const [dark, setDark] = useState(false);
  const [page, _setPage] = useState("home");
  const [pageLoading, setPageLoading] = useState(false);
  const [user, setUser] = useState(null); // logged-in user
  const [recipes, setRecipes] = useState(SAMPLE_RECIPES);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [timers, setTimers] = useState([]);
  const [cookingMode, setCookingMode] = useState(null); // { recipe, step }
  const [authModal, setAuthModal] = useState(false);
  const { toasts, add: toast } = useToasts();

  const setPage = useCallback((p) => {
    setPageLoading(true);
    _setPage(p);
    setTimeout(() => setPageLoading(false), 600);
  }, []);

  // Dark mode
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  // Inject CSS
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = FONTS + CSS;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  // Timer tick
  useEffect(() => {
    const interval = setInterval(() => {
      setTimers(prev => prev.map(t => {
        if (!t.running || t.remaining <= 0) return t;
        const remaining = t.remaining - 1;
        if (remaining === 0) {
          toast(`⏰ "${t.name}" timer done!`, "success");
          if (typeof window.Notification !== 'undefined' && Notification.permission === "granted") {
            new Notification(`Timer Done: ${t.name}`);
          }
        }
        return { ...t, remaining };
      }));
    }, 1000);
    return () => clearInterval(interval);
  }, [toast]);

  const addTimer = (name, seconds) => {
    const id = Date.now();
    setTimers(p => [...p, { id, name, total: seconds, remaining: seconds, running: true }]);
    toast(`Timer "${name}" started!`, "success");
  };
  const toggleTimer = id => setTimers(p => p.map(t => t.id === id ? { ...t, running: !t.running } : t));
  const removeTimer = id => setTimers(p => p.filter(t => t.id !== id));
  const resetTimer = id => setTimers(p => p.map(t => t.id === id ? { ...t, remaining: t.total, running: false } : t));

  const likeRecipe = (id) => {
    if (!user) { toast("Login to like recipes", "warning"); return; }
    setRecipes(p => p.map(r => r.id === id ? { ...r, likes: r.likes + 1 } : r));
    toast("❤️ Liked!", "success");
  };
  const saveRecipe = (id) => {
    if (!user) { toast("Login to save recipes", "warning"); return; }
    setRecipes(p => p.map(r => r.id === id ? { ...r, saved: !r.saved } : r));
    toast(recipes.find(r => r.id === id)?.saved ? "Removed from saved" : "💾 Saved!", "success");
  };
  const addComment = (recipeId, text) => {
    if (!user) { toast("Login to comment", "warning"); return; }
    setRecipes(p => p.map(r => r.id === recipeId
      ? { ...r, comments: [...r.comments, { id: Date.now(), user: user.name, text }] }
      : r
    ));
    toast("Comment added!", "success");
  };
  const addRecipe = (recipe) => {
    const newR = { ...recipe, id: Date.now(), likes: 0, comments: [], saved: false, emoji: "🍽️" };
    setRecipes(p => [newR, ...p]);
    toast("🎉 Recipe published!", "success");
    setPage("home");
  };
  const login = (userData) => {
    setUser(userData);
    setAuthModal(false);
    toast(`Welcome back, ${userData.name}! 👋`, "success");
  };
  const logout = () => {
    setUser(null);
    toast("Logged out", "default");
    setPage("home");
  };

  const navItems = [
    { id: "home", label: "🏠 Home" },
    { id: "generator", label: "🔍 Generator" },
    { id: "ai-recs", label: "✨ AI Recs" },
    { id: "timers", label: "⏱ Timers" },
    { id: "leftover", label: "♻️ Leftovers" },
    { id: "meal-planner", label: "📊 Meal Plan" },
    { id: "create", label: "✏️ Create" },
  ];

  return (
    <div className="app">
      {/* NAV */}
      <nav className="nav">
        <div className="nav-logo" onClick={() => setPage("home")}>🍴 <span>Smart</span>Cook</div>
        <div className="nav-links">
          {navItems.map(n => (
            <button key={n.id} className={`nav-btn ${page === n.id ? "active" : ""}`} onClick={() => setPage(n.id)}>
              {n.label}
            </button>
          ))}
        </div>
        <div className="nav-actions">
          <button className="icon-btn" onClick={() => setDark(!dark)} title="Toggle dark mode">{dark ? "☀️" : "🌙"}</button>
          {user
            ? <button className="icon-btn" onClick={() => setPage("profile")} title="Profile">👤</button>
            : <button className="btn btn-primary btn-sm" onClick={() => setAuthModal(true)}>Login</button>
          }
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <main className="main">
        {pageLoading ? (
          (page === "home" || page === "profile") ? (
            page === "home" ? <RecipeGridSkeleton /> : <ProfileSkeleton />
          ) : (
            <div className="flex-center" style={{ height: "400px" }}>
              <span className="spinner" />
            </div>
          )
        ) : (
          <>
            {page === "home" && <HomePage recipes={recipes} setPage={setPage} setSelectedRecipe={setSelectedRecipe} likeRecipe={likeRecipe} saveRecipe={saveRecipe} user={user} />}
            {page === "generator" && <GeneratorPage recipes={recipes} setSelectedRecipe={setSelectedRecipe} setPage={setPage} toast={toast} />}
            {page === "ai-recs" && <AIRecsPage recipes={recipes} setSelectedRecipe={setSelectedRecipe} setPage={setPage} toast={toast} />}
            {page === "timers" && <TimersPage timers={timers} addTimer={addTimer} toggleTimer={toggleTimer} removeTimer={removeTimer} resetTimer={resetTimer} toast={toast} />}
            {page === "leftover" && <LeftoverPage toast={toast} recipes={recipes} setSelectedRecipe={setSelectedRecipe} setPage={setPage} />}
            {page === "meal-planner" && <MealPlannerPage toast={toast} />}
            {page === "create" && <CreateRecipePage user={user} addRecipe={addRecipe} toast={toast} setAuthModal={setAuthModal} />}
            {page === "recipe" && selectedRecipe && <RecipeDetailPage recipe={selectedRecipe} likeRecipe={likeRecipe} saveRecipe={saveRecipe} addComment={addComment} user={user} setCookingMode={setCookingMode} setPage={setPage} addTimer={addTimer} toast={toast} />}
            {page === "profile" && user && <ProfilePage user={user} recipes={recipes} logout={logout} setSelectedRecipe={setSelectedRecipe} setPage={setPage} />}
          </>
        )}
      </main>

      {/* COOKING MODE OVERLAY */}
      {cookingMode && (
        <CookingModeOverlay mode={cookingMode} setCookingMode={setCookingMode} addTimer={addTimer} toast={toast} />
      )}

      {/* AUTH MODAL */}
      {authModal && (
        <AuthModal onClose={() => setAuthModal(false)} onLogin={login} toast={toast} />
      )}

      {/* TOASTS */}
      <div className="toast-container">
        {toasts.map(t => (
          <div key={t.id} className={`toast toast-${t.type}`}>{t.msg}</div>
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// HOME PAGE
// ═══════════════════════════════════════════════════════════════
function HomePage({ recipes, setPage, setSelectedRecipe, likeRecipe, saveRecipe, user }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const filtered = recipes.filter(r => {
    const matchSearch = r.title.toLowerCase().includes(search.toLowerCase()) ||
      r.ingredients.some(i => i.toLowerCase().includes(search.toLowerCase()));
    const matchFilter = filter === "all" || r.type === filter || r.difficulty === filter;
    return matchSearch && matchFilter;
  });

  const trending = [...recipes].sort((a, b) => b.likes - a.likes).slice(0, 3);

  return (
    <div className="fade">
      <div className="hero">
        <div className="morph-shape"></div>
        <h1 className="hero-title">Cook Smarter,<br />Eat <em>Better</em></h1>
        <p className="hero-sub">AI-powered recipes, timers, and meal planning – all in one kitchen companion.</p>
        <div className="hero-chips">
          {["🥦 Veg", "🍗 Non-Veg", "⚡ Quick", "🎉 Party", "💪 Healthy"].map(c => (
            <span key={c} className="chip" onClick={() => setPage("generator")}>{c}</span>
          ))}
        </div>
      </div>

      {/* Search */}
      <div className="flex gap-8 mb-16">
        <input className="input" placeholder="🔍  Search recipes or ingredients..." value={search} onChange={e => setSearch(e.target.value)} />
        <select className="input" style={{ width: 160 }} value={filter} onChange={e => setFilter(e.target.value)}>
          <option value="all">All</option>
          <option value="veg">Vegetarian</option>
          <option value="non-veg">Non-Veg</option>
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>
      </div>

      {/* Trending */}
      <div className="row gap-16" style={{ alignItems: "flex-start" }}>
        <div className="col">
          <h2 className="section-title">All Recipes</h2>
          <p className="section-subtitle">{filtered.length} recipes available</p>
          <div className="recipe-grid">
            {filtered.map(r => (
              <RecipeCard key={r.id} recipe={r} onClick={() => { setSelectedRecipe(r); setPage("recipe"); }} onLike={() => likeRecipe(r.id)} onSave={() => saveRecipe(r.id)} />
            ))}
            {filtered.length === 0 && <p className="text-muted" style={{ padding: "20px 0" }}>No recipes found. Try the <b>Recipe Generator</b>!</p>}
          </div>
        </div>
        <div style={{ width: 280, flexShrink: 0 }}>
          <div className="card">
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", marginBottom: 16 }}>🔥 Trending</h3>
            {trending.map((r, i) => (
              <div key={r.id} className="trend-item" onClick={() => { setSelectedRecipe(r); setPage("recipe"); }}>
                <span className={`trend-rank ${i === 0 ? "top" : ""}`}>#{i + 1}</span>
                <span style={{ fontSize: "1.6rem" }}>{r.emoji}</span>
                <div>
                  <div style={{ fontWeight: 600, fontSize: "0.85rem" }}>{r.title}</div>
                  <div className="text-muted text-sm">❤️ {r.likes} likes</div>
                </div>
              </div>
            ))}
          </div>
          <div className="card mt-16">
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", marginBottom: 12 }}>📊 Analytics</h3>
            {[...recipes].sort((a, b) => b.likes - a.likes).slice(0, 4).map((r, idx) => (
              <div key={r.id} style={{ marginBottom: 10 }}>
                <div className="flex" style={{ justifyContent: "space-between", marginBottom: 4, fontSize: "0.8rem" }}>
                  <span>{r.emoji} {r.title.slice(0, 18)}…</span>
                  <span className="text-muted">{r.likes}</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill stagger-bar" style={{ width: `${Math.min(100, r.likes / 2.5)}%`, animationDelay: `${idx * 0.1}s` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── RECIPE CARD ────────────────────────────────────────────
function RecipeCard({ recipe, onClick, onLike, onSave }) {
  return (
    <div className="recipe-card">
      <div className="recipe-card-inner">
        {/* FRONT */}
        <div className="recipe-card-front" onClick={onClick}>
          <div className="recipe-card-img">
            {recipe.emoji}
            <div className="glass-overlay">🔥 {recipe.calories} cal</div>
          </div>
          <div className="recipe-card-body">
            <div className="recipe-card-title">{recipe.title}</div>
            <div className="recipe-card-meta">
              <span className={`badge ${recipe.type === "veg" ? "badge-green" : "badge-orange"}`}>{recipe.type === "veg" ? "🌿 Veg" : "🍗 Non-veg"}</span>
              <span className="badge">⏱ {recipe.time}m</span>
              <span className="badge badge-blue">{recipe.difficulty}</span>
            </div>
            <div className="flex mt-12" style={{ justifyContent: "space-between", alignItems: "center" }}>
              <span className="text-muted text-sm">❤️ {recipe.likes} likes</span>
              <span className="text-muted text-sm" style={{ fontWeight: 600, color: "var(--accent)" }}>Flip ↺</span>
            </div>
          </div>
        </div>

        {/* BACK */}
        <div className="recipe-card-back">
          <div className="recipe-card-back-content">
            <div style={{ fontSize: "2rem", marginBottom: "8px" }}>{recipe.emoji}</div>
            <h4 className="mb-8" style={{ fontSize: "1rem", lineHeight: 1.3 }}>{recipe.title}</h4>
            <p className="text-muted text-sm mb-16">Ready in {recipe.time} mins • {recipe.difficulty}</p>

            <div className="flex-center gap-8 mb-16" onClick={e => e.stopPropagation()}>
              <button className="btn btn-secondary btn-sm" onClick={onLike} style={{ width: "90px" }}>
                ❤️ {recipe.likes}
              </button>
              <button className="btn btn-secondary btn-sm" onClick={onSave} style={{ width: "90px" }}>
                {recipe.saved ? "🔖 Saved" : "💾 Save"}
              </button>
            </div>

            <button className="btn btn-primary btn-sm full-width" onClick={onClick}>
              View Details ➔
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// RECIPE GENERATOR
// ═══════════════════════════════════════════════════════════════
function GeneratorPage({ recipes, setSelectedRecipe, setPage, toast }) {
  const [ingredients, setIngredients] = useState("");
  const [type, setType] = useState("all");
  const [maxTime, setMaxTime] = useState(60);
  const [difficulty, setDifficulty] = useState("all");
  const [results, setResults] = useState([]);
  const [aiSuggestion, setAiSuggestion] = useState("");
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    const terms = ingredients.split(",").map(s => s.trim().toLowerCase()).filter(Boolean);
    if (!terms.length) { toast("Enter at least one ingredient", "warning"); return; }

    const matched = recipes.filter(r => {
      const matchType = type === "all" || r.type === type;
      const matchTime = r.time <= maxTime;
      const matchDiff = difficulty === "all" || r.difficulty === difficulty;
      const matchIng = terms.some(t => r.ingredients.some(i => i.toLowerCase().includes(t)));
      return matchType && matchTime && matchDiff && matchIng;
    });
    setResults(matched);

    setLoading(true);
    try {
      const text = await callAI(
        `I have: ${ingredients}. I want ${type === "all" ? "any" : type} food, max ${maxTime} min, ${difficulty === "all" ? "any difficulty" : difficulty} difficulty. 
         Suggest 2-3 quick recipe ideas I can make. Be brief, 1-2 sentences per recipe. Include name, time, and key tip.`,
        "You are a practical cooking assistant. Give concise, actionable recipe suggestions."
      );
      setAiSuggestion(text);
    } catch {
      toast("AI suggestion unavailable", "error");
    }
    setLoading(false);
  };

  return (
    <div className="fade">
      <h2 className="section-title">Recipe Generator</h2>
      <p className="section-subtitle">Enter what you have and find matching recipes instantly.</p>

      <div className="card mb-16">
        <div className="input-group mb-16">
          <label className="label">Ingredients (comma separated)</label>
          <input className="input" placeholder="e.g. chicken, garlic, tomato, pasta" value={ingredients} onChange={e => setIngredients(e.target.value)} onKeyDown={e => e.key === "Enter" && generate()} />
        </div>
        <div className="row gap-16 mb-16">
          <div className="input-group col">
            <label className="label">Diet Type</label>
            <select className="input" value={type} onChange={e => setType(e.target.value)}>
              <option value="all">All</option>
              <option value="veg">Vegetarian</option>
              <option value="non-veg">Non-Vegetarian</option>
            </select>
          </div>
          <div className="input-group col">
            <label className="label">Max Time: {maxTime} min</label>
            <input type="range" min={10} max={120} value={maxTime} onChange={e => setMaxTime(+e.target.value)} style={{ width: "100%", accentColor: "var(--accent)" }} />
          </div>
          <div className="input-group col">
            <label className="label">Difficulty</label>
            <select className="input" value={difficulty} onChange={e => setDifficulty(e.target.value)}>
              <option value="all">Any</option>
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>
        </div>
        <button className="btn btn-primary" onClick={generate} disabled={loading}>
          {loading ? <><span className="spinner" style={{ width: 16, height: 16, borderWidth: 2 }} /> Generating…</> : "🔍 Find Recipes"}
        </button>
      </div>

      {aiSuggestion && (
        <div className="card mb-16">
          <div className="flex gap-8 mb-8" style={{ alignItems: "center" }}>
            <span>✨</span><strong style={{ fontFamily: "var(--font-display)" }}>AI Suggestions</strong>
          </div>
          <div className="ai-response">{aiSuggestion}</div>
        </div>
      )}

      {results.length > 0 && (
        <>
          <h3 style={{ fontFamily: "var(--font-display)", marginBottom: 16 }}>Found {results.length} matching recipe{results.length > 1 ? "s" : ""}</h3>
          <div className="recipe-grid">
            {results.map(r => <RecipeCard key={r.id} recipe={r} onClick={() => { setSelectedRecipe(r); setPage("recipe"); }} onLike={() => { }} onSave={() => { }} />)}
          </div>
        </>
      )}
      {results.length === 0 && ingredients && !loading && (
        <div className="text-center text-muted" style={{ padding: "40px 0" }}>
          <div style={{ fontSize: "3rem", marginBottom: 12 }}>🤔</div>
          <p>No exact matches. Check the AI suggestions above!</p>
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// AI RECOMMENDATIONS
// ═══════════════════════════════════════════════════════════════
function AIRecsPage({ recipes, setSelectedRecipe, setPage, toast }) {
  const [mood, setMood] = useState("");
  const [time, setTime] = useState(30);
  const [skill, setSkill] = useState("beginner");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const moods = [
    { id: "lazy", label: "😴 Lazy", desc: "Minimal effort" },
    { id: "healthy", label: "💚 Healthy", desc: "Nutritious" },
    { id: "party", label: "🎉 Party", desc: "Impressive" },
    { id: "comfort", label: "🛋️ Comfort", desc: "Soul food" },
    { id: "quick", label: "⚡ Quick", desc: "Under 15 min" },
  ];

  const getRecommendations = async () => {
    if (!mood) { toast("Select a mood first", "warning"); return; }
    setLoading(true);
    try {
      const text = await callAI(
        `I'm feeling ${mood}, have ${time} minutes, and I'm a ${skill} cook. 
         From these recipes: ${recipes.map(r => r.title).join(", ")}.
         Recommend 2-3 best options with a brief reason why each suits my mood and skill level. 
         Format as a simple list.`,
        "You are an enthusiastic personal chef assistant. Give warm, motivating recommendations."
      );
      setResponse(text);
    } catch {
      toast("Could not get AI recommendations", "error");
    }
    setLoading(false);
  };

  return (
    <div className="fade">
      <h2 className="section-title">AI Recommendations</h2>
      <p className="section-subtitle">Tell us how you're feeling and we'll find the perfect recipe.</p>

      <div className="card mb-16">
        <div className="mb-16">
          <label className="label mb-8 flex">Mood</label>
          <div className="flex gap-8 wrap">
            {moods.map(m => (
              <div key={m.id} className={`chip ${mood === m.id ? "active" : ""}`} onClick={() => setMood(m.id)}>
                {m.label}
              </div>
            ))}
          </div>
        </div>

        <div className="row gap-16 mb-16">
          <div className="input-group col">
            <label className="label">Available Time: {time} min</label>
            <input type="range" min={5} max={120} value={time} onChange={e => setTime(+e.target.value)} style={{ width: "100%", accentColor: "var(--accent)" }} />
          </div>
          <div className="input-group col">
            <label className="label">Cooking Skill</label>
            <select className="input" value={skill} onChange={e => setSkill(e.target.value)}>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>
        </div>

        <button className="btn btn-primary" onClick={getRecommendations} disabled={loading || !mood}>
          {loading ? <><span className="spinner" style={{ width: 16, height: 16, borderWidth: 2 }} /> Thinking…</> : "✨ Get AI Recommendations"}
        </button>
      </div>

      {response && (
        <div className="card fade">
          <div className="flex gap-8 mb-12" style={{ alignItems: "center" }}>
            <span style={{ fontSize: "1.4rem" }}>🤖</span>
            <strong style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem" }}>Personalized for You</strong>
          </div>
          <div className="ai-response">{response}</div>
          <div className="mt-16">
            <p className="text-muted text-sm mb-8">Browse matching recipes:</p>
            <div className="flex gap-8 wrap">
              {recipes.filter(r => r.mood?.includes(mood)).map(r => (
                <button key={r.id} className="btn btn-secondary btn-sm" onClick={() => { setSelectedRecipe(r); setPage("recipe"); }}>
                  {r.emoji} {r.title}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// TIMERS PAGE
// ═══════════════════════════════════════════════════════════════
function TimersPage({ timers, addTimer, toggleTimer, removeTimer, resetTimer, toast }) {
  const [name, setName] = useState("");
  const [minutes, setMinutes] = useState(5);
  const [seconds, setSeconds] = useState(0);
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef(null);

  const handleAdd = () => {
    if (!name.trim()) return;
    addTimer(name.trim(), minutes * 60 + seconds);
    setName(""); setMinutes(5); setSeconds(0);
  };

  const simulateCommand = (cmdText) => {
    toast(`Simulated: "${cmdText}"`, "default");
    const cmd = cmdText.toLowerCase();
    const match = cmd.match(/start timer for (\d+)\s*(?:minute|min|s?)/) || cmd.match(/(\d+)/);
    if (match) {
      addTimer(`Voice Timer (${match[1]}m)`, parseInt(match[1]) * 60);
    }
  };

  const startVoice = () => {
    if (typeof window.webkitSpeechRecognition === 'undefined' && typeof window.SpeechRecognition === 'undefined') {
      toast("Speech recognition not supported in this browser.", "error"); return;
    }
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const rec = new SpeechRecognition();
    rec.lang = "en-US"; rec.interimResults = false;
    rec.onstart = () => setListening(true);
    rec.onend = () => setListening(false);
    rec.onerror = (err) => {
      console.error("Speech recognition error:", err.error);
      toast(`Voice error: ${err.error}. Please try simulation chips!`, "warning");
      setListening(false);
    };
    rec.onresult = (e) => {
      const cmd = e.results[0][0].transcript.toLowerCase();
      toast(`Voice command: "${cmd}"`, "default");
      const match = cmd.match(/start timer for (\d+)\s*(?:minute|min|s?)/) || cmd.match(/(\d+)\s*(?:minute|min)/);
      if (match) {
        addTimer(`Voice Timer (${match[1]}m)`, parseInt(match[1]) * 60);
      }
    };
    rec.start();
    recognitionRef.current = rec;
  };

  return (
    <div className="fade">
      <h2 className="section-title">Cooking Timers</h2>
      <p className="section-subtitle">Run multiple independent timers simultaneously.</p>

      <div className="row gap-16" style={{ alignItems: "flex-start" }}>
        {/* Add timer */}
        <div className="card col">
          <h3 style={{ fontFamily: "var(--font-display)", marginBottom: 16 }}>New Timer</h3>
          <div className="input-group mb-12">
            <label className="label">Timer Name</label>
            <input className="input" placeholder="e.g. Pasta boiling" value={name} onChange={e => setName(e.target.value)} />
          </div>
          <div className="row gap-8 mb-16">
            <div className="input-group col">
              <label className="label">Minutes</label>
              <input type="number" className="input" min={0} max={99} value={minutes} onChange={e => setMinutes(+e.target.value)} />
            </div>
            <div className="input-group col">
              <label className="label">Seconds</label>
              <input type="number" className="input" min={0} max={59} value={seconds} onChange={e => setSeconds(+e.target.value)} />
            </div>
          </div>
          <div className="flex col gap-8 mb-8" style={{ alignItems: "flex-start" }}>
            <div className="flex gap-8">
              <button className="btn btn-primary" onClick={handleAdd} disabled={!name.trim()}>+ Add Timer</button>
              <div className={`voice-indicator ${listening ? "listening" : ""}`} onClick={startVoice}>
                🎙️ {listening ? "Listening…" : "Voice Command"}
              </div>
            </div>
            {/* Quick simulation buttons */}
            <div className="flex gap-4 mt-8" style={{ fontSize: "0.75rem", color: "var(--muted)", flexWrap: "wrap", alignItems: "center" }}>
              <span style={{ opacity: 0.8 }}>Simulate:</span>
              <span className="chip chip-sm" style={{ padding: "2px 8px", borderRadius: 12, background: "var(--warm)", cursor: "pointer", border: "1px solid var(--border)", display: "inline-flex", fontSize: "0.75rem" }} onClick={() => simulateCommand("start timer for 5 minutes")}>🗣️ 5 min</span>
              <span className="chip chip-sm" style={{ padding: "2px 8px", borderRadius: 12, background: "var(--warm)", cursor: "pointer", border: "1px solid var(--border)", display: "inline-flex", fontSize: "0.75rem" }} onClick={() => simulateCommand("start timer for 10 minutes")}>🗣️ 10 min</span>
            </div>
          </div>
          <p className="text-muted text-sm mt-8">Try: <em>"Start timer for 5 minutes"</em></p>
        </div>

        {/* Active timers */}
        <div className="col">
          {timers.length === 0
            ? <div className="card flex-center text-muted" style={{ height: 200 }}>No timers yet. Add one!</div>
            : <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 14 }}>
              {timers.map(t => {
                const pct = t.total > 0 ? ((t.total - t.remaining) / t.total) * 100 : 0;
                const bg = `conic-gradient(var(--accent) ${pct * 3.6}deg, var(--paper) ${pct * 3.6}deg)`;
                return (
                  <div key={t.id} className="card card-sm" style={{ textAlign: "center" }}>
                    <div style={{ marginBottom: 10, fontWeight: 600, fontSize: "0.85rem" }}>{t.name}</div>
                    <div className="timer-ring" style={{ margin: "0 auto 12px", background: bg }}>
                      <div className="timer-ring-inner">
                        <span className="timer-time" style={{ color: t.remaining === 0 ? "var(--accent)" : "var(--ink)" }}>{formatTime(t.remaining)}</span>
                        <span className="timer-name">{t.running ? "running" : t.remaining === 0 ? "done!" : "paused"}</span>
                      </div>
                    </div>
                    <div className="flex gap-8" style={{ justifyContent: "center" }}>
                      <button className="btn btn-sm btn-primary" onClick={() => toggleTimer(t.id)} disabled={t.remaining === 0}>{t.running ? "⏸ Pause" : "▶ Start"}</button>
                      <button className="btn btn-sm btn-secondary" onClick={() => resetTimer(t.id)}>↺</button>
                      <button className="btn btn-sm btn-secondary" onClick={() => removeTimer(t.id)}>✕</button>
                    </div>
                  </div>
                );
              })}
            </div>
          }
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// LEFTOVER CONVERTER
// ═══════════════════════════════════════════════════════════════
function LeftoverPage({ toast, recipes, setSelectedRecipe, setPage }) {
  const [input, setInput] = useState("");
  const [tags, setTags] = useState([]);
  const [aiResponse, setAiResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const addTag = () => {
    const v = input.trim();
    if (v && !tags.includes(v)) { setTags(p => [...p, v]); setInput(""); }
  };

  const getSuggestions = async () => {
    if (!tags.length) { toast("Add at least one leftover item", "warning"); return; }
    setLoading(true);
    try {
      const text = await callAI(
        `I have these leftover ingredients: ${tags.join(", ")}.
         Suggest 3 creative recipes I can make. For each include: recipe name, key steps (2-3), cooking time.
         Be practical and avoid suggesting ingredients I don't have.`,
        "You are a resourceful chef who specializes in zero-waste cooking."
      );
      setAiResponse(text);
    } catch {
      toast("AI unavailable, showing closest matches", "error");
    }
    setLoading(false);
  };

  const matchedRecipes = recipes.filter(r =>
    tags.some(tag => r.ingredients.some(i => i.toLowerCase().includes(tag.toLowerCase())))
  );

  return (
    <div className="fade">
      <h2 className="section-title">Leftover Converter</h2>
      <p className="section-subtitle">Turn what's in your fridge into a delicious meal.</p>

      <div className="card mb-16">
        <label className="label mb-8 flex">Leftover Ingredients</label>
        <div className="tag-input-row mb-8">
          <input className="input" placeholder="e.g. eggs, tomatoes, cheese…" value={input} onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === "Enter" || e.key === ",") { e.preventDefault(); addTag(); } }} />
          <button className="btn btn-secondary" onClick={addTag}>+ Add</button>
        </div>
        {tags.length > 0 && (
          <div className="tags-wrap mb-16">
            {tags.map(t => (
              <span key={t} className="tag">{t} <span className="tag-remove" onClick={() => setTags(p => p.filter(x => x !== t))}>×</span></span>
            ))}
          </div>
        )}
        <button className="btn btn-primary" onClick={getSuggestions} disabled={loading || !tags.length}>
          {loading ? <><span className="spinner" style={{ width: 16, height: 16, borderWidth: 2 }} /> Finding recipes…</> : "♻️ Find Recipes"}
        </button>
      </div>

      {aiResponse && (
        <div className="card mb-16 fade">
          <div className="flex gap-8 mb-12" style={{ alignItems: "center" }}>
            <span style={{ fontSize: "1.3rem" }}>🤖</span>
            <strong style={{ fontFamily: "var(--font-display)" }}>AI Recipe Ideas</strong>
          </div>
          <div className="ai-response">{aiResponse}</div>
        </div>
      )}

      {matchedRecipes.length > 0 && (
        <>
          <h3 style={{ fontFamily: "var(--font-display)", marginBottom: 16 }}>Matching from Our Database</h3>
          <div className="recipe-grid">
            {matchedRecipes.map(r => <RecipeCard key={r.id} recipe={r} onClick={() => { setSelectedRecipe(r); setPage("recipe"); }} onLike={() => { }} onSave={() => { }} />)}
          </div>
        </>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// MEAL PLANNER
// ═══════════════════════════════════════════════════════════════
function MealPlannerPage({ toast }) {
  const [calories, setCalories] = useState(2000);
  const [goal, setGoal] = useState("balanced");
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(false);

  const generatePlan = async () => {
    setLoading(true);
    try {
      const text = await callAI(
        `Create a 1-day meal plan for someone with a ${calories} calorie goal and a ${goal} diet.
         Include: Breakfast, Morning Snack, Lunch, Afternoon Snack, Dinner.
         For each meal: name, brief description, approximate calories, macros (protein/carbs/fat in grams).
         End with total daily calories and key nutritional insights.
         Format clearly with meal names as headers.`,
        "You are a certified nutritionist and meal planning expert. Provide practical, delicious meal plans."
      );
      setPlan(text);
    } catch (e) {
      toast("Could not generate plan", "error");
    }
    setLoading(false);
  };

  const goals = ["balanced", "weight loss", "muscle gain", "keto", "vegan", "high protein"];

  return (
    <div className="fade">
      <h2 className="section-title">Calorie Meal Planner</h2>
      <p className="section-subtitle">Generate a personalized daily meal plan based on your goals.</p>

      <div className="card mb-16">
        <div className="row gap-16 mb-16">
          <div className="input-group col">
            <label className="label">Daily Calorie Goal</label>
            <input type="number" className="input" min={1200} max={4000} value={calories} onChange={e => setCalories(+e.target.value)} />
          </div>
          <div className="input-group col">
            <label className="label">Diet Goal</label>
            <select className="input" value={goal} onChange={e => setGoal(e.target.value)}>
              {goals.map(g => <option key={g} value={g}>{g.charAt(0).toUpperCase() + g.slice(1)}</option>)}
            </select>
          </div>
        </div>

        {/* Macro preview */}
        <div className="macro-ring mb-16">
          {[
            { label: "Protein", pct: goal === "muscle gain" || goal === "high protein" ? 35 : 25, color: "#c85a2a", bg: "#ffe5cc" },
            { label: "Carbs", pct: goal === "keto" ? 10 : 45, color: "#4a7c59", bg: "#d4edda" },
            { label: "Fat", pct: goal === "keto" ? 55 : 30, color: "#c9973a", bg: "#fff3cd" },
          ].map(m => (
            <div key={m.label} className="macro-item">
              <div className="macro-circle" style={{ background: `conic-gradient(${m.color} ${m.pct * 3.6}deg, ${m.bg} ${m.pct * 3.6}deg)` }}>
                <div style={{ width: 44, height: 44, borderRadius: "50%", background: "var(--warm)", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
                  <span style={{ fontSize: "0.75rem", fontWeight: 700 }}>{m.pct}%</span>
                </div>
              </div>
              <div style={{ fontSize: "0.75rem", color: "var(--muted)", fontWeight: 600 }}>{m.label}</div>
            </div>
          ))}
        </div>

        <button className="btn btn-primary" onClick={generatePlan} disabled={loading}>
          {loading ? <><span className="spinner" style={{ width: 16, height: 16, borderWidth: 2 }} /> Planning…</> : "📊 Generate Meal Plan"}
        </button>
      </div>

      {plan && (
        <div className="card fade">
          <div className="flex gap-8 mb-12" style={{ alignItems: "center" }}>
            <span style={{ fontSize: "1.3rem" }}>🥗</span>
            <strong style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem" }}>Your {calories} Cal Meal Plan</strong>
          </div>
          <div className="ai-response">{plan}</div>
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// RECIPE DETAIL
// ═══════════════════════════════════════════════════════════════
function RecipeDetailPage({ recipe, likeRecipe, saveRecipe, addComment, user, setCookingMode, setPage, addTimer, toast }) {
  const [comment, setComment] = useState("");
  const [tip, setTip] = useState("");
  const [tipLoading, setTipLoading] = useState(false);

  const getTip = async () => {
    setTipLoading(true);
    try {
      const text = await callAI(
        `Give me one expert cooking tip for making "${recipe.title}" better. 
         Also suggest one creative variation or substitution. Keep it under 100 words total.`,
        "You are a professional chef sharing practical cooking wisdom."
      );
      setTip(text);
    } catch {
      toast("Could not get tip", "error");
    }
    setTipLoading(false);
  };

  return (
    <div className="fade">
      <button className="btn btn-secondary btn-sm mb-16" onClick={() => setPage("home")}>← Back</button>

      <div className="row gap-24" style={{ alignItems: "flex-start" }}>
        <div className="col">
          {/* Header */}
          <div className="card mb-16" style={{ background: "var(--paper)", textAlign: "center", padding: "32px" }}>
            <div style={{ fontSize: "5rem", marginBottom: 12 }}>{recipe.emoji}</div>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.8rem", marginBottom: 12 }}>{recipe.title}</h2>
            <div className="flex gap-8" style={{ justifyContent: "center", flexWrap: "wrap", marginBottom: 16 }}>
              <span className={`badge ${recipe.type === "veg" ? "badge-green" : "badge-orange"}`}>{recipe.type}</span>
              <span className="badge">⏱ {recipe.time} min</span>
              <span className="badge badge-blue">{recipe.difficulty}</span>
              <span className="badge">🔥 {recipe.calories} cal</span>
            </div>
            <div className="flex gap-8" style={{ justifyContent: "center" }}>
              <button className="btn btn-ghost btn-sm" onClick={() => likeRecipe(recipe.id)}>❤️ {recipe.likes} Likes</button>
              <button className="btn btn-secondary btn-sm" onClick={() => saveRecipe(recipe.id)}>{recipe.saved ? "🔖 Saved" : "📌 Save"}</button>
              <button className="btn btn-primary btn-sm" onClick={() => setCookingMode({ recipe, step: 0 })}>👨‍🍳 Cook Now</button>
            </div>
          </div>

          {/* Ingredients */}
          <div className="card mb-16">
            <h3 style={{ fontFamily: "var(--font-display)", marginBottom: 14 }}>🧺 Ingredients</h3>
            <ul style={{ listStyle: "none" }}>
              {recipe.ingredients.map((ing, i) => (
                <li key={i} style={{ padding: "6px 0", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent)", flexShrink: 0 }} />
                  <span style={{ textTransform: "capitalize" }}>{ing}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Steps */}
          <div className="card mb-16">
            <h3 style={{ fontFamily: "var(--font-display)", marginBottom: 14 }}>📋 Instructions</h3>
            {recipe.steps.map((step, i) => (
              <div key={i} className="step-item">
                <div className="step-num">{i + 1}</div>
                <p style={{ fontSize: "0.9rem", lineHeight: 1.6 }}>{step}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div style={{ width: 300, flexShrink: 0 }}>
          {/* AI Tip */}
          <div className="card mb-16">
            <h3 style={{ fontFamily: "var(--font-display)", marginBottom: 12 }}>✨ Chef's Tip</h3>
            {tip
              ? <div className="ai-response text-sm">{tip}</div>
              : <button className="btn btn-secondary full-width" onClick={getTip} disabled={tipLoading}>
                {tipLoading ? "Getting tip…" : "Get AI Cooking Tip"}
              </button>
            }
          </div>

          {/* Quick timer */}
          <div className="card mb-16">
            <h3 style={{ fontFamily: "var(--font-display)", marginBottom: 12 }}>⏱ Quick Timer</h3>
            <p className="text-muted text-sm mb-8">Set a timer for this recipe ({recipe.time} min)</p>
            <button className="btn btn-primary full-width" onClick={() => { addTimer(recipe.title, recipe.time * 60); toast(`Timer set for ${recipe.time} min`, "success"); }}>
              Start {recipe.time}min Timer
            </button>
          </div>

          {/* Comments */}
          <div className="card">
            <h3 style={{ fontFamily: "var(--font-display)", marginBottom: 12 }}>💬 Comments ({recipe.comments.length})</h3>
            {recipe.comments.map(c => (
              <div key={c.id} className="comment-item">
                <div className="comment-avatar">{c.user?.[0]?.toUpperCase()}</div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: "0.82rem" }}>{c.user}</div>
                  <div style={{ fontSize: "0.85rem", color: "var(--ink2)" }}>{c.text}</div>
                </div>
              </div>
            ))}
            {user && (
              <div className="mt-12 flex gap-8">
                <input className="input" placeholder="Add a comment…" value={comment} onChange={e => setComment(e.target.value)}
                  onKeyDown={e => { if (e.key === "Enter" && comment.trim()) { addComment(recipe.id, comment); setComment(""); } }} />
                <button className="btn btn-primary btn-sm" onClick={() => { if (comment.trim()) { addComment(recipe.id, comment); setComment(""); } }}>Send</button>
              </div>
            )}
            {!user && <p className="text-muted text-sm mt-8">Login to comment</p>}
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// COOKING MODE OVERLAY
// ═══════════════════════════════════════════════════════════════
function CookingModeOverlay({ mode, setCookingMode, addTimer, toast }) {
  const { recipe, step } = mode;
  const [currentStep, setCurrentStep] = useState(step);
  const [listening, setListening] = useState(false);
  const [stepTimerSec, setStepTimerSec] = useState(null);
  const [timerRunning, setTimerRunning] = useState(false);
  const [totalTimerSec, setTotalTimerSec] = useState(120); // default 2 mins
  const stepTimerRef = useRef(null);

  useEffect(() => {
    if (stepTimerSec === 0) {
      toast("⏰ Step timer done!", "success");
      setStepTimerSec(null);
      setTimerRunning(false);
    }
  }, [stepTimerSec, toast]);

  useEffect(() => {
    if (timerRunning && stepTimerSec > 0) {
      stepTimerRef.current = setTimeout(() => setStepTimerSec(p => p - 1), 1000);
    }
    return () => clearTimeout(stepTimerRef.current);
  }, [stepTimerSec, timerRunning]);

  const simulateCommand = (cmdText) => {
    toast(`Simulated: "${cmdText}"`, "default");
    const cmd = cmdText.toLowerCase();
    if (cmd.includes("next step") || cmd.includes("next") || cmd.includes("forward")) {
      setCurrentStep(p => Math.min(recipe.steps.length - 1, p + 1));
    } else if (cmd.includes("previous step") || cmd.includes("back") || cmd.includes("previous") || cmd.includes("prev")) {
      setCurrentStep(p => Math.max(0, p - 1));
    } else {
      const match = cmd.match(/timer for (\d+)\s*(?:minute|min|s?)/) || cmd.match(/(\d+)/);
      if (match) {
        const sec = parseInt(match[1]) * 60;
        setStepTimerSec(sec);
        setTotalTimerSec(sec);
        setTimerRunning(true);
        toast(`Timer set for ${match[1]} minutes`, "success");
      }
    }
  };

  const startVoice = () => {
    if (typeof window.webkitSpeechRecognition === 'undefined' && typeof window.SpeechRecognition === 'undefined') {
      toast("Speech recognition not supported in this browser", "error");
      return;
    }
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const rec = new SpeechRecognition();
    rec.lang = "en-US"; rec.interimResults = false;
    rec.onstart = () => setListening(true);
    rec.onend = () => setListening(false);
    rec.onerror = (err) => {
      console.error("Speech recognition error:", err.error);
      toast(`Voice error: ${err.error}. Try using the simulator chips instead!`, "warning");
      setListening(false);
    };
    rec.onresult = (e) => {
      const cmd = e.results[0][0].transcript.toLowerCase();
      toast(`Voice command: "${cmd}"`, "default");
      if (cmd.includes("next step") || cmd.includes("next") || cmd.includes("forward")) {
        setCurrentStep(p => Math.min(recipe.steps.length - 1, p + 1));
      } else if (cmd.includes("previous step") || cmd.includes("back") || cmd.includes("previous") || cmd.includes("prev")) {
        setCurrentStep(p => Math.max(0, p - 1));
      } else {
        const match = cmd.match(/timer for (\d+)\s*(?:minute|min|s?)/) || cmd.match(/(\d+)\s*(?:minute|min)/);
        if (match) {
          const sec = parseInt(match[1]) * 60;
          setStepTimerSec(sec);
          setTotalTimerSec(sec);
          setTimerRunning(true);
          toast(`Timer set for ${match[1]} minutes`, "success");
        }
      }
    };
    rec.start();
  };

  // Smart ingredient extraction
  const currentStepText = recipe.steps[currentStep].toLowerCase();
  const stepIngredients = recipe.ingredients.filter(ing => {
    const ingLower = ing.toLowerCase();
    if (currentStepText.includes(ingLower)) return true;
    const words = ingLower.split(/\s+/).filter(w => w.length > 2);
    return words.some(word => currentStepText.includes(word));
  });

  const progressPct = ((currentStep + 1) / recipe.steps.length) * 100;
  const timerProgressPct = stepTimerSec !== null ? ((totalTimerSec - stepTimerSec) / totalTimerSec) * 100 : 0;

  return (
    <div className="cooking-mode-container">
      {/* Header */}
      <div className="flex" style={{ justifyContent: "space-between", alignItems: "center", width: "100%", maxWidth: "800px", margin: "0 auto 20px" }}>
        <div>
          <h2 style={{ fontSize: "1.5rem" }}>{recipe.emoji} {recipe.title}</h2>
          <p className="text-muted text-sm">Distraction-Free Cooking Mode</p>
        </div>
        <button className="btn btn-secondary btn-icon" onClick={() => setCookingMode(null)} title="Exit cooking mode">✕ Exit</button>
      </div>

      {/* Progress */}
      <div style={{ width: "100%", maxWidth: "800px", margin: "0 auto 30px" }}>
        <div className="progress-bar mb-8">
          <div className="progress-fill" style={{ width: `${progressPct}%` }} />
        </div>
        <div className="flex" style={{ justifyContent: "space-between", fontSize: "0.85rem", color: "var(--muted)" }}>
          <span>Step {currentStep + 1} of {recipe.steps.length}</span>
          <span>{Math.round(progressPct)}% Completed</span>
        </div>
      </div>

      {/* Main Step Display */}
      <div className="flex col" style={{ width: "100%", maxWidth: "800px", margin: "0 auto", flex: 1, justifyContent: "center", alignItems: "center" }}>
        <div className="cooking-step-giant fade" key={currentStep}>
          {recipe.steps[currentStep]}
        </div>

        {/* Step-Level Ingredients */}
        {stepIngredients.length > 0 && (
          <div className="card mb-24 fade" style={{ width: "100%", maxWidth: "500px", background: "var(--warm)", border: "1px solid var(--border)" }}>
            <h4 className="mb-12 text-sm text-accent" style={{ textTransform: "uppercase", letterSpacing: "0.05em" }}>Ingredients for this step:</h4>
            <div className="flex wrap gap-8">
              {stepIngredients.map((ing, i) => (
                <span key={i} className="badge badge-green" style={{ fontSize: "0.85rem", padding: "6px 14px", textTransform: "capitalize" }}>
                  🍳 {ing}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer Controls & Timers */}
      <div style={{ width: "100%", maxWidth: "800px", margin: "auto auto 0", borderTop: "1px solid var(--border)", paddingTop: "30px" }}>
        <div className="row gap-24" style={{ alignItems: "center", justifyContent: "space-between" }}>

          {/* Action Buttons */}
          <div className="flex gap-12">
            <button className="btn btn-secondary" onClick={() => setCurrentStep(p => Math.max(0, p - 1))} disabled={currentStep === 0}>
              ← Previous
            </button>
            <button className="btn btn-primary" onClick={() => setCurrentStep(p => Math.min(recipe.steps.length - 1, p + 1))} disabled={currentStep === recipe.steps.length - 1}>
              Next Step →
            </button>
          </div>

          {/* Voice Indicator & Simulator */}
          <div className="flex col gap-8" style={{ alignItems: "center" }}>
            <div className={`voice-indicator ${listening ? "listening" : ""}`} onClick={startVoice}>
              {listening && <div className="voice-ripple" />}
              🎙️ {listening ? (
                <div className="voice-wave-bars">
                  <span className="bar"></span>
                  <span className="bar"></span>
                  <span className="bar"></span>
                  <span className="bar"></span>
                </div>
              ) : "Voice Control"}
            </div>
            {/* Quick simulation buttons */}
            <div className="flex gap-4" style={{ fontSize: "0.72rem", color: "var(--muted)", flexWrap: "wrap", justifyContent: "center" }}>
              <span style={{ opacity: 0.8 }}>Simulate:</span>
              <span className="chip chip-sm" style={{ padding: "2px 6px", borderRadius: 10, background: "var(--warm)", cursor: "pointer", border: "1px solid var(--border)", display: "inline-flex", fontSize: "0.72rem" }} onClick={() => simulateCommand("next step")}>🗣️ Next</span>
              <span className="chip chip-sm" style={{ padding: "2px 6px", borderRadius: 10, background: "var(--warm)", cursor: "pointer", border: "1px solid var(--border)", display: "inline-flex", fontSize: "0.72rem" }} onClick={() => simulateCommand("previous step")}>🗣️ Back</span>
              <span className="chip chip-sm" style={{ padding: "2px 6px", borderRadius: 10, background: "var(--warm)", cursor: "pointer", border: "1px solid var(--border)", display: "inline-flex", fontSize: "0.72rem" }} onClick={() => simulateCommand("timer for 2 minutes")}>🗣️ 2m</span>
            </div>
          </div>

          {/* Cooking Timer */}
          <div className="flex gap-16" style={{ alignItems: "center" }}>
            {stepTimerSec !== null ? (
              <div className="flex gap-12" style={{ alignItems: "center" }}>
                <div className="timer-ring" style={{ width: "70px", height: "70px", background: `conic-gradient(var(--accent) ${timerProgressPct * 3.6}deg, var(--border) ${timerProgressPct * 3.6}deg)` }}>
                  <div className="timer-ring-inner" style={{ width: "54px", height: "54px" }}>
                    <span className="timer-time" style={{ fontSize: "0.85rem" }}>{formatTime(stepTimerSec)}</span>
                  </div>
                </div>
                <div className="flex flex-center gap-8">
                  <button className="btn btn-secondary btn-sm" onClick={() => setTimerRunning(!timerRunning)}>
                    {timerRunning ? "⏸" : "▶"}
                  </button>
                  <button className="btn btn-secondary btn-sm" onClick={() => { setStepTimerSec(null); setTimerRunning(false); }}>
                    ✕
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex gap-8">
                <button className="btn btn-secondary btn-sm" onClick={() => { setStepTimerSec(120); setTotalTimerSec(120); setTimerRunning(true); }}>⏱ 2m Timer</button>
                <button className="btn btn-secondary btn-sm" onClick={() => { setStepTimerSec(300); setTotalTimerSec(300); setTimerRunning(true); }}>⏱ 5m Timer</button>
              </div>
            )}
          </div>

        </div>

        {currentStep === recipe.steps.length - 1 && (
          <div className="card mt-24 text-center fade" style={{ background: "rgba(16, 185, 129, 0.1)", border: "1px solid var(--accent)", color: "var(--accent)" }}>
            🎉 <strong>Recipe Complete!</strong> You're ready to plate and enjoy your {recipe.title}!
          </div>
        )}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// CREATE RECIPE
// ═══════════════════════════════════════════════════════════════
function CreateRecipePage({ user, addRecipe, toast, setAuthModal }) {
  const [form, setForm] = useState({ title: "", type: "veg", time: 30, difficulty: "easy", calories: 400, ingredients: "", steps: "" });
  const [aiEnhance, setAiEnhance] = useState("");
  const [loading, setLoading] = useState(false);

  if (!user) return (
    <div className="text-center" style={{ padding: "60px 20px" }}>
      <div style={{ fontSize: "4rem", marginBottom: 16 }}>🔒</div>
      <h2 style={{ fontFamily: "var(--font-display)", marginBottom: 8 }}>Login Required</h2>
      <p className="text-muted mb-16">You need to be logged in to create recipes.</p>
      <button className="btn btn-primary" onClick={() => setAuthModal(true)}>Login / Register</button>
    </div>
  );

  const handleSubmit = () => {
    if (!form.title || !form.ingredients || !form.steps) { toast("Fill all required fields", "warning"); return; }
    const recipe = {
      ...form,
      ingredients: form.ingredients.split("\n").map(s => s.trim()).filter(Boolean),
      steps: form.steps.split("\n").map(s => s.trim()).filter(Boolean),
      author: user.name,
    };
    addRecipe(recipe);
  };

  const enhanceWithAI = async () => {
    if (!form.title) { toast("Enter a recipe title first", "warning"); return; }
    setLoading(true);
    try {
      const text = await callAI(
        `I'm creating a recipe called "${form.title}" (${form.type}, ${form.time} min, ${form.difficulty}).
         Suggest: 1) Better recipe title if needed, 2) Missing key ingredients (I have: ${form.ingredients}), 
         3) Pro cooking tip, 4) Best way to present this dish. Keep it concise.`,
        "You are a culinary expert helping home cooks elevate their recipes."
      );
      setAiEnhance(text);
    } catch {
      toast("AI enhancement unavailable", "error");
    }
    setLoading(false);
  };

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  return (
    <div className="fade">
      <h2 className="section-title">Create Recipe</h2>
      <p className="section-subtitle">Share your culinary creation with the community.</p>

      <div className="row gap-16" style={{ alignItems: "flex-start" }}>
        <div className="card col">
          <div className="input-group mb-16">
            <label className="label">Recipe Title *</label>
            <input className="input" placeholder="e.g. Spicy Thai Basil Chicken" value={form.title} onChange={e => set("title", e.target.value)} />
          </div>
          <div className="row gap-16 mb-16">
            <div className="input-group col">
              <label className="label">Type</label>
              <select className="input" value={form.type} onChange={e => set("type", e.target.value)}>
                <option value="veg">Vegetarian</option>
                <option value="non-veg">Non-Vegetarian</option>
              </select>
            </div>
            <div className="input-group col">
              <label className="label">Cook Time (min)</label>
              <input type="number" className="input" value={form.time} onChange={e => set("time", +e.target.value)} />
            </div>
            <div className="input-group col">
              <label className="label">Difficulty</label>
              <select className="input" value={form.difficulty} onChange={e => set("difficulty", e.target.value)}>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>
            <div className="input-group col">
              <label className="label">Calories</label>
              <input type="number" className="input" value={form.calories} onChange={e => set("calories", +e.target.value)} />
            </div>
          </div>
          <div className="input-group mb-16">
            <label className="label">Ingredients * (one per line)</label>
            <textarea className="input textarea" placeholder={"chicken breast\ngarlic cloves\nsoy sauce\nginger\nbasil leaves"} value={form.ingredients} onChange={e => set("ingredients", e.target.value)} />
          </div>
          <div className="input-group mb-16">
            <label className="label">Steps * (one per line)</label>
            <textarea className="input textarea" style={{ minHeight: 120 }} placeholder={"Marinate chicken in soy sauce for 30 min.\nHeat oil in wok over high heat.\nCook chicken until golden.\n..."} value={form.steps} onChange={e => set("steps", e.target.value)} />
          </div>
          <div className="flex gap-8">
            <button className="btn btn-primary" onClick={handleSubmit}>🚀 Publish Recipe</button>
            <button className="btn btn-secondary" onClick={enhanceWithAI} disabled={loading}>{loading ? "Enhancing…" : "✨ AI Enhance"}</button>
          </div>
        </div>

        {aiEnhance && (
          <div className="card fade" style={{ width: 280, flexShrink: 0 }}>
            <h3 style={{ fontFamily: "var(--font-display)", marginBottom: 12 }}>✨ AI Suggestions</h3>
            <div className="ai-response text-sm">{aiEnhance}</div>
          </div>
        )}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// PROFILE PAGE
// ═══════════════════════════════════════════════════════════════
function ProfilePage({ user, recipes, logout, setSelectedRecipe, setPage }) {
  const saved = recipes.filter(r => r.saved);
  const liked = [...recipes].sort((a, b) => b.likes - a.likes).slice(0, 3);

  return (
    <div className="fade">
      <div className="card mb-24 text-center" style={{ padding: "40px" }}>
        <div style={{ width: 80, height: 80, borderRadius: "50%", background: "var(--accent)", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2rem", fontWeight: 700, margin: "0 auto 16px", fontFamily: "var(--font-display)" }}>
          {user.name[0].toUpperCase()}
        </div>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.6rem" }}>{user.name}</h2>
        <p className="text-muted">{user.email}</p>
        <div className="flex gap-24" style={{ justifyContent: "center", marginTop: 20 }}>
          <div className="text-center"><div style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem", fontWeight: 700 }}>{saved.length}</div><div className="text-muted text-sm">Saved</div></div>
          <div className="text-center"><div style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem", fontWeight: 700 }}>{recipes.length}</div><div className="text-muted text-sm">Recipes</div></div>
        </div>
        <button className="btn btn-secondary btn-sm mt-16" onClick={logout}>Logout</button>
      </div>

      <div className="row gap-16">
        <div className="col">
          <h3 style={{ fontFamily: "var(--font-display)", marginBottom: 16 }}>🔖 Saved Recipes</h3>
          {saved.length === 0
            ? <p className="text-muted">No saved recipes yet.</p>
            : <div className="recipe-grid">
              {saved.map(r => <RecipeCard key={r.id} recipe={r} onClick={() => { setSelectedRecipe(r); setPage("recipe"); }} onLike={() => { }} onSave={() => { }} />)}
            </div>
          }
        </div>
        <div style={{ width: 260, flexShrink: 0 }}>
          <h3 style={{ fontFamily: "var(--font-display)", marginBottom: 16 }}>📈 Top Recipes</h3>
          <div className="card">
            {liked.map((r, i) => (
              <div key={r.id} className="trend-item" onClick={() => { setSelectedRecipe(r); setPage("recipe"); }}>
                <span className="trend-rank">{i + 1}</span>
                <span>{r.emoji}</span>
                <div>
                  <div style={{ fontWeight: 600, fontSize: "0.82rem" }}>{r.title}</div>
                  <div className="text-muted text-sm">❤️ {r.likes}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// AUTH MODAL
// ═══════════════════════════════════════════════════════════════
function AuthModal({ onClose, onLogin, toast }) {
  const [tab, setTab] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!form.email || !form.password) { toast("Fill all fields", "warning"); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 600)); // simulate API call

    if (tab === "login") {
      const found = SAMPLE_USERS_DB.find(u => u.email === form.email && u.password === form.password);
      if (found) {
        const token = simpleHash(found.email + Date.now());
        localStorage.setItem("token", token);
        onLogin({ id: found.id, name: found.name, email: found.email, token });
      } else {
        toast("Invalid credentials. Try: maria@example.com / password123", "error");
      }
    } else {
      if (!form.name) { toast("Enter your name", "warning"); setLoading(false); return; }
      const newUser = { id: Date.now(), name: form.name, email: form.email, savedRecipes: [], token: simpleHash(form.email) };
      SAMPLE_USERS_DB.push({ ...newUser, password: form.password });
      onLogin(newUser);
      toast("Account created!", "success");
    }
    setLoading(false);
  };

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" style={{ maxWidth: 420 }} onClick={e => e.stopPropagation()}>
        <div className="auth-logo">🍴 <span>Smart</span>Cook</div>
        <p className="text-muted text-sm text-center mb-16">{tab === "login" ? "Welcome back, chef!" : "Join the cooking community"}</p>

        <div className="tab-row">
          <button className={`tab-btn ${tab === "login" ? "active" : ""}`} onClick={() => setTab("login")}>Login</button>
          <button className={`tab-btn ${tab === "register" ? "active" : ""}`} onClick={() => setTab("register")}>Register</button>
        </div>

        {tab === "register" && (
          <div className="input-group mb-12">
            <label className="label">Full Name</label>
            <input className="input" placeholder="Your name" value={form.name} onChange={e => set("name", e.target.value)} />
          </div>
        )}
        <div className="input-group mb-12">
          <label className="label">Email</label>
          <input className="input" type="email" placeholder="chef@kitchen.com" value={form.email} onChange={e => set("email", e.target.value)} />
        </div>
        <div className="input-group mb-20">
          <label className="label">Password</label>
          <input className="input" type="password" placeholder="••••••••" value={form.password} onChange={e => set("password", e.target.value)}
            onKeyDown={e => e.key === "Enter" && handleSubmit()} />
        </div>

        <button className="btn btn-primary full-width" onClick={handleSubmit} disabled={loading}>
          {loading ? <><span className="spinner" style={{ width: 16, height: 16, borderWidth: 2 }} /> {tab === "login" ? "Logging in…" : "Creating account…"}</> : tab === "login" ? "🔐 Login" : "🚀 Create Account"}
        </button>

        {tab === "login" && (
          <p className="text-muted text-sm text-center mt-12">Demo: <code style={{ background: "var(--paper)", padding: "2px 6px", borderRadius: 4 }}>maria@example.com</code> / <code style={{ background: "var(--paper)", padding: "2px 6px", borderRadius: 4 }}>password123</code></p>
        )}
      </div>
    </div>
  );
}
