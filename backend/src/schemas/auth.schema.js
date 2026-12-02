import { z } from "zod";
import supabase from "../config/supabase.js";

export function zodSchema() {
  const userSchema = z.object({
    username: z.string().min(4).trim(),
    email: z.email(),
  });

  //   const data = { username: "erf", email: "3489@gmail.mo" };

  const result = userSchema.safeParse(data);

  if (!result.success)
    return console.log(z.flattenError(result.error).fieldErrors);
  else {
    console.log(result.data);
  }
}

export const credentials = z.object({
  email: z.email(),
  password: z.string().min(6).max(16),
});
