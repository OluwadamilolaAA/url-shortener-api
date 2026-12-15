
import { z } from "zod";

export const shortenUrlSchema = z.object({
  url: z
    .string()
    .url("Please provide a valid URL")
    .refine((value) => {
      const parsedUrl = new URL(value);

      return (
        parsedUrl.protocol === "http:" ||
        parsedUrl.protocol === "https:"
      );
    }, {
      message: "Only HTTP and HTTPS URLs are allowed",
    }),
});
