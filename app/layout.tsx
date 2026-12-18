export const metadata = { title: 'Shrungaar AI' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: '#ffffff' }}>{children}</body>
    </html>
  );
}
