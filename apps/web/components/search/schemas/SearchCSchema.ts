import z from "zod";

export const SearchCSchema = z.object({
  name: z
    .string({
      required_error: "Name is required",
    })
    .min(2, { message: "Name should be at least 2 characters." }),
  firstSurname: z
    .string({
      required_error: "First surname is required",
    })
    .min(2, { message: "First surname should be at least 2 characters." }),
  secondSurname: z
    .string({
      required_error: "Second surname is required",
    })
    .min(2, { message: "Second surname should be at least 2 characters." }),
  dni: z
    .string({
      required_error: "DNI is required",
    })
    .regex(/^C2016\d{4,}$/i, {
      message: "DNI must start with C2016 and have at least 4 digits after.",
    }),
  postalCode: z
    .string({
      required_error: "Postal code is required",
    })
    .min(5, { message: "Postal code should be at least 5 characters." }),
  birthDate: z
    .string({
      required_error: "Birth date is required",
    })
    .refine((val) => !isNaN(Date.parse(val)), {
      message: "Birth date must be a valid date.",
    }),
  description: z
    .string({
      required_error: "Description is required",
    })
    .min(10, { message: "Description should be at least 10 characters." }),
});