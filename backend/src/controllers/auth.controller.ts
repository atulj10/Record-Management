import { asyncHandler } from "../utils/asyncHandler";
import { successResponse } from "../utils/apiResponse";
import { authService } from "../services/auth.service";

export const register = asyncHandler(async (req, res) => {
  const data = await authService.register(req.body);
  res.status(201).json(
    successResponse("Organization registered successfully.", data)
  );
});

export const login = asyncHandler(async (req, res) => {
  const data = await authService.login(req.body);
  res.json(successResponse("Login successful.", data));
});

export const me = asyncHandler(async (req, res) => {
  const user = req.user as { userId: string; organizationId: string };
  const data = await authService.me(user.userId, user.organizationId);
  res.json(successResponse("Current user fetched successfully.", data));
});
