const express = require('express');
const router = express.Router();
const Repair = require('../controllers/repairs');

/* GET /: devolve uma lista com todos os registos */
router.get('/', function(req, res) {
  if (req.query.ano) {
    Repair.findByYear(req.query.ano)
      .then(data => res.json(data))
      .catch(err => res.status(500).jsonp(err));
  } else if (req.query.marca) {
    Repair.findByBrand(req.query.marca)
      .then(data => res.json(data))
      .catch(err => res.status(500).jsonp(err));
  } else {
    Repair.list()
      .then(data => res.json(data))
      .catch(err => res.status(500).jsonp(err));
  }
});

/* GET /matrículas: devolve uma lista de matrículas */
router.get('/matrículas', function(req, res) {
  Repair.listLicensePlates()
    .then(data => res.json(data))
    .catch(err => res.status(500).jsonp(err));
});

router.get('/matriculas', function(req, res) {
  Repair.listLicensePlates()
    .then(data => res.json(data))
    .catch(err => res.status(500).jsonp(err));
});

/* GET /interv: devolve uma lista de intervenções realizadas */
router.get('/interv', function(req, res) {
  Repair.listInterventions()
    .then(data => res.json(data))
    .catch(err => res.status(500).jsonp(err));
});

/* GET /:id: devolve o registo com identificador id */
router.get('/:id', function(req, res) {
  // Caso o express não tenha apanhado nas rotas acima devido a encoding
  if (req.params.id === 'matrículas' || req.params.id === 'matriculas') {
    return Repair.listLicensePlates()
      .then(data => res.json(data))
      .catch(err => res.status(500).jsonp(err));
  } 
  
  if (req.params.id === 'interv') {
    return Repair.listInterventions()
      .then(data => res.json(data))
      .catch(err => res.status(500).jsonp(err));
  }

  // Verifica se é um ObjectId válido antes de tentar procurar
  if (!req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
    return res.status(404).jsonp({ error: "ID inválido (formato incorreto)" });
  }

  Repair.findById(req.params.id)
    .then(data => {
      if (data) res.json(data);
      else res.status(404).jsonp({ error: "Reparação não encontrada" });
    })
    .catch(err => res.status(500).jsonp(err));
});

/* POST /: acrescenta um registo novo à BD */
router.post('/', function(req, res) {
  Repair.insert(req.body)
    .then(data => res.status(201).json(data))
    .catch(err => res.status(500).jsonp(err));
});

/* DELETE /:id: elimina da BD o registo com identificador id */
router.delete('/:id', function(req, res) {
  Repair.remove(req.params.id)
    .then(data => res.json(data))
    .catch(err => res.status(500).jsonp(err));
});

module.exports = router;
