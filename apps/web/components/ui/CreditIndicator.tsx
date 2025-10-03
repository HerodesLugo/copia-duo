"use client"
import { Popover, PopoverContent, PopoverTrigger } from "@workspace/ui/components/popover";
import { Badge } from "@workspace/ui/components/badge";
import { useEffect, useState } from "react";
import { Progress } from "@workspace/ui/components/progress";
import { Button } from "@workspace/ui/components/button";

interface CreditsState {
  total: number;
  used: number;
  nextReset?: string; // ISO string
}

const mockFetchCredits = async (): Promise<CreditsState> => {
  // Simulación: en real se haría fetch('/api/credits')
  await new Promise(r => setTimeout(r, 250));
  return {
    total: 1200,
    used: 345,
    nextReset: new Date(Date.now() + 1000 * 60 * 60 * 24 * 6).toISOString(),
  };
};

const CreditIndicator = () => {
  const [state, setState] = useState<CreditsState | null>(null);
  const [loading, setLoading] = useState(false);
  const remaining = state ? state.total - state.used : 0;
  const pct = state ? (state.used / state.total) * 100 : 0;

  const load = async () => {
    setLoading(true);
    try {
      const data = await mockFetchCredits();
      setState(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="relative flex items-center gap-2 h-8 px-3 text-xs font-medium"
        >
          <span>Créditos</span>
          <Badge variant={remaining < 100 ? "destructive" : "secondary"} className="text-[10px] px-1.5 py-0">
            {loading ? '...' : remaining}
          </Badge>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-72 p-4 space-y-4" align="end">
        <div className="space-y-1">
          <p className="text-sm font-semibold">Uso de créditos</p>
          <p className="text-xs text-muted-foreground">Consulta tu consumo y recarga cuando lo necesites.</p>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-medium">
            <span>Consumidos</span>
            <span>{state?.used ?? 0} / {state?.total ?? 0}</span>
          </div>
          <Progress value={pct} className="h-2" />
          <div className="flex justify-between text-[10px] text-muted-foreground">
            <span>Restantes: {remaining}</span>
            {state?.nextReset && (
              <span>Reset: {new Date(state.nextReset).toLocaleDateString()}</span>
            )}
          </div>
        </div>
        <div className="flex gap-2">
          <Button size="sm" className="flex-1" disabled={loading} onClick={load} variant="secondary">Actualizar</Button>
          <Button size="sm" className="flex-1">Recargar</Button>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default CreditIndicator