// ADMUAM · Continguts que canvien. Cada text té versió valenciana (ca) i castellana (es).
// Mentre una llista estiga buida, la web mostra «per anunciar» en el seu lloc.
const DADES = {
  // Sessions mensuals que queden del curs 2026/27
  sessions: ["2027-01-17","2027-02-14","2027-03-07","2027-04-25","2027-05-16","2027-06-20"],

  // Horari dels Conducting Days. Exemple d'acte:
  // {h:"10.00-13.00", ca:"Classe magistral", es:"Clase magistral", lloc:"Seu de la UAM"}
  dies: [
    {d:"2027-07-05", actes:[]},
    {d:"2027-07-06", actes:[]},
    {d:"2027-07-07", actes:[]},
    {d:"2027-07-08", actes:[]},
    {d:"2027-07-09", actes:[{ca:"Concert de cloenda, dins del cicle «Una Mar de Músiques»", es:"Concierto de clausura, dentro del ciclo «Una Mar de Músiques»"}]}
  ],

  // Obres. Exemple: {obra:"Títol", autor:"Compositor", ca:"Obra de treball", es:"Obra de trabajo"}
  obres: [],

  // Fotos. Exemple: {f:"img/dia-1.jpg", ca:"Primer dia de treball", es:"Primer día de trabajo"}
  fotos: []
};
