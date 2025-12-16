import { createApi } from "@reduxjs/toolkit/query/react"
import createBaseQueryWithReauth from "./baseQuery"
import { base_url } from "../../constant/url"

export const plansSlice = createApi({
    reducerPath: "plansSlice",
    baseQuery: createBaseQueryWithReauth(base_url),
    tagTypes: ['Plans'],
    endpoints: (builder) => ({

        getPlans: builder.query({
            query: (params) => ({
                url: `/plans`,
                method: "GET",
                params
            }),
            providesTags: ['Plans']
        }),

        getSubscriptionsActive: builder.query({
            query: (params) => ({
                url: `/subscriptions/active`,
                method: "GET",
                params
            }),
            providesTags: ['Plans']
        }),

        getSubscriptionsLog: builder.query({
            query: (params) => ({
                url: `/subscriptions/log`,
                method: "GET",
                params
            }),
            providesTags: ['Plans']
        }),

        getPaymentProviders: builder.query({
            query: (params) => ({
                url: `/payment/providers`,
                method: "GET",
                params
            }),
            providesTags: ['Plans']
        }),

        subscribe: builder.mutation({
            query: (body) => ({
                url: '/subscriptions/plan/subscribe',
                method: 'POST',
                body
            }),
            providesTags: ['Plans']
        })

    })
})

export const {
    useGetPlansQuery,
    useGetSubscriptionsActiveQuery,
    useGetSubscriptionsLogQuery,
    useGetPaymentProvidersQuery,
    useSubscribeMutation,
} = plansSlice

