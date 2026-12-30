import { useState } from 'react';
import { X } from 'lucide-react';
import type { AiConfig } from '../types/macro';

interface AiSettingsModalProps {
  config: AiConfig;
  onSave: (next: AiConfig) => void;
  onClose: () => void;
}

export function AiSettingsModal({
  config,
  onSave,
  onClose,
}: AiSettingsModalProps) {
  const [provider, setProvider] = useState<'gemini' | 'openai'>(config.provider);
  const [apiKey, setApiKey] = useState(config.apiKey);
  const [model, setModel] = useState(config.model);

  const handleSave = () => {
    onSave({
      provider,
      apiKey: apiKey.trim(),
      model:
        model.trim() ||
        (provider === 'gemini' ? 'gemini-2.5-flash' : 'gpt-4o-mini'),
    });
    onClose();
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card">
        <div className="panel-header" style={{ marginBottom: 12 }}>
          <div>
            <h2 className="panel-title">Cài đặt AI phản biện (Tùy chọn)</h2>
            <p className="panel-subtitle">
              100% tính năng chấm 22 câu A–Z, chẩn đoán 4 Mùa, Quiz và xuất Bản tin
              chạy hoàn toàn cục bộ không cần API key.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-sm btn-ghost"
            onClick={onClose}
            aria-label="Đóng hộp thoại"
          >
            <X size={16} />
          </button>
        </div>

        <div style={{ display: 'grid', gap: 12 }}>
          <div>
            <label className="field-label" htmlFor="ai-provider">
              Nhà cung cấp AI
            </label>
            <select
              id="ai-provider"
              className="select"
              value={provider}
              onChange={(e) => {
                const next = e.target.value as 'gemini' | 'openai';
                setProvider(next);
                setModel(next === 'gemini' ? 'gemini-2.5-flash' : 'gpt-4o-mini');
              }}
            >
              <option value="gemini">Google Gemini API</option>
              <option value="openai">OpenAI API</option>
            </select>
          </div>

          <div>
            <label className="field-label" htmlFor="ai-model">
              Model
            </label>
            <input
              id="ai-model"
              className="input mono"
              value={model}
              onChange={(e) => setModel(e.target.value)}
              placeholder={
                provider === 'gemini' ? 'gemini-2.5-flash' : 'gpt-4o-mini'
              }
            />
          </div>

          <div>
            <label className="field-label" htmlFor="ai-key">
              API Key cá nhân (chỉ lưu trong trình duyệt của bạn)
            </label>
            <input
              id="ai-key"
              type="password"
              className="input mono"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="Để trống nếu muốn chạy hoàn toàn cục bộ"
            />
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: 18,
          }}
        >
          <button
            type="button"
            className="btn btn-sm btn-ghost"
            onClick={() => {
              setApiKey('');
              onSave({
                provider,
                apiKey: '',
                model:
                  provider === 'gemini' ? 'gemini-2.5-flash' : 'gpt-4o-mini',
              });
              onClose();
            }}
          >
            Xóa API key
          </button>
          <div style={{ display: 'flex', gap: 8 }}>
            <button type="button" className="btn" onClick={onClose}>
              Hủy
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleSave}
            >
              Lưu cấu hình
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
