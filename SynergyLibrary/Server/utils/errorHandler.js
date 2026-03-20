
import { validationResult } from "express-validator";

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