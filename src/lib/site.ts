import type { Metadata } from "next";

const email = "bhoganashish25@gmail.com";

export const site = {
  email,
  mailto: `mailto:${email}`,
  linkedin: "https://www.linkedin.com/in/ashish-bhogan/",
  github: "https://github.com/Ashish-3007",
  resume: "https://drive.google.com/file/d/1Hs7WZNNKykwiJ5IvZ_zs4y_8HJty5F9c/view",
};

// Set to true to show the dashed boxes that are still waiting for words or a picture.
export const showUnfinished = false;

export function pageMetadata(title: string, description: string): Metadata {
  return { title, description, other: { "claude:search": description } };
}
