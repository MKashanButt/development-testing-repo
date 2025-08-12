export function addStyleSheetLink(sheetName: string): void{
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = `${import.meta.env.VITE_CDN_LINK}/css/${sheetName}`;
  document.head.appendChild(link);
}