import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware";
import { authorize } from "../middlewares/authorize.middleware";
import { validate } from "../middlewares/validate.middleware";
import { ROLES } from "../constants/roles";
import { updateOrganizationSchema } from "../validators/organization.validator";
import {
  deleteOrganization,
  getOrganization,
  updateOrganization,
} from "../controllers/organization.controller";

const router = Router();

router.get("/", authenticate, getOrganization);
router.put(
  "/",
  authenticate,
  authorize(ROLES.OWNER),
  validate(updateOrganizationSchema),
  updateOrganization
);
router.delete("/", authenticate, authorize(ROLES.OWNER), deleteOrganization);

export default router;
