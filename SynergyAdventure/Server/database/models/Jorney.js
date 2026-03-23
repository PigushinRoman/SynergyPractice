import { Model,DataTypes } from "sequelize";
import { sequelize } from "../../config/DatabaseConfig.js";
import {User} from "./User.js"


export class Jorney extends Model{}

Jorney.init(
    {

      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      userId: {
        type: DataTypes.INTEGER,
        references: {model: User, key: User.id}
      },
      title:{
        type: DataTypes.STRING,
        defaultValue:"Заголовок не указан"
      },
      description:{
        type: DataTypes.STRING,
        defaultValue:"Описание не указано"
      }
      
    }, 
    {
        sequelize,
        tableName: 'jorney_entity'
    }
)

User.hasMany(Jorney, { foreignKey: 'userId' });
Jorney.belongsTo(User, { foreignKey: 'userId' });