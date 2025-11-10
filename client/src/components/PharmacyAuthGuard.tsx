import { ReactNode, useEffect, useState } from "react";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { Loader2 } from "lucide-react";

interface PharmacyAuthGuardProps {
  children: ReactNode;
}

export default function PharmacyAuthGuard({ children }: PharmacyAuthGuardProps) {
  const [, setLocation] = useLocation();
  const { isAuthenticated, loading: authLoading } = useAuth();
  const [isChecking, setIsChecking] = useState(true);

  // Check if user has pharmacy credentials set
  const { data: credentialsData, isLoading: credentialsLoading } =
    trpc.pharmacyAuth.hasCredentials.useQuery(undefined, {
      enabled: isAuthenticated && !authLoading,
    });

  useEffect(() => {
    if (authLoading || credentialsLoading) {
      return;
    }

    // Check if pharmacy auth is verified in session
    const isPharmacyAuthed = sessionStorage.getItem("pharmacyAuth") === "verified";

    if (!isAuthenticated) {
      // Not logged in with OAuth - this should be handled by parent auth
      setIsChecking(false);
      return;
    }

    if (!credentialsData?.hasCredentials) {
      // User needs to set up pharmacy credentials
      setLocation("/pharmacy-setup");
      return;
    }

    if (!isPharmacyAuthed) {
      // User has credentials but hasn't logged in with them this session
      setLocation("/pharmacy-login");
      return;
    }

    // All checks passed
    setIsChecking(false);
  }, [isAuthenticated, authLoading, credentialsData, credentialsLoading, setLocation]);

  if (authLoading || credentialsLoading || isChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-blue-700 mx-auto mb-4" />
          <p className="text-gray-600">Verifying credentials...</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
