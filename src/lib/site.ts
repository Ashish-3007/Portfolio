import type { Metadata } from "next";

const email = "bhoganashish25@gmail.com";

export const site = {
  email,
  mailto: `mailto:${email}`,
  linkedin: "https://www.linkedin.com/in/ashish-bhogan/",
  github: "https://github.com/Ashish-3007",
  resume: "https://drive.google.com/file/d/1Hs7WZNNKykwiJ5IvZ_zs4y_8HJty5F9c/view",
  // Paste the full addresses here and the two tiles in Connect become links.
  instagram: "",
  x: "",
};

// Set to false before launch. Empty picture tiles lose their labels,
// and links and projects that don't exist yet disappear.
export const showUnfinished = true;

export function pageMetadata(title: string, description: string): Metadata {
  return { title, description, other: { "claude:search": description } };
}
