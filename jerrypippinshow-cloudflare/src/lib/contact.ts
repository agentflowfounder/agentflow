import { queryOptions } from "@tanstack/react-query";
import { z } from "zod";
import { getShows } from "./api";

export const contactTopics = [
  { value: "broken-link", label: "A link or audio is not working" },
  { value: "memory", label: "Share a memory of Jerry" },
  { value: "advertise", label: "Advertise with us" },
  { value: "other", label: "Something else" },
] as const;
export type ContactTopic = typeof contactTopics[number]["value"];
export const normalizeContactTopic = (value: string | undefined): ContactTopic | "" =>
  contactTopics.find((topic) => topic.value === value)?.value ?? "";

export const contactShowsQuery = queryOptions({
  queryKey: ["contact-shows"],
  queryFn: () => getShows({ sort: "az" }),
});
export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(100, "Please keep your name under 100 characters."),
  email: z.string().trim().email("Please enter a valid email address.").max(255, "Please keep your email under 255 characters."),
  topic: z.enum(["broken-link", "memory", "advertise", "other"], { error: "Please choose a topic." }),
  show: z.string().max(200, "Please choose a show from the list."),
  message: z.string().trim().min(1, "Please enter a message.").max(3000, "Please keep your message under 3,000 characters."),
  website: z.string().max(0, "Unable to continue. Please use the email link instead."),
});
// Reuse this schema and validate the selected show on the future POST /api/contact handler.
export function validateContact(input: unknown, showIds: readonly string[]) {
  return contactSchema.superRefine((data, ctx) => {
    if (data.topic === "broken-link" && data.show && !showIds.includes(data.show)) {
      ctx.addIssue({ code: "custom", path: ["show"], message: "Please choose a show from the list." });
    }
  }).safeParse(input);
}
