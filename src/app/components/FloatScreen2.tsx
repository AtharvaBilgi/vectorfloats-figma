import React, { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router";
import { C, INTER, GROTESK, PhoneFrame, StatusBar, BottomNav } from "./float-shared";

// ─── Smooth Curve Helper ──────────────────────────────────────────────────────

function catmullRomPath(points: [number, number][]): string {
  if (points.length < 2) return "";
  const d: string[] = [`M ${points[0][0].toFixed(1)} ${points[0][1].toFixed(1)}`];
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(0, i - 1)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(points.length - 1, i + 2)];
    const cp1x = p1[0] + (p2[0] - p0[0]) / 6;
    const cp1y = p1[1] + (p2[1] - p0[1]) / 6;
    const cp2x = p2[0] - (p3[0] - p1[0]) / 6;
    const cp2y = p2[1] - (p3[1] - p1[1]) / 6;
    d.push(`C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`);
  }
  return d.join(" ");
}

// ─── Header ──────────────────────────────────────────────────────────────────

function Header2() {
  const navigate = useNavigate();
  return (
    <div
      style={{
        height: 56,
        display: "flex",
        alignItems: "center",
        paddingInline: 20,
        flexShrink: 0,
        borderBottom: `1px solid ${C.divider}`,
        position: "relative",
        zIndex: 2,
      }}
    >
      {/* Back arrow */}
      <button
        onClick={() => navigate("/")}
        style={{
          background: "none",
          border: "none",
          cursor: "pointer",
          color: C.textPrimary,
          display: "flex",
          alignItems: "center",
          padding: "6px 6px 6px 0",
          outline: "none",
        }}
      >
        <ArrowLeft size={22} strokeWidth={2} style={{ color: C.textPrimary }} />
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
          color: C.textPrimary,
          letterSpacing: 0.3,
          lineHeight: 1,
          whiteSpace: "nowrap",
        }}
      >
        Fatigue Report
      </span>

      {/* Right spacer (mirror of back button width) */}
      <div style={{ marginLeft: "auto", width: 28 }} />
    </div>
  );
}

// ─── Score Hero Card ──────────────────────────────────────────────────────────

function ScoreHeroCard() {
  return (
    <div
      style={{
        backgroundColor: C.surface1,
        borderRadius: 16,
        padding: "16px 20px",
        height: 100,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        flexShrink: 0,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle right-side blue glow */}
      <div
        style={{
          position: "absolute",
          right: -20,
          top: -20,
          width: 120,
          height: 120,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <span
        style={{
          fontFamily: INTER,
          fontWeight: 500,
          fontSize: 10,
          letterSpacing: 2.5,
          color: C.textMuted,
          textTransform: "uppercase",
          lineHeight: 1,
        }}
      >
        Your Fatigue Score
      </span>

      <div style={{ display: "flex", alignItems: "flex-end", gap: 14 }}>
        <span
          style={{
            fontFamily: GROTESK,
            fontWeight: 700,
            fontSize: 52,
            color: C.textPrimary,
            lineHeight: 1,
          }}
        >
          73
        </span>
        <div style={{ paddingBottom: 6 }}>
          <span
            style={{
              fontFamily: INTER,
              fontWeight: 600,
              fontSize: 11,
              color: C.amber,
              letterSpacing: 0.5,
              lineHeight: 1.4,
              display: "block",
            }}
          >
            MODERATE — peaks in 1.5 hrs
          </span>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 4 }}>
            {/* Mini severity dots */}
            {["#10B981", "#F59E0B", "#EF4444"].map((col, i) => (
              <div
                key={i}
                style={{
                  width: i === 1 ? 10 : 7,
                  height: i === 1 ? 10 : 7,
                  borderRadius: "50%",
                  backgroundColor: col,
                  opacity: i === 1 ? 1 : 0.35,
                  boxShadow: i === 1 ? `0 0 6px ${col}` : "none",
                }}
              />
            ))}
            <span style={{ fontFamily: INTER, fontSize: 10, color: C.textMuted, letterSpacing: 0.5 }}>
              of 3 risk levels
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Breakdown Bar Card ───────────────────────────────────────────────────────

interface BreakdownProps {
  dot: string;
  label: string;
  pct: number;
  accentColor: string;
  sublabel?: string;
}

function BreakdownBarCard({ dot, label, pct, accentColor, sublabel }: BreakdownProps) {
  return (
    <div
      style={{
        backgroundColor: C.surface2,
        borderRadius: 12,
        padding: "0 16px",
        height: 64,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 8,
        flexShrink: 0,
      }}
    >
      {/* Row: dot + label + pct */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        {/* Colored dot */}
        <div
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            backgroundColor: dot,
            flexShrink: 0,
            boxShadow: `0 0 5px ${dot}99`,
          }}
        />
        <span
          style={{
            fontFamily: INTER,
            fontWeight: 500,
            fontSize: 14,
            color: C.textPrimary,
            flex: 1,
            lineHeight: 1,
          }}
        >
          {label}
          {sublabel && (
            <span style={{ fontSize: 11, color: C.textMuted, marginLeft: 6 }}>{sublabel}</span>
          )}
        </span>
        <span
          style={{
            fontFamily: GROTESK,
            fontWeight: 700,
            fontSize: 15,
            color: accentColor,
            lineHeight: 1,
            letterSpacing: 0.2,
          }}
        >
          {pct}%
        </span>
      </div>

      {/* Progress bar */}
      <div
        style={{
          height: 3,
          borderRadius: 2,
          backgroundColor: "rgba(255,255,255,0.06)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${pct}%`,
            height: "100%",
            backgroundColor: accentColor,
            borderRadius: 2,
            boxShadow: `0 0 5px ${accentColor}66`,
            transition: "width 0.6s ease",
          }}
        />
      </div>
    </div>
  );
}

// ─── Forecast Chart Card ──────────────────────────────────────────────────────

function ForecastChartCard() {
  // Chart canvas dimensions
  const W = 300, H = 58;
  const PAD_L = 8, PAD_R = 8;
  const chartW = W - PAD_L - PAD_R;

  // Time labels: Now, 2hr, 4hr, 6hr, 8hr
  const timeLabels = ["Now", "2hr", "4hr", "6hr", "8hr"];
  const xPositions = timeLabels.map((_, i) => PAD_L + (i / (timeLabels.length - 1)) * chartW);

  // Fatigue values at each time point
  // Y: 0=top(100% fatigue) → H=bottom(0% fatigue)
  const fatigueVals = [73, 87, 70, 52, 38]; // %
  const yPositions = fatigueVals.map((v) => H * (1 - v / 100) * 0.92 + H * 0.04);

  const points: [number, number][] = xPositions.map((x, i) => [x, yPositions[i]]);
  const linePath = catmullRomPath(points);

  // Peak: index 1 (2hr)
  const peakX = xPositions[1];
  const peakY = yPositions[1];

  // Current: index 0 (Now)
  const nowX = xPositions[0];
  const nowY = yPositions[0];

  return (
    <div
      style={{
        backgroundColor: C.surface2,
        borderRadius: 12,
        padding: "14px 16px 12px",
        height: 140,
        display: "flex",
        flexDirection: "column",
        flexShrink: 0,
      }}
    >
      {/* Card label */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
        <span
          style={{
            fontFamily: INTER,
            fontWeight: 500,
            fontSize: 10,
            letterSpacing: 2.5,
            color: C.textMuted,
            textTransform: "uppercase",
          }}
        >
          Next 8 Hours
        </span>
        <span
          style={{
            fontFamily: INTER,
            fontWeight: 500,
            fontSize: 10,
            color: C.amber,
            display: "flex",
            alignItems: "center",
            gap: 4,
          }}
        >
          <span style={{ width: 5, height: 5, borderRadius: "50%", backgroundColor: C.amber, display: "inline-block", boxShadow: `0 0 4px ${C.amber}` }} />
          Peak at +1.5hr
        </span>
      </div>

      {/* SVG Chart */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          width="100%"
          height={H}
          style={{ overflow: "visible" }}
        >
          <defs>
            <filter id="s2_lineGlow" x="-10%" y="-50%" width="120%" height="200%">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            <filter id="s2_dotGlow" x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>

          {/* Subtle vertical reference line at peak (2hr) */}
          <line
            x1={peakX} y1={0}
            x2={peakX} y2={H}
            stroke={C.amber}
            strokeWidth="1"
            strokeOpacity="0.2"
            strokeDasharray="3 3"
          />

          {/* The smooth fatigue line (glow pass) */}
          <path
            d={linePath}
            fill="none"
            stroke={C.blue}
            strokeWidth="4"
            strokeOpacity="0.15"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* The smooth fatigue line (crisp) */}
          <path
            d={linePath}
            fill="none"
            stroke={C.blue}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#s2_lineGlow)"
          />

          {/* Peak dot (amber/red) */}
          <circle cx={peakX} cy={peakY} r={5} fill={C.amber} filter="url(#s2_dotGlow)" />
          <circle cx={peakX} cy={peakY} r={3} fill={C.amber} />

          {/* Current position dot (blue) */}
          <circle cx={nowX} cy={nowY} r={4} fill={C.blue} filter="url(#s2_dotGlow)" />
          <circle cx={nowX} cy={nowY} r={2.5} fill={C.textPrimary} />

          {/* X-axis tick marks */}
          {xPositions.map((x, i) => (
            <line key={i} x1={x} y1={H - 1} x2={x} y2={H + 3} stroke={C.textMuted} strokeWidth="1" strokeOpacity="0.4" />
          ))}
        </svg>

        {/* X-axis labels */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            paddingInline: PAD_L,
            marginTop: 5,
          }}
        >
          {timeLabels.map((label, i) => (
            <span
              key={i}
              style={{
                fontFamily: INTER,
                fontSize: 10,
                fontWeight: i === 0 ? 600 : 400,
                color: i === 0 ? C.blue : i === 1 ? C.amber : C.textMuted,
                letterSpacing: 0.3,
                lineHeight: 1,
                minWidth: 24,
                textAlign: i === 0 ? "left" : i === timeLabels.length - 1 ? "right" : "center",
              }}
            >
              {label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── CTA Buttons ──────────────────────────────────────────────────────────────

function PrimaryButton({ label, to }: { label: string; to: string }) {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => navigate(to)}
      style={{
        width: "100%",
        height: 52,
        backgroundColor: C.blue,
        borderRadius: 24,
        border: "none",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
        flexShrink: 0,
        boxShadow: `0 4px 20px rgba(59,130,246,0.35)`,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle inner highlight */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "50%",
          background: "linear-gradient(180deg, rgba(255,255,255,0.08) 0%, transparent 100%)",
          borderRadius: "24px 24px 0 0",
          pointerEvents: "none",
        }}
      />
      <span
        style={{
          fontFamily: INTER,
          fontWeight: 600,
          fontSize: 15,
          color: "#FFFFFF",
          letterSpacing: 0.3,
          lineHeight: 1,
        }}
      >
        {label}
      </span>
    </button>
  );
}

function SecondaryButton({ label, to }: { label: string; to: string }) {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => navigate(to)}
      style={{
        width: "100%",
        height: 52,
        backgroundColor: C.surface2,
        borderRadius: 24,
        border: `1px solid rgba(100,116,139,0.3)`,
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      <span
        style={{
          fontFamily: INTER,
          fontWeight: 400,
          fontSize: 15,
          color: C.textPrimary,
          letterSpacing: 0.2,
          lineHeight: 1,
        }}
      >
        {label}
      </span>
    </button>
  );
}

// ─── Screen 2 ─────────────────────────────────────────────────────────────────

export function FloatScreen2() {
  return (
    <PhoneFrame>
      <StatusBar />
      <Header2 />

      {/* Scrollable content area */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          padding: "18px 26px 0",
          gap: 10,
          overflowY: "auto",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* 1. Score Hero */}
        <ScoreHeroCard />

        {/* 2. Divider row */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, paddingBlock: 2 }}>
          <div style={{ flex: 1, height: 1, background: "linear-gradient(90deg, rgba(100,116,139,0.15), rgba(100,116,139,0.05))" }} />
          <span style={{ fontFamily: INTER, fontSize: 9, fontWeight: 500, letterSpacing: 2, color: C.textMuted, textTransform: "uppercase", opacity: 0.6 }}>
            Breakdown
          </span>
          <div style={{ flex: 1, height: 1, background: "linear-gradient(90deg, rgba(100,116,139,0.05), rgba(100,116,139,0.15))" }} />
        </div>

        {/* 3. Three Breakdown Cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <BreakdownBarCard
            dot={C.blue}
            label="Workload Load"
            pct={62}
            accentColor={C.blue}
          />
          <BreakdownBarCard
            dot={C.amber}
            label="Sleep Debt"
            pct={58}
            accentColor={C.amber}
          />
          <BreakdownBarCard
            dot={C.red}
            label="Circadian Drift"
            pct={71}
            accentColor={C.red}
          />
        </div>

        {/* 4. Forecast Chart */}
        <ForecastChartCard />

        {/* 5. CTA Buttons */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8, paddingBottom: 18 }}>
          <PrimaryButton   label="Adjust My Schedule →" to="/schedule" />
          <SecondaryButton label="View Sleep Plan →"    to="/sleep"    />
        </div>
      </div>

      <BottomNav />
    </PhoneFrame>
  );
}