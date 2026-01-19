// src/app/layout.tsx
import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import "./globals.css";
// ... imports

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Navbar /> {/* We will create this next */}
          <main className="p-4 max-w-6xl mx-auto">{children}</main>
        </CartProvider>
      </body>
    </html>
  );
}