"use client";

import { IRANYekanX } from "@/theme/fonts";
import React from "react";

const NextFontProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className={`${IRANYekanX.variable} font-iran-yekan-x`}>
      <style jsx global>{`
        html {
          font-family: ${IRANYekanX.style.fontFamily};
        }
      `}</style>
      {children}
    </div>
  );
};

export default NextFontProvider;
