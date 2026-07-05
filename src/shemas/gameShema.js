import z from "zod";

export const gameShema = z.object({
  title: z
    .string()
    .min(7, "El nombre debe tener al menos 7 caracteres.")
    .max(100),
  genre:z
    .string()
    .min(4,"El genero debe tener al menos 4 caracteres.")
    .max(50),
  release_year: z
    .number()
    .int()
    .min(1950)
    .max(new Date().getFullYear()),
  studio_id: z
    .number()
    .int()
    .positive()
})