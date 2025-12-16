import { createApi } from "@reduxjs/toolkit/query/react"
import createBaseQueryWithReauth from "./baseQuery"
import { base_url } from "../../constant/url"

export const notificationsSlice = createApi({
    reducerPath: "notificationsSlice",
    baseQuery: createBaseQueryWithReauth(base_url),
    tagTypes: ['Notifications'],
    endpoints: (builder) => ({

        getNotif: builder.query({
            query: (params) => ({
                url: `/notifications`,
                method: "GET",
                params
            }),
            providesTags: ['Notifications']
        }),

        showNotif: builder.query({
            query: (id) => ({
                url: `/notifications/${id}`,
                method: "GET"
            }),
            providesTags: ['Notifications']
        }),

        changeNotifStatus: builder.mutation({
            query: () => ({
                url: `/profile/notifications-status`,
                method: "GET",
            }),
            providesTags: ['Notifications']
        }),

    })
})

export const {
    useGetNotifQuery,
    useShowNotifQuery,
    useChangeNotifStatusMutation
} = notificationsSlice
