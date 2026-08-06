const express = require("express");
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

// Endpoint único: retorna un JSON con Datos Personales y Datos Programa
app.get("/informacion", (req, res) => {
    res.json({
        datosPersonales: {
            nombre: "Daniel",
            apellido: "Rodriguez",
            listaTelefonos: ["3001234567", "3109876543"]
        },
        datosPrograma: {
            nombre: "ADSO",
            tipoPrograma: "Tecnologia",
            ficha: 3407184
        }
    });
});

app.listen(port, function() {
    console.log(`Servidor funcionando en el puerto ${port}`);
});