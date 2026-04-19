import { Sequelize } from 'sequelize';
import config from '../config.json';
import AccountModel from '../accounts/account.model';
import RefreshTokenModel from '../accounts/refresh-token.model';

export const db: any = {
    Account: null,
    RefreshToken: null,
    initialize
};

async function initialize() {
    const { dialect = 'sqlite', storage = './database.sqlite', host, port, user, password, database } = config.database as any;

    let sequelize: Sequelize;

    if (dialect === 'sqlite') {
        sequelize = new Sequelize({
            dialect: 'sqlite',
            storage,
            logging: false
        });
    } else {
        const mysql = await import('mysql2/promise');
        const connection = await mysql.createConnection({ host, port, user, password });
        await connection.query(`CREATE DATABASE IF NOT EXISTS \`${database}\`;`);

        sequelize = new Sequelize(database, user, password, {
            host,
            dialect: 'mysql',
            logging: false
        });
    }

    db.Account = AccountModel(sequelize);
    db.RefreshToken = RefreshTokenModel(sequelize);

    db.Account.hasMany(db.RefreshToken, { onDelete: 'CASCADE' });
    db.RefreshToken.belongsTo(db.Account);

    await sequelize.sync();
}
