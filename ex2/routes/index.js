const express = require('express');
const router = express.Router();
const axios = require('axios');

const API_URL = process.env.API_URL || 'http://localhost:16025/repairs';

/* GET home page: tabela de todas as reparações */
router.get('/', function(req, res, next) {
  axios.get(API_URL)
    .then(dados => {
      res.render('index', { lista: dados.data });
    })
    .catch(erro => {
      res.render('error', { error: erro, message: "Erro ao obter lista de reparações." });
    });
});

/* GET /:id ou /:marca */
router.get('/:id', function(req, res, next) {
  // Se o ID for compatível com ObjectId (24 hex), é uma reparação
  if (req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
    axios.get(API_URL + '/' + req.params.id)
      .then(dados => {
        res.render('reparacao', { r: dados.data });
      })
      .catch(erro => {
        res.render('error', { error: erro, message: "Erro ao obter registo de reparação." });
      });
  } else {
    // Caso contrário, é uma marca
    axios.get(API_URL + '?marca=' + req.params.id)
      .then(dados => {
        if (dados.data && dados.data.length > 0) {
          const modelos = [...new Set(dados.data.map(r => r.viatura.modelo))].sort();
          res.render('marca', { lista: dados.data, marca: req.params.id, modelos: modelos });
        } else {
          res.status(404).render('error', { message: "Marca não encontrada ou sem registos." });
        }
      })
      .catch(erro => {
        res.render('error', { error: erro, message: "Erro ao obter dados da marca." });
      });
  }
});

module.exports = router;
