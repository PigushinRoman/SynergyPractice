
import { userSubscribe,userUnsubcribe } from "../controllers/userSubcription.js"
import { subcriptionValidation } from "../controllers/helpers/userValidationRules.js"

export function userSubcription(router)
{
    router.post("/subscribe",
        subcriptionValidation,
        userSubscribe
    )

    router.post("/unsubscribe",
        subcriptionValidation,
        userUnsubcribe
    )
}

