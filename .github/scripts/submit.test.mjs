import assert from 'node:assert/strict';
import fs from 'node:fs';
import { prepare, fields, autoPr, addRow } from './preview.mjs';
import { submit } from './submit.mjs';

// Run locally with Node 20+ from the repository. All API calls are simulated.
const form = fs.readFileSync(new URL('../ISSUE_TEMPLATE/share.yml', import.meta.url), 'utf8');
assert.deepEqual(
  [...form.matchAll(/^      label: (.+)$/gm)].map((m) => m[1]),
  fields,
);
const autoField = form.split('  - type: dropdown').find((field) => field.includes('id: auto_pr'));
assert(autoField);
const options = [...autoField.matchAll(/^        - (.+)$/gm)].map((m) => m[1]);
const defaultIndex = autoField.match(/^      default: (\d+)$/m)?.[1];
assert.deepEqual(options, [autoPr, '只发帖，由维护者手动收录']);
assert.equal(options[defaultIndex], autoPr);
const legacyConsent = '我撰写了这份介绍，同意按我的 GitHub 账号公开署名并自动发起收录 PR。';
const user = { login: 'DemoWriter', id: 123456, type: 'User' };
const repo = { id: 1512282549, full_name: 'NexusNoya/creator-relay', default_branch: 'main' };
const values = [
  '工具',
  '_No response_',
  'Blender 4.4 示例。\nhttps://example.org/blender',
  'https://example.org/releases/v1\n版本 1 · 350 MB',
  'Luna｜建模',
  '张三｜布光',
  '_No response_',
  '撰写使用说明',
  '维护者负责修复',
  '_No response_',
  '允许署名改编',
  '维护中',
  options[defaultIndex],
];
function event(change = {}, n = 42) {
  const body = fields
    .map((f, i) => '### ' + f + '\r\n\r\n' + (change[i] ?? values[i]))
    .join('\r\n\r\n');
  return {
    action: 'opened',
    repository: repo,
    sender: user,
    issue: { user, number: n, state: 'open', title: '[投稿] 灯光测试', body },
  };
}
let card = prepare(event());
assert(
  card.content.includes('## 工程包下载') &&
    card.content.includes('<https://example.org/releases/v1>'),
);
assert(!prepare(event({ 3: '_No response_' })).content.includes('## 工程包下载'));
assert(
  card.content.includes('张三｜布光') &&
    card.content.includes('[DemoWriter]') &&
    !card.content.includes('_No response_'),
);
assert.equal(card.author.name, user.login);
assert.equal(card.author.email, '123456+DemoWriter@users.noreply.github.com');
assert.notEqual(card.path, prepare(event({}, 43)).path);
assert.deepEqual(prepare(event()), card);
for (const mark of ['x', 'X']) {
  assert.deepEqual(prepare(event({ 12: '- [' + mark + '] ' + legacyConsent })), card);
}
assert.equal(prepare({ ...event(), sender: { ...user, id: 4 } }), null);
assert.equal(prepare({ ...event(), action: 'edited' }), null);
for (const change of [
  { 0: '../tool' },
  { 2: '' },
  { 4: '' },
  { 2: 'A\n### 虚假标题\n例子' },
  { 10: '' },
  { 11: 'ok' },
  { 12: '- [ ] ' + legacyConsent },
  { 12: '_No response_' },
  { 12: '其他' },
]) {
  assert.equal(prepare(event(change)), null);
}
const unusual = prepare(
  event({ 2: '<img src=x> ![a](https://example.org/s.png) @member\n两行测试', 7: '其他账号' }),
);
assert.doesNotMatch(unusual.content, /<img|<script|@member/);
assert.deepEqual(unusual.author, card.author);
for (const key of ['工程', '工具', '素材', '工作流', '创作笔记'])
  assert.equal(prepare(event({ 0: key })).category, key);
console.log(
  'OK · all 5 categories, 2 unique same-category files, real submitter selected, consent, incomplete/edited input handling, safe Markdown.',
);

const base = 'a'.repeat(40);
let data = {},
  ref = null,
  prs = [],
  issue = event().issue,
  uid = user.id,
  seen = [];
async function fake(path, body) {
  if (body) seen.push(path);
  if (path.startsWith('/issues/')) return issue;
  if (path.startsWith('/pulls?')) return prs;
  if (path === '/git/commits/' + base) return { tree: { sha: 'base-tree' } };
  if (path === '/git/trees') {
    assert.equal(body.tree.length, 1);
    assert.equal(body.tree[0].path, card.path);
    assert.equal(body.tree[0].content, card.content);
    return { sha: 'new-tree' };
  }
  if (path === '/git/ref/heads/' + card.branch) return ref;
  if (path === '/git/commits') {
    assert.deepEqual(body.author, card.author);
    assert.equal(body.committer.name, 'github-actions[bot]');
    data = body;
    return { sha: 'test-commit' };
  }
  if (path === '/commits/test-commit')
    return {
      author: { id: uid },
      parents: [{ sha: base }],
      commit: { tree: { sha: data.tree } },
      files: [{ status: card.project ? 'modified' : 'added', filename: card.path }],
    };
  if (path === '/git/refs') {
    assert.equal(body.ref, 'refs/heads/submission/issue-42');
    ref = { object: { sha: body.sha } };
    return ref;
  }
  if (path === '/pulls') {
    assert.equal(body.base, 'main');
    assert.equal(body.head, card.branch);
    assert.match(body.body, /Closes #42/);
    prs.push({ number: 43 });
    return prs[0];
  }
  assert.fail('Unexpected API call ' + path);
}
const noCalls = () => assert.fail('Manual or missing selection must not call GitHub');
const noChoice = event();
noChoice.issue.body = noChoice.issue.body.split('### ' + fields[12])[0];
for (const skipped of [event({ 12: '' }), noChoice, event({ 12: options[1] })]) {
  assert.match(await submit(skipped, base, noCalls), /无需/);
}
issue = { ...issue, body: 'changed' };
assert.match(await submit(event(), base, fake), /已变化/);
assert.equal(seen.length, 0);
issue = event().issue;
uid = 77;
await assert.rejects(submit(event(), base, fake), /未确认/);
assert.equal(ref, null);
assert.equal(prs.length, 0);
seen = [];
uid = user.id;
assert.match(await submit(event(), base, fake), /PR #43/);
assert.match(await submit(event(), base, fake), /已有 PR/);
assert.deepEqual(seen, ['/git/trees', '/git/commits', '/git/refs', '/pulls']);
console.log(
  'OK · mock GitHub: 1 PR, correct author, changed/duplicate/mismatched cases blocked, no approval, no merge.',
);

const partial = event();
partial.issue.body = partial.issue.body.replace(
  '### ' + fields[6] + '\r\n\r\n_No response_\r\n\r\n',
  '',
);
assert.deepEqual(prepare(partial), card);
const replay = event();
replay.issue.body += '\n### ' + fields[12] + '\n' + autoPr;
assert.equal(prepare(replay), null);
assert.equal(prepare({ ...event(), repository: { ...repo, id: 555 } }), null);
assert.equal(
  prepare({ ...event(), issue: { ...event().issue, title: '[更正与接力] 请求' } }),
  null,
);
const manual = event({ 12: options[1] });
assert.equal(prepare(manual), null);
assert.match(card.content, /<https:\/\/example.org\/blender>/);
assert(!card.content.includes('users.noreply.github.com'));
seen = [];
prs = [];
assert.match(await submit(event(), base, fake), /PR #43/);
assert.deepEqual(seen, ['/git/trees', '/pulls']);
console.log(
  'OK · missing optional field, wrong event, manual submission and retry after interrupted PR creation.',
);

const index = fs.readFileSync(new URL('../../catalog/README.md', import.meta.url), 'utf8');
const linked = event({
  1: 'https://github.com/DemoWriter/lighting/',
  2: '两盏灯 | 快速练习\n补充说明',
  3: 'https://github.com/DemoWriter/lighting/releases/tag/v1',
});
card = prepare(linked);
assert.equal(card.project, 'DemoWriter/lighting');
assert.equal(card.path, 'catalog/README.md');
card.content = addRow(index, card);
assert.equal(card.content.split('\n').length, index.split('\n').length + 1);
assert(card.content.includes('[灯光测试](https://github.com/DemoWriter/lighting)'));
assert(card.content.includes('[下载](https://github.com/DemoWriter/lighting/releases/tag/v1)'));
assert(!card.content.includes('补充说明'));
assert(card.content.includes('两盏灯 ｜ 快速练习'));
assert.equal(addRow(card.content, card), null);
assert(
  addRow(index, { ...card, download: '' }).includes(
    '[发行版](https://github.com/DemoWriter/lighting/releases)',
  ),
);
assert(
  addRow(index, { ...card, download: 'https://example.org/dl' }).includes(
    '[下载说明](https://github.com/NexusNoya/creator-relay/issues/42)',
  ),
);
for (const bad of [
  'https://example.com/a/b',
  'https://github.com/name',
  'https://github.com/a/b/tree/main',
  'https://github.com/a/..',
  'https://github.com/a/b?key=private',
])
  assert.equal(prepare(event({ 1: bad })), null);
let visibility = 'private',
  table = index;
const repositoryApi = async (path, body, optional, target) => {
  if (target) {
    assert.equal(target, card.project);
    assert.equal(path, '');
    assert.equal(body, undefined);
    return { private: visibility === 'private', visibility, full_name: target };
  }
  if (path === '/contents/catalog/README.md?ref=' + base)
    return { encoding: 'base64', content: Buffer.from(table).toString('base64') };
  return fake(path, body);
};
issue = linked.issue;
seen = [];
prs = [];
ref = null;
assert.match(await submit(linked, base, repositoryApi), /公开仓库/);
visibility = 'public';
table = card.content;
assert.match(await submit(linked, base, repositoryApi), /已收录/);
assert.equal(seen.length, 0);
table = index;
assert.match(await submit(linked, base, repositoryApi), /PR #43/);
assert.deepEqual(seen, ['/git/trees', '/git/commits', '/git/refs', '/pulls']);
console.log(
  'OK · one-row repository PR, public root only, no write to target, duplicates, releases and external links.',
);
