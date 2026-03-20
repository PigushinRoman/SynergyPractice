import { body } from "express-validator";

export const createValidation = [
    body("postId")
        .notEmpty().withMessage("Укажите id")
        .isNumeric().withMessage("ID числовое значение"),
    
    body("content")
        .notEmpty().withMessage("Комментарий не может быть пустым")
]
