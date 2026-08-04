import { Router } from "express";
import { ROUTES } from "../constants/routes";
import authRoutes from "./auth.routes";
import organizationRoutes from "./organization.routes";
import userRoutes from "./user.routes";
import customerRoutes from "./customer.routes";
import serviceRoutes from "./service.routes";
import contractRoutes from "./contract.routes";
import contractItemRoutes from "./contractItem.routes";

const router = Router();

router.get(ROUTES.HEALTH, (_req, res) => {
  res.json({
    success: true,
    message: "OK",
    data: { status: "healthy", timestamp: new Date().toISOString() },
  });
});

router.use(ROUTES.AUTH, authRoutes);
router.use(ROUTES.ORGANIZATION, organizationRoutes);
router.use(ROUTES.USERS, userRoutes);
router.use(ROUTES.CUSTOMERS, customerRoutes);
router.use(ROUTES.SERVICES, serviceRoutes);
router.use(ROUTES.CONTRACTS, contractRoutes);
router.use(ROUTES.CONTRACT_ITEMS, contractItemRoutes);

export default router;
