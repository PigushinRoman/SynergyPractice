import { Model,DataTypes } from "sequelize";
import { sequelize } from "../config/configDatabase.js";


export class User extends Model{}

User.init(
    {

      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },

      email: {
        type: DataTypes.STRING,
        unique: true,
        allowNull:false
      },

      fullname:{
        type: DataTypes.STRING,
        allowNull:false,
      },

      hash: {
        type: DataTypes.STRING,
        allowNull: false
      },

      userType:{
        type: DataTypes.ENUM(["admin","client"]),
        defaultValue:"client"
      }
      
    }, 
    {
      sequelize,
      tableName: 'library_users'
    }
);