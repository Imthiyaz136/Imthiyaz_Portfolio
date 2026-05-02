import './globals.css';

export const metadata = {
  title: 'Imthiyaz Mohammad — SDET',
  description: 'SDET specializing in automation testing, API validation, and retail SCM quality engineering. Java · Selenium · Playwright · SQL.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
