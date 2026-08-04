import { asyncHandler } from "../utils/asyncHandler";
import { successResponse } from "../utils/apiResponse";
import { queryNumber, queryString } from "../utils/query";
import { userService } from "../services/user.service";

export const listUsers = asyncHandler(async (req, res) => {
  const result = await userService.listUsers(req.user!.organizationId, {
    page: queryNumber(req.query.page),
    limit: queryNumber(req.query.limit),
    search: queryString(req.query.search),
    role: queryString(req.query.role),
    sortBy: queryString(req.query.sortBy),
    sortOrder: queryString(req.query.sortOrder),
  });
  res.json(successResponse("Users fetched successfully.", result.data, result.pagination));
});

export const getUserById = asyncHandler(async (req, res) => {
  const user = await userService.getUserById(
    req.user!.organizationId,
    req.params.id
  );
  res.json(successResponse("User fetched successfully.", user));
});

export const createUser = asyncHandler(async (req, res) => {
  const user = await userService.createUser(req.user!, req.body);
  res.status(201).json(successResponse("User created successfully.", user));
});

export const updateUser = asyncHandler(async (req, res) => {
  const user = await userService.updateUser(req.user!, req.params.id, req.body);
  res.json(successResponse("User updated successfully.", user));
});

export const deleteUser = asyncHandler(async (req, res) => {
  await userService.deleteUser(req.user!, req.params.id);
  res.json(successResponse("User deleted successfully.", { id: req.params.id }));
});

export const restoreUser = asyncHandler(async (req, res) => {
  const user = await userService.restoreUser(req.user!, req.params.id);
  res.json(successResponse("User restored successfully.", user));
});
