import z from "zod";

export const SearchSnusbaseSchema = z.object({
  query: z.string({ required_error: 'Query is required' }).min(2).max(300),
  type: z.enum(['email','username','password','name','domain']),
  wildcard: z.enum(['true','false']),
})
