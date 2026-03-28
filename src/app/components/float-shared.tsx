import React from "react";
import { Zap, Moon } from "lucide-react";
import { useNavigate, useLocation } from "react-router";

// ─── Design Tokens ───────────────────────────────────────────────────────────

export const C = {
  bg: "#0A0E1A",
  surface1: "#141928",
  surface2: "#1E2535",
  blue: "#3B82F6",
  amber: "#F59E0B",
  red: "#EF4444",
  green: "#10B981",
  textPrimary: "#F1F5F9",
  textMuted: "#64748B",
  arcTrack: "#1A2540",
  divider: "#1E2535",
} as const;

export const INTER = "'Inter', system-ui, sans-serif";
export const GROTESK = "'Space Grotesk', system-ui, sans-serif";

// ─── Phone Frame Wrapper ──────────────────────────────────────────────────────

export function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        width: 402,
        height: 874,
        backgroundColor: C.bg,
        borderRadius: 44,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        boxShadow:
          "0 0 0 1px #1E2D4A, 0 0 0 2px #0E1420, 0 50px 100px rgba(0,0,0,0.85), 0 20px 40px rgba(59,130,246,0.05)",
        fontFamily: INTER,
        flexShrink: 0,
      }}
    >
      {/* Ambient star field */}
      <StarField />

      {/* Subtle top radial glow */}
      <div
        style={{
          position: "absolute",
          top: -60,
          left: "50%",
          transform: "translateX(-50%)",
          width: 320,
          height: 200,
          background:
            "radial-gradient(ellipse at center, rgba(59,130,246,0.07) 0%, transparent 70%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {children}
    </div>
  );
}

// ─── Status Bar ───────────────────────────────────────────────────────────────

export function StatusBar() {
  return (
    <div
      style={{
        height: 44,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        paddingInline: 22,
        flexShrink: 0,
        backgroundColor: C.bg,
        position: "relative",
        zIndex: 2,
      }}
    >
      <span
        style={{
          fontFamily: INTER,
          fontWeight: 600,
          fontSize: 15,
          color: C.textPrimary,
          letterSpacing: 0.2,
        }}
      >
        9:41
      </span>

      <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
        {/* Signal bars */}
        <svg width="17" height="12" viewBox="0 0 17 12" fill="none">
          <rect x="0" y="8" width="3" height="4" rx="0.6" fill={C.textPrimary} />
          <rect x="4.5" y="5.5" width="3" height="6.5" rx="0.6" fill={C.textPrimary} />
          <rect x="9" y="3" width="3" height="9" rx="0.6" fill={C.textPrimary} />
          <rect x="13.5" y="0" width="3" height="12" rx="0.6" fill={C.textPrimary} />
        </svg>
        {/* WiFi */}
        <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
          <circle cx="8" cy="10.5" r="1.4" fill={C.textPrimary} />
          <path
            d="M4.8 7.2C5.9 6.1 6.9 5.7 8 5.7C9.1 5.7 10.1 6.1 11.2 7.2"
            stroke={C.textPrimary}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M2 4.4C4 2.4 5.9 1.9 8 1.9C10.1 1.9 12 2.4 14 4.4"
            stroke={C.textPrimary}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
        {/* Battery */}
        <svg width="28" height="13" viewBox="0 0 28 13" fill="none">
          <rect
            x="0.5"
            y="0.5"
            width="23"
            height="12"
            rx="3.5"
            stroke={C.textPrimary}
            strokeOpacity="0.38"
          />
          <rect x="2" y="2" width="17" height="9" rx="2" fill={C.textPrimary} />
          <path
            d="M25 4.5V8.5C25.97 8.1 26.6 7.08 26.6 6.5C26.6 5.92 25.97 4.9 25 4.5Z"
            fill={C.textPrimary}
            fillOpacity="0.4"
          />
        </svg>
      </div>
    </div>
  );
}

// ─── Bottom Nav ───────────────────────────────────────────────────────────────

export function BottomNav() {
  const navigate  = useNavigate();
  const location  = useLocation();
  const isSleep   = location.pathname === "/sleep" || location.pathname === "/wind-down";
  const active    = isSleep ? "sleep" : "workload";

  return (
    <div
      style={{
        height: 83,
        backgroundColor: C.surface1,
        borderTop: `1px solid ${C.divider}`,
        display: "flex",
        alignItems: "flex-start",
        paddingTop: 14,
        justifyContent: "space-around",
        flexShrink: 0,
        position: "relative",
        zIndex: 2,
      }}
    >
      <button
        onClick={() => navigate("/")}
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 4,
          background: "none",
          border: "none",
          cursor: "pointer",
          padding: "0 24px",
          outline: "none",
          minWidth: 80,
        }}
      >
        <Zap
          size={22}
          style={{
            color: active === "workload" ? C.blue : C.textMuted,
            fill: active === "workload" ? C.blue : "transparent",
            transition: "color 0.2s",
          }}
          strokeWidth={1.8}
        />
        <span
          style={{
            fontFamily: INTER,
            fontWeight: active === "workload" ? 600 : 500,
            fontSize: 11,
            color: active === "workload" ? C.blue : C.textMuted,
            letterSpacing: 0.3,
            lineHeight: 1,
          }}
        >
          Workload
        </span>
        <div
          style={{
            width: 4,
            height: 4,
            borderRadius: 2,
            backgroundColor: active === "workload" ? C.blue : "transparent",
            transition: "background-color 0.2s",
          }}
        />
      </button>

      <button
        onClick={() => navigate("/sleep")}
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 4,
          background: "none",
          border: "none",
          cursor: "pointer",
          padding: "0 24px",
          outline: "none",
          minWidth: 80,
        }}
      >
        <Moon
          size={22}
          style={{
            color: active === "sleep" ? C.amber : C.textMuted,
            fill: active === "sleep" ? C.amber : "transparent",
            transition: "color 0.2s",
          }}
          strokeWidth={1.8}
        />
        <span
          style={{
            fontFamily: INTER,
            fontWeight: active === "sleep" ? 600 : 500,
            fontSize: 11,
            color: active === "sleep" ? C.amber : C.textMuted,
            letterSpacing: 0.3,
            lineHeight: 1,
          }}
        >
          Sleep
        </span>
        <div
          style={{
            width: 4,
            height: 4,
            borderRadius: 2,
            backgroundColor: active === "sleep" ? C.amber : "transparent",
            transition: "background-color 0.2s",
          }}
        />
      </button>
    </div>
  );
}

// ─── StarField ────────────────────────────────────────────────────────────────

export function StarField({ seed: seedOffset = 0 }: { seed?: number }) {
  const stars = React.useMemo(() => {
    const s: Array<{ x: number; y: number; r: number; op: number }> = [];
    const seed = (n: number) =>
      ((Math.sin((n + seedOffset) * 9301 + 49297) / 233280) + 1) / 2;
    for (let i = 0; i < 42; i++) {
      s.push({
        x: seed(i) * 402,
        y: seed(i + 100) * 874,
        r: seed(i + 200) * 1.2 + 0.3,
        op: seed(i + 300) * 0.3 + 0.04,
      });
    }
    return s;
  }, [seedOffset]);

  return (
    <svg
      style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0 }}
      width={402}
      height={874}
      viewBox="0 0 402 874"
    >
      {stars.map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="white" opacity={s.op} />
      ))}
    </svg>
  );
}