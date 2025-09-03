import {z} from "zod";
export const ticketSchema = z.object({
    title: z.string().min(3, "Title must be at least 3 characters long"),
    description: z.string().optional(),
    status: z.enum(["TODO", "IN_PROGRESS", "DONE", "REJECTED"]),
    assignedTo: z.string().min(3, "Assigned to must be at least 3 characters long"),
});