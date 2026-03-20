
import { validationResult } from "express-validator";

//Метод предназначен для форматирования ошибок валидации перед их отправкой на клиент
export function handleValidationErrors(req)
{
    const unhandledErrors = validationResult(req).errors;
    const handledErrors = [];

    if(unhandledErrors.length <= 0 )
    {
        return false;
    }
    else
    {
        for(const error of unhandledErrors)
        {
            const {path,msg} = error;
            handledErrors.push({
                field:path,
                error:msg
            });
        }
        return handledErrors;
    }

}