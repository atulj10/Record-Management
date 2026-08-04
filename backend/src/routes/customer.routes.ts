import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware";
import { authorize } from "../middlewares/authorize.middleware";
import { validate } from "../middlewares/validate.middleware";
import { ROLES } from "../constants/roles";
import {
  createCustomerSchema,
  updateCustomerSchema,
} from "../validators/customer.validator";
import {
  createCustomer,
  deleteCustomer,
  getCustomerById,
  listCustomers,
  restoreCustomer,
  updateCustomer,
} from "../controllers/customer.controller";

const router = Router();

router.get("/", authenticate, listCustomers);
router.get("/:id", authenticate, getCustomerById);
router.post("/", authenticate, validate(createCustomerSchema), createCustomer);
router.put(
  "/:id",
  authenticate,
  validate(updateCustomerSchema),
  updateCustomer
);
router.delete("/:id", authenticate, deleteCustomer);
router.post(
  "/:id/restore",
  authenticate,
  authorize(ROLES.OWNER, ROLES.ADMIN),
  restoreCustomer
);

export default router;
