import { useParams } from "react-router-dom";

import { ContractForm } from "@/components/contracts/ContractForm";

export function ContractEditPage() {
  const { id } = useParams<{ id: string }>();

  return <ContractForm contractId={id} />;
}
