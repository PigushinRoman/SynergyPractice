import { Sequelize,DataTypes,Op } from 'sequelize';

const sequelize = new Sequelize({
    dialect:"sqlite",
    storage:"./database/blog.sqlite",
    logging:false
});

export {sequelize,DataTypes};

