import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware";
import { authorize } from "../middlewares/authorize.middleware";
import { validate } from "../middlewares/validate.middleware";
import { ROLES } from "../constants/roles";
import {
  createServiceSchema,
  updateServiceSchema,
} from "../validators/service.validator";
import {
  createService,
  deleteService,
  getServiceById,
  listServices,
  restoreService,
  updateService,
} from "../controllers/service.controller";

const router = Router();

router.get("/", authenticate, listServices);
router.get("/:id", authenticate, getServiceById);
router.post("/", authenticate, validate(createServiceSchema), createService);
router.put("/:id", authenticate, validate(updateServiceSchema), updateService);
router.delete("/:id", authenticate, deleteService);
router.post(
  "/:id/restore",
  authenticate,
  authorize(ROLES.OWNER, ROLES.ADMIN),
  restoreService
);

export default router;
