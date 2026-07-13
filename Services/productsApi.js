 import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const productsApi = createApi({
  reducerPath: "productsApi",

  baseQuery: fetchBaseQuery({
    baseUrl: "https://dummyjson.com/",
  }),

  endpoints: (builder) => ({
    getSmartphones: builder.query({
      query: () => "products/category/smartphones",
    }),

    getLaptops: builder.query({
    query: () => "products/category/laptops",
  }),

    getTablets: builder.query({
    query: () => "products/category/tablets",
  }),

    getAccessories: builder.query({
    query: () => "products/category/mobile-accessories",
  }),
  }),
});

export const { useGetSmartphonesQuery, useGetLaptopsQuery, useGetTabletsQuery, useGetAccessoriesQuery } = productsApi;

export default productsApi;