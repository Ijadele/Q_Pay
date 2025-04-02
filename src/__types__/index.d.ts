export interface LoginUserType {
  id: string;
  parent_id: string | null;
  name: string;
  first_name: string | null;
  last_name: string | null;
  email: string;
  phone: string;
  type: string;
  image: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface LoginResponseType {
  status: 200;
  success: true;
  message: string;
  data: {
    token: string;
    user: LoginUserType;
  };
}

interface SignupData {
  id: string;
  email: string;
  name: string;
  phone: string;
  type: string;
  updatedAt: string;
  createdAt: string;
  parent_id: string | null;
  first_name: string | null;
  last_name: string | null;
  image: string | null;
}

interface SignupResponseType {
  status: 201;
  success: true;
  message: string;
  token: string;
  data: SignupData;
}

interface LoginType {
  email: string;
  password: string;
}

interface RegisterType {
  email: string;
  password: string;
  confirmPassword: string;
  phone: string;
  name: string;
}
