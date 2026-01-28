import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Iniciar sesión en su cuenta de Microsoft",
    description: "Iniciar sesión",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="es" suppressHydrationWarning>
            <body>{children}</body>
        </html>
    );
}
