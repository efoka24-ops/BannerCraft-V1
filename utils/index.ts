export function createPageUrl(pageName: string): string {
  return `/${pageName.toLowerCase()}`;
}

export const PLATFORM_SIZES = {
  linkedin: { width: 1584, height: 396 },
  facebook: { width: 820, height: 312 },
  twitter: { width: 1500, height: 500 }
} as const;
