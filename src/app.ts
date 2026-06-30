import express, { type Request, type Response } from 'express';
import stationRoutes from './modules/stations/station.routes.js';
import measurementRoutes from './modules/measurements/measurement.routes.js';

const app = express();
const port = 3000;

app.use(express.json());

app.get('/', (_req: Request, res: Response) => {
  res.send('Working!');
});

app.use(stationRoutes);
app.use(measurementRoutes);

app.listen(port, () => {
  console.log(`Aplicação rodando na porta ${port}`);
});
