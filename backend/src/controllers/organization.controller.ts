import { asyncHandler } from "../utils/asyncHandler";
import { successResponse } from "../utils/apiResponse";
import { organizationService } from "../services/organization.service";

export const getOrganization = asyncHandler(async (req, res) => {
  const organization = await organizationService.getOrganization(
    req.user!.organizationId
  );
  res.json(successResponse("Organization fetched successfully.", organization));
});

export const updateOrganization = asyncHandler(async (req, res) => {
  const organization = await organizationService.updateOrganization(
    req.user!.organizationId,
    req.body
  );
  res.json(successResponse("Organization updated successfully.", organization));
});

export const deleteOrganization = asyncHandler(async (req, res) => {
  await organizationService.deleteOrganization(req.user!.organizationId);
  res.json(
    successResponse("Organization deleted successfully.", {
      id: req.user!.organizationId,
    })
  );
});
