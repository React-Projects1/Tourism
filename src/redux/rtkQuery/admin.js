// ** Redux Imports
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

// ** Import URL
import { base_url } from "../../constant/url"
import createBaseQueryWithReauth from "./baseQuery"

export const adminSlice = createApi({
  reducerPath: "adminSlice",
  baseQuery: createBaseQueryWithReauth(base_url),
  tagTypes: ['LoginHistory', 'UserInfo'],
  endpoints: (builder) => ({
    overview: builder.mutation({
      query: () => ({
        url: `/overview`,
        method: "GET"
      }),
      invalidatesTags: ['UserInfo'],
    }),

    profile: builder.query({
      query: () => ({
        url: `/profile`,
        method: "GET",
      }),
      providesTags: ['UserInfo'],
    }),

    update: builder.mutation({
      query: ({ body }) => ({
        url: `/profile/update`,
        body,
        method: "POST",
      }),
      invalidatesTags: ['UserInfo'],
    }),

    updateNumber: builder.mutation({
      query: ({ body }) => ({
        url: `/profile/update-number`,
        body,
        method: "POST"
      })
    }),

    verifyOtp: builder.mutation({
      query: ({ body }) => ({
        url: `/profile/verify-number`,
        body,
        method: "POST"
      }),
      invalidatesTags: ['UserInfo'],
    }),

    deleteAccount: builder.mutation({
      query: ({ body }) => ({
        url: `/profile/delete`,
        body,
        method: "POST"
      }),
    }),

    loginHistory: builder.query({
      query: ({ per_page = 10, page = 1 }) => ({
        url: `/profile/login-history`,
        method: "GET",
        params: { per_page, page }
      }),
    }),

    paymentHistory: builder.query({
      query: ({ per_page = 10, page = 1 }) => ({
        url: `/payment/log`,
        method: "GET",
        params: { per_page, page }
      }),
    }),

    activeSession: builder.mutation({
      query: () => ({
        url: `/active-session`,
        method: "GET",
      }),
      providesTags: ['LoginHistory'],
    }),

    deleteSession: builder.mutation({
      query: (ids) => ({
        url: `/logout-session`,
        method: 'POST',
        body: { ids },
      }),
      invalidatesTags: ['LoginHistory'],
    }),

    logoutAll: builder.mutation({
      query: () => ({
        url: `/logout-all`,
        method: 'GET',
      }),
      invalidatesTags: ['LoginHistory'],
    }),

    deactivate: builder.mutation({
      query: ({ id }) => ({
        url: `/profile/deactivate/${id}`,
        method: "GET"
      })
    })
  })
})

export const { useOverviewMutation, useProfileQuery, useUpdateMutation, useUpdateNumberMutation, useVerifyOtpMutation, useDeleteAccountMutation, useLoginHistoryQuery, usePaymentHistoryQuery, useDeleteSessionMutation, useLogoutAllMutation, useActiveSessionMutation, useDeactivateMutation } = adminSlice