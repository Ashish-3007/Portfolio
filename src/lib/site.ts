import type { Metadata } from "next";

const email = "bhoganashish25@gmail.com";

export const site = {
  email,
  mailto: `mailto:${email}`,
  linkedin: "https://www.linkedin.com/in/ashish-bhogan/",
  github: "https://github.com/Ashish-3007",
  resume: "https://drive.google.com/file/d/1Hs7WZNNKykwiJ5IvZ_zs4y_8HJty5F9c/view",
  instagram: "https://www.instagram.com/_ashish.3007",
  x: "https://x.com/ashish_sup",
};

// Set to true to show what is still to come: empty picture tiles get their labels,
// and projects and case study links that don't exist yet appear.
export const showUnfinished = false;

export function pageMetadata(title: string, description: string): Metadata {
  return { title, description, other: { "claude:search": description } };
}
