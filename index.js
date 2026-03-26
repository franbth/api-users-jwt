const app = require("./src/app");

app.listen(3000, () => {
    console.log("Servidor corriendo en puerto 3000");
});

const db = require("./src/config/db");

async function testDB() {
    try {
        const [rows] = await db.query("SELECT 1");
        console.log("DB conectada:", rows);
    } catch (error) {
        console.error("Error DB:", error);
    }
}

testDB();