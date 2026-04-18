import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Easing,
} from "remotion";

// ─── Shared helpers ────────────────────────────────────────────────────────

const fadeUp = (frame: number, fps: number, delay = 0, duration = 20) =>
  interpolate(frame, [delay, delay + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

const slideUp = (frame: number, fps: number, delay = 0, duration = 20) =>
  interpolate(frame, [delay, delay + duration], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

// ─── HOOK SCENE ────────────────────────────────────────────────────────────

interface HookScene {
  eyebrow: string;
  title: string;
  subtitle: string;
  accentWord?: string;
  brand: any;
}

export const HookScene: React.FC<HookScene> = ({
  eyebrow,
  title,
  subtitle,
  accentWord,
  brand,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const eyebrowOpacity = fadeUp(frame, fps, 5, 18);
  const titleOpacity = fadeUp(frame, fps, 15, 22);
  const titleY = slideUp(frame, fps, 15, 22);
  const lineWidth = interpolate(frame, [24, 44], [0, 120], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const subOpacity = fadeUp(frame, fps, 35, 18);

  const titleLines = title.split("\n");

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: brand.bgCard,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Floating particles */}
      {[...Array(16)].map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: `${(i * 37) % 90 + 5}%`,
            bottom: `-${20 + (i * 13) % 30}px`,
            color: brand.accent,
            fontSize: 22,
            opacity: interpolate(
              (frame + i * 18) % 90,
              [0, 15, 70, 90],
              [0, 0.5, 0.2, 0],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            ),
            transform: `translateY(-${((frame + i * 18) % 90) * 1.4}px)`,
            fontWeight: 900,
          }}
        >
          {["$", "€", "%", "▲"][i % 4]}
        </div>
      ))}

      <div style={{ textAlign: "center", zIndex: 2, padding: "0 80px" }}>
        {/* Eyebrow */}
        <div
          style={{
            fontSize: 18,
            letterSpacing: 6,
            color: brand.accentLight,
            textTransform: "uppercase",
            fontFamily: "Arial, sans-serif",
            fontWeight: 400,
            opacity: eyebrowOpacity,
            marginBottom: 24,
          }}
        >
          {eyebrow}
        </div>

        {/* Title */}
        <div
          style={{
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
          }}
        >
          {titleLines.map((line, i) => (
            <div
              key={i}
              style={{
                fontSize: 110,
                fontWeight: 900,
                fontFamily: "'Arial Black', Arial, sans-serif",
                textTransform: "uppercase",
                lineHeight: 1.05,
                color:
                  accentWord && line.includes(accentWord)
                    ? brand.accent
                    : "#fff",
              }}
            >
              {line}
            </div>
          ))}
        </div>

        {/* Accent line */}
        <div
          style={{
            width: lineWidth,
            height: 4,
            background: brand.accent,
            margin: "24px auto",
            borderRadius: 2,
          }}
        />

        {/* Subtitle */}
        <div
          style={{
            fontSize: 32,
            color: brand.accentLight,
            fontFamily: "Arial, sans-serif",
            fontWeight: 400,
            opacity: subOpacity,
          }}
        >
          {subtitle}
        </div>
      </div>
    </div>
  );
};

// ─── STATS SCENE ───────────────────────────────────────────────────────────

interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

interface StatsSceneProps {
  label: string;
  items: StatItem[];
  brand: any;
}

export const StatsScene: React.FC<StatsSceneProps> = ({
  label,
  items,
  brand,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = fadeUp(frame, fps, 3, 15);

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: brand.bg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        padding: "60px 100px",
      }}
    >
      {/* Section label */}
      <div
        style={{
          fontSize: 22,
          letterSpacing: 5,
          color: brand.accentLight,
          textTransform: "uppercase",
          fontFamily: "Arial, sans-serif",
          opacity: titleOpacity,
          marginBottom: 60,
        }}
      >
        {label}
      </div>

      {/* Stat grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 32,
          width: "100%",
          maxWidth: 1400,
        }}
      >
        {items.map((item, i) => {
          const cardOpacity = fadeUp(frame, fps, 10 + i * 8, 18);
          const cardY = slideUp(frame, fps, 10 + i * 8, 18);

          // Animated counter
          const animatedValue = Math.round(
            interpolate(frame, [10 + i * 8, 40 + i * 8], [0, item.value], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.out(Easing.cubic),
            })
          );

          return (
            <div
              key={i}
              style={{
                background: brand.bgCard,
                border: `1px solid ${brand.accentDim}`,
                borderRadius: 16,
                padding: "40px 32px",
                textAlign: "center",
                opacity: cardOpacity,
                transform: `translateY(${cardY}px)`,
              }}
            >
              <div
                style={{
                  fontSize: 88,
                  fontWeight: 900,
                  fontFamily: "'Arial Black', Arial, sans-serif",
                  color: brand.accent,
                  lineHeight: 1,
                }}
              >
                {animatedValue}
                {item.suffix}
              </div>
              <div
                style={{
                  fontSize: 24,
                  color: brand.accentLight,
                  fontFamily: "Arial, sans-serif",
                  textTransform: "uppercase",
                  letterSpacing: 3,
                  marginTop: 12,
                }}
              >
                {item.label}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ─── RULE SCENE ────────────────────────────────────────────────────────────

interface RuleSceneProps {
  number: string;
  tag: string;
  title: string;
  accentWord?: string;
  description: string;
  brand: any;
}

export const RuleScene: React.FC<RuleSceneProps> = ({
  number,
  tag,
  title,
  accentWord,
  description,
  brand,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const numOpacity = fadeUp(frame, fps, 3, 15);
  const tagOpacity = fadeUp(frame, fps, 10, 15);
  const titleOpacity = fadeUp(frame, fps, 18, 20);
  const titleY = slideUp(frame, fps, 18, 20);
  const descOpacity = fadeUp(frame, fps, 32, 18);

  const titleLines = title.split("\n");

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: brand.bgCard,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Giant background number */}
      <div
        style={{
          position: "absolute",
          fontSize: 480,
          fontWeight: 900,
          fontFamily: "'Arial Black', Arial, sans-serif",
          color: "#0F2A14",
          userSelect: "none",
          opacity: numOpacity,
          lineHeight: 1,
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      >
        {number}
      </div>

      <div style={{ textAlign: "center", zIndex: 2, padding: "0 120px" }}>
        {/* Tag pill */}
        <div
          style={{
            display: "inline-block",
            background: brand.accent,
            color: "#fff",
            fontSize: 20,
            letterSpacing: 4,
            textTransform: "uppercase",
            padding: "10px 28px",
            borderRadius: 6,
            fontFamily: "Arial, sans-serif",
            opacity: tagOpacity,
            marginBottom: 32,
          }}
        >
          {tag}
        </div>

        {/* Title */}
        <div
          style={{
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            marginBottom: 32,
          }}
        >
          {titleLines.map((line, i) => (
            <div
              key={i}
              style={{
                fontSize: 120,
                fontWeight: 900,
                fontFamily: "'Arial Black', Arial, sans-serif",
                textTransform: "uppercase",
                lineHeight: 1.05,
                color:
                  accentWord && line.includes(accentWord)
                    ? brand.accent
                    : "#fff",
              }}
            >
              {line}
            </div>
          ))}
        </div>

        {/* Description */}
        <div
          style={{
            fontSize: 32,
            color: brand.accentLight,
            fontFamily: "Arial, sans-serif",
            lineHeight: 1.6,
            maxWidth: 900,
            margin: "0 auto",
            opacity: descOpacity,
          }}
        >
          {description}
        </div>
      </div>
    </div>
  );
};

// ─── CHART SCENE ───────────────────────────────────────────────────────────

interface BarItem {
  label: string;
  value: number;
  unit: string;
  heightPct: number;
}

interface ChartSceneProps {
  label: string;
  note: string;
  bars: BarItem[];
  brand: any;
}

export const ChartScene: React.FC<ChartSceneProps> = ({
  label,
  note,
  bars,
  brand,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = fadeUp(frame, fps, 3, 15);
  const noteOpacity = fadeUp(frame, fps, 45, 15);

  const barColors = [
    brand.accentDim,
    brand.accentLight,
    brand.accent,
    "#9FE1CB",
  ];

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: brand.bg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        padding: "60px 160px",
      }}
    >
      {/* Title */}
      <div
        style={{
          fontSize: 24,
          letterSpacing: 5,
          color: brand.accentLight,
          textTransform: "uppercase",
          fontFamily: "Arial, sans-serif",
          opacity: titleOpacity,
          marginBottom: 60,
        }}
      >
        {label}
      </div>

      {/* Bars */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          gap: 40,
          width: "100%",
          flex: 1,
        }}
      >
        {bars.map((bar, i) => {
          const delay = 10 + i * 10;
          const animatedHeight = interpolate(
            frame,
            [delay, delay + 25],
            [0, bar.heightPct],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.out(Easing.back(1.2)),
            }
          );

          const valOpacity = fadeUp(frame, fps, delay + 10, 12);

          return (
            <div
              key={i}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 16,
                height: "100%",
              }}
            >
              {/* Value label */}
              <div
                style={{
                  fontSize: 36,
                  fontWeight: 900,
                  fontFamily: "'Arial Black', Arial, sans-serif",
                  color: "#fff",
                  opacity: valOpacity,
                }}
              >
                {bar.value}
                {bar.unit}
              </div>

              {/* Bar container */}
              <div
                style={{
                  width: "100%",
                  flex: 1,
                  background: "#0D2010",
                  borderRadius: "8px 8px 0 0",
                  overflow: "hidden",
                  display: "flex",
                  alignItems: "flex-end",
                }}
              >
                <div
                  style={{
                    width: "100%",
                    height: `${animatedHeight}%`,
                    background: barColors[i],
                    borderRadius: "8px 8px 0 0",
                    transition: "height 0.05s",
                  }}
                />
              </div>

              {/* X label */}
              <div
                style={{
                  fontSize: 22,
                  color: brand.accentLight,
                  fontFamily: "Arial, sans-serif",
                  textTransform: "uppercase",
                  letterSpacing: 1,
                  textAlign: "center",
                  opacity: valOpacity,
                }}
              >
                {bar.label}
              </div>
            </div>
          );
        })}
      </div>

      {/* Note */}
      <div
        style={{
          fontSize: 26,
          color: brand.accentLight,
          fontFamily: "Arial, sans-serif",
          marginTop: 40,
          opacity: noteOpacity,
          textAlign: "center",
        }}
      >
        {note}
      </div>
    </div>
  );
};

// ─── CTA SCENE ─────────────────────────────────────────────────────────────

interface CTASceneProps {
  title: string;
  accentWord?: string;
  subtitle: string;
  channel: string;
  brand: any;
}

export const CTAScene: React.FC<CTASceneProps> = ({
  title,
  accentWord,
  subtitle,
  channel,
  brand,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ring1Scale = interpolate(frame, [0, 90], [1, 1.15], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ring1Opacity = interpolate(frame % 60, [0, 30, 60], [0.15, 0.05, 0.15], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const iconOpacity = fadeUp(frame, fps, 5, 15);
  const titleOpacity = fadeUp(frame, fps, 14, 20);
  const titleY = slideUp(frame, fps, 14, 20);
  const subOpacity = fadeUp(frame, fps, 30, 15);
  const pillOpacity = fadeUp(frame, fps, 42, 15);

  const titleLines = title.split("\n");

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: brand.bgCard,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Pulsing rings */}
      {[600, 800, 1000].map((size, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: size,
            height: size,
            borderRadius: "50%",
            border: `2px solid ${brand.accent}`,
            opacity: ring1Opacity * (1 - i * 0.25),
            transform: `scale(${ring1Scale + i * 0.05})`,
          }}
        />
      ))}

      <div style={{ textAlign: "center", zIndex: 2, padding: "0 120px" }}>
        {/* Icon */}
        <div
          style={{
            width: 80,
            height: 80,
            background: brand.accent,
            borderRadius: "50%",
            margin: "0 auto 32px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: iconOpacity,
          }}
        >
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
          </svg>
        </div>

        {/* Title */}
        <div
          style={{
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            marginBottom: 32,
          }}
        >
          {titleLines.map((line, i) => (
            <div
              key={i}
              style={{
                fontSize: 110,
                fontWeight: 900,
                fontFamily: "'Arial Black', Arial, sans-serif",
                textTransform: "uppercase",
                lineHeight: 1.05,
                color:
                  accentWord && line.includes(accentWord)
                    ? brand.accent
                    : "#fff",
              }}
            >
              {line}
            </div>
          ))}
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontSize: 32,
            color: brand.accentLight,
            fontFamily: "Arial, sans-serif",
            marginBottom: 40,
            opacity: subOpacity,
          }}
        >
          {subtitle}
        </div>

        {/* Channel pill */}
        <div
          style={{
            display: "inline-block",
            border: `2px solid ${brand.accent}`,
            color: brand.accent,
            fontSize: 22,
            letterSpacing: 4,
            textTransform: "uppercase",
            padding: "14px 40px",
            borderRadius: 40,
            fontFamily: "Arial, sans-serif",
            opacity: pillOpacity,
          }}
        >
          {channel}
        </div>
      </div>
    </div>
  );
};
