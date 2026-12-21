
import type { Metadata } from "next";
import "./globals.css";

import StoreProvider from "../Src/ReduxStore/Provider";
import { AuthProvider } from "../app/context/AuthContext";
import ConditionalLayout from "../Src/components/ConditionalLayout";

export const metadata: Metadata = {
  title: "Jamal Store | Fashion & Lifestyle",
  description: "Discover the latest fashion trends at Jamal Store.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900 antialiased">
        <StoreProvider>
          <AuthProvider>
            <ConditionalLayout>
              {children}
            </ConditionalLayout>
          </AuthProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
