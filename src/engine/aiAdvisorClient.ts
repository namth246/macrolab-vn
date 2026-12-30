import type { AiConfig } from '../types/macro';

export async function requestAiFeedback(
  config: AiConfig,
  systemPrompt: string,
  userContent: string
): Promise<string> {
  if (!config.apiKey.trim()) {
    throw new Error(
      'Chưa có API key. Bạn có thể dùng toàn bộ tính năng phân tích cục bộ miễn phí, hoặc nhập API key trong mục Cài đặt AI để bật phản biện nâng cao.'
    );
  }

  if (config.provider === 'gemini') {
    const model = config.model.trim() || 'gemini-2.5-flash';
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(config.apiKey.trim())}`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents: [{ role: 'user', parts: [{ text: userContent }] }],
      }),
    });
    if (!res.ok) {
      throw new Error(`Gemini API trả về mã lỗi ${res.status}. Kiểm tra lại API key hoặc tên model.`);
    }
    const data = (await res.json()) as {
      candidates?: { content?: { parts?: { text?: string }[] } }[];
    };
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) {
      throw new Error('Không nhận được phản hồi văn bản từ Gemini API.');
    }
    return text.trim();
  }

  const model = config.model.trim() || 'gpt-4o-mini';
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${config.apiKey.trim()}`,
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userContent },
      ],
    }),
  });
  if (!res.ok) {
    throw new Error(`OpenAI API trả về mã lỗi ${res.status}. Kiểm tra lại API key hoặc tên model.`);
  }
  const data = (await res.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  const text = data.choices?.[0]?.message?.content;
  if (!text) {
    throw new Error('Không nhận được phản hồi văn bản từ OpenAI API.');
  }
  return text.trim();
}
