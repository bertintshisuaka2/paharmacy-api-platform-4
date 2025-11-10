import { useState, useEffect } from "react";
import { PinLogin } from "./PinLogin";

interface PinProtectedProps {
  children: React.ReactNode;
  title?: string;
  description?: string;
  sessionKey?: string;
}

export function PinProtected({ 
  children, 
  title, 
  description,
  sessionKey = "pharmacy_pin_authenticated" 
}: PinProtectedProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check if already authenticated in this session
    const authenticated = sessionStorage.getItem(sessionKey);
    if (authenticated === "true") {
      setIsAuthenticated(true);
    }
  }, [sessionKey]);

  const handleSuccess = () => {
    sessionStorage.setItem(sessionKey, "true");
    setIsAuthenticated(true);
  };

  if (!isAuthenticated) {
    return <PinLogin onSuccess={handleSuccess} title={title} description={description} />;
  }

  return <>{children}</>;
}
