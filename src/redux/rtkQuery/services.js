import { createApi } from "@reduxjs/toolkit/query/react"
import createBaseQueryWithReauth from "./baseQuery"
import { serviceProvider_url } from "../../constant/url"

export const servicesSlice = createApi({
    reducerPath: "servicesSlice",
    baseQuery: createBaseQueryWithReauth(serviceProvider_url),
    tagTypes: ['Services'],
    endpoints: (builder) => ({
        getServices: builder.query({
            query: ({
                per_page = 10,
                page = 1,
                service_provider_id = '',
                search = '',
                stars,
            }) => ({
                url: `/services/list`,
                method: "GET",
                params: {
                    per_page,
                    page,
                    service_provider_id,
                    search,
                    stars,
                }
            }),
            providesTags: ['Services']
        }),

        storeServices: builder.mutation({
            query: (formData) => ({
                url: `/services`,
                method: "POST",
                body: formData,
            }),
            invalidatesTags: ['Services']
        }),

        showService: builder.mutation({
            query: ({ id }) => ({
                url: `/services/show/${id}`,
                method: "GET",
            }),
        }),

        updateService: builder.mutation({
            query: ({ id, formData }) => ({
                url: `/services/${id}`,
                method: "POST",
                body: formData,
            }),
            invalidatesTags: ['Services']
        }),

        deleteService: builder.mutation({
            query: (id) => ({
                url: `/services/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ['Services']
        }),

        hideService: builder.mutation({
            query: (id) => ({
                url: `/services/hide/${id}`,
                method: 'GET',
            }),
            invalidatesTags: ['Services'],
        }),

    })
})

export const {
    useGetServicesQuery,
    useStoreServicesMutation,
    useShowServiceMutation,
    useUpdateServiceMutation,
    useDeleteServiceMutation,
    useHideServiceMutation
} = servicesSlice
