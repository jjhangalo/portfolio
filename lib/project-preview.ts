export function getProjectPreviewUrl(previewTargetUrl: string): string {
  const template = process.env.NEXT_PUBLIC_PROJECT_SCREENSHOT_URL_TEMPLATE;
  if (!template) {
    // Fallback if the environment variable is missing
    return '/images/placeholder-dark.png';
  }
  return template.replace('{url}', encodeURIComponent(previewTargetUrl));
}
