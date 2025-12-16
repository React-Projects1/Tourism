import { createApi } from "@reduxjs/toolkit/query/react";
import createBaseQueryWithReauth from "./baseQuery";
import { serviceProvider_url } from "../../constant/url";

export const albumSlice = createApi({
    reducerPath: "albumSlice",
    baseQuery: createBaseQueryWithReauth(serviceProvider_url),
    tagTypes: ['Album'],
    endpoints: (builder) => ({
        getAlbum: builder.query({
            query: (params) => ({
                url: `/albums/list`,
                method: "GET",
                params
            }),
            providesTags: ['Album']
        }),

        storeAlbum: builder.mutation({
            query: (formData) => ({
                url: `/albums`,
                method: "POST",
                body: formData,
            }),
            invalidatesTags: ['Album']
        }),

        updateAlbum: builder.mutation({
            query: ({ id, formData }) => ({
                url: `/albums/${id}`,
                method: "POST",
                body: formData,
            }),
            invalidatesTags: ['Album']
        }),

        showAlbum: builder.mutation({
            query: (id) => ({
                url: `/albums/show/${id}`,
                method: "GET"
            }),
            providesTags: ['Album']
        }),

        deleteAlbum: builder.mutation({
            query: (id) => ({
                url: `/albums/delete/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ['Album']
        }),

        deleteImage: builder.mutation({
            query: (id) => ({
                url: `/albums/delete-image/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ['Album']
        }),
    })
});

export const {
    useGetAlbumQuery,
    useStoreAlbumMutation,
    useUpdateAlbumMutation,
    useShowAlbumMutation,
    useDeleteAlbumMutation,
    useDeleteImageMutation,
} = albumSlice;
