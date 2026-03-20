import { createPostValidation, updatePostValidation} from "../controllers/helpers/postValidationRules.js";
import { createPost,updatePost,getPostById,deletePost,getAllPosts,getUserPosts,getPostsBySubscription,getPostsTags,getPostsByTag,getAuthorPosts} from "../controllers/post.js";

export function postRoutes(router)
{
    //Создание поста
    router.post("/post",
        createPostValidation,
        createPost
    );

    router.put("/post",
        updatePostValidation,
        updatePost
    );


    router.delete("/post/:id",
        deletePost
    );


    //Получить определённый пост
    router.get("/post/:id",
        getPostById
    )

    //Получаем все публичные посты

    router.get("/posts",
        getAllPosts
    )

    //Получаем все свои посты
    router.get("/posts/byAuthor",
        getAuthorPosts
    )

    // Получаем все посты определенного юзера
    // Логика предполагается следующая: если юзер залогинен, показываем в профиле все посты юзера, включая скрытые
    router.get("/posts/byAuthor/:id",
        getUserPosts
    )

    //Получаем все посты по тегам
    router.get("/posts/byTags/:tags",
        getPostsByTag
    )

    // Получаем все посты по подпискам определенного юзера
    router.get("/posts/byUserSubscriptions",
        getPostsBySubscription
    )

    //Получаем список тегов
    router.get("/posts/getTags",
        getPostsTags
    )
}