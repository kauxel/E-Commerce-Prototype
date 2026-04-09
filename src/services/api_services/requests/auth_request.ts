import type { Roles } from "../../../types/auth.types";
import { ApiUrl } from "../api_endpoints"

export interface ILoginPayload {
  // username: string
  password: string
  email: string
  // role: Roles
}

export const loginRequest = async (data: ILoginPayload) => {
  const response = await ApiUrl.post('/auth/login', data)
  return response.data
}

export const validateToken = async (token: string) => {
  const response = await ApiUrl.post('/auth/validate_token', { token })
  return response.data
}