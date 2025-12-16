// redux/rtkQuery/statics-pages/contact.js
import { createApi } from "@reduxjs/toolkit/query/react"
import createBaseQueryWithReauth from "../baseQuery"
import { serviceProvider_url } from "../../../constant/url"

export const contactSlice = createApi({
  reducerPath: "contactSlice",
  baseQuery: createBaseQueryWithReauth(serviceProvider_url),
  tagTypes: ['Contacts'],
  endpoints: (builder) => ({
    getTypes: builder.mutation({
      query: () => ({
        url: `/contacts/types`,
        method: "GET"
      })
    }),
    getContacts: builder.query({
      query: (serviceProviderId) => `/contacts/${serviceProviderId}?type=all`,
      providesTags: ['Contacts']
    }),
    storeContact: builder.mutation({
      query: ({ body }) => ({
        url: `/contacts`,
        method: "POST",
        body
      }),
      invalidatesTags: ['Contacts']
    }),
    updateContact: builder.mutation({
      query: ({ id, body }) => ({
        url: `/contacts/${id}`,
        method: "PUT",
        body
      }),
      invalidatesTags: ['Contacts']
    }),
    deleteContact: builder.mutation({
      query: ({ id }) => ({
        url: `/contacts/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ['Contacts']
    })
  })
})

export const {
  useGetContactsQuery,
  useGetTypesMutation,
  useStoreContactMutation,
  useUpdateContactMutation,
  useDeleteContactMutation
} = contactSlice
