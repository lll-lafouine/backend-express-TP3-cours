// Importation d'Express
const express = require("express");

// Création du serveur
const app = express();

// Port
const PORT = 5000;

// Lecture du JSON
app.use(express.json());


// Tableau simulant une base de données
const articles = [

    {
        id: 1,
        titre: "Ordinateur",
        prix: 350000
    },

    {
        id: 2,
        titre: "Téléphone",
        prix: 150000
    }
];


// Route GET : récupérer tous les articles
app.get("/api/articles", (req, res) => {

    res.json(articles);
});


// Route POST : ajouter un article
app.post("/api/articles", (req, res) => {

    const nouvelArticle = req.body;

    articles.push(nouvelArticle);

    res.status(201).json({
        message: "Article ajouté",
        article: nouvelArticle
    });
});


// Lancement du serveur
app.listen(PORT, () => {

    console.log(`Serveur démarré sur le port ${PORT}`);
});