import { z } from "zod";

import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });
dotenv.config({ path: ".env" });

const envSchema = z.object({
	GEMINI_API_KEY: z.string(),
});

export const env = envSchema.parse(process.env);
