import React from "react";
import { Audio, Sequence, useCurrentFrame, useVideoConfig, staticFile } from "remotion";
import {
  HookScene,
  StatsScene,
  RuleScene,
  ChartScene,
  CTAScene,
} from "./scenes/Scenes";
import { Captions } from "./components/Captions";

interface VideoData {
  meta: any;
  brand: any;
  audio: { file: string; timepoints: { markName: string; timeSeconds: number }[] };
  scenes: any[];
}

interface CashflowVideoProps {
  data: VideoData;
}

export const CashflowVideo: React.FC<CashflowVideoProps> = ({ data }) => {
  const { fps } = useVideoConfig();
  const { brand, audio, scenes } = data;

  // Build scene timeline — calculate start frame for each scene
  let cursor = 0;
  const timeline = scenes.map((scene) => {
    const startFrame = cursor;
    const durationFrames = scene.durationSec * fps;
    cursor += durationFrames;
    return { scene, startFrame, durationFrames };
  });

  const renderScene = (scene: any) => {
    switch (scene.type) {
      case "hook":
        return (
          <HookScene
            eyebrow={scene.eyebrow}
            title={scene.title}
            subtitle={scene.subtitle}
            accentWord={scene.accentWord}
            brand={brand}
          />
        );
      case "stats":
        return (
          <StatsScene
            label={scene.label}
            items={scene.items}
            brand={brand}
          />
        );
      case "rule":
        return (
          <RuleScene
            number={scene.number}
            tag={scene.tag}
            title={scene.title}
            accentWord={scene.accentWord}
            description={scene.description}
            brand={brand}
          />
        );
      case "chart":
        return (
          <ChartScene
            label={scene.label}
            note={scene.note}
            bars={scene.bars}
            brand={brand}
          />
        );
      case "cta":
        return (
          <CTAScene
            title={scene.title}
            accentWord={scene.accentWord}
            subtitle={scene.subtitle}
            channel={scene.channel}
            brand={brand}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div style={{ width: "100%", height: "100%", background: brand.bg, position: "relative" }}>
      {/* Audio track */}
      <Audio src={staticFile("audio.mp3")} />

      {/* Scene sequences */}
      {timeline.map(({ scene, startFrame, durationFrames }) => (
        <Sequence
          key={scene.id}
          from={startFrame}
          durationInFrames={durationFrames}
        >
          {renderScene(scene)}
        </Sequence>
      ))}

      {/* Captions overlay — always on top */}
      <Captions timepoints={audio.timepoints} brand={brand} />
    </div>
  );
};
