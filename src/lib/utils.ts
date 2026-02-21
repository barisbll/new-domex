export function extractBaseUrl(url: string): string {
  const parts = url.split("/");
  parts.pop();
  return parts.join("/") + "/";
}
