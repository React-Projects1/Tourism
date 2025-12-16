// ** Redux Imports
import { createApi } from "@reduxjs/toolkit/query/react"
import { fetchBaseQuery } from "@reduxjs/toolkit/query/react"

// ** Import URL
import { base_url } from "../../constant/url"

export const authSlice = createApi({
  reducerPath: "authSlice",
  tagTypes: ["auth"],
  baseQuery: fetchBaseQuery({ baseUrl: base_url }),
  endpoints: (builder) => ({
    login: builder.mutation({
      query: ({ body }) => ({
        url: `/login`,
        body,
        method: "POST"
      })
    }),
    verifyOtp: builder.mutation({
      query: ({ body, token }) => ({
        url: `/otp/verify`,
        body,
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
    }),
    resendOtp: builder.mutation({
      query: ({ token }) => ({
        url: `/otp/send`,
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`
        }
      }),
    }),
    completeProfile: builder.mutation({
      query: ({ body, token }) => ({
        url: `/profile/complete`,
        body,
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
    }),
    logout: builder.mutation({
      query: ({ headers }) => ({
        url: `/logout`,
        headers,
        method: "POST"
      })
    }),
    activeSessions: builder.query({
      query: ({ headers }) => ({
        url: `/active-session`,
        headers,
        method: "GET"
      }),
      providesTags: ["auth"]
    }),
    logoutAll: builder.mutation({
      query: ({ headers }) => ({
        url: `/logout-all`,
        headers,
        method: "Get"
      }),
      invalidatesTags: ["auth"]
    }),
    logoutSessions: builder.mutation({
      query: ({ headers, body }) => ({
        url: `/logout-session`,
        headers,
        body,
        method: "POST"
      }),
      invalidatesTags: ["auth"]
    }),
    refresh: builder.mutation({
      query: ({ headers }) => ({
        url: `/refresh`,
        headers,
        method: "Get"
      })
    })
  })
})

export const { useLoginMutation,
  useLogoutMutation,
  useVerifyOtpMutation,
  useResendOtpMutation,
  useCompleteProfileMutation,
  useLogoutAllMutation,
  useRefreshMutation,
  useLogoutSessionsMutation,
  useActiveSessionsQuery } = authSlice