-- DropIndex
DROP INDEX "Contract_contract_number_key";

-- CreateIndex
CREATE UNIQUE INDEX "Contract_organization_id_contract_number_key" ON "Contract"("organization_id", "contract_number");
