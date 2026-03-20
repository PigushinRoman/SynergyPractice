import { Model,DataTypes } from "sequelize";
import { sequelize } from "../config/configDatabase.js";


export class Book extends Model{}

Book.init(
    {

      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },

      author: {
        type: DataTypes.STRING,
        allowNull:true,
      },

      bookName:{
        type: DataTypes.STRING,
        allowNull:true
      },
      yearOfProduction:{
        type: DataTypes.STRING,
        allowNull:false
      },
      genre:{
        type: DataTypes.STRING,
        allowNull:false
      },
      bookContentUrl:{
        type: DataTypes.STRING,
        allowNull:false,
      },

      bookPosterUrl:{
        type: DataTypes.STRING,
        allowNull:true
      },

      buyTimes:{
        type:DataTypes.INTEGER,
        defaultValue:0
      },
      price:{
        type:DataTypes.INTEGER,
        defaultValue:0
      },
      isActive: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true
      }
    }, 
    {
        sequelize,
        tableName: 'library_books'
    }
);