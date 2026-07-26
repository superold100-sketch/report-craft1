import React from 'react';

export const metadata = {
  title: 'ReportCraft AI - B2B 보고서 요약',
  description: 'AI 기반 B2B 보고서 및 실적 요약 서비스',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body style={{ margin: 0, padding: 0, backgroundColor: '#f8fafc' }}>
        {children}
      </body>
    </html>
  );
}
