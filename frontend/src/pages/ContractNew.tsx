import { useSearchParams } from "react-router-dom";

import { ContractForm } from "@/components/contracts/ContractForm";

export function ContractNewPage() {
  const [searchParams] = useSearchParams();
  const customerId = searchParams.get("customerId") ?? undefined;

  return <ContractForm initialCustomerId={customerId} />;
}
