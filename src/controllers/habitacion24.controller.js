//Mostrar la lista
const habitaciones = [
];

const index = (req, res) => {
  res.render("index24", { habitaciones });
};
//Crear las habitaciones
const create = (req, res) => {
  res.render("create24");
};
const store = (req, res) => {
  const { Nodehabitacion } = req.body;
  const { Residentedehabitacion} = req.body;
  const nuevahabitacion = {
    id: habitaciones.length + 1,
    Nodehabitacion,
    Residentedehabitacion,
  };
  habitaciones.push(nuevahabitacion);
};

//Buscar las habitaciones
const show = (req, res) => {
  const { id } = req.params;
  const habitacion = habitaciones.find(c => c.id === parseInt(id));
  if (!habitacion) {
    return res.status(404).send("habitacion no encontrada");
  }
  res.render("show24", { habitacion });
};
//Exportar el controller
module.exports = {
  index,
  create,
  store,
  show,
};
