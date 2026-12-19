import { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { ScrollProgress, FloatingActions } from "./Floating";

export const PublicLayout = ({ children }: { children: ReactNode }) => (
  <div className="min-h-screen bg-background text-foreground">
    <ScrollProgress />
    <Navbar />
    <main>{children}</main>
    <Footer />
    <FloatingActions />
  </div>
);
