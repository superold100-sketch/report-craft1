'use client';

import React, { useState } from 'react';
import OpenAI from 'openai';

export default function Home() {
  const [inputText, setInputText] = useState('');
  const [summaryType, setSummaryType] = useState('executive');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!inputText) return alert('보고서 또는 실적 데이터를 입력해주세요.');
    setLoading(true);
    setResult(null);

    try {
      const apiKey = process.env.NEXT_PUBLIC_OPENAI_API_KEY;
      if (!apiKey) {
        alert('API Key 설정이 필요합니다.');
        setLoading(false);
        return;
      }

      const openai = new OpenAI({ apiKey, dangerouslyAllowBrowser: true });

      let systemPrompt = "당신은 B2B 전문 재무/기획 최고 책임자(CFO/COO) 라이팅 AI입니다.";
      if (summaryType === 'executive') {
        systemPrompt += " 제공된 데이터를 바탕으로 경영진용 핵심 요약 3줄과 주요 위험/기회 요인을 명확하게 정리하세요.";
      } else if (summaryType === 'ppt') {
        systemPrompt += " 제공된 데이터를 발표용 PPT 3슬라이드 분량의 헤드라인과 발표자 스크립트 형태로 변환하세요.";
      } else {
        systemPrompt += " 제공된 데이터의 숫자, 수치 변동 원인, 재무적 특이사항을 상세히 분석하여 정식 보고서 형태로 작성하세요.";
      }

      const completion = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: `다음 데이터를 요약 보고서로 작성해줘:\n\n${inputText}` },
        ],
        temperature: 0.3,
      });

      setResult(completion.choices[0].message.content);
    } catch (err: any) {
      console.error(err);
      alert('오류 발생: ' + (err?.message || '알 수 없는 오류'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={{ padding: '40px', maxWidth: '800px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <h1 style={{ color: '#2563eb' }}>ReportCraft AI</h1>
      <p style={{ color: '#475569' }}>실적 데이터나 보고서를 입력하면 AI가 핵심 요약을 30초 만에 작성합니다.</p>
      
      <textarea
        rows={10}
        style={{ width: '100%', padding: '12px', marginTop: '10px', marginBottom: '15px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
        placeholder="실적 데이터나 보고서 원문을 여기에 붙여넣으세요..."
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
      />

      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px', alignItems: 'center' }}>
        <select 
          value={summaryType} 
          onChange={(e) => setSummaryType(e.target.value)} 
          style={{ padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
        >
          <option value="executive">임원 보고용 핵심 요약 (3줄 서머리)</option>
          <option value="ppt">PPT 발표용 스크립트</option>
          <option value="detail">재무/회계 상세 분석</option>
        </select>

        <button 
          onClick={handleGenerate} 
          disabled={loading} 
          style={{ padding: '10px 20px', backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}
        >
          {loading ? 'AI 분석 중...' : '보고서 생성하기'}
        </button>
      </div>

      {result && (
        <div style={{ background: '#f8fafc', padding: '20px', borderRadius: '10px', border: '1px solid #e2e8f0', whiteSpace: 'pre-wrap', lineHeight: '1.6' }}>
          <h3 style={{ marginTop: 0, color: '#1e293b' }}>생성된 보고서 요약:</h3>
          <div>{result}</div>
        </div>
      )}
    </main>
  );
}
