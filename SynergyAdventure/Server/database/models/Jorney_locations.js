import { Model,DataTypes } from "sequelize";
import { sequelize } from "../../config/DatabaseConfig.js";
import { Jorney } from "./Jorney.js";


export class JorneyLocation extends Model{}

JorneyLocation.init(
    {

      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      jorneyId:{
        type: DataTypes.INTEGER,
        references: {model: Jorney, key: Jorney.id}
      },
      content:{
        type: DataTypes.JSON,
        defaultValue:{}
      }
      
    }, 
    {
        sequelize,
        tableName: 'jorney_locations'
    }
)