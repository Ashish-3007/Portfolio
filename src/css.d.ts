import "react";

// Lets style={{ "--name": value }} set CSS variables.
declare module "react" {
  interface CSSProperties {
    [name: `--${string}`]: string | number | undefined;
  }
}
