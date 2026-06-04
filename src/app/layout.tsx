import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Nunito } from "next/font/google";



export const metadata: Metadata = {
  title: 'Ali Public School, Akola - Nurturing Future Leaders',
  description: 'Discover Ali Public School in Akola, offering holistic education, dedicated faculty, and a vibrant learning environment for student success. Admissions open!',
  openGraph: {
    "title": "Ali Public School, Akola - Nurturing Future Leaders",
    "description": "Discover Ali Public School in Akola, offering holistic education, dedicated faculty, and a vibrant learning environment for student success. Admissions open!",
    "url": "https://www.alipublicschoolakola.com",
    "siteName": "Ali Public School, Akola",
    "images": [
      {
        "url": "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Eg1AiJSxjX7vVB2sEvTJvMylEA/uploaded-1780585284736-fnad385c.jpg",
        "alt": "Ali Public School Building"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Ali Public School, Akola - Nurturing Future Leaders",
    "description": "Discover Ali Public School in Akola, offering holistic education, dedicated faculty, and a vibrant learning environment for student success. Admissions open!",
    "images": [
      "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Eg1AiJSxjX7vVB2sEvTJvMylEA/uploaded-1780585284736-fnad385c.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${nunito.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
