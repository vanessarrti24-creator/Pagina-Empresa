//Esto crea un módulo de rutas que puedes importar en tu servidor principal (index.js).
import {Router} from "express"
const router = Router()

router.get("/comparacion", function(req, res) { //Define la ruta /comparacion
    const meses = parseInt(req.query.meses)
    const salario = parseFloat(req.query.salario) //Convierte los valores recibidos en números para poder hacer cálculos.

    let resultado, años, sobrantes, extras, pagsobrante, aguinaldo //Inicializza variables. Estas variables guardarán los resultados intermedios y finales.

    años = Math.floor(meses / 12)
    sobrantes = meses % 12 //Divide los meses en años completos y los que sobran.

    extras = años * 2000 //Calcula extras por años
    if (extras > 10000) {
        extras = 10000
    }

    pagsobrante = sobrantes * 100
    aguinaldo = extras + pagsobrante
    resultado = salario + aguinaldo

    res.json({ //Devuelve los datos al frontend
        salario,
        años,
        sobrantes,
        extras,
        pagsobrante,
        aguinaldo,
        resultado

    })
})

export default router 
