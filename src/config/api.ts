/**
 * API設定
 */

// APIベースURL（環境変数から取得、デフォルトはlocalhost）
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_DOMAIN || 'http://localhost:8000/api';

// APIエンドポイント
export const API_ENDPOINTS = {
  // イベント管理（管理者用）
  events: {
    list: `${API_BASE_URL}/admin/events`,
    detail: (id: string) => `${API_BASE_URL}/admin/events/${id}`,
    create: `${API_BASE_URL}/admin/events`,
    update: (id: string) => `${API_BASE_URL}/admin/events/${id}`,
    delete: (id: string) => `${API_BASE_URL}/admin/events/${id}`,
  },
  // パブリックイベント（一般ユーザー用）
  publicEvents: {
    list: `${API_BASE_URL}/admin/events`,
    detail: (id: string) => `${API_BASE_URL}/events/${id}`,
  },
  // タレント管理（管理者用）
  talents: {
    list: `${API_BASE_URL}/admin/talents`,
    detail: (id: string) => `${API_BASE_URL}/admin/talents/${id}`,
    create: `${API_BASE_URL}/admin/talents`,
    update: (id: string) => `${API_BASE_URL}/admin/talents/${id}`,
    delete: (id: string) => `${API_BASE_URL}/admin/talents/${id}`,
  },
  // 楽曲管理（管理者用）
  talentMusic: {
    list: `${API_BASE_URL}/admin/talent-music`,
    detail: (id: string) => `${API_BASE_URL}/admin/talent-music/${id}`,
    create: `${API_BASE_URL}/admin/talent-music`,
    update: (id: string) => `${API_BASE_URL}/admin/talent-music/${id}`,
    delete: (id: string) => `${API_BASE_URL}/admin/talent-music/${id}`,
  },
  // プレイリスト管理（管理者用）
  musicPlaylists: {
    list: `${API_BASE_URL}/admin/music-playlists`,
    detail: (id: string) => `${API_BASE_URL}/admin/music-playlists/${id}`,
    create: `${API_BASE_URL}/admin/music-playlists`,
    update: (id: string) => `${API_BASE_URL}/admin/music-playlists/${id}`,
    delete: (id: string) => `${API_BASE_URL}/admin/music-playlists/${id}`,
    /** 紐付け楽曲（GET: 取得 / PUT: 置き換え） */
    music: (id: string) => `${API_BASE_URL}/admin/music-playlists/${id}/music`,
  },
};

/**
 * APIリクエストヘッダーを取得
 * - ログイン済み（localStorage に token がある）場合は Bearer トークンを付与する
 *   （管理APIの更新系 POST/PUT/DELETE はトークン認証必須）
 */
export const getApiHeaders = (): HeadersInit => {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  };

  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  return headers;
};
