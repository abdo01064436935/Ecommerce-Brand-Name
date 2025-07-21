import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import MainProvider from "./providers/mainProvider";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v13-appRouter";

export default function RootLayout({ children }: any) {
  return (
    <>
      <html>
        <body>
          <AppRouterCacheProvider>
            <MainProvider>{children}</MainProvider>
          </AppRouterCacheProvider>
        </body>
      </html>
    </>
  );
}
