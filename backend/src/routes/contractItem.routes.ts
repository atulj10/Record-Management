import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware";
import { authorize } from "../middlewares/authorize.middleware";
import { validate } from "../middlewares/validate.middleware";
import { ROLES } from "../constants/roles";
import {
  createContractItemSchema,
  updateContractItemSchema,
} from "../validators/contractItem.validator";
import {
  createContractItem,
  deleteContractItem,
  getContractItemById,
  listContractItems,
  restoreContractItem,
  updateContractItem,
} from "../controllers/contractItem.controller";

const router = Router();

router.get("/", authenticate, listContractItems);
router.get("/:id", authenticate, getContractItemById);
router.post(
  "/",
  authenticate,
  validate(createContractItemSchema),
  createContractItem
);
router.put(
  "/:id",
  authenticate,
  validate(updateContractItemSchema),
  updateContractItem
);
router.delete("/:id", authenticate, deleteContractItem);
router.post(
  "/:id/restore",
  authenticate,
  authorize(ROLES.OWNER, ROLES.ADMIN),
  restoreContractItem
);

export default router;
