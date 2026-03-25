const Repair = require('../models/repairs');

module.exports.list = () => {
    return Repair.find().exec();
};

module.exports.findById = id => {
    return Repair.findOne({ _id: id }).exec();
};

module.exports.findByYear = year => {
    return Repair.find({ data: { $regex: "^" + year } }).exec();
};

module.exports.findByBrand = brand => {
    return Repair.find({ "viatura.marca": brand }).exec();
};

module.exports.listBrands = () => {
    return Repair.distinct("viatura.marca").exec()
        .then(brands => brands.sort());
};

module.exports.listLicensePlates = () => {
    return Repair.distinct("viatura.matricula").exec()
        .then(plates => plates.sort());
};

module.exports.listInterventions = () => {
    return Repair.aggregate([
        { $unwind: "$intervencoes" },
        { $group: { 
            _id: "$intervencoes.codigo", 
            nome: { $first: "$intervencoes.nome" },
            descricao: { $first: "$intervencoes.descricao" }
        }},
        { $project: { _id: 0, codigo: "$_id", nome: 1, descricao: 1 } },
        { $sort: { codigo: 1 } }
    ]).exec();
};

module.exports.insert = repair => {
    return Repair.create(repair);
};

module.exports.remove = id => {
    return Repair.deleteOne({ _id: id });
};
