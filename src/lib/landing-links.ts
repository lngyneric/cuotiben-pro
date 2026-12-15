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

// 领导力课程 = 高绩效经理人升级课程 35 门，按 7 个分类分段显示，
// 与 /video-hub.html 的分类和顺序一致（2026-12-15 同步）。
// bid 取自「企业大学视频课程清单」智能表格的在线播放链接；
// 同名重复课只列一门（取表格中先出现的那门）。
export const LEADERSHIP_COURSE_GROUPS = [
  {
    id: 'prologue',
    courses: [
      { bid: '4e556101e6c443d990251408cae9c4e1', title: 'AI新经理操作指南' },
    ],
  },
  {
    id: 'performance',
    courses: [
      { bid: '96a91b4b2c2441cfa8709a6e9181bb43', title: '将目标分解为任务' },
      { bid: '867f080fb87e4d349e1020625cfcc1b6', title: '用OGSM细化行动计划，提升执行效率' },
      { bid: 'ad1eee5724c445b192beefb0f6693e43', title: '绩效管理与目标设定' },
      { bid: 'dd23ba56e1804ae5826e0f26ddc1c40c', title: '绩效跟踪与评估' },
      { bid: 'e838615974de41e5a5c520c224ded90b', title: '让棘手的绩效面谈不再难谈' },
    ],
  },
  {
    id: 'thinking',
    courses: [
      { bid: '345686f3f29d4f1a86a545ee37d334cb', title: '培养敏锐的问题意识' },
      { bid: '635dc38a0cd04b4196961a6a66d7d92c', title: '4招助你成为“切问题”高手' },
      { bid: '14e0aa9464a64cb8ac2ed45945bd405e', title: '剖析问题的根源' },
      { bid: 'c11a62a2f40941d79d26091852838bd7', title: '高效形成问题解决方案' },
      { bid: '5012430794f74ea5b7637d6245aec9ab', title: '从单一维度到多维度思考' },
      { bid: '4c528826b52d4efbb06af408f4b04ad2', title: '中欧-管理者如何培养批判性思维' },
      { bid: '92e8dfec6b6d48648b3e51a61f98488d', title: '中欧-如何构建具有批判性思维的团队' },
      { bid: '22aeb5e2ca8d43c687b9871440042059', title: '中欧-如何使用思维导图' },
      { bid: 'beb7a6988e0d4627971184159abc7ff3', title: '中欧-培训测评-了解你的思维' },
      { bid: '5365835c14034a698a15aaccd543fadf', title: '中欧-培训测评-五步法策略' },
    ],
  },
  {
    id: 'execution',
    courses: [
      { bid: '5dad7ec948da44888847043d81dbf579', title: '应对不确定：如何使命必达' },
      { bid: '7fb9087a7a374a83911f9960a7362ff1', title: '使命必达：团队执行三要素' },
      { bid: 'b11d6af92d084dac81bca2a6e73c3212', title: '从事到人：打造一流的团队执行力' },
      { bid: '3d60290e0da9495fbde514593ba5d404', title: '统筹团队资源，监督计划落地' },
      { bid: '42b9d6d1979246ab8476c4ac1f76f975', title: '中欧-提高时间效能' },
    ],
  },
  {
    id: 'team',
    courses: [
      { bid: 'a2a10de43f044bf3864bf2477550f341', title: 'Will-Skill矩阵“盘”团队' },
      { bid: '146a82799bb14e908ecf8fcd68910254', title: '用GROW法辅导员工' },
      { bid: 'd8a8db3bca8c4c16899a249a29ee6556', title: '如何通过反馈做好辅导' },
      { bid: '7f0f9c8e041f41aab878339714048325', title: '善用奖惩激发员工动力' },
      { bid: '7d23fd28991c439995631bb09eb64a2c', title: '中欧-如何提高团队情商' },
    ],
  },
  {
    id: 'collaboration',
    courses: [
      { bid: '0d4645d682464c86b032cd522080a92a', title: '如何进行有效的跨部门沟通' },
      { bid: '0809f7bb8ca34418bdba089b937bff89', title: '管理并化解协作中的冲突' },
      { bid: '61b16ff900394f0fa6c29876fcfca7b2', title: '非暴力沟通四要素' },
      { bid: '680b6399bdd746be93dd716e51893618', title: '中欧-让你沟通结构化' },
      { bid: '4b34e51dfc42495a9e7056473bd84571', title: '中欧-如何形成有力论据' },
      { bid: '1b448c37f8e949058f0215aa671fe640', title: '中欧-有效说服三部曲' },
    ],
  },
  {
    id: 'customer',
    courses: [
      { bid: 'd68ab82d938c45be8327fc32e6344597', title: '中欧-优质客服' },
      { bid: '2f8ff686bf684f91818e441d361e6dda', title: '中欧-如何应对客户异议' },
      { bid: '2136209a044041e99d78973d3c75fa86', title: '中欧-建立主流口碑' },
    ],
  },
] as const;

/** 单门领导力课程在视频课程页中的对应位置（打开即定位播放该课）。 */
export function leadershipVideoUrl(bid: string): string {
  return `/video-hub.html?bid=${bid}`;
}

/** 全部视频课程：视频课程分类页。 */
export const ALL_VIDEO_COURSES_URL = '/video-hub.html';
