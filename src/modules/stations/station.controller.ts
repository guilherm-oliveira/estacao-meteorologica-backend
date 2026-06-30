import type { Request, Response } from 'express';
import { stationService } from './station.service.js';
import type { CreateStationBody, UpdateStationBody } from './station.types.js';

async function create(req: Request<unknown, unknown, CreateStationBody>, res: Response) {
  try {
    const station = await stationService.createStation(req.body);

    return res.json(station);
  } catch {
    return res.status(500).json({ error: 'Erro ao criar estação.' });
  }
}

async function update(req: Request<unknown, unknown, UpdateStationBody>, res: Response) {
  try {
    const station = await stationService.updateStation(req.body);

    return res.json(station);
  } catch {
    return res.status(500).json({ error: 'Erro ao criar estação.' });
  }
}

async function list(_req: Request, res: Response) {
  try {
    const stations = await stationService.listStations();

    return res.json(stations);
  } catch(error) {
    console.log('Erro ao buscar estações: ', error)
    return res.status(500).json({ error: 'Erro ao buscar estações.' });
  }
}

async function remove(req: Request<{ id: string }>, res: Response) {
  try {
    const id = Number(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({ error: 'ID inválido' });
    }

    await stationService.deleteStation(id);

    return res.status(204).send();
  } catch {
    return res.status(500).json({ error: 'Erro ao deletar estação.' });
  }
}

export const stationController = {
  create,
  list,
  remove,
  update
};
