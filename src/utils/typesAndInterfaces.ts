import { Request } from 'express';

export type Nullable<T> = T | undefined | null;
export type RolesType = string[] | number[];
export interface IGetUserAuthInfoRequest extends Request {
  user?: any; // or any other type
}

export interface IGetNodeAuthInfoRequest extends Request {
  node?: any; // or any other type
}

export type JsonResponse<T> = {
  success: boolean;
  data?: T;
  message?: string;
};

export const createResponse = <T>(
  success: boolean,
  data?: T,
  message?: string
): JsonResponse<T> => {
  if (!success && message) {
    return { success, message };
  }
  return { success, data };
};

export interface Creator {
  address: string;
  verified: boolean;
  share: number;
}

export interface Collection {
  key: string;
  address: string;
  verified: boolean;
}

export interface Metadata {
  name: string;
  symbol: string;
  description: string;
  image: string;
}