// Offline conversion. Read the GitHub event as data, never as a command or a path.
export const fields = [
  '最适合放在哪一类？',
  '能用它做什么？怎么开始？',
  '主创及各自的贡献',
  '联合创作人及各自的贡献',
  '贡献者及各自的贡献',
  '投稿人做了什么？',
  '谁负责原项目？修改交到哪里？',
  '基于哪些作品？',
  '别人可以怎样使用？',
  '当前状态',
  '是否自动发起收录 PR？',
];
export const consent = '我撰写了这份介绍，同意按我的 GitHub 账号公开署名并自动发起收录 PR。';
const categories = new Set(['工程', '工具', '素材', '工作流', '创作笔记']);
const statuses = new Set(['维护中', '已完结', '求接力', '暂停维护']);

function literal(s) {
  return s.replace(/[&<>`*_{}[\]()#+!~@|:$^\\]/gu, (ch) => '&#' + ch.codePointAt(0) + ';');
}

// Preserve plain HTTPS addresses. No HTML, images or user-supplied Markdown formatting.
function text(raw) {
  return raw
    .split(/\n/)
    .map((line) =>
      line
        .trim()
        .split(/(https:\/\/[a-z0-9.-]+[^\s<>"'`\\\[\]（）()，。！？、；]*)/gi)
        .map((part, i) => {
          if (i % 2 && URL.canParse(part)) {
            const url = new URL(part);
            if (!url.username && !url.password && url.protocol === 'https:')
              return '<' + url.href + '>';
          }
          return literal(part);
        })
        .join(''),
    )
    .join('  \n');
}

export function prepare(event) {
  const { issue, sender, action, repository } = event;
  if (
    action !== 'opened' ||
    !issue ||
    issue.pull_request ||
    issue.state !== 'open' ||
    repository?.full_name !== 'NexusNoya/creator-relay' ||
    repository.id !== 1512282549 ||
    repository.default_branch !== 'main' ||
    !issue.title.startsWith('[投稿]')
  )
    return null;
  const { login, id, type } = issue.user;
  const number = issue.number;
  if (
    type !== 'User' ||
    sender?.id !== id ||
    sender.login !== login ||
    !Number.isSafeInteger(id) ||
    id < 1 ||
    !Number.isSafeInteger(number) ||
    number < 1 ||
    !/^[a-z0-9][a-z0-9-]{0,38}$/i.test(login)
  )
    return null;
  const title = issue.title.slice('[投稿]'.length).trim();
  const body = (issue.body || '').replace(/\r\n?/g, '\n').trim();
  if (
    !title ||
    title.length > 150 ||
    body.length > 24000 ||
    /[\u0000-\u0008\u000b-\u001f\u007f\u202a-\u202e\u2066-\u2069]/.test(body + title)
  )
    return null;
  const headings = [...body.matchAll(/^### (.+)$/gm)];
  // Optional answers can be absent or marked as "No response". Refuse ambiguous
  // headings instead of shifting the next author's work into a different role.
  if (headings[0]?.index !== 0 || headings.length > fields.length) return null;
  const values = Array(fields.length).fill('');
  let last = -1;
  for (const [i, h] of headings.entries()) {
    const field = fields.indexOf(h[1].trim());
    if (field <= last) return null;
    last = field;
    const s = body.slice(h.index + h[0].length, headings[i + 1]?.index).trim();
    if (s !== '_No response_') values[field] = s;
  }
  const [category, start, creator, joint, helpers, work, owner, origin, license, status, choice] =
    values;
  if (
    !categories.has(category) ||
    !statuses.has(status) ||
    !start ||
    !creator ||
    !license ||
    !['- [x] ' + consent, '- [X] ' + consent].includes(choice)
  )
    return null;
  const snippet =
    [...title.replace(/[^\p{L}\p{N} _-]+/gu, ' ').trim()].slice(0, 32).join('').trim() || '作品';
  const url = 'https://github.com/' + repository.full_name + '/issues/' + number;
  const lines = ['# ' + literal(title), category + ' · ' + status, text(start)];
  for (const [label, content] of [
    ['主创', creator],
    ['联合创作人', joint],
    ['贡献者', helpers],
  ]) {
    if (content) lines.push('**' + label + '**\n\n' + text(content));
  }
  lines.push('**投稿人**　[' + login + '](' + url + ') · ' + text(work || '提交项目与说明'));
  if (origin) lines.push('## 来源与改动', text(origin));
  lines.push(
    '## 使用条件',
    text(license),
    '## 参与维护',
    owner ? text(owner) : '[联系投稿人](' + url + ')',
    '[投稿原文](' + url + ') · [返回目录](../README.md)',
  );
  return {
    number,
    id,
    category,
    snippet,
    branch: 'submission/issue-' + number,
    path: 'catalog/' + category + '/' + String(number).padStart(6, '0') + '-' + snippet + '.md',
    content: lines.join('\n\n') + '\n',
    author: { name: login, email: id + '+' + login + '@users.noreply.github.com' },
  };
}
