export type CreateStationBody = {
  identifier: string;
  name: string;
};

export type UpdateStationBody = {
  id: number;
  identifier?: string;
  name?: string;
};
