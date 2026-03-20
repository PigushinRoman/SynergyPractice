import { body } from "express-validator";



export const createPostAccessRequest = [

    body("postId")
        .notEmpty().withMessage("Укажите ID поста")
        .isNumeric().withMessage("id должен быть числом")
];

export const acceptPostAccessRequest = [

    body("requestId")
        .notEmpty().withMessage("Нет необходимости в создании пустого поста")
        .isNumeric().withMessage("id должен быть числом")
]

