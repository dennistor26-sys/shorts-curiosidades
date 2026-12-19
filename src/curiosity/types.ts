export type Word = { text: string; start: number; end: number };

export type VoiceClip = {
  src: string;
  from: number;
  durationInFrames: number;
  words: Word[];
};

export type HookSceneData = {
  type: "hook";
  durationInFrames: number;
  emoji: string;
  kicker: string;
  title: string;
  voice: VoiceClip;
};

export type FactSceneData = {
  type: "fact";
  n: number;
  durationInFrames: number;
  emoji: string;
  headline: Word[];
  detail: Word[];
  detailFrom: number;
  voices: VoiceClip[];
};

export type CtaSceneData = {
  type: "cta";
  durationInFrames: number;
  question: string;
  voice: VoiceClip;
};

export type SceneData = HookSceneData | FactSceneData | CtaSceneData;

export type ShortData = {
  id: string;
  accent: string;
  accent2: string;
  fps: number;
  transition: number;
  durationInFrames: number;
  voiceVolume: number;
  music: string;
  scenes: SceneData[];
  sfx: { src: string; from: number; volume: number }[];
};
