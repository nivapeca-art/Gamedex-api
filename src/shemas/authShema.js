import { z } from "zod";

export const registerShema = z.object({
  username: z
    .string()
    .min(3)
    .max(50)
    .regex(/^[a-zA-Z0-9]+$/, "El username solo puede contener letras y números."),
  email: z
    .string()
    .email("Correo electrónico inválido."),
  password: z
    .string()
    .min(8, "La contraseña debe tener al menos 8 caracteres.")
    .regex(
      /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).+$/,
      "Debe contener una mayúscula, un número y un carácter especial."
    )
});

export const loginShema = z.object({
  email: z
    .string()
    .email("Correo electrónico inválido."),
  password: z
    .string()
    .min(1, "La contraseña es obligatoria.")
});