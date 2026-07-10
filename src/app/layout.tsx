import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
const geistSans=localFont({src:'./fonts/GeistVF.woff',variable:'--font-geist-sans',weight:'100 900'});
const geistMono=localFont({src:'./fonts/GeistMonoVF.woff',variable:'--font-geist-mono',weight:'100 900'});
export const metadata:Metadata={title:'GRE Daily Flashcards',description:'A local-first spaced repetition app for mastering GRE vocabulary.',manifest:'/manifest.json',appleWebApp:{capable:true,title:'GRE Cards'}};
export const viewport:Viewport={themeColor:'#22c55e'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" suppressHydrationWarning><body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>{children}</body></html>}
