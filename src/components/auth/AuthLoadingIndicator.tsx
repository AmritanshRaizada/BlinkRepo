import React from 'react';
import { Loader2 } from 'lucide-react';

export function AuthLoadingIndicator() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-subtle">
      <div className="text-center space-y-4">
        <Loader2 className="h-8 w-8 animate-spin mx-auto text-primary" />
        <p className="text-sm text-muted-foreground">Restoring your session...</p>
      </div>
    </div>
  );
}