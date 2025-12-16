import { createApi } from "@reduxjs/toolkit/query/react"
import createBaseQueryWithReauth from "./baseQuery"
import { base_url } from "../../constant/url"

export const customerService = createApi({
    reducerPath: "customerService",
    baseQuery: createBaseQueryWithReauth(base_url),
    tagTypes: ['Customer-Service'],
    endpoints: (builder) => ({

        getCustomerService: builder.query({
            query: (params) => ({
                url: `/customer-cards`,
                method: "GET",
                params
            }),
            providesTags: ['Customer-Service']
        }),

        getTypesAndStatus: builder.query({
            query: () => ({
                url: `/customer-cards/types-status`,
                method: "GET",   
            }),
            providesTags: ['Customer-Service']
        }),

        updateCustomerService: builder.mutation({
            query: ({ id, formData }) => ({
                url: `/customer-cards/${id}`,
                method: "POST",
                body: formData,
            }),
            invalidatesTags: ['Customer-Service']
        }),

        deleteCustomerService: builder.mutation({
            query: (id) => ({
                url: `/customer-cards/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ['Customer-Service']
        }),

    })
})

export const {
    useGetCustomerServiceQuery,
    useGetTypesAndStatusQuery,
    useUpdateCustomerServiceMutation,
    useDeleteCustomerServiceMutation,
} = customerService
