import { Router } from 'express';
import { stationController } from './station.controller.js';

const stationRoutes = Router();

stationRoutes.post('/station', stationController.create);
stationRoutes.delete('/station/:id', stationController.remove);
stationRoutes.get('/stations', stationController.list);
stationRoutes.patch('/station', stationController.update);

export default stationRoutes;
