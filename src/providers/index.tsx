"use client";

import NextFontProvider from "./next-font-provider";
import ThemeProvider from "./theme-provider";

const Providers = ({ children }: { children: React.ReactNode }) => {
  return (
    <ThemeProvider themeProps={{ attribute: "class", defaultTheme: "dark" }}>
      {/* <NextFontProvider>{children}</NextFontProvider> */}
      {children}
    </ThemeProvider>
  );
};

export default Providers;
