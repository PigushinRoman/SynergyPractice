import { ConfigedExpress } from "./config/configExpress.js";
import { sequelize } from "./config/configDatabase.js";

//Точка входа в приложение
//Конфигурацию ORM и веб сервера можно найти в соотв. файлах папки /config

sequelize.sync().then(console.log("Database - OK")).catch(err=>console.log(err.message));
const app = new ConfigedExpress();

app.run();