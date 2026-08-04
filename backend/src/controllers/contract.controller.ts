import { asyncHandler } from "../utils/asyncHandler";
import { successResponse } from "../utils/apiResponse";
import { queryNumber, queryString } from "../utils/query";
import { contractService } from "../services/contract.service";

export const listContracts = asyncHandler(async (req, res) => {
  const result = await contractService.listContracts(req.user!.organizationId, {
    page: queryNumber(req.query.page),
    limit: queryNumber(req.query.limit),
    search: queryString(req.query.search),
    status: queryString(req.query.status),
    customerId: queryString(req.query.customerId),
    dateFrom: queryString(req.query.dateFrom),
    dateTo: queryString(req.query.dateTo),
    sortBy: queryString(req.query.sortBy),
    sortOrder: queryString(req.query.sortOrder),
  });
  res.json(
    successResponse("Contracts fetched successfully.", result.data, result.pagination)
  );
});

export const getContractById = asyncHandler(async (req, res) => {
  const contract = await contractService.getContractById(
    req.user!.organizationId,
    req.params.id
  );
  res.json(successResponse("Contract fetched successfully.", contract));
});

export const createContract = asyncHandler(async (req, res) => {
  const contract = await contractService.createContract(req.user!, req.body);
  res.status(201).json(successResponse("Contract created successfully.", contract));
});

export const updateContract = asyncHandler(async (req, res) => {
  const contract = await contractService.updateContract(
    req.user!,
    req.params.id,
    req.body
  );
  res.json(successResponse("Contract updated successfully.", contract));
});

export const deleteContract = asyncHandler(async (req, res) => {
  await contractService.deleteContract(req.user!, req.params.id);
  res.json(
    successResponse("Contract deleted successfully.", { id: req.params.id })
  );
});

export const restoreContract = asyncHandler(async (req, res) => {
  const contract = await contractService.restoreContract(req.user!, req.params.id);
  res.json(successResponse("Contract restored successfully.", contract));
});
