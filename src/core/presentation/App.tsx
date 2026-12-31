import React from "react";
import Navigation from "./navigation";
import { AppProviders } from "./providers/AppProviders";

export default function App() {
  return (
    <AppProviders>
      <Navigation />
    </AppProviders>
  );
}
