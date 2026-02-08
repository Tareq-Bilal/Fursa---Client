"use client";

import { Button } from "@/components/ui/button";
import GridBackground from "./GridBackground";
import styles from "./Home.module.css";

export default function Home() {
  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen px-4">
      {/* Grid Pattern Background */}
      <GridBackground />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center">
        <h1 className="text-5xl font-bold text-center mb-6">
          Welcome to Fursa
        </h1>
        <Button variant="default" size="lg">
          Get Started
        </Button>
      </div>
    </div>
  );
}
