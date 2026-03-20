import { body } from "express-validator";

export const createValidation = [
    body("email")
    .not().isEmpty().withMessage("Email не может быть пустым")
    .isEmail().withMessage("Некорректный email"),
    body("password")
    .isLength({min:1}).withMessage("Пароль не может быть пустым"),
    body("fullname").not().isEmpty().withMessage("Имя не может быть пустым")
]

export const loginValidation = [
    body("email").not().isEmpty().withMessage("Email не может быть пустым").isEmail().withMessage("Некорректный email"),
    body("password").not().isEmpty().withMessage("Пароль не может быть пустым")
]