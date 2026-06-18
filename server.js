const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors()); // Evita bloqueos de seguridad en Unity al consultar la web

// El estado de tu fábrica estructurado exactamente igual que tus clases de C#
let factoryState = {
    modoFabrica: "AUTOMATICO",
    alarma: false,
    nivelEnergia: 80, 
    puerta: { estado: "ABIERTA", ultimoAcceso: "API CONTROL" },
    prensa: { estado: "TRABAJANDO", ciclos: 24, error: false },
    generador: { estado: "NORMAL", consumo: 35.5 }
};

app.get('/', (req, res) => {
    res.send('API del Gemelo Digital activa y funcionando.');
});

// Endpoint principal que lee tu Unity de forma constante
app.get('/factory', (req, res) => {
    res.json(factoryState);
});

// Endpoint para simular Modo Normal
app.get('/factory/normal', (req, res) => {
    factoryState = {
        modoFabrica: "AUTOMATICO",
        alarma: false,
        nivelEnergia: 85,
        puerta: { estado: "ABIERTA", ultimoAcceso: "PANEL AUTOMÁTICO" },
        prensa: { estado: "TRABAJANDO", ciclos: 42, error: false },
        generador: { estado: "NORMAL", consumo: 38.2 }
    };
    res.json({ mensaje: "Fábrica restablecida a modo Normal", estado: factoryState });
});

// Endpoint para simular Estado Crítico / Emergencia
app.get('/factory/critical', (req, res) => {
    factoryState = {
        modoFabrica: "EMERGENCIA",
        alarma: true,
        nivelEnergia: 12,
        puerta: { estado: "BLOQUEADA", ultimoAcceso: "SISTEMA BLOQUEO" },
        prensa: { estado: "ERROR", ciclos: 50, error: true },
        generador: { estado: "FALLO", consumo: 8.1 }
    };
    res.json({ mensaje: "¡ALERTA EMITIDA! Fábrica en estado crítico", estado: factoryState });
});

app.listen(PORT, () => {
    console.log(`Servidor escuchando comandos en el puerto ${PORT}`);
});