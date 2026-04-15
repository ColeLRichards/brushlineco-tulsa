import './globals.css';

export const metadata = {
  title: 'BrushLine Tulsa | Forestry Mulching and Land Clearing',
  description:
    'Premium forestry mulching and land clearing in Tulsa, OK. Fast quotes, fixed pricing, and a cleaner customer experience.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
