export type EquipmentData = {
  'Equipment Name': string;
  Type: string;
  Flowrate: number;
  Pressure: number;
  Temperature: number;
};

export type TypeDistribution = {
  type: string;
  count: number;
  avgPressure: number;
  avgTemperature: number;
  avgFlowrate: number;
};

export type AnalysisResult = {
  totalCount: number;
  averages: {
    flowrate: number;
    pressure: number;
    temperature: number;
  };
  typeDistribution: TypeDistribution[];
};

export type HistoryItem = {
  id: string;
  name: string;
  timestamp: string;
  csvText: string;
  data: EquipmentData[];
  analysis: AnalysisResult;
};

export type AIAnalysis = {
  summary: string;
  keyInsights: string[];
  recommendations: string[];
};
