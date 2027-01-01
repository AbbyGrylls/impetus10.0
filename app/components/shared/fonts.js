import { Anton, Inter, League_Gothic } from "next/font/google";

export const anton = Anton({ subsets: ["latin"], weight: "400" }); // the IMPETUS title
export const gothic = League_Gothic({ subsets: ["latin"] }); // headings and numbers
export const sans = Inter({ subsets: ["latin"] }); // everything else
