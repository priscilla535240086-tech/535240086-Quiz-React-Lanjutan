import "./globals.css";
export const metadata = {
  title: "Books App",
  description: "Demo buku",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ padding: "20px", fontFamily: "Arial" }}>
        {children}
      </body>
    </html>
  );
}
