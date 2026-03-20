import { body } from "express-validator";



export const createPostValidation = [

    body("tags")
        .notEmpty().withMessage("Укажите хотя бы один тег"),

    body("content")
        .notEmpty().withMessage("Нет необходимости в создании пустого поста"),

    body("posterUrl")
        .optional()
        .isURL().withMessage("Неверный формат ссылки"),

    body("postType")
        .isIn(["public","private"]).withMessage("Пост может быть либо публичным либо приватным, больше никаким")
]

export const updatePostValidation = [

    body("postId")
        .not().isEmpty().withMessage("Не указан id поста")
        .isNumeric().withMessage("Id числовой"),
    
    body("posterUrl")
        .optional()
        .isURL().withMessage("Неверный формат ссылки"),
    
    body("tags")
        .optional()
        .notEmpty().withMessage("Укажите хотя бы один тег"),

    body("content")
        .optional()
        .notEmpty().withMessage("Нет необходимости в создании пустого поста"),
    
    body("postType")
        .optional()
        .isIn(["public","private"]).withMessage("Пост может быть либо публичным либо приватным, больше никаким")
]


