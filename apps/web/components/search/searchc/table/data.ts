import { PersonRow } from "./types";

export const data: PersonRow[] = [
  {
    name: "María",
    firstSurname: "García",
    secondSurname: "López",
    dni: "12345678A",
    postalCode: "28001",
    birthDate: "1985-03-12",
    description: "Cliente frecuente, prefiere atención por la mañana.",
  },
  {
    name: "Juan",
    firstSurname: "Pérez",
    secondSurname: "Martín",
    dni: "23456789B",
    postalCode: "08002",
    birthDate: "1990-07-01",
    description:
      "Interesado en suscripciones anuales. Contactar para demo y condiciones.",
  },
  {
    name: "Ana",
    firstSurname: "Sánchez",
    secondSurname: null,
    dni: "34567890C",
    postalCode: "41003",
    birthDate: "1978-11-22",
    description: "Sin observaciones.",
  },
  {
    name: "Carlos",
    firstSurname: "Ruiz",
    secondSurname: "Fernández",
    dni: "45678901D",
    postalCode: "29004",
    birthDate: "2000-01-05",
    description:
      "Cliente nuevo. Ha solicitado información sobre planes y precios. Tiene preferencia por facturación electrónica y seguimiento mensual.",
  },
  {
    name: "Lucía",
    firstSurname: "Mora",
    secondSurname: "Vega",
    dni: "56789012E",
    postalCode: "50005",
    birthDate: "invalid-date", // para probar manejo de fechas no válidas
    description:
      "Descripción muy larga: Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque facilisis, sapien non pulvinar dignissim, nisl nunc gravida arcu, nec efficitur sapien sapien id orci. Esto debería ser truncado por la celda si supera los 120 caracteres.",
  },
  {
    name: "Pedro",
    firstSurname: "Ortiz",
    secondSurname: "Blanco",
    dni: "67890123F",
    postalCode: "41006",
    birthDate: "1965-05-18",
    description: "Contacto por email confirmado.",
  },
  {
    name: "Marta",
    firstSurname: "Ruano",
    secondSurname: "",
    dni: "78901234G",
    postalCode: "30007",
    birthDate: null,
    description: null,
  },
  {
    name: "Diego",
    firstSurname: "Castro",
    secondSurname: "Núñez",
    dni: "89012345H",
    postalCode: "46008",
    birthDate: "1995-09-09",
    description: "Solicita facturas en formato PDF.",
  },
];
