import prisma from '../../prisma-client.js';
import type { CreateStationBody, UpdateStationBody } from './station.types.js';

async function createStation(data: CreateStationBody) {
  return prisma.station.create({
    data: {
      identifier: data.identifier,
      name: data.name,
    },
  });
}

async function updateStation(data: UpdateStationBody) {
  return prisma.station.update({
    where: { id: data.id },
    data: {
      identifier: data.identifier,
      name: data.name,
    }
  });
}

async function deleteStation(id: number) {
  return prisma.station.delete({
    where: { id }
  });
}

async function listStations() {
  return prisma.station.findMany();
}

export const stationService = {
  createStation,
  listStations,
  deleteStation,
  updateStation
};
