import { Model,DataTypes } from "sequelize";
import { sequelize } from "../config/configDatabase.js";
import { User } from "./User.js";
import { Post } from "./Post.js";

export class PostAccess extends Model{}

PostAccess.init(
    {

        id:{
            type:DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement:true
        },

        postId:{
            type:DataTypes.INTEGER,
            references: {
              model: Post,
              key: 'id'
            },
            index: true
        },

        postAuthor:{
            type:DataTypes.INTEGER,
            references: {
              model: User,
              key: 'id'
            },
            index: true
        },

        grantedAccessForId:{
            type:DataTypes.INTEGER,
            references: {
              model: User,
              key: 'id'
            },
            index: true
        },

        status:{
            type:DataTypes.ENUM("approved","new"),
            defaultValue:"new"
        }
    }, 
    
    {
        sequelize,
        tableName: 'blog_post_access'
    }
);