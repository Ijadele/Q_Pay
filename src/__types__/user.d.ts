export interface userProfile {
  id: string;
  email: string;
  name: string;
  first_name: string | null;
  last_name: string | null;
  phone: string | null;
  image: string | null; // URL to the user's profile image
}

export interface ApiResponse<T> {
    status: number;
    success: boolean;
    message: string;
    data: T;
  }

  export interface UpdateProfilePayload {
  first_name?: string | null;
  last_name?: string | null;
  name?: string | null;
  phone?: string | null;
  image?: File | string | null; // if you upload files
}