import { createValidation } from "../controllers/helpers/commentsValidationRules.js"
import {createComment,getCommentary,removeComment} from "../controllers/commentary.js"

export function commentaryRoutes(router)
{
    //Добавить комментарий
    router.post("/comments",
        createValidation,
        createComment
    )

    //Список комментариев для поста
    router.get("/comments",
        getCommentary
    )

    //Удалить комментарий
    router.delete("/comments",
        removeComment
    )
}