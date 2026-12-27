import './globals.css';

export const metadata = {
  title: 'Alfairuz Atthariq Satria | Portfolio',
  description: 'Personal portfolio of Alfairuz Atthariq Satria.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
