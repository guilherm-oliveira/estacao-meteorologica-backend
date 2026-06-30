import type { Request, Response } from 'express';
import { CreateMeasurementBody, DeleteMeasurementBody } from "./measurment.types.js";
import { measurementService } from './measurement.service.js';

async function create(req: Request<unknown, unknown, CreateMeasurementBody>, res: Response) {
  try {
    const measurement = await measurementService.createMeasurement(req.body);

    return res.json(measurement);
  }  catch {
    return res.status(500).json({ error: 'Erro ao registrar leitura.'});
  }
}

async function remove(req: Request<unknown, unknown, DeleteMeasurementBody>, res: Response) {
  try {
    const { id, fromId, toId, estacao } = req.body;

    if (!estacao) {
      return res.status(400).json({ error: 'Informe a estação.' });
    }

    if (!id && (!fromId || !toId)) {
      return res.status(400).json({ error: 'Informe id ou fromId+toId.' });
    }

    const result = await measurementService.deleteMeasurements({ id, fromId, toId, estacao });

    return res.json({ deleted: result.count });
  } catch {
    return res.status(500).json({ error: 'Erro ao deletar leitura.' });
  }
}

// precisa definir como as medidas serão lidas ( rota específica? )
async function list(req: Request, res: Response) {
  try {
    const { estacao, initialDate, finalDate } = req.query as { estacao: string, initialDate: string, finalDate: string };
    
    if (!estacao) {
      return res.status(400).json({ error: 'Identifique a estação - .../measurements?estacao=exemplo' });
    }

    const measurements = await measurementService.listMeasurment({ estacao, initialDate, finalDate });

    return res.json(measurements);
  } catch {
    return res.status(500).json({ error: 'Erro ao buscar leituras.'})
  }
}

export const measurementController = {
  create,
  list,
  remove
}