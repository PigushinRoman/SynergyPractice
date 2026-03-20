import { body } from "express-validator";

export const createValidation = [
    body("email")
    .not().isEmpty().withMessage("Email не может быть пустым")
    .isEmail().withMessage("Некорректный email"),
    body("password")
    .isLength({min:1}).withMessage("Длинна пароля должна быть больше 8 символов"),
    body("fullname").not().isEmpty().withMessage("Имя не может быть пустым")
]

export const loginValidation = [
    body("email").not().isEmpty().withMessage("Email не может быть пустым").isEmail().withMessage("Некорректный email"),
    body("password").not().isEmpty().withMessage("Пароль не может быть пустым")
]

export const changePassword = [
    body("currentPassword").not().isEmpty().withMessage("Пароль не может быть пустым"),
    body("newPassword").not().isEmpty().withMessage("Пароль не может быть пустым")
]

export const subcriptionValidation = [
    body("subscribeToUserId").not().isEmpty().withMessage("ID юзера на которого подписываются не может быть пустым")
]