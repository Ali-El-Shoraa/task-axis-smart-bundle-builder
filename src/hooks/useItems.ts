import { useQuery } from "@tanstack/react-query";
import { api } from "../lib/api";

export const useItems = () => {
  return useQuery({
    queryKey: ["items"],
    queryFn: async () => {
      const { data } = await api.get("/items");
      return data;
    },
    throwOnError: true,
    // staleTime: 1000 * 60 * 5,
  });
};
