import { createApi } from "@reduxjs/toolkit/query/react"
import createBaseQueryWithReauth from "./baseQuery"
import { serviceProvider_url } from "../../constant/url"

export const AccommodationUnitsSlice = createApi({
    reducerPath: "accommodationUnitsSlice",
    baseQuery: createBaseQueryWithReauth(serviceProvider_url),
    tagTypes: ['AccommodationUnits'],
    endpoints: (builder) => ({
        getFilters: builder.query({
            query: () => ({
                url: `/accommodation-units/filters`,
                method: "GET"
            }),
            providesTags: ['AccommodationUnits']
        }),

        getAccommodationUnits: builder.query({
            query: (params) => ({
                url: `/accommodation-units/list`,
                method: "GET",
                params
            }),
            providesTags: ['AccommodationUnits']
        }),

        storeAccommodationUnit: builder.mutation({
            query: (formData) => ({
                url: `/accommodation-units`,
                method: "POST",
                body: formData,
            }),
            invalidatesTags: ['AccommodationUnits']
        }),

        updateAccommodationUnit: builder.mutation({
            query: ({ id, body }) => ({
                url: `/accommodation-units/${id}`,
                method: "POST",
                body,
            }),
            invalidatesTags: ['AccommodationUnits']
        }),

        showAccommodationUnit: builder.query({
            query: (id) => ({
                url: `/accommodation-units/show/${id}`,
                method: "GET"
            }),
            providesTags: ['AccommodationUnits']
        }),

        deleteAccommodationUnit: builder.mutation({
            query: (id) => ({
                url: `/accommodation-units/delete/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ['AccommodationUnits']
        }),

        hideAccommodationUnit: builder.mutation({
            query: (id) => ({
                url: `/accommodation-units/hide/${id}`,
                method: 'GET',
            }),
            invalidatesTags: ['AccommodationUnits'],
        }),

    })
})

export const {
    useGetFiltersQuery,
    useGetAccommodationUnitsQuery,
    useStoreAccommodationUnitMutation,
    useUpdateAccommodationUnitMutation,
    useDeleteAccommodationUnitMutation,
    useHideAccommodationUnitMutation,
    useShowAccommodationUnitQuery,
} = AccommodationUnitsSlice