import React from "react";
import { Composition } from "remotion";
import { CashflowVideo } from "./Video";
import videoData from "./data.json";

export const RemotionRoot: React.FC = () => {
  const fps = videoData.meta.fps;
  const totalFrames = videoData.scenes.reduce(
    (acc, scene) => acc + scene.durationSec * fps,
    0
  );

  return (
    <Composition
      id="CashflowAcademy"
      component={CashflowVideo}
      durationInFrames={totalFrames}
      fps={fps}
      width={videoData.meta.width}
      height={videoData.meta.height}
      defaultProps={{ data: videoData }}
    />
  );
};
