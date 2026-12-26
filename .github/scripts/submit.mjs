import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { prepare, addRow } from './preview.mjs';

const repo = 'NexusNoya/creator-relay';
async function github(path, body, optional = false, target = repo) {
  if (target !== repo && body) throw new Error('只能向社区仓库写入');
  const response = await fetch('https://api.github.com/repos/' + target + path, {
    method: body ? 'POST' : 'GET',
    redirect: 'error',
    headers: {
      Accept: 'application/vnd.github+json',
      ...(target === repo ? { Authorization: 'Bearer ' + process.env.GITHUB_TOKEN } : {}),
      'Content-Type': 'application/json',
    },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(30000),
  });
  if (response.status === 404 && optional) return null;
  if (!response.ok) throw new Error('GitHub API ' + response.status + ' ' + path);
  return response.json();
}

export async function submit(event, base, api = github) {
  const card = prepare(event);
  if (!card) return '无需自动收录';
  if (!/^[0-9a-f]{40}$/.test(base)) throw new Error('无法核对事件版本');
  const { number, branch, category, author, path, id } = card;
  const issue = await api('/issues/' + number);
  if (
    issue.state !== 'open' ||
    issue.user.id !== id ||
    issue.user.login !== author.name ||
    issue.body?.replaceAll('\r\n', '\n') !== event.issue.body.replaceAll('\r\n', '\n') ||
    issue.title !== event.issue.title
  )
    return '帖子已变化，留给维护者核对';
  const prs = await api('/pulls?state=all&head=' + encodeURIComponent('NexusNoya:' + branch));
  if (prs.length) return '本次投稿已有 PR';

  let content = card.content;
  if (card.project) {
    const target = await api('', undefined, true, card.project);
    if (
      !target ||
      target.private !== false ||
      target.visibility !== 'public' ||
      target.full_name.toLowerCase() !== card.project.toLowerCase()
    )
      return '请核实公开仓库首页网址';
    card.project = target.full_name;
    const index = await api('/contents/catalog/README.md?ref=' + base);
    if (index.encoding !== 'base64') throw new Error('目录读取失败');
    content = addRow(Buffer.from(index.content, 'base64').toString('utf8'), card);
    if (!content) return '该仓库已收录，请走更正流程';
  }
  // A retry can reuse a branch only if its exact tree, author and parent match.
  const parent = await api('/git/commits/' + base);
  const tree = await api('/git/trees', {
    base_tree: parent.tree.sha,
    tree: [{ mode: '100644', type: 'blob', path, content }],
  });
  const ref = await api('/git/ref/heads/' + branch, undefined, true);
  const sha =
    ref?.object.sha ||
    (
      await api('/git/commits', {
        message: '收录' + category + '投稿 #' + number,
        tree: tree.sha,
        parents: [base],
        author,
        committer: {
          name: 'github-actions[bot]',
          email: '41898282+github-actions[bot]@users.noreply.github.com',
        },
      })
    ).sha;
  // Read back GitHub's account mapping, not just our supplied author string.
  const check = await api('/commits/' + sha);
  if (
    check.author?.id !== id ||
    check.commit.tree.sha !== tree.sha ||
    check.parents.length !== 1 ||
    check.parents[0].sha !== base ||
    check.files?.length !== 1 ||
    check.files[0].status !== (card.project ? 'modified' : 'added') ||
    check.files[0].filename !== path
  ) {
    throw new Error('GitHub 未确认投稿人或目录变更，请人工核对。');
  }
  if (!ref) await api('/git/refs', { ref: 'refs/heads/' + branch, sha });
  const pr = await api('/pulls', {
    base: 'main',
    head: branch,
    title: '[收录] ' + category + ' · ' + card.snippet + ' (#' + number + ')',
    body: [
      '投稿人 **' +
        author.name +
        '** · [查看投稿原文](https://github.com/' +
        repo +
        '/issues/' +
        number +
        ') · [预览收录效果](https://github.com/' +
        repo +
        '/blob/' +
        sha +
        '/' +
        path.split('/').map(encodeURIComponent).join('/') +
        ')',
      card.project
        ? '仅增加一行仓库关联。请核对原仓库和投稿人的关系。工程文件保留在原仓库。'
        : '本次新增一篇独立投稿。',
      '机器人根据首次投稿生成目录条目，GitHub 已将这次提交关联到发帖账号。',
      '请在 **Files changed** 核对实际内容、署名、授权和维护入口。原帖后续编辑不会自动同步。',
      '收录时请选 **Create a merge commit**，保留投稿人的原始提交。',
      'Closes #' + number,
    ].join('\n\n'),
  });
  return '已创建 PR #' + pr.number;
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const env = process.env;
  if (
    env.GITHUB_EVENT_NAME !== 'issues' ||
    env.GITHUB_REPOSITORY !== repo ||
    env.GITHUB_REF !== 'refs/heads/main' ||
    !env.GITHUB_TOKEN
  )
    throw new Error('需要指定仓库的投稿事件');
  console.log(
    await submit(JSON.parse(readFileSync(env.GITHUB_EVENT_PATH, 'utf8')), env.GITHUB_SHA),
  );
}
