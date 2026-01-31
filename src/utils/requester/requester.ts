import axios, { type AxiosRequestConfig } from 'axios';
import { baseURL } from '@utils/constants/constants';
import type { ErrorResponse } from '../types/Types'

export const requester = axios.create({
  baseURL: baseURL,
});

requester.interceptors.request.use(
  (config) => {

  const language = localStorage.getItem('language') || 'ru';
  config.headers.set('Accept-Language', language);
  config.headers.set('Accept', 'application/json');
  return config;
  },
  (error) => Promise.reject(error)
);


export async function postRequest<TReq = unknown, TRes = unknown>(
  url: string,
  data: TReq,
  config?: AxiosRequestConfig
): Promise<TRes> {
  try {
    const res = await requester.post<TRes>(url, data, config);
    return res.data;
  } catch (err: unknown) {
    if (axios.isAxiosError<ErrorResponse>(err)) {
      const msg = err.response?.data?.message ?? err.message;
      console.error('Ошибка запроса:', msg);
      throw err;
    }
    console.error('Ошибка запроса:', (err as Error).message);
    throw err as Error;
  }
}


export async function getRequest<TRes = unknown>(
  url: string,
  config?: AxiosRequestConfig
): Promise<TRes> {
  try {
    const res = await requester.get<TRes>(url, config);
    return res.data;
  } catch (err: unknown) {
    if (axios.isAxiosError<ErrorResponse>(err)) {
      const msg = err.response?.data?.message ?? err.message;
      console.error('Ошибка запроса:', msg);
      throw err;
    }
    console.error('Ошибка запроса:', (err as Error).message);
    throw err as Error;
  }
}
