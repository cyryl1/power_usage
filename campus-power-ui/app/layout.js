import './globals.css'

export const metadata = {
  title: 'Campus Power UI',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="container">{children}</div>
      </body>
    </html>
  )
}
