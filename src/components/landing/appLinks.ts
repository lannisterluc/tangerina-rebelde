// Destinos dos botões de acesso ao dashboard (app.tangerinarebelde.eu).
const APP_URL = (process.env.NEXT_PUBLIC_APP_URL ?? "https://app.tangerinarebelde.eu").replace(/\/+$/, "");

export const LOGIN_URL = `${APP_URL}/auth/login`;
export const REGISTER_URL = `${APP_URL}/auth/register`;
