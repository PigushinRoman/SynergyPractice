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

      about:{
        type: DataTypes.STRING,
        defaultValue:null
      },

      avatar_url:{
        type:DataTypes.STRING,
        defaultValue:null
      },

      subscribers:{
        type:DataTypes.INTEGER,
        defaultValue:0
      },

      hash: {
        type: DataTypes.STRING,
        allowNull: false
      },
      
    }, 
    {
        sequelize,
        tableName: 'blog_users'
    }
)