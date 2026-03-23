import { z } from "zod";

const dateTimeSchema = z.string().datetime();
const gridXSchema = z.number().int().min(0).max(11);
const gridYSchema = z.number().int().min(0).max(7);

export const nodeSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string().optional(),
  icon: z.string().min(1),
  color: z.string().min(1),
  deadline: dateTimeSchema.nullish(),
  parentId: z.string().nullable(),
  x: gridXSchema,
  y: gridYSchema,
  createdAt: dateTimeSchema,
  mtime: dateTimeSchema,
});

export const bitSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string().optional(),
  icon: z.string().min(1),
  priority: z.enum(["low", "medium", "high"]),
  deadline: dateTimeSchema.nullish(),
  parentId: z.string().min(1),
  x: gridXSchema,
  y: gridYSchema,
  createdAt: dateTimeSchema,
  mtime: dateTimeSchema,
});

export const chunkSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string().optional(),
  time: z.string().nullable().optional(),
  status: z.enum(["todo", "done"]),
  order: z.number().int().min(0),
  parentBitId: z.string().min(1),
});
