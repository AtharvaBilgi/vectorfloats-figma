import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router";
import { INTER, GROTESK } from "./float-shared";

// ─── Design tokens — warm dark, amber only ────────────────────────────────────
// These intentionally deviate from the cold-blue C tokens to create
// the warm wind-down atmosphere unique to Screen 5.
const BG            = "#0D0A06";
const AMBER         = "#F59E0B";
const GREEN         = "#10B981";        // exact match with C.green
const MUTED         = "rgba(170,150,110,0.50)";
const MUTED_BRIGHT  = "rgba(210,190,150,0.72)";
const SURFACE_60    = "rgba(22,17,8,0.75)";
const TEXT_PRIMARY  = "#F1F5F9";        // exact match with C.textPrimary

// ─── Breathing phases — 4-4-6 box pattern ────────────────────────────────────
const PHASES = [
  { label: "Inhale",  secs: 4  },
  { label: "Hold",    secs: 4  },
  { label: "Exhale",  secs: 6  },
] as const;
type PhaseIdx = 0 | 1 | 2;
const CYCLE_TOTAL = PHASES.reduce((s, p) => s + p.secs, 0); // 14s
const TOTAL_CYCLES = 3;

// ─── Circle size targets per phase ───────────────────────────────────────────
// Each circle has its own target size, making them animate independently.
// Outer ring breathes the most, inner stays stable for readable text.
const CIRCLE_SIZES: Record<"inhale" | "hold" | "exhale", { outer: number; middle: number; innerGlow: number }> = {
  inhale:  { outer: 288,  middle: 242,  innerGlow: 48 },
  hold:    { outer: 288,  middle: 242,  innerGlow: 48 },
  exhale:  { outer: 210,  middle: 174,  innerGlow: 14 },
};
const INNER_SIZE = 156; // fixed — text inside must not scale

const phaseKey = (idx: PhaseIdx) =>
  idx === 0 ? "inhale" : idx === 1 ? "hold" : "exhale";

// ─── Status strip data ────────────────────────────────────────────────────────
const STATUS_ROWS = [
  { icon: "🟡", label: "Amber light mode", value: "ON",        valueColor: AMBER        },
  { icon: "📵", label: "Notifications",    value: "Silenced",  valueColor: GREEN        },
  { icon: "🌙", label: "Sleep window",     value: "in 47 min", valueColor: TEXT_PRIMARY },
] as const;

// ─── Easing per phase ─────────────────────────────────────────────────────────
// Inhale: ease-out (starts quick, settles) | Hold: instant | Exhale: ease-in-out
const EASING: Record<"inhale" | "hold" | "exhale", string> = {
  inhale: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
  hold:   "ease",
  exhale: "cubic-bezier(0.55, 0.06, 0.68, 0.19)",
};

// ─── Screen 5 ─────────────────────────────────────────────────────────────────
export function FloatScreen5() {
  const navigate = useNavigate();

  const [phaseIdx, setPhaseIdx]       = useState<PhaseIdx>(2);   // start at exhale (smallest)
  const [phaseProgress, setProgress]  = useState(1);
  const [cycle, setCycle]             = useState(0);

  const rafRef = useRef<number | null>(null);

  // ── Breathing engine ──────────────────────────────────────────────────────
  useEffect(() => {
    let localPhase: PhaseIdx = 0;
    let localStart  = performance.now();
    let localCycle  = 0;

    const tick = (now: number) => {
      const elapsed  = (now - localStart) / 1000;
      const dur      = PHASES[localPhase].secs;
      const progress = Math.min(elapsed / dur, 1);

      setPhaseIdx(localPhase);
      setProgress(progress);

      if (progress >= 1) {
        const next = ((localPhase + 1) % PHASES.length) as PhaseIdx;
        if (next === 0) {
          localCycle = Math.min(localCycle + 1, TOTAL_CYCLES - 1);
          setCycle(localCycle);
        }
        localPhase = next;
        localStart = now;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, []);

  // ── Derived values ─────────────────────────────────────────────────────────
  const key        = phaseKey(phaseIdx);
  const sizes      = CIRCLE_SIZES[key];
  const easing     = EASING[key];
  const phaseDur   = PHASES[phaseIdx].secs;
  const transition = `width ${phaseDur}s ${easing}, height ${phaseDur}s ${easing}, box-shadow ${phaseDur}s ${easing}, background-color ${phaseDur}s ${easing}`;

  const countdown  = Math.ceil(phaseDur * (1 - phaseProgress));

  // Progress bar
  const phaseOffset         = PHASES.slice(0, phaseIdx).reduce((s, p) => s + p.secs, 0);
  const cycleInternal       = (phaseOffset + phaseDur * phaseProgress) / CYCLE_TOTAL;
  const barFill             = cycle / TOTAL_CYCLES + (1 / TOTAL_CYCLES) * cycleInternal;

  // Glow intensities — pulse on inhale, dim on exhale
  const outerGlow  = key === "exhale" ? "0 0 50px 10px rgba(245,158,11,0.04)" : "0 0 80px 30px rgba(245,158,11,0.10)";
  const middleGlow = key === "exhale" ? "0 0 28px 6px rgba(245,158,11,0.05)"  : "0 0 40px 14px rgba(245,158,11,0.12)";
  const innerGlow  = `0 0 ${sizes.innerGlow}px ${sizes.innerGlow / 3}px rgba(245,158,11,0.18), inset 0 0 20px rgba(245,158,11,0.08)`;

  return (
    <div
      style={{
        width: 402,
        height: 874,
        backgroundColor: BG,
        borderRadius: 44,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        boxShadow:
          "0 0 0 1px #2A1F0A, 0 0 0 2px #140E04, 0 50px 100px rgba(0,0,0,0.92), 0 20px 40px rgba(245,158,11,0.06)",
        fontFamily: INTER,
        flexShrink: 0,
      }}
    >
      {/* ── Ambient warm bloom — background radial ── */}
      <div
        style={{
          position: "absolute",
          top: "18%",
          left: "50%",
          transform: "translateX(-50%)",
          width: 520,
          height: 520,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(245,158,11,0.05) 0%, rgba(245,158,11,0.015) 45%, transparent 68%)",
          pointerEvents: "none",
          zIndex: 0,
          transition: `opacity ${phaseDur}s ease`,
          opacity: key === "exhale" ? 0.6 : 1,
        }}
      />

      {/* ── Status bar ── */}
      <div
        style={{
          height: 44,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          paddingBottom: 4,
          flexShrink: 0,
          zIndex: 10,
        }}
      >
        <span style={{ fontFamily: INTER, fontSize: 12, fontWeight: 600, color: MUTED, letterSpacing: 0.5 }}>
          22:14
        </span>
      </div>

      {/* ── Header with back arrow ── */}
      <div
        style={{
          height: 52,
          display: "flex",
          alignItems: "center",
          paddingInline: 20,
          flexShrink: 0,
          borderBottom: `1px solid rgba(245,158,11,0.08)`,
          position: "relative",
          zIndex: 20,
        }}
      >
        {/* Back arrow */}
        <button
          onClick={() => navigate("/sleep")}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: "6px 6px 6px 0",
            outline: "none",
            display: "flex",
            alignItems: "center",
          }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={MUTED_BRIGHT} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 5l-7 7 7 7" />
          </svg>
        </button>

        {/* Centered title */}
        <span
          style={{
            position: "absolute",
            left: "50%",
            transform: "translateX(-50%)",
            fontFamily: INTER,
            fontWeight: 600,
            fontSize: 16,
            color: MUTED_BRIGHT,
            letterSpacing: 0.3,
            lineHeight: 1,
            whiteSpace: "nowrap",
          }}
        >
          Wind-Down Mode
        </span>

        {/* Right spacer */}
        <div style={{ marginLeft: "auto", width: 28 }} />
      </div>

      {/* ── Breathing circle hero ── */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 10,
          position: "relative",
          paddingBottom: 10,
          paddingTop: 6,
        }}
      >
        {/* Container sized to max outer size, centres everything */}
        <div
          style={{
            position: "relative",
            width: 300,
            height: 300,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* ── Phase arc ring — rendered first so circles sit on top ── */}
          <ArcProgress phaseIdx={phaseIdx} phaseProgress={phaseProgress} phaseDur={phaseDur} />

          {/* ── Outer halo ring (breathes the most) ── */}
          <div
            style={{
              position: "absolute",
              width: sizes.outer,
              height: sizes.outer,
              borderRadius: "50%",
              backgroundColor: key === "exhale"
                ? "rgba(245,158,11,0.035)"
                : "rgba(245,158,11,0.065)",
              boxShadow: outerGlow,
              transition,
            }}
          />

          {/* ── Middle ring ── */}
          <div
            style={{
              position: "absolute",
              width: sizes.middle,
              height: sizes.middle,
              borderRadius: "50%",
              backgroundColor: key === "exhale"
                ? "rgba(245,158,11,0.08)"
                : "rgba(245,158,11,0.13)",
              border: `1px solid rgba(245,158,11,${key === "exhale" ? 0.10 : 0.18})`,
              boxShadow: middleGlow,
              transition,
            }}
          />

          {/* ── Inner circle — fixed size, text lives here ── */}
          <div
            style={{
              position: "absolute",
              width: INNER_SIZE,
              height: INNER_SIZE,
              borderRadius: "50%",
              backgroundColor: "rgba(245,158,11,0.18)",
              border: `1.5px solid rgba(245,158,11,${key === "exhale" ? 0.22 : 0.32})`,
              boxShadow: innerGlow,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 5,
              transition: `border-color ${phaseDur}s ${easing}, box-shadow ${phaseDur}s ${easing}`,
            }}
          >
            {/* Phase label */}
            <span
              style={{
                fontFamily: INTER,
                fontSize: 10,
                fontWeight: 400,
                color: `rgba(245,158,11,0.55)`,
                letterSpacing: 3,
                textTransform: "uppercase",
                lineHeight: 1,
                transition: "opacity 0.4s ease",
              }}
            >
              {PHASES[phaseIdx].label}
            </span>

            {/* "Breathe" */}
            <span
              style={{
                fontFamily: INTER,
                fontSize: 15,
                fontWeight: 300,
                color: AMBER,
                letterSpacing: 0.5,
                lineHeight: 1,
              }}
            >
              Breathe
            </span>

            {/* Countdown */}
            <span
              style={{
                fontFamily: GROTESK,
                fontSize: 13,
                fontWeight: 500,
                color: `rgba(245,158,11,${key === "exhale" ? 0.35 : 0.55})`,
                lineHeight: 1,
                transition: "color 0.5s ease",
              }}
            >
              {countdown}s
            </span>
          </div>
        </div>

        {/* ── Breathing instructions ── */}
        <div
          style={{
            marginTop: 22,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 0,
          }}
        >
          {PHASES.map((phase, i) => {
            const isActive = i === phaseIdx;
            return (
              <div
                key={phase.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  paddingBlock: 8,
                  opacity: isActive ? 1 : 0.32,
                  transition: "opacity 0.6s ease",
                }}
              >
                {/* Active phase gets a small amber dot */}
                <div
                  style={{
                    width: 5,
                    height: 5,
                    borderRadius: "50%",
                    backgroundColor: isActive ? AMBER : "transparent",
                    border: isActive ? "none" : `1px solid ${MUTED}`,
                    flexShrink: 0,
                    transition: "background-color 0.4s ease",
                    boxShadow: isActive ? `0 0 6px ${AMBER}` : "none",
                  }}
                />
                <span
                  style={{
                    fontFamily: INTER,
                    fontSize: 13,
                    fontWeight: isActive ? 400 : 300,
                    color: isActive ? MUTED_BRIGHT : MUTED,
                    minWidth: 52,
                    textAlign: "right",
                    letterSpacing: 0.3,
                    lineHeight: 1,
                  }}
                >
                  {phase.label}
                </span>
                <span
                  style={{
                    fontFamily: INTER,
                    fontSize: 11,
                    color: `rgba(245,158,11,${isActive ? 0.38 : 0.15})`,
                    letterSpacing: 3,
                    lineHeight: 1,
                  }}
                >
                  ──
                </span>
                <span
                  style={{
                    fontFamily: INTER,
                    fontSize: 13,
                    fontWeight: 300,
                    color: isActive ? MUTED_BRIGHT : MUTED,
                    minWidth: 68,
                    letterSpacing: 0.3,
                    lineHeight: 1,
                  }}
                >
                  {phase.secs} seconds
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Status strip ── */}
      <div
        style={{
          marginInline: 26,
          marginBottom: 12,
          backgroundColor: SURFACE_60,
          borderRadius: 12,
          border: `1px solid rgba(245,158,11,0.08)`,
          backdropFilter: "blur(12px)",
          padding: "2px 18px",
          flexShrink: 0,
          zIndex: 10,
        }}
      >
        {STATUS_ROWS.map((row, i) => (
          <React.Fragment key={row.label}>
            <div style={{ display: "flex", alignItems: "center", paddingBlock: 11, gap: 10 }}>
              <span style={{ fontSize: 13, lineHeight: 1, flexShrink: 0 }}>{row.icon}</span>
              <span
                style={{
                  fontFamily: INTER,
                  fontSize: 12,
                  fontWeight: 400,
                  color: MUTED,
                  flex: 1,
                  letterSpacing: 0.2,
                  lineHeight: 1,
                }}
              >
                {row.label}
              </span>
              <span
                style={{
                  fontFamily: INTER,
                  fontSize: 12,
                  fontWeight: 500,
                  color: row.valueColor,
                  letterSpacing: 0.3,
                  lineHeight: 1,
                }}
              >
                {row.value}
              </span>
            </div>
            {i < STATUS_ROWS.length - 1 && (
              <div style={{ height: 1, backgroundColor: "rgba(245,158,11,0.07)", marginInline: -2 }} />
            )}
          </React.Fragment>
        ))}
      </div>

      {/* ── Progress bar ── */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 7,
          marginBottom: 34,
          flexShrink: 0,
          zIndex: 10,
        }}
      >
        <div
          style={{
            width: 200,
            height: 3,
            borderRadius: 2,
            backgroundColor: "rgba(255,255,255,0.06)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${barFill * 100}%`,
              borderRadius: 2,
              backgroundColor: AMBER,
              opacity: 0.65,
              boxShadow: `0 0 6px rgba(245,158,11,0.5)`,
              transition: "width 0.5s linear",
            }}
          />
        </div>
        <span
          style={{
            fontFamily: INTER,
            fontSize: 10,
            fontWeight: 400,
            color: MUTED,
            letterSpacing: 2,
            textTransform: "uppercase",
          }}
        >
          Cycle {cycle + 1} of {TOTAL_CYCLES}
        </span>
      </div>
    </div>
  );
}

// ─── Arc Progress Ring (thin SVG beneath the circles) ─────────────────────────
// Shows the within-phase progress as a sweeping amber arc — gives extra
// real-time feedback without cluttering the circles themselves.

function ArcProgress({
  phaseIdx,
  phaseProgress,
  phaseDur,
}: {
  phaseIdx: PhaseIdx;
  phaseProgress: number;
  phaseDur: number;
}) {
  const R = 152, CX = 160, CY = 160;
  const CIRCUMFERENCE = 2 * Math.PI * R;

  // Arc color per phase
  const strokeColor =
    phaseIdx === 0 ? AMBER
    : phaseIdx === 1 ? "rgba(245,158,11,0.45)"
    : "rgba(245,158,11,0.25)";

  const dashOffset = CIRCUMFERENCE * (1 - phaseProgress);

  return (
    <svg
      width={320}
      height={320}
      viewBox="0 0 320 320"
      style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%) rotate(-90deg)",
        pointerEvents: "none",
        zIndex: 0,
      }}
    >
      {/* Track ring */}
      <circle
        cx={CX}
        cy={CY}
        r={R}
        fill="none"
        stroke="rgba(245,158,11,0.06)"
        strokeWidth={1.5}
      />
      {/* Progress arc */}
      <circle
        cx={CX}
        cy={CY}
        r={R}
        fill="none"
        stroke={strokeColor}
        strokeWidth={2}
        strokeLinecap="round"
        strokeDasharray={CIRCUMFERENCE}
        strokeDashoffset={dashOffset}
        style={{ transition: `stroke-dashoffset ${phaseDur * 0.96}s linear, stroke 0.5s ease` }}
      />
    </svg>
  );
}