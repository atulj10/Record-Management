import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware";
import { authorize } from "../middlewares/authorize.middleware";
import { validate } from "../middlewares/validate.middleware";
import { ROLES } from "../constants/roles";
import {
  createContractSchema,
  updateContractSchema,
} from "../validators/contract.validator";
import {
  createContract,
  deleteContract,
  getContractById,
  listContracts,
  restoreContract,
  updateContract,
} from "../controllers/contract.controller";

const router = Router();

router.get("/", authenticate, listContracts);
router.get("/:id", authenticate, getContractById);
router.post("/", authenticate, validate(createContractSchema), createContract);
router.put(
  "/:id",
  authenticate,
  validate(updateContractSchema),
  updateContract
);
router.delete("/:id", authenticate, deleteContract);
router.post(
  "/:id/restore",
  authenticate,
  authorize(ROLES.OWNER, ROLES.ADMIN),
  restoreContract
);

export default router;
