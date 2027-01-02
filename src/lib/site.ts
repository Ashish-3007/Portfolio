import type { Metadata } from "next";

const email = "bhoganashish25@gmail.com";

export const site = {
  url: "https://ashish-bhogan-portfolio.vercel.app",
  email,
  mailto: `mailto:${email}`,
  linkedin: "https://www.linkedin.com/in/ashish-bhogan/",
  github: "https://github.com/Ashish-3007",
  resume: "https://drive.google.com/file/d/1Hs7WZNNKykwiJ5IvZ_zs4y_8HJty5F9c/view",
  instagram: "https://www.instagram.com/_ashish.3007",
  x: "https://x.com/ashish_sup",
};

// The preview pictures are the opengraph-image.png files next to each page.
export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: "Ashish Bhogan", locale: "en_IN", url: path, title, description },
    twitter: { card: "summary_large_image", title, description },
    other: { "claude:search": description },
  };
}
