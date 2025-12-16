import { createApi } from "@reduxjs/toolkit/query/react"
import createBaseQueryWithReauth from "./baseQuery"
import { base_url } from "../../constant/url"

export const bookingSlice = createApi({
    reducerPath: "bookingSlice",
    baseQuery: createBaseQueryWithReauth(base_url),
    tagTypes: ['Booking'],
    endpoints: (builder) => ({

        getBooking: builder.query({
            query: (params) => ({
                url: `/booking/service-provider-list`,
                method: "GET",
                params
            }),
            providesTags: ['Booking']
        }),

        acceptBooking: builder.mutation({
            query: (id) => ({
                url: `/booking/accept/${id}`,
                method: "GET"
            }),
            invalidatesTags: ['Booking']
        }),

        refuseBooking: builder.mutation({
            query: (id) => ({
                url: `/booking/refuse/${id}`,
                method: "GET"
            }),
            invalidatesTags: ['Booking']
        }),

        endBooking: builder.mutation({
            query: (id) => ({
                url: `/booking/end/${id}`,
                method: "GET"
            }),
            invalidatesTags: ['Booking']
        }),

    })
})

export const {
    useGetBookingQuery,
    useAcceptBookingMutation,
    useRefuseBookingMutation,
    useEndBookingMutation,
} = bookingSlice

