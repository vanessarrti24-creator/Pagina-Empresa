import express from "express"
import rutas from "./Routes/rutas.js"

const app = express()

app.use(express.static("../Frontend"))
app.use("/", rutas)

const PORT = process.env.PORT || 3000 //de esta forma recupero lo que me mandan a travez del sistema operativo
app.listen(PORT, function(){
	console.log("Aplicación en http://localhost:"+PORT)
})