// Fotografías de Wikimedia Commons (dominio público / licencias Creative Commons),
// referenciadas directamente vía Special:FilePath para obtener siempre el archivo
// original sin depender de un hash de versión.
const commons = (filename) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(filename)}`

export const IMAGES = {
  molcajete: commons('SalsaMolcajete20210810 ohs06.jpg'),
  guajillo: commons('Guajillos.jpg'),
  pasilla: commons('Capsicum annuum pasilla dried.jpg'),
  tacos: commons('01 Tacos al Pastor.jpg'),
  guisos: commons('Mole de olla 1.jpg'),
  adobos: commons('Carne de Cerdo en Adobo para los Tacos al Pastor.jpg'),
  enchiladas: commons('Enchilada Rice Beans.jpg'),
  arrozFrijoles: commons('Frijoles de la olla.jpg'),
  pastas: commons('Spaghetti-prepared.jpg'),
}
