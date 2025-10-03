import z from "zod";

export const SearchSSchema = z.object({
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
  phone: z
    .string({
      required_error: "Phone is required",
    })
    .regex(/^[+]?[\d\s\-().]{7,20}$/, {
      message: "Phone must be a valid phone number.",
    }),
  username: z
    .string({
      required_error: "Username is required",
    })
    .min(3, { message: "Username should be at least 3 characters." }),
  dni: z
    .string({
      required_error: "DNI is required",
    })
    .regex(/^C2016\d{4,}$/i, {
      message: "DNI must start with C2016 and have at least 4 digits after.",
    }),
  email: z
    .string({
      required_error: "Email is required",
    })
    .email({ message: "Email must be a valid email address." }),
  description: z
    .string({
      required_error: "Description is required",
    })
    .min(10, { message: "Description should be at least 10 characters." }),
});