
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react' 

export const booksApi = createApi({ 
  refetchOnMountOrArgChange:true,
  reducerPath: 'posts',
  baseQuery: fetchBaseQuery(
    { baseUrl: "http://127.0.0.1:3333",
      credentials:"include"
    }), 
  endpoints: (builder) => ({ 

    getBooks: builder.query({ 
        query: () => `/books`
    }),
    getPurchases: builder.query({ 
        query: () => `/book/purchases`
    }),
    getPurchasesBooks: builder.query({ 
        query: () => `/book/purchased`
    }),
  }) 

}) 

export const {useGetBooksQuery,useGetPurchasesQuery,useGetPurchasesBooksQuery} = booksApi;