const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

let videojuegos = [
    { id: 1, titulo: "The Legend of Zelda", plataforma: "Nintendo Switch" },
    { id: 2, titulo: "Elden Ring", plataforma: "PC" },
    { id: 3, titulo: "Valorant", plataforma: "PC" },
    { id: 4, titulo: "Hollow Knight", plataforma: "PC" },
    { id: 5, titulo: "Dragon Ball Xenoverse 2", plataforma: "Xbox Series X" },
    { id: 6, titulo: "Hollow Knight: Silksong", plataforma: "PC" }
];

app.get('/juegos', (req, res) => {
    res.status(200).json(videojuegos);
});

app.post('/juegos', (req, res) => {
    const nuevoJuego = {
        id: videojuegos.length + 1,
        titulo: req.body.titulo,
        plataforma: req.body.plataforma
    };
    videojuegos.push(nuevoJuego);
    res.status(201).json(nuevoJuego);
});

app.get('/juegos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const juego = videojuegos.find(j => j.id === id);

    if (!juego) {
        return res.status(404).json({ mensaje: "Juego no encontrado" });
    }

    res.status(200).json(juego);
});

app.delete('/juegos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const indice = videojuegos.findIndex(j => j.id === id);

    if (indice === -1) {
        return res.status(404).json({ mensaje: "Juego no encontrado" });
    }

    const juegoEliminado = videojuegos.splice(indice, 1);
    res.status(200).json({ mensaje: "Eliminado correctamente", juego: juegoEliminado[0] });
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});