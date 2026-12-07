export const portfolioBasePath = process.env.NEXT_PUBLIC_PORTFOLIO_BASE_PATH ?? "";

export function publicAsset(path: string): string {
  return path.startsWith("/") && !path.startsWith("//")
    ? `${portfolioBasePath}${path}`
    : path;
}
