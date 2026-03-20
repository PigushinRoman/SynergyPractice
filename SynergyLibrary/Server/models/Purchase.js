import { Model,DataTypes } from "sequelize";
import { sequelize } from "../config/configDatabase.js";


export class Purchase extends Model{}

Purchase.init(
    {

      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },

      buyerId: {
        type: DataTypes.INTEGER,
        allowNull:false
      },

      bookId:{
        type: DataTypes.INTEGER,
        allowNull:false
      },

      status:{
        type: DataTypes.ENUM(["new","rejecret","paid"]),
        defaultValue:"new"
      }
    }, 
    {
        sequelize,
        tableName: 'library_purchases'
    }
);