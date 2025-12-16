import { createApi } from "@reduxjs/toolkit/query/react"
import createBaseQueryWithReauth from "./baseQuery"
import { serviceProvider_url } from "../../constant/url"

export const menuSlice = createApi({
    reducerPath: "menuSlice",
    baseQuery: createBaseQueryWithReauth(serviceProvider_url),
    tagTypes: ['Menu'],
    endpoints: (builder) => ({
        getMenu: builder.query({
            query: (serviceProviderId) => `/menu/${serviceProviderId}`,
            providesTags: ['Menu']
        }),
        storeMenu: builder.mutation({
            query: ({ body }) => ({
                url: `/menu`,
                method: "POST",
                body
            }),
            invalidatesTags: ['Menu']
        }),
        deleteMenu: builder.mutation({
            query: ({ media }) => ({
                url: `/menu/delete`, 
                method: "POST",     
                body: { media }    
            }),
            invalidatesTags: ['Menu']
        })

    })
})

export const {
    useGetMenuQuery,
    useStoreMenuMutation,
    useDeleteMenuMutation
} = menuSlice

