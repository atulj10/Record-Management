import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, Loader2 } from "lucide-react";
import { PageContainer } from "@/components/common/PageContainer";
import { PageHeader } from "@/components/common/PageHeader";
import { EmptyState } from "@/components/common/EmptyState";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCreateContract, useContracts } from "@/hooks/useContracts";
import { contractFormSchema, type ContractFormData } from "@/schemas";

export default function ContractsPage() {
  const [open, setOpen] = useState(false);
  const { data: contractsData } = useContracts();
  const createContract = useCreateContract();

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<ContractFormData>({
    resolver: zodResolver(contractFormSchema),
    defaultValues: {
      gstPercentage: 18,
    },
  });

  const contracts = contractsData?.data ?? [];
  const gstPercentage = watch("gstPercentage");
  const subtotal = watch("subtotal");

  const gstAmount = ((subtotal || 0) * (gstPercentage || 0)) / 100;
  const grandTotal = (subtotal || 0) + gstAmount;

  const onSubmit = (data: ContractFormData) => {
    createContract.mutate(
      {
        ...data,
        gstAmount,
        grandTotal,
        items: [
          {
            machineName: "Default Machine",
            procedure: "Default Procedure",
            quantity: 1,
            unitPrice: data.subtotal,
          },
        ],
      },
      {
        onSuccess: () => {
          reset();
          setOpen(false);
        },
      }
    );
  };

  const handleOpenChange = (value: boolean) => {
    if (!value) reset();
    setOpen(value);
  };

  return (
    <PageContainer>
      <PageHeader
        title="Contracts"
        description="Manage your contract records"
        actions={
          <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4" />
                New Contract
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-2xl">
              <form onSubmit={handleSubmit(onSubmit)}>
                <DialogHeader>
                  <DialogTitle>Create New Contract</DialogTitle>
                  <DialogDescription>
                    Fill in the details to create a new contract.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="customerId">Customer ID *</Label>
                      <Input id="customerId" placeholder="Customer ID" {...register("customerId")} />
                      {errors.customerId && (
                        <p className="text-sm text-destructive">{errors.customerId.message}</p>
                      )}
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="contractNumber">Contract Number *</Label>
                      <Input id="contractNumber" placeholder="e.g. AERB-2026-001" {...register("contractNumber")} />
                      {errors.contractNumber && (
                        <p className="text-sm text-destructive">{errors.contractNumber.message}</p>
                      )}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="startDate">Start Date *</Label>
                      <Input id="startDate" type="date" {...register("startDate")} />
                      {errors.startDate && (
                        <p className="text-sm text-destructive">{errors.startDate.message}</p>
                      )}
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="endDate">End Date *</Label>
                      <Input id="endDate" type="date" {...register("endDate")} />
                      {errors.endDate && (
                        <p className="text-sm text-destructive">{errors.endDate.message}</p>
                      )}
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="subtotal">Subtotal *</Label>
                      <Input id="subtotal" type="number" step="0.01" placeholder="0.00" {...register("subtotal", { valueAsNumber: true })} />
                      {errors.subtotal && (
                        <p className="text-sm text-destructive">{errors.subtotal.message}</p>
                      )}
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="gstPercentage">GST % *</Label>
                      <Input id="gstPercentage" type="number" step="0.01" placeholder="18" {...register("gstPercentage", { valueAsNumber: true })} />
                      {errors.gstPercentage && (
                        <p className="text-sm text-destructive">{errors.gstPercentage.message}</p>
                      )}
                    </div>
                    <div className="grid gap-2">
                      <Label>Grand Total</Label>
                      <Input readOnly value={`₹${grandTotal.toFixed(2)}`} className="bg-muted font-semibold" />
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="notes">Notes</Label>
                    <Input id="notes" placeholder="Additional notes" {...register("notes")} />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="button" variant="outline" onClick={() => handleOpenChange(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={createContract.isPending}>
                    {createContract.isPending && <Loader2 className="h-4 w-4 animate-spin" />}
                    Create Contract
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        }
      />
      {contracts.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {contracts.map((contract) => (
            <div key={contract.id} className="rounded-xl border bg-card p-4 shadow-sm">
              <h3 className="font-semibold text-foreground">{contract.contractNumber}</h3>
              <p className="text-sm text-muted-foreground">Status: {contract.status}</p>
              <p className="text-sm font-medium text-primary">₹{contract.grandTotal.toFixed(2)}</p>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          title="No contracts yet"
          description="Create your first contract to get started."
        />
      )}
    </PageContainer>
  );
}