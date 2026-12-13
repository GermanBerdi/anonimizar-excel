import { Router, type NextFunction, type Request, type Response } from "express";

import * as models from "../../../models/models.js";

const router = Router();

router.get("/", (_req: Request, res: Response, next: NextFunction): void => {
  try {
    res.status(models.enums.HttpStatus.OK).json({ message: "API is up" });
  } catch (error) {
    next(error);
  }
});

export default router;
