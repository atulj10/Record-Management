import { asyncHandler } from "../utils/asyncHandler";
import { successResponse } from "../utils/apiResponse";
import { queryNumber, queryString } from "../utils/query";
import { serviceService } from "../services/service.service";

export const listServices = asyncHandler(async (req, res) => {
  const result = await serviceService.listServices(req.user!.organizationId, {
    page: queryNumber(req.query.page),
    limit: queryNumber(req.query.limit),
    search: queryString(req.query.search),
    name: queryString(req.query.name),
    sortBy: queryString(req.query.sortBy),
    sortOrder: queryString(req.query.sortOrder),
  });
  res.json(
    successResponse("Services fetched successfully.", result.data, result.pagination)
  );
});

export const getServiceById = asyncHandler(async (req, res) => {
  const service = await serviceService.getServiceById(
    req.user!.organizationId,
    req.params.id
  );
  res.json(successResponse("Service fetched successfully.", service));
});

export const createService = asyncHandler(async (req, res) => {
  const service = await serviceService.createService(
    req.user!.organizationId,
    req.body
  );
  res.status(201).json(successResponse("Service created successfully.", service));
});

export const updateService = asyncHandler(async (req, res) => {
  const service = await serviceService.updateService(
    req.user!.organizationId,
    req.params.id,
    req.body
  );
  res.json(successResponse("Service updated successfully.", service));
});

export const deleteService = asyncHandler(async (req, res) => {
  await serviceService.deleteService(req.user!.organizationId, req.params.id);
  res.json(
    successResponse("Service deleted successfully.", { id: req.params.id })
  );
});

export const restoreService = asyncHandler(async (req, res) => {
  const service = await serviceService.restoreService(
    req.user!.organizationId,
    req.params.id
  );
  res.json(successResponse("Service restored successfully.", service));
});
