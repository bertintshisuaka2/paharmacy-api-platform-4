import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Plus, FileText } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function Prescriptions() {
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    patientId: "",
    medication: "",
    dosage: "",
    quantity: "",
    prescribedBy: "",
  });

  const { data: prescriptions, isLoading } = trpc.prescriptions.list.useQuery();
  const { data: patients } = trpc.patients.list.useQuery();
  const utils = trpc.useUtils();

  const createMutation = trpc.prescriptions.create.useMutation({
    onSuccess: () => {
      toast.success("Prescription added successfully");
      setIsDialogOpen(false);
      setFormData({ patientId: "", medication: "", dosage: "", quantity: "", prescribedBy: "" });
      utils.prescriptions.list.invalidate();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to add prescription");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const quantity = parseInt(formData.quantity);
    if (isNaN(quantity) || quantity <= 0) {
      toast.error("Please enter a valid quantity");
      return;
    }
    createMutation.mutate({
      patientId: parseInt(formData.patientId),
      medicationName: formData.medication,
      dosage: formData.dosage,
      quantity: quantity,
      prescribedBy: formData.prescribedBy,
      refillsRemaining: 3,
    });
  };

  const filteredPrescriptions = prescriptions?.filter(
    (rx) => statusFilter === "all" || rx.status === statusFilter
  );

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { variant: "default" | "secondary" | "destructive" | "outline"; className?: string }> = {
      pending: { variant: "outline", className: "bg-sky-100 text-sky-800 border-sky-400" },
      active: { variant: "default", className: "bg-sky-600 text-white" },
      filled: { variant: "secondary", className: "bg-sky-700 text-white border-sky-700" },
      expired: { variant: "secondary" },
      cancelled: { variant: "destructive" },
    };
    const config = variants[status] || { variant: "secondary" };
    return (
      <Badge variant={config.variant} className={`capitalize ${config.className || ""}`}>
        {status}
      </Badge>
    );
  };

  const formatDate = (date: Date | string) => {
    return new Date(date).toLocaleDateString();
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <Skeleton className="h-8 w-48 mb-2" />
            <Skeleton className="h-4 w-96" />
          </div>
          <Skeleton className="h-10 w-32" />
        </div>
        <Card>
          <CardHeader>
            <Skeleton className="h-6 w-32" />
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[...Array(5)].map((_, i) => (
                <Skeleton key={i} className="h-12 w-full" />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Prescriptions</h1>
          <p className="text-muted-foreground">Manage and track prescription orders</p>
        </div>
        <Button onClick={() => setIsDialogOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />
          New Prescription
        </Button>
      </div>

      {/* Professional Section Photo */}
      <div className="w-full h-64 rounded-lg overflow-hidden shadow-md">
        <img
          src="/prescriptions-section.jpg"
          alt="Pharmacist reviewing prescriptions and medications"
          className="w-full h-full object-cover"
        />
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Prescription Records</CardTitle>
              <CardDescription>
                {filteredPrescriptions?.length || 0} prescription
                {filteredPrescriptions?.length !== 1 ? "s" : ""}
              </CardDescription>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="filled">Filled</SelectItem>
                <SelectItem value="expired">Expired</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          {filteredPrescriptions && filteredPrescriptions.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Prescription #</TableHead>
                  <TableHead>Medication</TableHead>
                  <TableHead>Dosage</TableHead>
                  <TableHead>Quantity</TableHead>
                  <TableHead>Prescribed By</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Expiry</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPrescriptions.map((rx) => (
                  <TableRow key={rx.id}>
                    <TableCell className="font-mono text-sm">{rx.prescriptionNumber}</TableCell>
                    <TableCell className="font-medium">{rx.medicationName}</TableCell>
                    <TableCell>{rx.dosage}</TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <div>{rx.quantity}</div>
                        <div className="text-muted-foreground text-xs">
                          {rx.refillsRemaining} refill{rx.refillsRemaining !== 1 ? "s" : ""} left
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{rx.prescribedBy}</TableCell>
                    <TableCell className="text-sm">{formatDate(rx.prescribedDate)}</TableCell>
                    <TableCell className="text-sm">{formatDate(rx.expiryDate)}</TableCell>
                    <TableCell>{getStatusBadge(rx.status)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="text-center py-12">
              <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">
                {statusFilter === "all" ? "No prescriptions found" : `No ${statusFilter} prescriptions`}
              </h3>
              <p className="text-muted-foreground mb-4">
                {statusFilter === "all"
                  ? "Get started by adding your first prescription"
                  : "Try selecting a different status filter"}
              </p>
              {statusFilter === "all" && (
                <Button onClick={() => setIsDialogOpen(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  New Prescription
                </Button>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Add Prescription Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>New Prescription</DialogTitle>
            <DialogDescription>
              Create a new prescription order
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit}>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="patientId">Patient *</Label>
                <Select value={formData.patientId} onValueChange={(value) => setFormData({ ...formData, patientId: value })} required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a patient" />
                  </SelectTrigger>
                  <SelectContent>
                    {patients?.map((patient) => (
                      <SelectItem key={patient.id} value={patient.id.toString()}>
                        {patient.firstName} {patient.lastName}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="medication">Medication *</Label>
                <Input
                  id="medication"
                  placeholder="e.g., Amoxicillin"
                  value={formData.medication}
                  onChange={(e) => setFormData({ ...formData, medication: e.target.value })}
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="dosage">Dosage *</Label>
                  <Input
                    id="dosage"
                    placeholder="e.g., 500mg"
                    value={formData.dosage}
                    onChange={(e) => setFormData({ ...formData, dosage: e.target.value })}
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="quantity">Quantity *</Label>
                  <Input
                    id="quantity"
                    type="number"
                    min="1"
                    placeholder="e.g., 30"
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="prescribedBy">Prescribed By *</Label>
                <Input
                  id="prescribedBy"
                  placeholder="e.g., Dr. Smith"
                  value={formData.prescribedBy}
                  onChange={(e) => setFormData({ ...formData, prescribedBy: e.target.value })}
                  required
                />
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={createMutation.isPending}>
                {createMutation.isPending ? "Creating..." : "Create Prescription"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
