import type Konva from "konva";

export const stageRef: {
  stage: Konva.Stage | null;
  // the part of the stage that holds the image, and the pixelRatio that restores real size
  region: {
    x: number;
    y: number;
    width: number;
    height: number;
    pixelRatio: number;
  } | null;
} = { stage: null, region: null };
