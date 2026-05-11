const mysql = require('mysql2');
export const mysqlPool = mysql.createPool({
    host: 'localhost',
    user: 'u6804135',
    password: '6804135',
    database: 'u6804135_csc350'
});