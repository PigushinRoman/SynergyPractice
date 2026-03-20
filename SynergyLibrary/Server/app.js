import {ConfigedExpress} from "./config/configExpress.js";
import {sequelize} from "./config/configDatabase.js"


sequelize.sync().then(console.log("Database - OK")).catch(err=>console.log(err.message));
const app = new ConfigedExpress();
app.run();