import { createApi } from "@reduxjs/toolkit/query/react";
import createBaseQueryWithReauth from "./baseQuery";
import { base_url } from "../../constant/url";

export const systemSlice = createApi({
    reducerPath: "systemSlice",
    baseQuery: createBaseQueryWithReauth(base_url),
    tagTypes: ["System", "Cities"], 
    endpoints: (builder) => ({
       
        getSystem: builder.query({
            query: () => ({
                url: `/cities?per_page=-1`,
                method: "GET",
            }),
            providesTags: ["Cities"], 
        }),

     
        changeLang: builder.mutation({
            query: (lang) => {
                const formData = new FormData();
                formData.append("lang", lang);
                return {
                    url: `/profile/lang`,
                    method: "POST",
                    body: formData,
                };
            },
            invalidatesTags: ["System", "Cities"],
        }),
    }),
});

export const {
    useGetSystemQuery,
    useChangeLangMutation,
} = systemSlice;
