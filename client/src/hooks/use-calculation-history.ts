import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { CalculationHistory, InsertCalculationHistory } from "@shared/schema";

export function useCalculationHistory(calculatorId?: string, limit: number = 10) {
  return useQuery<CalculationHistory[]>({
    queryKey: calculatorId ? ["/api/history", calculatorId] : ["/api/history"],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (calculatorId) params.append("calculatorId", calculatorId);
      params.append("limit", limit.toString());
      const response = await fetch(`/api/history?${params}`);
      if (!response.ok) throw new Error("Failed to fetch history");
      return response.json();
    },
  });
}

export function useSaveCalculation() {
  return useMutation({
    mutationFn: async (data: InsertCalculationHistory) => {
      return await apiRequest("POST", "/api/history", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/history"] });
    },
  });
}

export function useClearHistory() {
  return useMutation({
    mutationFn: async (calculatorId?: string) => {
      const params = calculatorId ? `?calculatorId=${calculatorId}` : "";
      const response = await fetch(`/api/history${params}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Failed to clear history");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/history"] });
    },
  });
}
