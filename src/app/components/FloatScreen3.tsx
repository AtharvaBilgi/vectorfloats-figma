import React, { useState } from "react";
import { ArrowLeft, Info, CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router";
import { C, INTER, GROTESK, PhoneFrame, StatusBar, BottomNav } from "./float-shared";

// ─── Header ──────────────────────────────────────────────────────────────────

function Header3() {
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
        onClick={() => navigate("/fatigue")}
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
        My Schedule
      </span>

      <div style={{ marginLeft: "auto", width: 28 }} />
    </div>
  );
}

// ─── Fatigue Forecast Heatmap ─────────────────────────────────────────────────

const SLOTS = [
  { time: "9am",  fatigue: "LOW",  color: C.green,  fill: 0.40 },
  { time: "10am", fatigue: "LOW",  color: C.green,  fill: 0.40 },
  { time: "11am", fatigue: "HIGH", color: C.red,    fill: 0.90 },
  { time: "12pm", fatigue: "HIGH", color: C.red,    fill: 0.90 },
  { time: "1pm",  fatigue: "MED",  color: C.amber,  fill: 0.62 },
] as const;

const TRACK_H = 38; // fixed track height; bars grow from the bottom

function FatigueForecastBar() {
  return (
    <div
      style={{
        backgroundColor: C.surface1,
        borderRadius: 12,
        padding: "12px 14px 10px",
        display: "flex",
        flexDirection: "column",
        flexShrink: 0,
        // no fixed height — let content dictate
      }}
    >
      {/* Top micro-label */}
      <span
        style={{
          fontFamily: INTER,
          fontSize: 9,
          fontWeight: 500,
          letterSpacing: 2,
          color: C.textMuted,
          textTransform: "uppercase",
          marginBottom: 10,
          opacity: 0.7,
          lineHeight: 1,
        }}
      >
        Fatigue Heatmap
      </span>

      {/* Columns */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          gap: 6,
        }}
      >
        {SLOTS.map((slot, i) => (
          <div
            key={i}
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 0,
            }}
          >
            {/* Time label */}
            <span
              style={{
                fontFamily: INTER,
                fontSize: 9,
                fontWeight: 500,
                color: C.textMuted,
                letterSpacing: 0.3,
                lineHeight: 1,
                marginBottom: 5,
              }}
            >
              {slot.time}
            </span>

            {/* Fixed-height track — bar grows from bottom */}
            <div
              style={{
                width: "100%",
                height: TRACK_H,
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
                borderRadius: 4,
                backgroundColor: "rgba(255,255,255,0.04)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: `${slot.fill * 100}%`,
                  backgroundColor: slot.color,
                  opacity: 0.88,
                  boxShadow: `0 0 7px ${slot.color}55`,
                  borderRadius: 4,
                  flexShrink: 0,
                }}
              />
            </div>

            {/* Status label */}
            <span
              style={{
                fontFamily: INTER,
                fontSize: 8.5,
                fontWeight: 600,
                color: slot.color,
                letterSpacing: 0.5,
                lineHeight: 1,
                marginTop: 5,
              }}
            >
              {slot.fatigue}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Section Label ────────────────────────────────────────────────────────────

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span
      style={{
        fontFamily: INTER,
        fontSize: 10,
        fontWeight: 600,
        letterSpacing: 2.5,
        color: C.textMuted,
        textTransform: "uppercase",
        lineHeight: 1,
        paddingLeft: 2,
      }}
    >
      {children}
    </span>
  );
}

// ─── Task Card ────────────────────────────────────────────────────────────────

type TaskStatus = "danger" | "warning" | "safe";

interface TaskCardProps {
  status: TaskStatus;
  name: string;
  currentLine?: { text: string; color: string };
  suggestedLine?: { text: string; color: string };
  safeLine?: { text: string; color: string };
  subLabel?: string;
}

const STATUS_COLOR: Record<TaskStatus, string> = {
  danger: C.red,
  warning: C.amber,
  safe: C.green,
};

const STATUS_BG: Record<TaskStatus, string> = {
  danger: "rgba(239,68,68,0.05)",
  warning: "rgba(245,158,11,0.04)",
  safe: "rgba(16,185,129,0.04)",
};

const STATUS_ICON_BG: Record<TaskStatus, string> = {
  danger: "rgba(239,68,68,0.15)",
  warning: "rgba(245,158,11,0.15)",
  safe: "rgba(16,185,129,0.15)",
};

function TaskCard({
  status,
  name,
  currentLine,
  suggestedLine,
  safeLine,
  subLabel,
}: TaskCardProps) {
  const accentColor = STATUS_COLOR[status];

  return (
    <div
      style={{
        backgroundColor: C.surface2,
        borderRadius: 12,
        height: 80,
        display: "flex",
        alignItems: "stretch",
        overflow: "hidden",
        flexShrink: 0,
        position: "relative",
      }}
    >
      {/* Subtle tinted background wash */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: STATUS_BG[status],
          pointerEvents: "none",
        }}
      />

      {/* Left color border */}
      <div
        style={{
          width: 4,
          flexShrink: 0,
          backgroundColor: accentColor,
          borderRadius: "0 0 0 0",
          boxShadow: `2px 0 10px ${accentColor}44`,
        }}
      />

      {/* Content */}
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          paddingInline: "14px 12px",
          gap: 12,
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Text block */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 5 }}>
          {/* Task name */}
          <span
            style={{
              fontFamily: INTER,
              fontWeight: 600,
              fontSize: 14,
              color: C.textPrimary,
              lineHeight: 1,
            }}
          >
            {name}
          </span>

          {/* Current slot */}
          {currentLine && (
            <span
              style={{
                fontFamily: INTER,
                fontWeight: 500,
                fontSize: 12,
                color: currentLine.color,
                lineHeight: 1,
              }}
            >
              {currentLine.text}
            </span>
          )}

          {/* Suggested / safe slot */}
          {suggestedLine && (
            <span
              style={{
                fontFamily: INTER,
                fontWeight: 500,
                fontSize: 12,
                color: suggestedLine.color,
                lineHeight: 1,
              }}
            >
              {suggestedLine.text}
            </span>
          )}

          {/* Safe line (for card C) */}
          {safeLine && (
            <span
              style={{
                fontFamily: INTER,
                fontWeight: 500,
                fontSize: 12,
                color: safeLine.color,
                lineHeight: 1,
              }}
            >
              {safeLine.text}
            </span>
          )}

          {/* Sub-label */}
          {subLabel && (
            <span
              style={{
                fontFamily: INTER,
                fontWeight: 400,
                fontSize: 10,
                color: C.textMuted,
                lineHeight: 1,
                opacity: 0.8,
              }}
            >
              {subLabel}
            </span>
          )}
        </div>

        {/* Right status circle */}
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: "50%",
            backgroundColor: STATUS_ICON_BG[status],
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            border: `1.5px solid ${accentColor}55`,
          }}
        >
          {status === "safe" ? (
            <CheckCircle2 size={16} style={{ color: accentColor }} strokeWidth={2} />
          ) : (
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                backgroundColor: accentColor,
                boxShadow: `0 0 6px ${accentColor}`,
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Reschedule Arrow Connector ───────────────────────────────────────────────

function RescheduleArrow({ from, to, color }: { from: string; to: string; color: string }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        paddingInline: 18,
        height: 22,
      }}
    >
      <span
        style={{
          fontFamily: GROTESK,
          fontSize: 11,
          fontWeight: 600,
          color: "rgba(239,68,68,0.7)",
          letterSpacing: 0.3,
        }}
      >
        {from}
      </span>
      <svg width="40" height="12" viewBox="0 0 40 12" fill="none">
        <path d="M2 6 H32 M28 2 L36 6 L28 10" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.5" />
      </svg>
      <span
        style={{
          fontFamily: GROTESK,
          fontSize: 11,
          fontWeight: 600,
          color: "rgba(16,185,129,0.8)",
          letterSpacing: 0.3,
        }}
      >
        {to}
      </span>
      <span
        style={{
          fontFamily: INTER,
          fontSize: 9,
          color: C.textMuted,
          letterSpacing: 0.5,
          opacity: 0.6,
        }}
      >
        recommended
      </span>
    </div>
  );
}

// ─── Info Note Strip ──────────────────────────────────────────────────────────

function InfoStrip() {
  return (
    <div
      style={{
        backgroundColor: C.surface1,
        borderRadius: 8,
        height: 44,
        display: "flex",
        alignItems: "center",
        paddingInline: 14,
        gap: 10,
        flexShrink: 0,
        border: `1px solid rgba(100,116,139,0.1)`,
      }}
    >
      <Info size={14} style={{ color: C.textMuted, flexShrink: 0, opacity: 0.8 }} strokeWidth={1.8} />
      <span
        style={{
          fontFamily: INTER,
          fontWeight: 400,
          fontSize: 11.5,
          fontStyle: "italic",
          color: C.textMuted,
          lineHeight: 1.35,
          opacity: 0.85,
        }}
      >
        Rescheduling frees your peak window for critical decisions
      </span>
    </div>
  );
}

// ─── Primary CTA Button ───────────────────────────────────────────────────────

function PrimaryButton({ label }: { label: string }) {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => navigate("/sleep")}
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
        flexShrink: 0,
        boxShadow: `0 4px 22px rgba(59,130,246,0.38)`,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0, left: 0, right: 0,
          height: "50%",
          background: "linear-gradient(180deg, rgba(255,255,255,0.09) 0%, transparent 100%)",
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

// ─── Conflict Summary Banner ──────────────────────────────────────────────────

function ConflictSummaryBanner() {
  return (
    <div
      style={{
        backgroundColor: "rgba(239,68,68,0.07)",
        border: `1px solid rgba(239,68,68,0.22)`,
        borderRadius: 10,
        padding: "10px 14px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexShrink: 0,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
        <span
          style={{
            fontFamily: INTER,
            fontWeight: 600,
            fontSize: 12,
            color: C.red,
            letterSpacing: 0.3,
            lineHeight: 1,
          }}
        >
          2 conflicts detected
        </span>
        <span
          style={{
            fontFamily: INTER,
            fontWeight: 400,
            fontSize: 11,
            color: C.textMuted,
            lineHeight: 1,
          }}
        >
          High-stakes tasks in peak fatigue window
        </span>
      </div>

      {/* Mini risk dots */}
      <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
        {[C.red, C.red, C.amber].map((col, i) => (
          <div
            key={i}
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              backgroundColor: col,
              boxShadow: `0 0 4px ${col}88`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

// ─── Screen 3 ─────────────────────────────────────────────────────────────────

export function FloatScreen3() {
  return (
    <PhoneFrame>
      <StatusBar />
      <Header3 />

      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          padding: "16px 26px 0",
          gap: 12,
          overflowY: "auto",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Heatmap */}
        <FatigueForecastBar />

        {/* Conflict summary */}
        <ConflictSummaryBanner />

        {/* Section label */}
        <SectionLabel>Reschedule High-Stakes Tasks</SectionLabel>

        {/* Task Cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <TaskCard
            status="danger"
            name="EVA Systems Check"
            currentLine={{ text: "Currently: 11:00am", color: C.red }}
            suggestedLine={{ text: "Suggested: 09:30am ✓", color: C.green }}
          />
          <RescheduleArrow from="11:00am" to="09:30am" color={C.textMuted} />

          <TaskCard
            status="warning"
            name="Comms with Houston"
            currentLine={{ text: "Currently: 12:00pm", color: C.amber }}
            suggestedLine={{ text: "Suggested: 10:00am ✓", color: C.green }}
          />
          <RescheduleArrow from="12:00pm" to="10:00am" color={C.textMuted} />

          <TaskCard
            status="safe"
            name="Equipment Inventory"
            safeLine={{ text: "Keep at 12:30pm ✓", color: C.green }}
            subLabel="Low cognition task — safe anytime"
          />
        </div>

        {/* Info strip */}
        <InfoStrip />

        {/* CTA */}
        <div style={{ paddingBottom: 18 }}>
          <PrimaryButton label="Confirm & Show Sleep Plan →" />
        </div>
      </div>

      <BottomNav />
    </PhoneFrame>
  );
}