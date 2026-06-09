
import Header from "@/app/Common/Header";

import { useContext } from "react";

// app/(checkout)/place-order/layout.jsx
export default function RootLayout({ children }) {

  
  return (
    <html lang="en">
      <body>
        
         
        {children}
     
        </body>
    </html>
  );
}
