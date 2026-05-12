export const breakpoints = {
  mobile: 430,
  desktop: 1024,
} as const;

export const mq = {
  mobile: `@media (max-width: ${breakpoints.mobile}px)`,
  desktop: `@media (max-width: ${breakpoints.desktop}px)`,
} as const;
