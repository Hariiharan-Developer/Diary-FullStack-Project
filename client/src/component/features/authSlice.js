import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import authService from './authService'
import { toast } from 'react-toastify'

// Get user from LocalStorage
const user = JSON.parse(localStorage.getItem('user'))

// REGISTER USER
export const register = createAsyncThunk("auth/register",
  async (userData, thunkAPI) => {
    try {
      const res = await authService.register(userData)
      return res.data
    } catch (error) {
      const message = error.response?.data?.message || error.message
      return thunkAPI.rejectWithValue(message)
    }
  }
)

// LOGIN USER
export const login = createAsyncThunk("auth/login",
  async (userData, thunkAPI) => {
    try {
      const res = await authService.login(userData)
      return res.data
    } catch (error) {
      const message = error.response?.data?.message || error.message
      return thunkAPI.rejectWithValue(message)
    }
  }
)

const initialState = {
  user: user || null,
  isLoading: false,
  isSuccess: false,
  message: ''
}

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    reset: (state) => {
      state.isLoading = false
      state.isSuccess = false
      state.message = ""
    },
    logout: (state) => {
      state.user = null
      state.isSuccess = true
      state.message = "Logged out"
      localStorage.removeItem("user")
      toast.info("Logged out successfully")
    }
  },
  extraReducers: (builder) => {
    builder
      // REGISTER
      .addCase(register.pending, (state) => { state.isLoading = true })
      .addCase(register.fulfilled, (state, action) => {
        state.isLoading = false
        state.isSuccess = true
        state.user = action.payload.data
        state.message = action.payload
        toast.success(action.payload.message)
      })
      .addCase(register.rejected, (state, action) => {
        state.isLoading = false
        state.isSuccess = false
        state.message = action.payload
        toast.error(action.payload)
      })

      // LOGIN
      .addCase(login.pending, (state) => { state.isLoading = true })
      .addCase(login.fulfilled, (state, action) => {
        state.isLoading = false
        state.isSuccess = true
        state.user = action.payload.data
        state.message = action.payload
        toast.success(action.payload.message)
      })
      .addCase(login.rejected, (state, action) => {
        state.isLoading = false
        state.isSuccess = false
        state.message = action.payload
        toast.error(action.payload)
      })
  }
})

export const { reset, logout } = authSlice.actions
export default authSlice.reducer
