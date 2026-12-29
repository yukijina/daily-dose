export type Theme = "light" | "dark";

export const THEME_KEY = "daily-dose:theme";

/** Colours the browser's own toolbar. Keep in sync with --background in globals.css. */
export const themeColors: Record<Theme, string> = { light: "#FFFAF7", dark: "#12201E" };

/**
 * Runs in <head> before the first paint, so the saved theme never flashes. Without a saved
 * choice it follows the device. The theme-color tag is created here, not in Next's `viewport`,
 * because React would add a duplicate if its own tag had changed before hydration.
 */
export const themeScript = `(function(){
var t;try{t=localStorage.getItem("${THEME_KEY}")}catch(e){}
if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";
document.documentElement.dataset.theme=t;
var m=document.createElement("meta");m.name="theme-color";m.content=${JSON.stringify(themeColors)}[t];
document.head.appendChild(m)})()`;
