import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/app/components/navbar";
import GridField from "@/app/components/GridField";
import TransitionLayout from "@/app/components/TransitionLayout";

const sans = Space_Grotesk({
    subsets: ["latin"],
    variable: "--font-sans",
    display: "swap",
});

const mono = JetBrains_Mono({
    subsets: ["latin"],
    variable: "--font-mono",
    display: "swap",
});

export const metadata = {
    title: "pranav damera",
    description:
        "software and machine learning for physical-world systems — energy infrastructure, geospatial intelligence, telemetry, and signal processing.",
};

/* set the theme before paint so a light-mode reload never flashes dark */
const themeScript = `(function(){try{var t=localStorage.getItem("theme")||(window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark");document.documentElement.setAttribute("data-theme",t);}catch(e){}})();`;

export default function RootLayout({ children }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <head>
                <script dangerouslySetInnerHTML={{ __html: themeScript }} />
            </head>
            <body
                className={`${sans.variable} ${mono.variable} font-sans antialiased flex min-h-dvh flex-col`}
            >
                <GridField />
                <Navbar />
                <TransitionLayout>{children}</TransitionLayout>
            </body>
        </html>
    );
}
