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
import { Plus, Search, Package, AlertCircle, Pencil } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";

export default function Inventory() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [formData, setFormData] = useState({
    medicationName: "",
    quantityInStock: "",
    manufacturer: "",
  });

  const { data: inventory, isLoading } = trpc.inventory.list.useQuery();
  const utils = trpc.useUtils();

  const createMutation = trpc.inventory.create.useMutation({
    onSuccess: () => {
      toast.success("Inventory item added successfully");
      setIsDialogOpen(false);
      setEditingItem(null);
      setFormData({ medicationName: "", quantityInStock: "", manufacturer: "" });
      utils.inventory.list.invalidate();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to add inventory item");
    },
  });

  const updateMutation = trpc.inventory.update.useMutation({
    onSuccess: () => {
      toast.success("Inventory item updated successfully");
      setIsDialogOpen(false);
      setEditingItem(null);
      setFormData({ medicationName: "", quantityInStock: "", manufacturer: "" });
      utils.inventory.list.invalidate();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to update inventory item");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const quantity = parseInt(formData.quantityInStock);
    if (isNaN(quantity) || quantity <= 0) {
      toast.error("Please enter a valid quantity");
      return;
    }
    
    if (editingItem) {
      updateMutation.mutate({
        id: editingItem.id,
        medicationName: formData.medicationName,
        quantityInStock: quantity,
        manufacturer: formData.manufacturer,
      });
    } else {
      createMutation.mutate({
        medicationName: formData.medicationName,
        quantityInStock: quantity,
        manufacturer: formData.manufacturer,
      });
    }
  };

  const handleEdit = (item: any) => {
    setEditingItem(item);
    setFormData({
      medicationName: item.medicationName,
      quantityInStock: item.quantityInStock.toString(),
      manufacturer: item.manufacturer || "",
    });
    setIsDialogOpen(true);
  };

  const handleDialogClose = (open: boolean) => {
    setIsDialogOpen(open);
    if (!open) {
      setEditingItem(null);
      setFormData({ medicationName: "", quantityInStock: "", manufacturer: "" });
    }
  };

  const filteredInventory = inventory?.filter(
    (item) =>
      item.medicationName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.genericName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.manufacturer?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { variant: "default" | "secondary" | "destructive" | "outline"; className?: string }> = {
      in_stock: { variant: "default", className: "bg-sky-600 text-white border-sky-600" },
      low_stock: { variant: "outline", className: "bg-sky-200 text-sky-900 border-sky-400" },
      out_of_stock: { variant: "destructive" },
      expired: { variant: "secondary" },
    };
    const config = variants[status] || { variant: "secondary" };
    const label = status.replace(/_/g, " ");
    return (
      <Badge variant={config.variant} className={`capitalize ${config.className || ""}`}>
        {label}
      </Badge>
    );
  };

  const formatPrice = (cents: number) => {
    return `$${(cents / 100).toFixed(2)}`;
  };

  const formatDate = (date: Date | string | null) => {
    if (!date) return "N/A";
    return new Date(date).toLocaleDateString();
  };

  const lowStockCount = inventory?.filter(
    (item) => item.status === "low_stock" || item.status === "out_of_stock"
  ).length || 0;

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
          <h1 className="text-3xl font-bold tracking-tight">Inventory</h1>
          <p className="text-muted-foreground">Monitor and manage medication stock levels</p>
        </div>
        <Button onClick={() => setIsDialogOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add Item
        </Button>
      </div>

      {/* Professional Section Photo */}
      <div className="w-full h-64 rounded-lg overflow-hidden shadow-md">
        <img
          src="/inventory-section.jpg"
          alt="Pharmacist managing medication inventory"
          className="w-full h-full object-cover"
        />
      </div>

      {lowStockCount > 0 && (
        <Card className="border-sky-300 bg-sky-50 dark:border-sky-700 dark:bg-sky-950">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-sky-900 dark:text-sky-100 text-base">
              <AlertCircle className="h-5 w-5" />
              Low Stock Alert
            </CardTitle>
            <CardDescription className="text-sky-800 dark:text-sky-200">
              {lowStockCount} item{lowStockCount !== 1 ? "s" : ""} need to be reordered
            </CardDescription>
          </CardHeader>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Stock Items</CardTitle>
          <CardDescription>
            {inventory?.length || 0} medication{inventory?.length !== 1 ? "s" : ""} in inventory
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search medications by name, generic name, or manufacturer..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {filteredInventory && filteredInventory.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Medication</TableHead>
                  <TableHead>Dosage Form</TableHead>
                  <TableHead>Strength</TableHead>
                  <TableHead>Stock</TableHead>
                  <TableHead>Unit Price</TableHead>
                  <TableHead>Expiry Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredInventory.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">
                      <div>
                        <div>{item.medicationName}</div>
                        {item.genericName && (
                          <div className="text-xs text-muted-foreground">{item.genericName}</div>
                        )}
                        {item.manufacturer && (
                          <div className="text-xs text-muted-foreground">{item.manufacturer}</div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>{item.dosageForm}</TableCell>
                    <TableCell>{item.strength}</TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <div className="font-medium">{item.quantityInStock}</div>
                        <div className="text-muted-foreground text-xs">
                          Reorder at {item.reorderLevel}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{formatPrice(item.unitPrice)}</TableCell>
                    <TableCell className="text-sm">{formatDate(item.expiryDate)}</TableCell>
                    <TableCell>{getStatusBadge(item.status)}</TableCell>
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEdit(item)}
                        className="h-8 w-8 p-0"
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : searchTerm ? (
            <div className="text-center py-12">
              <Search className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">No items found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search terms
              </p>
            </div>
          ) : (
            <div className="text-center py-12">
              <Package className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">No inventory items</h3>
              <p className="text-muted-foreground mb-4">
                Get started by adding your first medication to inventory
              </p>
              <Button onClick={() => setIsDialogOpen(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Add Item
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Add/Edit Inventory Item Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={handleDialogClose}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>{editingItem ? "Edit Inventory Item" : "Add Inventory Item"}</DialogTitle>
            <DialogDescription>
              {editingItem ? "Update medication details" : "Add a new medication to your pharmacy inventory"}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit}>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="medicationName">Medication Name *</Label>
                <Input
                  id="medicationName"
                  placeholder="e.g., Aspirin"
                  value={formData.medicationName}
                  onChange={(e) => setFormData({ ...formData, medicationName: e.target.value })}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="quantityInStock">Quantity *</Label>
                <Input
                  id="quantityInStock"
                  type="number"
                  min="1"
                  placeholder="e.g., 100"
                  value={formData.quantityInStock}
                  onChange={(e) => setFormData({ ...formData, quantityInStock: e.target.value })}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="manufacturer">Supplier *</Label>
                <Input
                  id="manufacturer"
                  placeholder="e.g., Pfizer"
                  value={formData.manufacturer}
                  onChange={(e) => setFormData({ ...formData, manufacturer: e.target.value })}
                  required
                />
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => handleDialogClose(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={createMutation.isPending || updateMutation.isPending}>
                {editingItem 
                  ? (updateMutation.isPending ? "Updating..." : "Update Item")
                  : (createMutation.isPending ? "Adding..." : "Add Item")}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
