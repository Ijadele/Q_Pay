import { Cookies } from "react-cookie";

const cookies = new Cookies();

export const encrypt = () => {};
export const decrypt = () => {};

export const getCookie = (key: string) => {
  return cookies.get(key);
};

export const setCookie = (key: string, value: string) => {
  cookies.set(key, value, {
    path: "/",
    expires: new Date(Date.now() + 8 * 60 * 60 * 1000),
    sameSite: "lax",
    secure: true,
  }); // 8 hours
};

export const removeCookie = (key: string) => {
  cookies.remove(key);
};
