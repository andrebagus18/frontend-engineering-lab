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
    title: string;
    desc: string;
  }[];
  rules: {
    field: string;
    validation: string;
  }[];
};

export type DataFLow = {
  desc: string;
  flows: {
    title: string;
    dedsc: string;
  }[];
  stateRespon: {
    state: string;
    responsibility: string;
  }[];
};

export type EdgeCases = {
  desc: string;
  cases: {
    title: string;
    desc: string;
  }[];
};

export type DocumentationData = {
  overview: Overview;
  howitworks: HowItWorks;
  dataflow: DataFLow;
  edgecases: EdgeCases;
};
