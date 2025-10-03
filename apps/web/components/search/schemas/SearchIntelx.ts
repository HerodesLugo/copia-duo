import z from "zod";

export const SearchIntelxSchema = z.object({
  query: z
    .string({ required_error: 'Query is required' })
    .min(2, { message: 'Min 2 characters' })
    .max(500, { message: 'Max 500 characters' }),
  sourceType: z.string({ required_error: 'Source type is required' }),
})