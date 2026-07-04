import prisma from '../../prisma-client.js'
import { CreateMeasurementBody, DeleteMeasurementBody } from "./measurment.types.js";

async function createMeasurement(data: CreateMeasurementBody) {
  return prisma.measurement.create({
    data: {
      stationIdentifier: data.stationIdentifier,
      temperature: data.temperature,
      humidity: data.humidity,
      measuredAt: data.measuredAt
    }
  })
}

async function deleteMeasurements({ id, fromId, toId, estacao }: DeleteMeasurementBody) {
  return prisma.measurement.deleteMany({
    where: {
      stationIdentifier: estacao,
      id: id 
        ? { in: [id] }          // id único
        : { gte: fromId, lte: toId }  // intervalo
    }
  });
}

async function listMeasurment({ estacao, initialDate, finalDate }: { estacao: string, initialDate?: string, finalDate?: string }) {
  const initial = initialDate ? new Date(initialDate) : undefined;
  const end = finalDate ? new Date(finalDate) : undefined;
  
  if (end) {
    end.setDate(end.getDate() + 1);
  }

  const dateFilter = (initial || end) && {
    measuredAt: {
      gte: initial,
      lte: end,
    },
  };

  const [count, measurements] = await Promise.all([
    prisma.measurement.count({
      where: { stationIdentifier: estacao },
    }),
    prisma.measurement.findMany({
      where: {
        stationIdentifier: estacao,
        ...dateFilter,
      },
      orderBy: { measuredAt: 'desc' },
    }),
  ]);

  return {
    measurements,
    count,
  };
}

export const measurementService = {
  createMeasurement,
  listMeasurment,
  deleteMeasurements
}