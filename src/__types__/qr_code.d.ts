export type QrCode = {
  id: string;
  business_id: string;
  name: string;
  qr_data: string; // base64 image string
  createdAt: string;
  updatedAt: string;
};

export type SingleQrResponse = {
  status: number;
  success: boolean;
  message: string;
  data: QrCode;
};

// For creating a new QR code
export type CreateQrCodePayload = {
  name: string;
};

// For updating an existing QR code
export type UpdateQrCodePayload = {
  id: string;
  name: string;
};

// Optional: For listing multiple QR codes
export type QrCodeListResponse = {
  status: number;
  success: boolean;
  message: string;
  data: QrCode[];
};
