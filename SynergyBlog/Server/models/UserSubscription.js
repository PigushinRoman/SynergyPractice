import { Model,DataTypes } from "sequelize";
import { sequelize } from "../config/configDatabase.js";
import { User } from "./User.js";


export class UserSubcription extends Model{}

UserSubcription.init(
    {

      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },

      subscriberId: {
        type: DataTypes.INTEGER,
        references: {
          model: User,
          key: 'id'
        },
        allowNull: false,
        index: true
      },

      subscribedToId: {
          type: DataTypes.INTEGER,
          references: {
            model: User,
            key: 'id'
          },
          allowNull: false,
          index: true
      },
      
    }, 
    {
        sequelize,
        tableName: 'blog_users_subcriptions'
    }
)

// User.belongsToMany(User, { as: 'Subscribers', through: UserSubcription, foreignKey: 'subscribedToId', otherKey: 'subscriberId' });
User.belongsToMany(User, { as: 'Subscriptions', through: UserSubcription, foreignKey: 'subscriberId', otherKey: 'subscribedToId' });