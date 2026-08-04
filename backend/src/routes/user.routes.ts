import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware";
import { authorize } from "../middlewares/authorize.middleware";
import { validate } from "../middlewares/validate.middleware";
import { ROLES } from "../constants/roles";
import {
  createUserSchema,
  updateUserSchema,
} from "../validators/user.validator";
import {
  createUser,
  deleteUser,
  getUserById,
  listUsers,
  restoreUser,
  updateUser,
} from "../controllers/user.controller";

const router = Router();

router.get("/", authenticate, listUsers);
router.get("/:id", authenticate, getUserById);
router.post(
  "/",
  authenticate,
  authorize(ROLES.OWNER, ROLES.ADMIN),
  validate(createUserSchema),
  createUser
);
router.put(
  "/:id",
  authenticate,
  authorize(ROLES.OWNER, ROLES.ADMIN),
  validate(updateUserSchema),
  updateUser
);
router.delete(
  "/:id",
  authenticate,
  authorize(ROLES.OWNER, ROLES.ADMIN),
  deleteUser
);
router.post(
  "/:id/restore",
  authenticate,
  authorize(ROLES.OWNER, ROLES.ADMIN),
  restoreUser
);

export default router;
