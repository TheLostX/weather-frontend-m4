
export const lugares = [
  {
    id: 1,
    nombre: "Playa del Viento",
    tempActual: 22,
    estadoActual: "Soleado",
    pronosticoSemanal: [
      { dia: "Lunes", min: 18, max: 24, estado: "Soleado" },
      { dia: "Martes", min: 17, max: 23, estado: "Nublado" },
      { dia: "Miércoles", min: 16, max: 22, estado: "Soleado" },
      { dia: "Jueves", min: 18, max: 25, estado: "Soleado" },
      { dia: "Viernes", min: 19, max: 26, estado: "Lluvioso" }
    ]
  },
  {
    id: 2,
    nombre: "Montaña Azul",
    tempActual: 12,
    estadoActual: "Nublado",
    pronosticoSemanal: [
      { dia: "Lunes", min: 8, max: 14, estado: "Nublado" },
      { dia: "Martes", min: 7, max: 13, estado: "Lluvioso" },
      { dia: "Miércoles", min: 6, max: 12, estado: "Nublado" },
      { dia: "Jueves", min: 9, max: 15, estado: "Soleado" },
      { dia: "Viernes", min: 10, max: 16, estado: "Soleado" }
    ]
  }
];
