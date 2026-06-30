export type CreateMeasurementBody = {
  stationIdentifier: string;
  temperature: number;
  humidity: number;
  measuredAt: string;
};

export type DeleteMeasurementBody = {
  estacao: string;
  id?: number;
  fromId?: number;
  toId?: number;
};
