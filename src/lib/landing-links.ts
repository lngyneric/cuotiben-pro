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

// 领导力课程 9 门视频课的 ai-shifu 课程 bid，与 i18n
// landing.tracks.leadership.video.0–8 按顺序一一对应。
// 2026-12-01 以生产库 ai-shifu.shifu_published_shifus 逐条核对过标题
// （含 OBMC101：CSV 里的 4c633925… 是另一门同名课，正确 bid 是
// 0809f7bb…；第 9 门「从单一维度到多维度思考」bid 为 50124307…）。
// 课程改名不影响 bid；课程下线后 /c/<bid> 会打不开，须同步下掉该行。
export const LEADERSHIP_VIDEO_BIDS = [
  '635dc38a0cd04b4196961a6a66d7d92c', // SMST003Z_4招助你成为“切问题”高手
  'c11a62a2f40941d79d26091852838bd7', // SMPS103_高效形成问题解决方案
  '14e0aa9464a64cb8ac2ed45945bd405e', // SMPS102_剖析问题的根源
  '61b16ff900394f0fa6c29876fcfca7b2', // OJCA730R1_非暴力沟通四要素
  '345686f3f29d4f1a86a545ee37d334cb', // SMPS101_培养敏锐的问题意识
  '0809f7bb8ca34418bdba089b937bff89', // OBMC101_管理并化解协作中的冲突
  '7f0f9c8e041f41aab878339714048325', // HRJL204_善用奖惩激发员工动力
  'e838615974de41e5a5c520c224ded90b', // LDPM103_让棘手的绩效面谈不再难谈
  '5012430794f74ea5b7637d6245aec9ab', // 从单一维度到多维度思考
] as const;

/** 单门视频课的 ai-shifu 播放页（与成长页 growth.tsx 同式）。 */
export function leadershipVideoUrl(bid: string): string {
  return `/c/${bid}`;
}

/** 全部视频课程：ai-shifu「课程总览」页（实测 200）。 */
export const ALL_VIDEO_COURSES_URL = '/course-hub.html';
