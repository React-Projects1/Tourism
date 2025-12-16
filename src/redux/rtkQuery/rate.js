import { createApi } from "@reduxjs/toolkit/query/react"
import createBaseQueryWithReauth from "./baseQuery"
import { base_url } from "../../constant/url"

export const rateSlice = createApi({
    reducerPath: "rateSlice",
    baseQuery: createBaseQueryWithReauth(base_url),
    tagTypes: ['Rate'],
    endpoints: (builder) => ({

        getRate: builder.query({
            query: (id) => ({
                url: `/rate/accommodation/summary/${id}?per_page=-1`,
                method: "GET"
            }),
        }),

        getRateAccommodation: builder.query({
            query: (id) => ({
                url: `/rate/accommodation/${id}?per_page=-1`,
                method: "GET"
            }),
        }),

        getRateProduct: builder.query({
            query: (id) => ({
                url: `/rate/product/${id}?per_page=-1`,
                method: "GET"
            }),
        }),

        getRateService: builder.query({
            query: (id) => ({
                url: `/rate/service/${id}?per_page=-1`,
                method: "GET"
            }),
        }),

        getRateTour: builder.query({
            query: (id) => ({
                url: `/rate/tour/${id}?per_page=-1`,
                method: "GET"
            }),
        }),


        getRateServiceProvider: builder.query({
            query: (id) => ({
                url: `/rate/service-provider/${id}?per_page=-1`,
                method: "GET"
            }),
        }),

    })
})

export const {
    useGetRateQuery,
    useGetRateAccommodationQuery,
    useGetRateProductQuery,
    useGetRateServiceQuery,
    useGetRateTourQuery,
    useGetRateServiceProviderQuery,
} = rateSlice
