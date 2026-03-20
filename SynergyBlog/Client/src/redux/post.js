
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react' 

export const postsApi = createApi({ 
  refetchOnMountOrArgChange:true,
  reducerPath: 'posts',
  baseQuery: fetchBaseQuery(
    { baseUrl: "http://127.0.0.1:3333",
      credentials:"include"
    }), 
  endpoints: (builder) => ({ 

    getPublicPosts: builder.query({ 
        query: ({tags, author,authorId,subs}) => {
          if(subs)
          {
            return !tags ? `/posts/byUserSubscriptions` : `/posts/byUserSubscriptions?tag=${tags}`
          }
          if(author && !authorId)
          {
            return !tags ? `/posts/byAuthor` : `/posts/byAuthor?tag=${tags}`
          }
          if(author && authorId)
          {
            return !tags ? `/posts/byAuthor/${authorId}` : `/posts/byAuthor/${authorId}?tag=${tags}`
          }
          return !tags ? `/posts` : `/posts?tag=${tags}`;
        }
    }),
    getPostById: builder.query({
      query: (id) => `/post/${id}`
    }),
    getTags: builder.query({
      query: ()=>`/posts/getTags`
    }),
    getUserProfile: builder.query({
      query: (id) => `/user/${id}`
    }),

    getHiddenRequests: builder.query({
      query: () => `/postRequests`
    })
  }) 

}) 

export const {useGetPublicPostsQuery,useGetPostByIdQuery,useGetTagsQuery,useGetUserProfileQuery,useGetHiddenRequestsQuery} = postsApi;