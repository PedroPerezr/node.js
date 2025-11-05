const express = require("express");
const mysql = require("mysql2");

const app = express();
const PORT = 3001;

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));

const conexion = mysql.createConnection({
	host: "localhost",
	user: "root",
	password: "",
	database: "ingreso",
});

conexion.connect((err) => {
	if (err) {
		console.error("Error conectando a la BD:", err);
		return;
	}
	console.log("Conectado a la base de datos MySQL");
});

// MOSTRAR DATOS

app.get("/", (req, res) => {
	const sql = "SELECT * FROM usuarios ORDER BY id DESC";
	conexion.query(sql, (error, results) => {
		if (error) {
			console.error("Error en la consulta:", error);
			return res.status(500).send("Error al obtener usuarios");
		}
		res.render("form", { users: results });
	});
});


// TOMAR DATOS DEL USUARIO
app.post("/validar", (req,res) => {
    const sql = "INSERT INTO tb_tabla (nombre, correo, password) VALUES (?,?,?)"
    const {name, email, pass} = req.body 
    const values = [name, email, pass]
    conexion.query(sql, values, (error, results) => {
        if (error) throw error
        res.send("USUARIO GUARDADO")
    })
})

//ELIMINAR DATOS

app.post("/eliminar/:id", (req, res) => {
    const sql = "DELETE FROM tb_tabla WHERE id = ?"
    const id = req.params.id
    conexion.query(sql,{id},(error, results) =>{
        if (error) throw error
        res.redirect("/")
    })
})

//Editar Datos

app.put("/actualizar/:id", (req,res) =>{
    const id = req.params.id
    const sql = "UPDATE tb_tabla SET nombre=?, correo=?, password=? WHERE id=?"
    const {name, email, pass} = req.body
    const values = [name, email, pass, id]
    conexion.query(sql, values, (error, results) =>{
        if(error) throw error
        res.redirect("/")
    })
})

app.get("/editar/:id", (req,res) => {
    const id = req.params.id
    const sql = "SELECT * FROM tb_tabla WHERE id = ?"
    conexion.query(sql,[id],(error, results) =>{
        if(error) throw error
        res.render("editar", {user:results[0]})
    })
})



app.listen(PORT, () => {
	console.log(`Server On: http://localhost:${PORT}`);
});