const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors()); // Permite que Unity se conecte sin bloqueos de seguridad

// Base de datos simulada en memoria
let factoryState = {
    modoFabrica: "AUTOMATICO",
    alarma: false,
    nivelEnergia: 80,
    puerta: { estado: "ABIERTA", ultimoAcceso: "API" },
    prensa: { estado: "TRABAJANDO", ciclos: 12, error: false },
    generador: { estado: "NORMAL", consumo: 35 }
};

// Endpoint de comprobación básica
app.get('/', (req, res) => {
    res.send('API Digital Twin funcionando correctamente');
});

// Endpoint principal para leer el estado
app.get('/factory', (req, res) => {
    res.json(factoryState);
});

// Endpoint para activar modo NORMAL
app.get('/factory/normal', (req, res) => {
    factoryState = {
        modoFabrica: "AUTOMATICO",
        alarma: false,
        nivelEnergia: 80,
        puerta: { estado: "ABIERTA", ultimoAcceso: "API" },
        prensa: { estado: "TRABAJANDO", ciclos: 12, error: false },
        generador: { estado: "NORMAL", consumo: 35 }
    };
    res.json({ mensaje: "Cambiado a modo NORMAL", estado: factoryState });
});

// Endpoint para activar modo BAJO CONSUMO
app.get('/factory/low-energy', (req, res) => {
    factoryState = {
        modoFabrica: "BAJO_CONSUMO",
        alarma: false,
        nivelEnergia: 40,
        puerta: { estado: "ABIERTA", ultimoAcceso: "API" },
        prensa: { estado: "TRABAJANDO", ciclos: 18, error: false },
        generador: { estado: "BAJO CONSUMO", consumo: 20 }
    };
    res.json({ mensaje: "Cambiado a modo BAJO CONSUMO", estado: factoryState });
});

// Endpoint para activar modo CRÍTICO
app.get('/factory/critical', (req, res) => {
    factoryState = {
        modoFabrica: "EMERGENCIA",
        alarma: true,
        nivelEnergia: 15,
        puerta: { estado: "BLOQUEADA", ultimoAcceso: "DENEGADO" },
        prensa: { estado: "ERROR", ciclos: 18, error: true },
        generador: { estado: "CRITICO", consumo: 10 }
    };
    res.json({ mensaje: "¡ALERTA! Cambiado a modo CRÍTICO", estado: factoryState });
});

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en el puerto ${PORT}`);
});