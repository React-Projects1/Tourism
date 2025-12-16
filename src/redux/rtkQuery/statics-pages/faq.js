// ** Redux Imports
import { createApi } from "@reduxjs/toolkit/query/react";
import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// ** Import URL
import { serviceProvider_url } from "../../../constant/url";
import createBaseQueryWithReauth from "../baseQuery";

export const faqSlice = createApi({
  reducerPath: "faqSlice",
  baseQuery: createBaseQueryWithReauth(serviceProvider_url),
  tagTypes: ['faq'],
  endpoints: (builder) => ({
    getFaq: builder.query({
      query: ({ id, per_page = 10, page = 1 }) => ({
        url: `/faq/${id}`,
        method: "GET",
        params: { per_page, page }
      }),
      providesTags: ['faq']
    }),

    storeFaq: builder.mutation({
      query: ({ body }) => ({
        url: `/faq`,
        method: "POST",
        body
      }),
      invalidatesTags: ['faq']
    }),

    updateFaq: builder.mutation({
      query: ({ id, body }) => ({
        url: `/faq/${id}`,
        method: "PUT",
        body
      }),
      invalidatesTags: ['faq']
    }),

    showFaq: builder.mutation({
      query: ({ id }) => ({
        url: `/faq/show/${id}`,
        method: "GET"
      }),
      invalidatesTags: ['faq']
    }),

    deleteFaq: builder.mutation({
      query: ({ id }) => ({
        url: `/faq/${id}`,
        method: "DELETE"
      }),
      invalidatesTags: ['faq']
    })
  })
});

export const {
  useGetFaqQuery,
  useStoreFaqMutation,
  useUpdateFaqMutation,
  useShowFaqMutation,
  useDeleteFaqMutation
} = faqSlice;
