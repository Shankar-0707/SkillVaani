import type { Metadata } from 'next';
import './globals.css';
import './mixtape.css';

export const metadata: Metadata = {
  title: 'SkillVaani — Learn a Skill, Not a Language',
  description:
    'Voice-first vocational learning platform powered by Sarvam AI (Bulbul TTS, Saaras STT, and Token Factory models).',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="radio mixtape">{children}</body>
    </html>
  );
}
