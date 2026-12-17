import { HeadContent, Outlet, Scripts, createRootRoute } from "@tanstack/react-router";
import { DefaultCatchBoundary } from "@/components/DefaultCatchBoundary";
import { NotFound } from "@/components/NotFound";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider } from "@/lib/AuthContext";
import { Base44Scripts } from "base44:document";
import appCss from "@/index.css?url";
import erpCss from "@/erp.css?url";
import brandCss from "@/brand.css?url";

export const Route = createRootRoute({
  // Per-page <title>/meta come from each route's head(); this is the shared base.
  head: () => ({
    meta: [
      { name:'referrer', content:'no-referrer' },
      { name:'robots', content:'noindex,nofollow' },
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Adam AI Electronics ERP" },
      { name: "description", content: "מחשבים, סלולר ואלקטרוניקה לבית ולעבודה" },
    ],
    links: [
      { rel: "preconnect", href: "https://cdn.bug.co.il" },
      { rel: "stylesheet", href: appCss },
      { rel: "stylesheet", href: erpCss },
      { rel: "stylesheet", href: brandCss },
      { rel: "icon", type: "image/png", href: "/brand/favicon.png" },
    ],
  }),
  errorComponent: DefaultCatchBoundary,
  notFoundComponent: () => <NotFound />,
  shellComponent: RootDocument,
  component: RootComponent,
});

function RootComponent() {
  return (
    <AuthProvider>
      <Outlet />
      <Toaster />
    </AuthProvider>
  );
}

// The document. There is no index.html: the server renders <html> from here.
function RootDocument({ children }) {
  return (
    <html lang="he" dir="rtl">
      <head>
        <HeadContent />
      </head>
      {/* data-react-root: the builder's preview bridge looks for #root and falls back to this. */}
      <body data-react-root="true">
        {children}
        <Base44Scripts />
        <Scripts />
      </body>
    </html>
  );
}
