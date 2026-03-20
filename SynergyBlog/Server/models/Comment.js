import { User } from "./User.js";
import { Post } from "./Post.js";
import { Model,DataTypes } from "sequelize";
import { sequelize } from "../config/configDatabase.js";

export class Comment extends Model{}

Comment.init(
    {

      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },

      postId: {
        type: DataTypes.INTEGER,
        references: {
          model: Post,
          key: 'id'
        },
        allowNull: false,
        index: true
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

      content:{
        type: DataTypes.STRING,
        allowNull:false,
      },

    }, 
    {
        sequelize,
        tableName: 'blog_posts_comments'
    }
);
Post.hasMany(Comment, { foreignKey: 'postId', onDelete: 'CASCADE' });
Comment.belongsTo(Post, { foreignKey: 'postId' });
Comment.belongsTo(User,{ as:"CommentCreator", through: User, foreignKey: 'author', onDelete: 'CASCADE' })