const mysql = require('mysql2');

// Crear la conexión (pool) para mayor eficiencia
const pool = mysql.createPool({
    host: 'localhost',
    user: 'root', // Cambiar si es necesario
    password: '', // Cambiar si es necesario
    database: 'sastreria_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Convertir a promesas para usar async/await en los controladores
const promisePool = pool.promise();

// Probar la conexión
promisePool.getConnection()
    .then(connection => {
        console.log('Conexión exitosa a la base de datos MySQL (sastreria_db)');
        connection.release();
    })
    .catch(err => {
        console.error('Error conectando a la base de datos:', err);
    });

module.exports = promisePool;
