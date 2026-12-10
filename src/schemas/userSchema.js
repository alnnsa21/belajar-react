import { z } from "zod";

const userSchema = z.object({
    nama: z
        .string()
        .min(3, "Nama minimal 3 karakter"),

    email: z
        .string()
        .email("Format email tidak valid"),

    telepon: z
        .string()
        .min(10, "Nomor telepon minimal 10 digit"),

    usia: z
        .string()
        .min(1, "Usia wajib diisi")
        .regex(/^\d+$/, "Usia harus berupa angka")
        .refine((value) => Number(value) >= 13 && Number(value) <= 100, {
            message: "Usia harus antara 13 sampai 100 tahun",
        }),
});

export default userSchema;