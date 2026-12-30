import {
  Activity,
  BookOpen,
  ClipboardCheck,
  Compass,
  FileSpreadsheet,
  Globe2,
  GraduationCap,
  Layers,
  Newspaper,
  SlidersHorizontal,
} from 'lucide-react';

export type WorkspaceTab =
  | 'pulse'
  | 'news'
  | 'framework'
  | 'workbench'
  | 'atlas'
  | 'practice'
  | 'logbook'
  | 'knowledge';

interface SidebarNavProps {
  activeTab: WorkspaceTab;
  onSelectTab: (tab: WorkspaceTab) => void;
  newsHistoryCount: number;
  frameworkHistoryCount: number;
  atlasProgressText: string;
  logbookCount: number;
  quizProgressText: string;
  hasAiKey: boolean;
  onOpenAiSettings: () => void;
}

export function SidebarNav({
  activeTab,
  onSelectTab,
  newsHistoryCount,
  frameworkHistoryCount,
  atlasProgressText,
  logbookCount,
  quizProgressText,
  hasAiKey,
  onOpenAiSettings,
}: SidebarNavProps) {
  const items: {
    id: WorkspaceTab;
    label: string;
    icon: typeof Activity;
    badge?: string;
  }[] = [
    { id: 'pulse', label: 'Tổng quan & Chỉ số Vĩ mô', icon: Activity },
    {
      id: 'news',
      label: 'Phân tích Tin tức',
      icon: Newspaper,
      badge: newsHistoryCount > 0 ? String(newsHistoryCount) : 'Mới',
    },
    {
      id: 'framework',
      label: 'Thực hành 4 bước',
      icon: Layers,
      badge: frameworkHistoryCount > 0 ? String(frameworkHistoryCount) : '4B',
    },
    { id: 'workbench', label: 'Bàn Thực hành A–Z', icon: ClipboardCheck },
    {
      id: 'atlas',
      label: 'Kho 12 Trường hợp Vĩ mô',
      icon: Globe2,
      badge: atlasProgressText,
    },
    {
      id: 'practice',
      label: 'Luyện Phản xạ & Máy tính',
      icon: GraduationCap,
      badge: quizProgressText,
    },
    {
      id: 'logbook',
      label: 'Nhật ký Phân tích',
      icon: FileSpreadsheet,
      badge: String(logbookCount),
    },
    { id: 'knowledge', label: 'Bản đồ Kiến thức', icon: BookOpen },
  ];

  return (
    <aside className="sidebar-rail" aria-label="Điều hướng phân khu chính">
      <div className="brand-block">
        <div className="brand-mark">
          <div className="brand-icon">
            <Compass size={20} />
          </div>
          <div>
            <h1 className="brand-title">MacroLab VN</h1>
            <p className="brand-subtitle">Thực hành Vĩ mô A–Z</p>
          </div>
        </div>
      </div>

      <nav className="nav-list">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => onSelectTab(item.id)}
            >
              <Icon size={17} />
              <span>{item.label}</span>
              {item.badge && <span className="nav-badge">{item.badge}</span>}
            </button>
          );
        })}
      </nav>

      <div className="rail-footer">
        <button
          type="button"
          className="rail-ai-btn"
          onClick={onOpenAiSettings}
        >
          <SlidersHorizontal size={15} />
          <span>Cài đặt AI (tùy chọn)</span>
          <span
            className={`rail-status-dot ${hasAiKey ? 'connected' : ''}`}
            title={hasAiKey ? 'Đã cấu hình API key' : 'Đang chạy cục bộ 100%'}
          />
        </button>
        <div
          style={{
            fontSize: 11.5,
            color: 'var(--ink-on-dark-muted)',
            padding: '0 4px',
            lineHeight: 1.45,
          }}
        >
          Chạy cục bộ miễn phí · Dữ liệu lưu trực tiếp trên trình duyệt của bạn.
        </div>
      </div>
    </aside>
  );
}
