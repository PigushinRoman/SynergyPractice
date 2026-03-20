import { body } from "express-validator";

export const bookCreateValidation = [
    body("author").not().isEmpty(),
    body("bookName").not().isEmpty(),
    body("bookContentUrl").not().isEmpty(),
    body("bookPosterUrl").not().isEmpty(),
    body("yearOfProduction").not().isEmpty(),
    body("genre").not().isEmpty(),
    body("price").not().isEmpty().isNumeric()
]

export const getBookValidation = [
    body("id").not().isEmpty()
]