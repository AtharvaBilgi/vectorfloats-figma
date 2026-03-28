import React from "react";
import { ArrowLeft, Moon, Sun } from "lucide-react";
import { useNavigate } from "react-router";
import { C, INTER, GROTESK, PhoneFrame, StatusBar, BottomNav } from "./float-shared";

// ─── Header ──────────────────────────────────────────────────────────────────

function Header4() {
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
      <button
        onClick={() => navigate(-1)}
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
        <ArrowLeft size={22} strokeWidth={2} style={{ color: C.textPrimary }} />
      </button>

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
        Sleep & Light Plan
      </span>

      <div style={{ marginLeft: "auto", width: 28 }} />
    </div>
  );
}

// ─── Circadian Clock Card ─────────────────────────────────────────────────────

function CircadianClockCard() {
  // SVG clock geometry
  const CX = 90, CY = 88, R_OUTER = 66, R_INNER = 50, STROKE = 7;

  // Arc helper: degrees to radians, clockwise from top (−90°)
  const toRad = (deg: number) => ((deg - 90) * Math.PI) / 180;
  const pt = (r: number, deg: number) => ({
    x: CX + r * Math.cos(toRad(deg)),
    y: CY + r * Math.sin(toRad(deg)),
  });

  // Full background ring
  const FULL_START = 0, FULL_END = 359.99;
  const fsA = pt(R_OUTER, FULL_START), fsB = pt(R_OUTER, FULL_END);
  const fullRing = `M ${fsA.x.toFixed(2)} ${fsA.y.toFixed(2)} A ${R_OUTER} ${R_OUTER} 0 1 1 ${fsB.x.toFixed(2)} ${fsB.y.toFixed(2)}`;

  // Amber arc — phase shifted body clock, 280° span starting at -20°
  const ARC_START = -20, ARC_SPAN = 280;
  const arcA = pt(R_OUTER, ARC_START);
  const arcB = pt(R_OUTER, ARC_START + ARC_SPAN);
  const largeArc = ARC_SPAN > 180 ? 1 : 0;
  const amberArc = `M ${arcA.x.toFixed(2)} ${arcA.y.toFixed(2)} A ${R_OUTER} ${R_OUTER} 0 ${largeArc} 1 ${arcB.x.toFixed(2)} ${arcB.y.toFixed(2)}`;

  // Inner tick ring (12 hour ticks)
  const ticks = Array.from({ length: 12 }, (_, i) => {
    const deg = i * 30;
    const inner = pt(R_OUTER - 9, deg);
    const outer = pt(R_OUTER - 2, deg);
    return { x1: inner.x, y1: inner.y, x2: outer.x, y2: outer.y };
  });

  // Phase shift end dot
  const endDot = pt(R_OUTER, ARC_START + ARC_SPAN);

  return (
    <div
      style={{
        backgroundColor: C.surface1,
        borderRadius: 16,
        padding: "16px 18px 14px",
        height: 200,
        display: "flex",
        flexDirection: "column",
        flexShrink: 0,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Warm amber radial glow center */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: 90 + 18, // CX + padding
          transform: "translate(-50%, -50%)",
          width: 180,
          height: 180,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(245,158,11,0.07) 0%, transparent 65%)",
          pointerEvents: "none",
        }}
      />

      {/* Top label */}
      <span
        style={{
          fontFamily: INTER,
          fontSize: 10,
          fontWeight: 500,
          letterSpacing: 2.5,
          color: C.textMuted,
          textTransform: "uppercase",
          lineHeight: 1,
          marginBottom: 10,
        }}
      >
        Your Circadian Clock
      </span>

      {/* Main content row: clock + right info */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 0 }}>
        {/* SVG Clock */}
        <svg
          width={180}
          height={176}
          viewBox={`0 0 180 176`}
          style={{ flexShrink: 0 }}
        >
          <defs>
            <filter id="s4_amberGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="s4_dotGlow" x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <radialGradient id="s4_centerGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Center warm glow */}
          <circle cx={CX} cy={CY} r={R_INNER - 2} fill="url(#s4_centerGlow)" />

          {/* Hour tick marks */}
          {ticks.map((t, i) => (
            <line
              key={i}
              x1={t.x1} y1={t.y1}
              x2={t.x2} y2={t.y2}
              stroke={C.textMuted}
              strokeWidth="1"
              strokeOpacity="0.3"
            />
          ))}

          {/* Background full ring */}
          <path
            d={fullRing}
            fill="none"
            stroke="#1E2D44"
            strokeWidth={STROKE}
            strokeLinecap="round"
          />

          {/* Amber phase arc (glow pass) */}
          <path
            d={amberArc}
            fill="none"
            stroke={C.amber}
            strokeWidth={STROKE + 4}
            strokeLinecap="round"
            strokeOpacity="0.12"
          />
          {/* Amber phase arc (crisp) */}
          <path
            d={amberArc}
            fill="none"
            stroke={C.amber}
            strokeWidth={STROKE}
            strokeLinecap="round"
            filter="url(#s4_amberGlow)"
          />

          {/* Arc start dot */}
          {(() => {
            const startDot = pt(R_OUTER, ARC_START);
            return (
              <circle
                cx={startDot.x} cy={startDot.y}
                r={4}
                fill={C.amber}
                opacity={0.5}
              />
            );
          })()}

          {/* Arc end dot (glowing) */}
          <circle
            cx={endDot.x} cy={endDot.y}
            r={5.5}
            fill={C.amber}
            filter="url(#s4_dotGlow)"
          />
          <circle cx={endDot.x} cy={endDot.y} r={3} fill="#FEF3C7" />

          {/* Center: phase shift number */}
          <text
            x={CX} y={CY - 7}
            textAnchor="middle"
            fontFamily={GROTESK}
            fontWeight="700"
            fontSize="17"
            fill={C.amber}
          >
            −2.3 hrs
          </text>
          <text
            x={CX} y={CY + 10}
            textAnchor="middle"
            fontFamily={INTER}
            fontWeight="500"
            fontSize="10"
            fill={C.textMuted}
            letterSpacing="0.8"
          >
            phase shift
          </text>

          {/* 12-hour markers: 12, 3, 6, 9 */}
          {[
            { label: "12", deg: 0 },
            { label: "6",  deg: 180 },
            { label: "3",  deg: 90 },
            { label: "9",  deg: 270 },
          ].map(({ label, deg }) => {
            const p = pt(R_OUTER + 13, deg);
            return (
              <text
                key={label}
                x={p.x} y={p.y + 4}
                textAnchor="middle"
                fontFamily={INTER}
                fontWeight="500"
                fontSize="9"
                fill={C.textMuted}
                opacity="0.55"
              >
                {label}
              </text>
            );
          })}
        </svg>

        {/* Right side info panel */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            gap: 14,
            paddingLeft: 12,
          }}
        >
          {/* Phase shift indicator */}
          <div
            style={{
              backgroundColor: "rgba(245,158,11,0.08)",
              border: `1px solid rgba(245,158,11,0.2)`,
              borderRadius: 10,
              padding: "10px 12px",
              display: "flex",
              flexDirection: "column",
              gap: 4,
            }}
          >
            <span
              style={{
                fontFamily: INTER,
                fontSize: 9.5,
                fontWeight: 500,
                color: C.textMuted,
                letterSpacing: 1.5,
                textTransform: "uppercase",
                lineHeight: 1,
              }}
            >
              Body Clock
            </span>
            <span
              style={{
                fontFamily: GROTESK,
                fontSize: 18,
                fontWeight: 700,
                color: C.amber,
                lineHeight: 1,
              }}
            >
              −2.3 hrs
            </span>
            <span
              style={{
                fontFamily: INTER,
                fontSize: 10,
                color: C.textMuted,
                lineHeight: 1.3,
              }}
            >
              behind Earth sync
            </span>
          </div>

          {/* Recovery ETA */}
          <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
            <span
              style={{
                fontFamily: INTER,
                fontSize: 9.5,
                fontWeight: 500,
                color: C.textMuted,
                letterSpacing: 1.5,
                textTransform: "uppercase",
                lineHeight: 1,
              }}
            >
              Recovery
            </span>
            <span
              style={{
                fontFamily: GROTESK,
                fontSize: 14,
                fontWeight: 600,
                color: C.green,
                lineHeight: 1,
              }}
            >
              +0.4 hrs/night
            </span>
            <span
              style={{
                fontFamily: INTER,
                fontSize: 10,
                color: C.textMuted,
                lineHeight: 1.3,
              }}
            >
              5–6 nights to sync
            </span>
          </div>
        </div>
      </div>

      {/* Bottom: target sleep time */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          paddingTop: 10,
          borderTop: `1px solid rgba(100,116,139,0.1)`,
          marginTop: 8,
        }}
      >
        <Moon size={12} style={{ color: C.amber, opacity: 0.7 }} />
        <span
          style={{
            fontFamily: INTER,
            fontSize: 11,
            fontWeight: 400,
            color: C.textMuted,
          }}
        >
          Target sleep:{" "}
          <span style={{ color: C.amber, fontWeight: 500 }}>22:00</span>
        </span>

        <div style={{ flex: 1 }} />

        <span
          style={{
            fontFamily: INTER,
            fontSize: 11,
            color: C.textMuted,
          }}
        >
          Wake:{" "}
          <span style={{ color: C.textPrimary, fontWeight: 500 }}>06:00</span>
        </span>
        <Sun size={12} style={{ color: "#60A5FA", opacity: 0.7 }} />
      </div>
    </div>
  );
}

// ─── Light Therapy Timeline Card ──────────────────────────────────────────────

const TIMELINE_ROWS = [
  {
    color: "#3B82F6",
    time: "18:00",
    action: "Stop blue light exposure",
    icon: null,
    done: true,
  },
  {
    color: C.amber,
    time: "20:30",
    action: "Switch to amber lighting",
    icon: null,
    done: false,
  },
  {
    color: C.green,
    time: "22:00",
    action: "Sleep window opens",
    icon: "🌙",
    done: false,
  },
  {
    color: "#60A5FA",
    time: "06:00",
    action: "Wake + bright light",
    icon: "☀",
    done: false,
  },
] as const;

function LightTherapyCard() {
  return (
    <div
      style={{
        backgroundColor: C.surface2,
        borderRadius: 12,
        padding: "14px 16px 14px",
        display: "flex",
        flexDirection: "column",
        flexShrink: 0,
      }}
    >
      {/* Header label */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
        <span
          style={{
            fontFamily: INTER,
            fontSize: 10,
            fontWeight: 500,
            letterSpacing: 2.5,
            color: C.textMuted,
            textTransform: "uppercase",
          }}
        >
          Today's Light Therapy
        </span>
        <span
          style={{
            fontFamily: INTER,
            fontSize: 10,
            fontWeight: 500,
            color: C.amber,
            backgroundColor: "rgba(245,158,11,0.1)",
            borderRadius: 5,
            padding: "3px 8px",
          }}
        >
          Active
        </span>
      </div>

      {/* Timeline */}
      <div style={{ display: "flex", gap: 0 }}>
        {/* Left: vertical line + dots column */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            width: 20,
            flexShrink: 0,
            marginRight: 14,
            position: "relative",
          }}
        >
          {/* Vertical connecting line */}
          <div
            style={{
              position: "absolute",
              top: 8,
              bottom: 8,
              left: "50%",
              transform: "translateX(-50%)",
              width: 1.5,
              backgroundColor: "rgba(100,116,139,0.2)",
            }}
          />

          {TIMELINE_ROWS.map((row, i) => (
            <div
              key={i}
              style={{
                position: "relative",
                zIndex: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                height: i === TIMELINE_ROWS.length - 1 ? 32 : 40,
                width: 20,
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  width: row.done ? 8 : 10,
                  height: row.done ? 8 : 10,
                  borderRadius: "50%",
                  backgroundColor: row.done ? "transparent" : row.color,
                  border: row.done ? `1.5px solid ${row.color}` : "none",
                  boxShadow: row.done ? "none" : `0 0 7px ${row.color}99`,
                  flexShrink: 0,
                }}
              />
            </div>
          ))}
        </div>

        {/* Right: time + action rows */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          {TIMELINE_ROWS.map((row, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                height: i === TIMELINE_ROWS.length - 1 ? 32 : 40,
                flexShrink: 0,
              }}
            >
              {/* Time */}
              <span
                style={{
                  fontFamily: GROTESK,
                  fontSize: 13,
                  fontWeight: 600,
                  color: row.done ? C.textMuted : C.textMuted,
                  opacity: row.done ? 0.5 : 0.85,
                  minWidth: 40,
                  lineHeight: 1,
                }}
              >
                {row.time}
              </span>

              {/* Thin separator */}
              <div
                style={{
                  width: 1,
                  height: 16,
                  backgroundColor: "rgba(100,116,139,0.2)",
                  flexShrink: 0,
                }}
              />

              {/* Action text */}
              <span
                style={{
                  fontFamily: INTER,
                  fontSize: 13,
                  fontWeight: row.done ? 400 : 500,
                  color: row.done ? C.textMuted : C.textPrimary,
                  opacity: row.done ? 0.5 : 1,
                  lineHeight: 1,
                  flex: 1,
                }}
              >
                {row.action}
                {row.icon && (
                  <span style={{ marginLeft: 5 }}>{row.icon}</span>
                )}
              </span>

              {/* Colored accent dot on right */}
              {!row.done && (
                <div
                  style={{
                    width: 5,
                    height: 5,
                    borderRadius: "50%",
                    backgroundColor: row.color,
                    opacity: 0.6,
                    flexShrink: 0,
                  }}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Tonight's Forecast Card ──────────────────────────────────────────────────

const FORECAST_ROWS = [
  { label: "Projected sleep",      value: "7.2 hrs ✓",  valueColor: C.green },
  { label: "Circadian correction", value: "+0.4 hrs",   valueColor: C.amber },
  { label: "Tomorrow fatigue",     value: "51 ↓",       valueColor: C.green },
] as const;

function ForecastCard() {
  return (
    <div
      style={{
        backgroundColor: C.surface1,
        borderRadius: 12,
        padding: "14px 16px",
        display: "flex",
        flexDirection: "column",
        flexShrink: 0,
      }}
    >
      <span
        style={{
          fontFamily: INTER,
          fontSize: 10,
          fontWeight: 500,
          letterSpacing: 2.5,
          color: C.textMuted,
          textTransform: "uppercase",
          marginBottom: 12,
          lineHeight: 1,
        }}
      >
        Tonight's Forecast
      </span>

      <div style={{ display: "flex", flexDirection: "column" }}>
        {FORECAST_ROWS.map((row, i) => (
          <React.Fragment key={i}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                paddingBlock: 9,
              }}
            >
              <span
                style={{
                  fontFamily: INTER,
                  fontSize: 13,
                  fontWeight: 400,
                  color: C.textMuted,
                  lineHeight: 1,
                }}
              >
                {row.label}
              </span>
              <span
                style={{
                  fontFamily: GROTESK,
                  fontSize: 14,
                  fontWeight: 700,
                  color: row.valueColor,
                  lineHeight: 1,
                  letterSpacing: 0.3,
                }}
              >
                {row.value}
              </span>
            </div>
            {i < FORECAST_ROWS.length - 1 && (
              <div
                style={{
                  height: 1,
                  backgroundColor: "rgba(100,116,139,0.1)",
                  marginInline: -2,
                }}
              />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

// ─── Amber CTA Button ──────────────────────────────────────────────────────────

function AmberCTA({ label }: { label: string }) {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => navigate("/wind-down")}
      style={{
        width: "100%",
        height: 52,
        backgroundColor: C.amber,
        borderRadius: 24,
        border: "none",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        boxShadow: `0 4px 24px rgba(245,158,11,0.4)`,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Inner top highlight */}
      <div
        style={{
          position: "absolute",
          top: 0, left: 0, right: 0,
          height: "50%",
          background: "linear-gradient(180deg, rgba(255,255,255,0.14) 0%, transparent 100%)",
          borderRadius: "24px 24px 0 0",
          pointerEvents: "none",
        }}
      />
      <span
        style={{
          fontFamily: INTER,
          fontWeight: 600,
          fontSize: 15,
          color: "#0A0E1A",
          letterSpacing: 0.3,
          lineHeight: 1,
        }}
      >
        {label}
      </span>
    </button>
  );
}

// ─── Screen 4 ────────────────────────────────────────────────────────────────

export function FloatScreen4() {
  return (
    <PhoneFrame>
      {/* Warm amber tint overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at 50% 0%, rgba(245,158,11,0.04) 0%, transparent 60%)",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      <StatusBar />
      <Header4 />

      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          padding: "16px 26px 0",
          gap: 12,
          overflowY: "auto",
          position: "relative",
          zIndex: 2,
        }}
      >
        <CircadianClockCard />
        <LightTherapyCard />
        <ForecastCard />

        <div style={{ paddingBottom: 18 }}>
          <AmberCTA label="Start Wind-Down Mode →" />
        </div>
      </div>

      <BottomNav />
    </PhoneFrame>
  );
}