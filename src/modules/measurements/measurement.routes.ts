import { Router } from "express";
import { measurementController } from "./measurement.controller.js";

const measurementRoutes = Router();

measurementRoutes.post('/measurement', measurementController.create);
measurementRoutes.delete('/measurements', measurementController.remove);
measurementRoutes.get('/measurements', measurementController.list);

export default measurementRoutes;