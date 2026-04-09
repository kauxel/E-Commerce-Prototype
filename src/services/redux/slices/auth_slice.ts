import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { IAuthData } from "../../../types/auth.types";
import { loginRequest, type ILoginPayload } from "../../api_services/requests/auth_request";


interface AuthState {
  user: IAuthData | null
  loading: boolean
  error: string | null
}


const initialState: AuthState = {
  user: null,
  loading: false,
  error: null,
}

export const loginThunk = createAsyncThunk(
  'auth/login',
  async (payload: ILoginPayload, { rejectWithValue }) => {
    try {
      const data = await loginRequest(payload)
      return data
    } catch (error: any) {
      return rejectWithValue(error.response?.data || 'Login gagal')
    }
  }
)

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginThunk.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
  },
})

export const { logout } = authSlice.actions
export default authSlice.reducer