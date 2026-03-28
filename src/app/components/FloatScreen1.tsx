import React, { useState } from "react";
import { ChevronRight, AlertTriangle } from "lucide-react";
import { useNavigate } from "react-router";
import { C, INTER, GROTESK, PhoneFrame, StatusBar, BottomNav } from "./float-shared";

// ─── Arc Math ────────────────────────────────────────────────────────────────

const toRad = (deg: number) => (deg * Math.PI) / 180;

const polarToCartesian = (cx: number, cy: number, r: number, angleDeg: number) => ({
  x: cx + r * Math.cos(toRad(angleDeg)),
  y: cy + r * Math.sin(toRad(angleDeg)),
});

const arcPath = (cx: number, cy: number, r: number, startDeg: number, endDeg: number): string => {
  const s = polarToCartesian(cx, cy, r, startDeg);
  const e = polarToCartesian(cx, cy, r, endDeg);
  const large = endDeg - startDeg > 180 ? 1 : 0;
  return `M ${s.x.toFixed(3)} ${s.y.toFixed(3)} A ${r} ${r} 0 ${large} 1 ${e.x.toFixed(3)} ${e.y.toFixed(3)}`;
};

const ARC = { CX: 149, CY: 175, R: 118, START: 200, SPAN: 140, STROKE: 13 } as const;

// ─── Header ──────────────────────────────────────────────────────────────────

function HeaderBar() {
  return (
    <div
      style={{
        height: 56,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        paddingInline: 26,
        flexShrink: 0,
        borderBottom: `1px solid ${C.divider}`,
        position: "relative",
        zIndex: 2,
      }}
    >
      <span
        style={{
          fontFamily: INTER,
          fontWeight: 700,
          fontSize: 20,
          letterSpacing: 5,
          color: C.textPrimary,
          lineHeight: 1,
        }}
      >
        FLOAT
      </span>
      <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
        <span style={{ fontFamily: INTER, fontWeight: 500, fontSize: 13, color: C.textMuted }}>
          Day 180
        </span>
        <span style={{ fontSize: 15, lineHeight: 1 }}>🛸</span>
      </div>
    </div>
  );
}

// ─── Fatigue Ring ─────────────────────────────────────────────────────────────

function FatigueRingCard({ value = 73 }: { value?: number }) {
  const progressEnd = ARC.START + (value / 100) * ARC.SPAN;
  const bgArc = arcPath(ARC.CX, ARC.CY, ARC.R, ARC.START, ARC.START + ARC.SPAN);
  const fillArc = arcPath(ARC.CX, ARC.CY, ARC.R, ARC.START, progressEnd);
  const tip = polarToCartesian(ARC.CX, ARC.CY, ARC.R, progressEnd);
  const svgW = 298, svgH = 200;

  return (
    <div
      style={{
        backgroundColor: C.surface1,
        borderRadius: 16,
        padding: "20px 0 16px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        flexShrink: 0,
      }}
    >
      <span
        style={{
          fontFamily: INTER,
          fontWeight: 500,
          fontSize: 10,
          letterSpacing: 2.5,
          color: C.textMuted,
          textTransform: "uppercase",
          marginBottom: 6,
        }}
      >
        Fatigue Index
      </span>

      <svg viewBox={`0 0 ${svgW} ${svgH}`} width={svgW} height={svgH} overflow="visible">
        <defs>
          <linearGradient id="s1_progressGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>
          <filter id="s1_arcGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <filter id="s1_dotGlow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <radialGradient id="s1_numGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse cx={ARC.CX} cy={ARC.CY - 20} rx="55" ry="45" fill="url(#s1_numGlow)" />

        <path d={bgArc} fill="none" stroke={C.arcTrack} strokeWidth={ARC.STROKE} strokeLinecap="round" />
        <path d={fillArc} fill="none" stroke="url(#s1_progressGrad)" strokeWidth={ARC.STROKE} strokeLinecap="round" filter="url(#s1_arcGlow)" />
        <circle cx={tip.x} cy={tip.y} r={5} fill="#93C5FD" filter="url(#s1_dotGlow)" />

        {[ARC.START, ARC.START + ARC.SPAN].map((deg, i) => {
          const outer = polarToCartesian(ARC.CX, ARC.CY, ARC.R + 10, deg);
          const inner = polarToCartesian(ARC.CX, ARC.CY, ARC.R - 10, deg);
          return <line key={i} x1={outer.x} y1={outer.y} x2={inner.x} y2={inner.y} stroke={C.textMuted} strokeWidth="1.5" strokeOpacity="0.4" />;
        })}

        {(() => {
          const p0 = polarToCartesian(ARC.CX, ARC.CY, ARC.R + 22, ARC.START);
          const p100 = polarToCartesian(ARC.CX, ARC.CY, ARC.R + 22, ARC.START + ARC.SPAN);
          return (
            <>
              <text x={p0.x - 2} y={p0.y + 4} textAnchor="middle" fill={C.textMuted} fontFamily={INTER} fontSize="10" fontWeight="500" opacity="0.7">0</text>
              <text x={p100.x + 2} y={p100.y + 4} textAnchor="middle" fill={C.textMuted} fontFamily={INTER} fontSize="10" fontWeight="500" opacity="0.7">100</text>
            </>
          );
        })()}

        <text x={ARC.CX} y={ARC.CY - 18} textAnchor="middle" fill={C.textPrimary} fontFamily={GROTESK} fontSize="58" fontWeight="700" letterSpacing="-1">
          {value}
        </text>
        <text x={ARC.CX} y={ARC.CY + 8} textAnchor="middle" fill={C.textMuted} fontFamily={INTER} fontSize="13" fontWeight="500" letterSpacing="0.8">
          Moderate
        </text>
      </svg>
    </div>
  );
}

// ─── Alert Card ───────────────────────────────────────────────────────────────

function AlertCard() {
  const navigate = useNavigate();
  return (
    <div
      onClick={() => navigate("/fatigue")}
      style={{
        backgroundColor: C.surface2,
        borderRadius: 12,
        border: `1px solid ${C.amber}`,
        height: 52,
        display: "flex",
        alignItems: "center",
        paddingInline: 16,
        gap: 11,
        cursor: "pointer",
        flexShrink: 0,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute", left: 0, top: 0, bottom: 0, width: 60,
          background: "linear-gradient(90deg, rgba(245,158,11,0.08) 0%, transparent 100%)",
          pointerEvents: "none",
        }}
      />
      <AlertTriangle size={17} style={{ color: C.amber, flexShrink: 0 }} strokeWidth={2.2} />
      <span style={{ fontFamily: INTER, fontWeight: 500, fontSize: 14, color: C.textPrimary, flex: 1, lineHeight: 1 }}>
        Peak fatigue in <span style={{ color: C.amber }}>1.5 hrs</span>
      </span>
      <ChevronRight size={17} style={{ color: C.textMuted, flexShrink: 0 }} />
    </div>
  );
}

// ─── Stat Cards ───────────────────────────────────────────────────────────────

function SleepScoreCard({ score = 71 }: { score?: number }) {
  return (
    <div style={{ flex: 1, backgroundColor: C.surface2, borderRadius: 12, padding: "13px 14px 12px", height: 80, display: "flex", flexDirection: "column", justifyContent: "space-between", overflow: "hidden" }}>
      <span style={{ fontFamily: INTER, fontWeight: 500, fontSize: 10, letterSpacing: 2, color: C.textMuted, textTransform: "uppercase", lineHeight: 1 }}>Sleep Score</span>
      <span style={{ fontFamily: GROTESK, fontWeight: 700, fontSize: 33, color: C.textPrimary, lineHeight: 1 }}>{score}</span>
      <div style={{ height: 4, borderRadius: 2, backgroundColor: "rgba(255,255,255,0.07)", overflow: "hidden" }}>
        <div style={{ width: `${score}%`, height: "100%", backgroundColor: C.amber, borderRadius: 2, boxShadow: `0 0 6px ${C.amber}88` }} />
      </div>
    </div>
  );
}

function CircadianCard() {
  return (
    <div style={{ flex: 1, backgroundColor: C.surface2, borderRadius: 12, padding: "13px 14px 12px", height: 80, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      <span style={{ fontFamily: INTER, fontWeight: 500, fontSize: 10, letterSpacing: 2, color: C.textMuted, textTransform: "uppercase", lineHeight: 1 }}>Circadian</span>
      <span style={{ fontFamily: GROTESK, fontWeight: 700, fontSize: 22, color: C.amber, lineHeight: 1 }}>−2.3 hrs</span>
      <span style={{ fontFamily: INTER, fontWeight: 400, fontSize: 11, color: C.textMuted, lineHeight: 1 }}>phase shifted</span>
    </div>
  );
}

// ─── Screen 1 ────────────────────────────────────────────────────────────────

export function FloatScreen1() {
  return (
    <PhoneFrame>
      <StatusBar />
      <HeaderBar />

      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          padding: "18px 26px 0",
          gap: 12,
          overflowY: "auto",
          position: "relative",
          zIndex: 1,
        }}
      >
        <FatigueRingCard value={73} />
        <AlertCard />

        <div style={{ display: "flex", gap: 20 }}>
          <SleepScoreCard score={71} />
          <CircadianCard />
        </div>

        {/* MET divider */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, paddingTop: 10, paddingBottom: 4 }}>
          <div style={{ flex: 1, height: 1, background: "linear-gradient(90deg, transparent, rgba(100,116,139,0.2), transparent)" }} />
          <span style={{ fontFamily: INTER, fontSize: 10, fontWeight: 500, color: C.textMuted, letterSpacing: 2, textTransform: "uppercase", opacity: 0.6 }}>
            MET 09:41:22
          </span>
          <div style={{ flex: 1, height: 1, background: "linear-gradient(90deg, transparent, rgba(100,116,139,0.2), transparent)" }} />
        </div>

        {/* Mission timeline */}
        <div style={{ backgroundColor: C.surface1, borderRadius: 12, padding: "14px 16px", display: "flex", flexDirection: "column", gap: 10 }}>
          <span style={{ fontFamily: INTER, fontSize: 10, fontWeight: 500, letterSpacing: 2, color: C.textMuted, textTransform: "uppercase" }}>
            Upcoming
          </span>
          {[
            { time: "10:15", label: "EVA Prep", tag: "High Load", tagColor: C.blue },
            { time: "11:30", label: "Light Therapy", tag: "Recommended", tagColor: C.amber },
            { time: "14:00", label: "Rest Window", tag: "Optimal", tagColor: "#22C55E" },
          ].map((item, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ fontFamily: GROTESK, fontSize: 12, fontWeight: 600, color: C.textMuted, minWidth: 38, lineHeight: 1 }}>
                {item.time}
              </span>
              <div style={{ width: 1, height: 28, backgroundColor: "rgba(100,116,139,0.2)" }} />
              <span style={{ fontFamily: INTER, fontSize: 13, fontWeight: 500, color: C.textPrimary, flex: 1, lineHeight: 1 }}>
                {item.label}
              </span>
              <span style={{ fontFamily: INTER, fontSize: 10, fontWeight: 600, color: item.tagColor, backgroundColor: `${item.tagColor}18`, borderRadius: 5, padding: "3px 7px", letterSpacing: 0.3, lineHeight: 1.4 }}>
                {item.tag}
              </span>
            </div>
          ))}
        </div>
      </div>

      <BottomNav />
    </PhoneFrame>
  );
}