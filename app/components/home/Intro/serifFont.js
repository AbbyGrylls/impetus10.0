import { Old_Standard_TT } from "next/font/google";

// Newspaper type. Kept apart from shared/fonts.js so other pages do not download it.
export const serif = Old_Standard_TT({ subsets: ["latin"], weight: ["400", "700"], style: ["normal", "italic"] });
