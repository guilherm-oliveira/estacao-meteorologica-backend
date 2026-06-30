import express, { type Request, type Response } from 'express';
import stationRoutes from './modules/stations/station.routes.js';
import measurementRoutes from './modules/measurements/measurement.routes.js';

const app = express();
const port = Number(process.env.PORT) || 3000;

app.use(express.json());

app.get('/', (_req: Request, res: Response) => {
  res.send('Working!');
});

app.use(stationRoutes);
app.use(measurementRoutes);

app.listen(port, '0.0.0.0', () => {
  console.log("Server running on port", port);
});