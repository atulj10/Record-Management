import { asyncHandler } from "../utils/asyncHandler";
import { successResponse } from "../utils/apiResponse";
import { queryNumber, queryString } from "../utils/query";
import { contractItemService } from "../services/contractItem.service";

export const listContractItems = asyncHandler(async (req, res) => {
  const result = await contractItemService.listContractItems(
    req.user!.organizationId,
    {
      page: queryNumber(req.query.page),
      limit: queryNumber(req.query.limit),
      search: queryString(req.query.search),
      status: queryString(req.query.status),
      contractId: queryString(req.query.contractId),
      renewalBefore: queryString(req.query.renewalBefore),
      renewalAfter: queryString(req.query.renewalAfter),
      issueBefore: queryString(req.query.issueBefore),
      issueAfter: queryString(req.query.issueAfter),
      sortBy: queryString(req.query.sortBy),
      sortOrder: queryString(req.query.sortOrder),
    }
  );
  res.json(
    successResponse("Contract items fetched successfully.", result.data, result.pagination)
  );
});

export const getContractItemById = asyncHandler(async (req, res) => {
  const item = await contractItemService.getContractItemById(
    req.user!.organizationId,
    req.params.id
  );
  res.json(successResponse("Contract item fetched successfully.", item));
});

export const createContractItem = asyncHandler(async (req, res) => {
  const item = await contractItemService.createContractItem(req.user!, req.body);
  res.status(201).json(successResponse("Contract item created successfully.", item));
});

export const updateContractItem = asyncHandler(async (req, res) => {
  const item = await contractItemService.updateContractItem(
    req.user!,
    req.params.id,
    req.body
  );
  res.json(successResponse("Contract item updated successfully.", item));
});

export const deleteContractItem = asyncHandler(async (req, res) => {
  await contractItemService.deleteContractItem(req.user!, req.params.id);
  res.json(
    successResponse("Contract item deleted successfully.", { id: req.params.id })
  );
});

export const restoreContractItem = asyncHandler(async (req, res) => {
  const item = await contractItemService.restoreContractItem(
    req.user!,
    req.params.id
  );
  res.json(successResponse("Contract item restored successfully.", item));
});
