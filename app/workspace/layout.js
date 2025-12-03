// app/workspace/layout.js
import React from "react";
import WorkspaceProvider from "./provider"; // default import matches default export

function WorkspaceLayout({ children }) {
  return (
    <div>
      <WorkspaceProvider>
        {children}
      </WorkspaceProvider>
    </div>
  );
}

export default WorkspaceLayout;

