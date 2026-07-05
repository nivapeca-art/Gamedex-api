import z from "zod";

export const studioShema = z.object({
  name: z
    .string()
    .min(7, "El nombre debe tener al menos 7 caracteres.")
    .max(100),
  country: z
    .string()
    .min(5, "El país debe tener al menos 5 caracteres.")
    .max(100),
  founded_year: z
    .number()
    .int()
    .min(1800, "Debe ser mayor a el año 1800")
    .max(new Date().getFullYear())
});