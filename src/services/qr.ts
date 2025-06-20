// 🔍 GET all QR codes

import { CreateQrCodePayload, QrCode, QrCodeListResponse, SingleQrResponse, UpdateQrCodePayload } from "@/__types__/qr_code";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "@/config/axios";

// =======================
export const useGetQrs = () => {
  return useQuery<QrCodeListResponse>({
    queryKey: ["qrs"],
    queryFn: async () => {
      const response = await axios.get<QrCodeListResponse>("qr");
      return response.data;
    },
  });
};

// =======================
// 🔍 GET single QR by ID
// =======================
export const useGetQrById = (id: string) => {
  return useQuery<QrCode>({
    queryKey: ["qr", id],
    queryFn: async () => {
      const response = await axios.get<SingleQrResponse>(`qr/${id}`);
      return response.data.data;
    },
    enabled: !!id,
  });
};

// =======================
// ➕ CREATE QR
// =======================
export const useCreateQr = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["create-qr"],
    mutationFn: async (payload: CreateQrCodePayload) => {
      const response = await axios.post<{ data: QrCode }>("qr/create", payload);
      return response.data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["qrs"] });
    },
  });
};

// =======================
// ✏️ UPDATE QR
// =======================
export const useUpdateQr = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["update-qr"],
    mutationFn: async ({ id, name }: UpdateQrCodePayload) => {
      const response = await axios.put<{ data: QrCode }>(`qr/${id}`, { name });
      return response.data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["qrs"] });
      queryClient.invalidateQueries({ queryKey: ["qr"] });
    },
  });
};

// =======================
// ❌ DELETE QR
// =======================
export const useDeleteQr = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["delete-qr"],
    mutationFn: async (id: string) => {
      await axios.delete(`qr/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["qrs"] });
    },
  });
};
