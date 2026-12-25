export type Overview = {
  desc: string;
  keyConcepts: {
    title: string;
    desc: string;
  }[];
  mainFeatures: string[];
};

export type HowItWorks = {
  desc: string;
  steps: {
    step: number;
  };
};
