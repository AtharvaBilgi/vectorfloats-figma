import React from "react";
import { Outlet } from "react-router";

export function Root() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#04060F",
        padding: "24px",
        boxSizing: "border-box",
      }}
    >
      <Outlet />
    </div>
  );
}
