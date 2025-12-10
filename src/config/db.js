import mysql from "mysql2/promise";

// Crear un pool (conexión reutilizable)
export const db = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "1234",
    database: "gestion_estudiantil"
});