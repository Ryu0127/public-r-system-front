'use client';

import React, { ReactNode, Suspense, useEffect, useState } from 'react';

interface ClientOnlyProps {
  children: ReactNode;
  fallback?: ReactNode;
}

/**
 * 子要素をブラウザ上でのみ、コミット後に描画する。
 *
 * 既存画面は localStorage / window / 現在時刻を初期描画で参照するため、
 * サーバー描画するとハイドレーション不一致が起きる。
 * メタデータ（title / OGP 等）はページの generateMetadata でサーバー出力し、
 * 画面本体は従来どおりクライアントで描画する。
 *
 * Next.js のクライアント遷移では、新しい画面の描画 → コミット → URL 更新 の順に進む。
 * 描画中に window.location を読む画面（日次スケジュールの ?usageYmd= など）が
 * 遷移元の URL を読まないよう、useEffect（URL 更新後に実行される）でマウントしてから描画する。
 */
const ClientOnly: React.FC<ClientOnlyProps> = ({ children, fallback = null }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- マウント後に描画を切り替えるための意図的な更新
    setMounted(true);
  }, []);

  if (!mounted) return <>{fallback}</>;
  return <Suspense fallback={fallback}>{children}</Suspense>;
};

export default ClientOnly;
