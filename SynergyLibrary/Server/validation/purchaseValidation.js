import { body } from "express-validator";

export const createValidation = [
    body("bookId").not().isEmpty()
]