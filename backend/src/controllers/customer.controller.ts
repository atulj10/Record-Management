import { asyncHandler } from "../utils/asyncHandler";
import { successResponse } from "../utils/apiResponse";
import { queryNumber, queryString } from "../utils/query";
import { customerService } from "../services/customer.service";

export const listCustomers = asyncHandler(async (req, res) => {
  const result = await customerService.listCustomers(req.user!.organizationId, {
    page: queryNumber(req.query.page),
    limit: queryNumber(req.query.limit),
    search: queryString(req.query.search),
    name: queryString(req.query.name),
    email: queryString(req.query.email),
    sortBy: queryString(req.query.sortBy),
    sortOrder: queryString(req.query.sortOrder),
  });
  res.json(
    successResponse("Customers fetched successfully.", result.data, result.pagination)
  );
});

export const getCustomerById = asyncHandler(async (req, res) => {
  const customer = await customerService.getCustomerById(
    req.user!.organizationId,
    req.params.id
  );
  res.json(successResponse("Customer fetched successfully.", customer));
});

export const createCustomer = asyncHandler(async (req, res) => {
  const customer = await customerService.createCustomer(
    req.user!.organizationId,
    req.body
  );
  res.status(201).json(successResponse("Customer created successfully.", customer));
});

export const updateCustomer = asyncHandler(async (req, res) => {
  const customer = await customerService.updateCustomer(
    req.user!.organizationId,
    req.params.id,
    req.body
  );
  res.json(successResponse("Customer updated successfully.", customer));
});

export const deleteCustomer = asyncHandler(async (req, res) => {
  await customerService.deleteCustomer(req.user!.organizationId, req.params.id);
  res.json(
    successResponse("Customer deleted successfully.", { id: req.params.id })
  );
});

export const restoreCustomer = asyncHandler(async (req, res) => {
  const customer = await customerService.restoreCustomer(
    req.user!.organizationId,
    req.params.id
  );
  res.json(successResponse("Customer restored successfully.", customer));
});
