import { User } from "./User.js";
import { Model,DataTypes } from "sequelize";
import { sequelize } from "../config/configDatabase.js";


export class Post extends Model{}

Post.init(
    {

      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },

      author: {
        type: DataTypes.INTEGER,
        references: {
          model: User,
          key: 'id'
        },
        allowNull: false,
        index: true
      },

      title:{
        type: DataTypes.STRING,
        allowNull:true,
      },

      description:{
        type: DataTypes.STRING,
        allowNull:true,
      },

      tags:{
        type:DataTypes.STRING,
        allowNull:false
      },

      content:{
        type: DataTypes.STRING,
        allowNull:false,
      },

      posterUrl:{
        type: DataTypes.STRING,
        allowNull:true
      },

      views:{
        type:DataTypes.INTEGER,
        defaultValue:0
      },

      postType:{
        type: DataTypes.ENUM("public","private"),
        defaultValue:"public"
      }

    }, 
    {
        sequelize,
        tableName: 'blog_posts'
    }
);


Post.belongsTo(User, { as:"PostCreator", through: User, foreignKey: 'author' });