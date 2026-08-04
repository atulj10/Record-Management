import type { Prisma } from "@prisma/client";
import prisma from "../config/prisma";
import { NotFoundError } from "./errors";

type DbClient = Prisma.TransactionClient | typeof prisma;

const pad = (value: number): string => String(value).padStart(4, "0");

export const generateContractNumber = async (
  organizationId: string,
  client: DbClient = prisma
): Promise<string> => {
  const organization = await client.organization.findUnique({
    where: { id: organizationId },
    select: { abbreviation: true },
  });

  if (!organization) {
    throw new NotFoundError("Organization not found.");
  }

  const abbreviation = organization.abbreviation.toUpperCase();
  const year = new Date().getFullYear();

  const contracts = await client.contract.findMany({
    where: {
      organization_id: organizationId,
      contract_number: { contains: `/${year}/` },
    },
    select: { contract_number: true },
  });

  let maxSequence = 0;
  for (const contract of contracts) {
    const parts = contract.contract_number.split("/");
    const sequence = Number(parts[parts.length - 1]);
    if (Number.isInteger(sequence) && sequence > maxSequence) {
      maxSequence = sequence;
    }
  }

  return `${abbreviation}/${year}/${pad(maxSequence + 1)}`;
};
