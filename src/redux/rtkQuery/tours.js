import { createApi } from "@reduxjs/toolkit/query/react"
import createBaseQueryWithReauth from "./baseQuery"
import { serviceProvider_url } from "../../constant/url"

export const toursSlice = createApi({
    reducerPath: "toursSlice",
    baseQuery: createBaseQueryWithReauth(serviceProvider_url),
    tagTypes: ['Tours'],
    endpoints: (builder) => ({

        getTours: builder.query({
            query: (params) => ({
                url: `/tours/list`,
                method: "GET",
                params
            }),
            providesTags: ['Tours']
        }),

        storeTour: builder.mutation({
            query: (formData) => ({
                url: `/tours`,
                method: "POST",
                body: formData,
            }),
            invalidatesTags: ['Tours']
        }),

        showTour: builder.query({
            query: (id) => ({
                url: `/tours/show/${id}`,
                method: "GET"
            }),
            providesTags: ['Tours']
        }),

        updateTour: builder.mutation({
            query: ({ id, formData }) => ({
                url: `/tours/${id}`,
                method: "POST",
                body: formData,
            }),
            invalidatesTags: ['Tours']
        }),

        deleteTour: builder.mutation({
            query: (id) => ({
                url: `/tours/delete/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ['Tours']
        }),

        hideTour: builder.mutation({
            query: (id) => ({
                url: `/tours/hide/${id}`,
                method: 'GET',
            }),
            invalidatesTags: ['Tours'],
        }),

    })
})

export const {
    useGetToursQuery,
    useStoreTourMutation,
    useShowTourQuery,
    useUpdateTourMutation,
    useDeleteTourMutation,
    useHideTourMutation,
} = toursSlice
