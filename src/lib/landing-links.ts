import { withAppBase } from '@/lib/base-path';

// 入社培训 · 新人第一周（HTML 版）在生产库 blog_html_file 里的 key。
// 注意：若该文档重新上传（key 会变），须同步更新这里；分类页 /html
// 不受此影响（按分类查，不依赖 key）。
export const NEWCOMER_HTML_KEY =
  'html/1794373776709-____-_____-___.html';

/** 新人第一周 HTML 文档的直接地址；anchor 为 p00–p08 时定位到对应一节。 */
export function newcomerHtmlUrl(anchor?: string): string {
  const url = withAppBase(
    `/api/blog/html/${encodeURIComponent(NEWCOMER_HTML_KEY)}`
  );
  return anchor ? `${url}#${anchor}` : url;
}
