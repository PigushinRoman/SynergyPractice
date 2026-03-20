import {createPostAccessRequest,acceptPostAccessRequest} from "../controllers/helpers/parValidationRules.js"
import { createAccessRequest,acceptAccessRequest,getRequests,declineAccessRequest } from "../controllers/postAccess.js";


export function accessRequestRoutes(router)
{
    //Получаем список активных запросов на доступ
    router.get("/postRequests",
        getRequests
    );


    //Создание запроса на просмотр скрытого поста
    router.post("/postRequests",
        createPostAccessRequest,
        createAccessRequest
    );

    

    //Подтверждение запроса
    router.put("/postRequests",
        acceptPostAccessRequest,
        acceptAccessRequest
    );

    //Отказ по запросу
    router.delete("/postRequests",
        acceptPostAccessRequest,
        declineAccessRequest
    );
}