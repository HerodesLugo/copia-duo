export type PersonRow = {
  name: string;
  firstSurname: string;
  secondSurname?: string | null;
  dni: string;
  postalCode: string;
  birthDate?: string | null;
  description?: string | null;
};