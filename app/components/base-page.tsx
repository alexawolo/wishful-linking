import React from "react";
import { NavigationBar } from "./navigation-bar";
import { Banner } from "./banner";

export const BasePage = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex flex-col">
      <Banner />
      <div className="flex flex-col pt-4 md:px-8 px-4">
        <NavigationBar />
      </div>
      {children}
    </div>
  );
};
