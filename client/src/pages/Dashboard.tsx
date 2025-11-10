import { trpc } from "@/lib/trpc";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, Users, FileText, Package, AlertCircle } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { PinProtected } from "@/components/PinProtected";
import { toast } from "sonner";

function DashboardContent() {
  const { data: stats, isLoading } = trpc.dashboard.getStats.useQuery();

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">Overview of your pharmacy API coordination platform</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <Card key={i}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-4" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-8 w-16 mb-2" />
                <Skeleton className="h-3 w-32" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  const statCards = [
    {
      title: "API Services",
      value: stats?.totalServices || 0,
      description: `${stats?.activeServices || 0} active`,
      icon: Activity,
      color: "text-sky-500",
    },
    {
      title: "Patients",
      value: stats?.totalPatients || 0,
      description: "Total registered",
      icon: Users,
      color: "text-sky-600",
    },
    {
      title: "Prescriptions",
      value: stats?.totalPrescriptions || 0,
      description: `${stats?.activePrescriptions || 0} active`,
      icon: FileText,
      color: "text-sky-700",
    },
    {
      title: "Inventory Items",
      value: stats?.totalInventoryItems || 0,
      description: `${stats?.lowStockItems || 0} low stock`,
      icon: Package,
      color: "text-sky-800",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Overview of your pharmacy API coordination platform</p>
      </div>

      {/* Pharmacist Photo Section */}
      <div className="rounded-lg overflow-hidden shadow-lg">
        <img 
          src="/pharmacist-full.jpg" 
          alt="Professional pharmacist in modern pharmacy" 
          className="w-full h-80 object-cover"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {stats && stats.lowStockItems > 0 && (
        <Card className="border-sky-300 bg-sky-50 dark:border-sky-700 dark:bg-sky-950">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sky-900 dark:text-sky-100">
              <AlertCircle className="h-5 w-5" />
              Low Stock Alert
            </CardTitle>
            <CardDescription className="text-sky-800 dark:text-sky-200">
              You have {stats.lowStockItems} item{stats.lowStockItems !== 1 ? "s" : ""} that need to be reordered
            </CardDescription>
          </CardHeader>
        </Card>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common tasks and operations</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <button
              onClick={() => toast.info("Feature Coming Soon")}
              className="w-full text-left block p-3 rounded-lg hover:bg-accent transition-colors"
            >
              <div className="font-medium">Manage Prescriptions</div>
              <div className="text-sm text-muted-foreground">View and process prescriptions</div>
            </button>
            <button
              onClick={() => toast.info("Feature Coming Soon")}
              className="w-full text-left block p-3 rounded-lg hover:bg-accent transition-colors"
            >
              <div className="font-medium">Check Inventory</div>
              <div className="text-sm text-muted-foreground">Monitor stock levels</div>
            </button>
            <button
              onClick={() => toast.info("Feature Coming Soon")}
              className="w-full text-left block p-3 rounded-lg hover:bg-accent transition-colors"
            >
              <div className="font-medium">Patient Records</div>
              <div className="text-sm text-muted-foreground">Access patient information</div>
            </button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>System Status</CardTitle>
            <CardDescription>API services health</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Active Services</span>
                <span className="text-sm text-muted-foreground">
                  {stats?.activeServices}/{stats?.totalServices}
                </span>
              </div>
              <div className="w-full bg-secondary rounded-full h-2">
                <div
                  className="bg-sky-600 h-2 rounded-full transition-all"
                  style={{
                    width: stats?.totalServices
                      ? `${(stats.activeServices / stats.totalServices) * 100}%`
                      : "0%",
                  }}
                />
              </div>
              <p className="text-xs text-muted-foreground">
                All critical services are operational
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function Dashboard() {
  return (
    <PinProtected 
      title="Pharmacy Access"
      description="Enter your 4-digit PIN to access the pharmacy dashboard"
    >
      <DashboardContent />
    </PinProtected>
  );
}
