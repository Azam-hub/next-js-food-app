import { Poppins, Dancing_Script } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  style: ['normal'],
  subsets: ["latin"],
});

export const metadata = {
  title: "Foodie Hub",
  description: "A hub where you can reach to restaurants to order meal.",
  icons: {
    icon: '/assets/img/favicon.png', // Path to your favicon in the 'public' folder
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <link rel="icon" href="/assets/img/favicon.png" type="image/x-icon" />
      <body
        className={`${poppins.variable}`}
      >
        {/* <h6>root layout</h6> */}
        {children}
      </body>
    </html>
  );
}
