export const buildSearchFilter = (
  fields: string[],
  search?: string
): Record<string, unknown> | undefined => {
  const term = search?.trim();
  if (!term) return undefined;
  return {
    OR: fields.map((field) => ({ [field]: { contains: term } })),
  };
};
