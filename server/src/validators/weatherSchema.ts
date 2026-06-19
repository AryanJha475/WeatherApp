import { z } from "zod";

export const createWeatherSchema = z.object({
  location: z.string().min(1, "Location is required").max(200),
  dateFrom: z.string().refine((v) => !isNaN(Date.parse(v)), "Invalid dateFrom"),
  dateTo: z.string().refine((v) => !isNaN(Date.parse(v)), "Invalid dateTo"),
}).refine((data) => new Date(data.dateFrom) <= new Date(data.dateTo), {
  message: "dateFrom must be before or equal to dateTo",
  path: ["dateFrom"],
});

export const updateWeatherSchema = z.object({
  location: z.string().min(1).max(200).optional(),
  dateFrom: z.string().refine((v) => !isNaN(Date.parse(v)), "Invalid dateFrom").optional(),
  dateTo: z.string().refine((v) => !isNaN(Date.parse(v)), "Invalid dateTo").optional(),
}).refine((data) => Object.keys(data).length > 0, {
  message: "At least one field must be provided for update",
});
