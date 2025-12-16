import { createApi } from "@reduxjs/toolkit/query/react"
import createBaseQueryWithReauth from "./baseQuery"
import { base_url } from "../../constant/url"

export const dashboardSlice = createApi({
    reducerPath: "dashboardSlice",
    baseQuery: createBaseQueryWithReauth(base_url),
    tagTypes: ['ServiceProvider'],
    endpoints: (builder) => ({

        getServiceProvider: builder.query({
            query: () => ({
                url: `/service-provider`,
                method: "GET"
            }),
            providesTags: ['ServiceProvider']
        }),

        updateServiceProvider: builder.mutation({
            query: ({ formData }) => ({
                url: `/service-provider`,
                method: "POST",
                body: formData,
            }),
            invalidatesTags: ['ServiceProvider']
        }),


        updateWorkTime: builder.mutation({
            query: ({ formData }) => ({
                url: `/service-provider/update-work-time`,
                method: "PUT",
                body: formData,
            }),
            invalidatesTags: ['ServiceProvider']
        }),

        storeAddLicense: builder.mutation({
            query: (formData) => ({
                url: `/service-provider/add-license`,
                method: "POST",
                body: formData,
            }),
            invalidatesTags: ['ServiceProvider']
        }),

        hideServiceProvider: builder.mutation({
            query: () => ({
                url: `/service-provider`,
                method: 'GET',
            }),
            invalidatesTags: ['ServiceProvider'],
        }),


    })
})

export const {
    useGetServiceProviderQuery,
    useUpdateServiceProviderMutation,
    useUpdateWorkTimeMutation,
    useHideServiceProviderMutation,
    useStoreAddLicenseMutation
} = dashboardSlice
