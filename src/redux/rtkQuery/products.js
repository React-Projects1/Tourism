import { createApi } from "@reduxjs/toolkit/query/react"
import createBaseQueryWithReauth from "./baseQuery"
import { serviceProvider_url } from "../../constant/url"

export const productsSlice = createApi({
    reducerPath: "productsSlice",
    baseQuery: createBaseQueryWithReauth(serviceProvider_url),
    tagTypes: ['Products'],
    endpoints: (builder) => ({
        getFilters: builder.query({
            query: () => ({
                url: `/products/filters`,
                method: "GET"
            }),
            providesTags: ['Products']
        }),

        getProducts: builder.query({
            query: (params) => ({
                url: `/products/list`,
                method: "GET",
                params
            }),
            providesTags: ['Products']
        }),

        storeProducts: builder.mutation({
            query: (formData) => ({
                url: `/products`,
                method: "POST",
                body: formData,
            }),
            invalidatesTags: ['Products']
        }),

        showProduct: builder.query({
            query: (id) => ({
                url: `/products/show/${id}`,
                method: "GET"
            }),
            providesTags: ['Products']
        }),

        updateProduct: builder.mutation({
            query: ({ id, formData }) => ({
                url: `/products/${id}`,
                method: "POST",
                body: formData,
            }),
            invalidatesTags: ['Products']
        }),

        deleteProduct: builder.mutation({
            query: (id) => ({
                url: `/products/delete/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ['Products']
        }),

        hideProduct: builder.mutation({
            query: (id) => ({
                url: `/products/hide/${id}`,
                method: 'GET',
            }),
            invalidatesTags: ['Products'],
        }),

        sellProduct: builder.mutation({
            query: (id) => ({
                url: `/products/sell/${id}`,
                method: 'GET',
            }),
            invalidatesTags: ['Products'],
        }),

    })
})

export const {
    useGetFiltersQuery,
    useGetProductsQuery,
    useStoreProductsMutation,
    useShowProductQuery,
    useUpdateProductMutation,
    useDeleteProductMutation,
    useHideProductMutation,
    useSellProductMutation,
} = productsSlice
