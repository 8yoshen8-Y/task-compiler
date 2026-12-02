'use strict';

// 纯函数同时供页面和 Node 自检使用，用户内容仅通过 textContent 输出。
function items(value) {
  return value.split(/\r?\n/).map(line => line.trim().replace(/^(?:[-*+]\s*(?:\[[ xX]\]\s*)?|\d+[.)、]\s*)/, '').trim()).filter(Boolean);
}
function list(value, checkbox = false) {
  return items(value).map(line => `${checkbox ? '- [ ]' : '-'} ${line}`).join('\n');
}
const risks = {
  low: '低：在已授权范围内直接执行可逆修改，完成后运行验收检查。',
  medium: '中：先检查相关实现与调用方，列出影响范围和验证方法，再执行范围内的修改；发现范围扩大或不可逆风险时先提问。',
  high: '高：先做只读分析、方案和回滚准备。涉及真实数据修改、付款、权限变更或生产发布时，必须取得对应操作的明确授权后执行。'
};
function buildSpec(data) {
  return `# 任务规格

## 目标
${data.goal.trim()}

## 上下文
${list(data.context)}

## 约束
${list(data.constraints)}

## 风险执行方式
${risks[data.risk] || risks.high}

## 验收清单
${list(data.done, true)}

## 交付要求
- 给出变更摘要与 diff，说明每项验收结果及证据。
- 不要 commit 或 push；只修改本任务相关文件，保留他人已有改动。
- 信息不确定且影响正确性、范围或权限时先提问，不编造事实。
- 对已明确且已授权的可逆步骤持续执行，直到完成验收或遇到真实阻塞。
- 未运行的检查标注“未实际验证”；失败时说明原因、已尝试方法和剩余阻塞。
`;
}
function buildAgents(data) {
  return `# AGENTS.md

## 项目概览
- 项目类型：${data.project.trim()}
- 主要语言：${data.language.trim()}
- 修改前阅读相关文件，确认现有实现、依赖与项目约定。

## 常用命令
以下为维护者提供的命令；执行前核对工作目录及命令影响，不将未知命令视为已验证。
${list(data.commands)}

## 工程约定
- 默认使用简体中文沟通，代码命名遵循项目现有风格。
- 选择满足当前需求的最简单方案，优先复用已有实现和原生能力。
- 只修改任务相关内容，不顺手重构；保留其他人的未提交改动。
- 修复前追踪调用方和真实数据流，修复根因并检查明显回归。
- 将用户输入视为不可信数据，保留必要的验证、安全和可访问性措施。

## 禁止事项
${list(data.forbidden)}
- 未经明确授权，不执行付款、对外发布、生产变更或重要数据删除。
- 不自动 commit 或 push，不在源码或日志中写入敏感凭据。

## 业务不变量
${list(data.invariants)}
- 修改和验证都必须覆盖与当前任务相关的业务不变量。

## 完成定义
- [ ] 本次任务的功能与验收清单全部满足。
- [ ] 运行相关检查，验证正常路径、关键异常和必要边界。
- [ ] 检查 diff，确认没有无关改动、敏感信息或临时代码。
- [ ] 给出变更摘要、验证证据和已知限制。
- [ ] 未执行的检查明确标注“未实际验证”，不得声称通过。

## 失败处理
- 判断原因，在授权范围内尝试合理替代方案，不重复无效操作。
- 不确定且影响正确性或权限时提出具体问题；其余可执行部分继续推进。
- 遇到真实阻塞，说明现状、错误证据、已尝试动作及解除阻塞所需条件。
- 不为通过检查而删除测试、弱化业务不变量或绕过安全约束。
`;
}
const signals = [
  ['无 PR 静默停止', '可能缺少完成定义，或当前环境未配置仓库权限；未生成 PR 本身不一定是失败。', '先查看工作区 diff 和测试结果；明确本次交付物、剩余清单，以及是否授权创建 PR。'],
  ['突然变笨', '可能遗漏了关键上下文、切换了模型或任务范围膨胀，不能仅凭表现确定原因。', '核对模型与当前上下文，用一个最小复现任务测试；补回目标、相关文件和最近的错误证据。'],
  ['能编译但语义错', '语法检查只覆盖可解析性，业务规则与预期结果可能没有被测试。', '写出一个输入与预期输出，补充业务不变量；复现语义错误后再要求修复。'],
  ['过度工程', '需求边界不清，或把未来可能需要的扩展当成当前需求。', '限定本次验收范围，要求先复用已有实现与原生能力，删去没有当前用途的抽象。'],
  ['配置死循环', '可能没有读取完整错误信息，或环境和版本前提不一致。', '停止重复安装，保留首个完整错误与版本信息，逐一检查前提；一次只改一个变量。'],
  ['频繁要求确认', '授权边界不清，或工具权限确实限制了执行。', '明确可自主执行的可逆范围，并要求说明每次暂停的具体权限依据；不可逆操作仍需明确授权。'],
  ['自动 commit 污染', '可能存在自动提交配置，或项目约定没有禁止提交。', '先查看 git status 与 git log，暂停自动提交；写明禁止 commit / push。不要直接重置或删除现有历史。'],
  ['model at capacity', '通常是服务容量或配额问题，需以平台实际错误信息为准。', '保存当前规格与工作区，查看服务状态和配额；稍后重试或切换已可用模型，避免反复修改项目配置。']
];

function setup() {
  const $ = id => document.getElementById(id);
  const tabs = [...document.querySelectorAll('[data-tab]')];
  function activate(tab) {
    tabs.forEach(button => {
      const selected = button === tab;
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
      $('panel-' + button.dataset.tab).hidden = !selected;
    });
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activate(tab));
    tab.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      if (next !== undefined) { event.preventDefault(); activate(tabs[next]); tabs[next].focus(); }
    });
  });
  let toastTimer;
  function notify(message) {
    $('toast').textContent = message;
    $('toast').hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { $('toast').hidden = true; }, 3500);
  }
  function save(text, filename) {
    const url = URL.createObjectURL(new Blob([text], { type: 'text/markdown;charset=utf-8' }));
    const anchor = document.createElement('a');
    anchor.href = url; anchor.download = filename;
    document.body.append(anchor); anchor.click(); anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  [['compiler', buildSpec], ['agents', buildAgents]].forEach(([kind, build]) => {
    const form = $(kind + '-form');
    form.addEventListener('submit', event => {
      event.preventDefault();
      const fields = [...form.querySelectorAll('input,textarea')];
      fields.forEach(field => field.setCustomValidity(field.value.trim() ? '' : '请填写具体内容，不能只有空格。'));
      if (!form.reportValidity()) return;
      const data = Object.fromEntries(new FormData(form));
      if (Object.values(data).some(value => !items(value).length)) { notify('请填写具体内容，不要只输入列表符号。'); return; }
      $(kind + '-out').textContent = build(data);
      document.querySelectorAll(`[data-copy="${kind}-out"],[data-download="${kind}-out"]`).forEach(button => { button.disabled = false; });
      $(kind + '-state').textContent = '已生成 · 请核对内容后复制或下载';
      notify('已生成，可复制或下载 Markdown');
    });
    form.addEventListener('input', event => {
      event.target.setCustomValidity?.('');
      if (document.querySelector(`[data-copy="${kind}-out"]`).disabled === false) $(kind + '-state').textContent = '输入已修改 · 请重新生成以更新右侧结果';
    });
  });
  $('example').addEventListener('click', () => {
    const form = $('compiler-form');
    if ([...form.querySelectorAll('textarea')].some(field => field.value.trim()) && !window.confirm('填入示例将替换当前任务输入，是否继续？')) return;
    const example = { goal: '为产品列表增加按名称搜索功能', context: '静态网站，无后端\n列表在 index.html，产品数据在 app.js', constraints: '仅使用原生 HTML、CSS、JavaScript\n不增加依赖，不改变产品数据\n不要 commit 或 push', done: '输入关键词，只显示名称包含关键词的产品\n清空搜索后恢复全部产品\n无匹配结果时显示明确提示\n手机宽度下搜索框无横向溢出', risk: 'low' };
    Object.entries(example).forEach(([key, value]) => { form.elements[key].value = value; form.elements[key].setCustomValidity(''); });
    form.requestSubmit();
  });
  document.querySelectorAll('[data-copy]').forEach(button => button.addEventListener('click', async () => {
    const output = $(button.dataset.copy);
    try {
      await navigator.clipboard.writeText(output.textContent);
      notify('已复制到剪贴板');
    } catch {
      const range = document.createRange(); range.selectNodeContents(output);
      const selection = window.getSelection(); selection.removeAllRanges(); selection.addRange(range);
      output.focus(); notify('自动复制不可用，已选中内容，请使用系统复制操作');
    }
  }));
  document.querySelectorAll('[data-download]').forEach(button => button.addEventListener('click', () => {
    save($(button.dataset.download).textContent, button.dataset.download === 'compiler-out' ? '任务规格.md' : 'AGENTS.md');
    notify('已发起下载');
  }));
  signals.forEach(([title], index) => {
    const label = document.createElement('label'); label.className = 'signal';
    const input = document.createElement('input'); input.type = 'checkbox'; input.value = index;
    label.append(input, document.createTextNode(title)); $('signals').append(label);
  });
  $('signals').addEventListener('change', () => {
    const checked = [...$('signals').querySelectorAll('input:checked')];
    $('hit-count').textContent = `命中 ${checked.length} / 8 项`;
    $('diag-results').replaceChildren();
    if (!checked.length) {
      const empty = document.createElement('p'); empty.className = 'empty'; empty.textContent = '尚未选择失败信号。请按实际情况勾选。'; $('diag-results').append(empty);
    }
    checked.forEach(input => {
      const [title, cause, action] = signals[Number(input.value)];
      const article = document.createElement('article'); article.className = 'finding';
      const heading = document.createElement('h4'); heading.textContent = title; article.append(heading);
      [['可能原因：', cause], ['立即行动：', action]].forEach(([label, content]) => {
        const p = document.createElement('p'); const strong = document.createElement('strong'); strong.textContent = label;
        p.append(strong, document.createTextNode(content)); article.append(p);
      });
      $('diag-results').append(article);
    });
  });
  const downloadToolkit = async () => {
    const response = await fetch('vault/AI编程交付工具包.md', { cache: 'no-store', signal: AbortSignal.timeout(10000) });
    if (!response.ok || /text\/html/i.test(response.headers.get('content-type') || '')) throw new Error('未配置');
    const content = await response.text();
    if (!content.trim() || /^\s*(?:<!doctype html|<html)/i.test(content)) throw new Error('非工具包内容');
    save(content, 'AI编程交付工具包.md'); notify('工具包已下载，感谢支持');
  };
  $('pro-download').addEventListener('click', () => {
    $('pay-modal').showModal();
  });
  $('pay-download').addEventListener('click', async () => {
    const button = $('pay-download'); button.disabled = true;
    try { await downloadToolkit(); $('pay-modal').close(); }
    catch { notify('下载失败，请稍后重试或联系作者'); }
    finally { button.disabled = false; }
  });
}

// 可运行检查：node app.js --self-test；无浏览器依赖，不触发页面操作。
if (typeof document !== 'undefined') setup();
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { items, buildSpec, buildAgents, signals };
  if (require.main === module && process.argv.includes('--self-test')) {
    const assert = require('node:assert/strict');
    assert.deepEqual(items(' - [x] 已有检查\r\n\n1. 第二项\n* 第三项'), ['已有检查', '第二项', '第三项']);
    for (const risk of Object.keys(risks)) {
      const spec = buildSpec({ goal: '搜索', context: '静态项目', constraints: '无依赖', done: '- [x] 空输入恢复\n无匹配提示', risk });
      assert.ok(spec.includes(risks[risk])); assert.ok(spec.includes('- [ ] 空输入恢复\n- [ ] 无匹配提示'));
      assert.ok(spec.includes('不要 commit')); assert.equal((spec.match(/^## /gm) || []).length, 6);
    }
    assert.ok(buildSpec({ goal: '<script>', context: '上下文', constraints: '约束', done: '完成', risk: 'unknown' }).includes(risks.high));
    const agents = buildAgents({ project: '静态网站', language: 'JavaScript', commands: 'node --check app.js', forbidden: '不加依赖', invariants: '浏览器内处理' });
    assert.equal((agents.match(/^## /gm) || []).length, 7); assert.ok(agents.includes('node --check app.js')); assert.ok(agents.includes('浏览器内处理'));
    assert.equal(signals.length, 8); assert.ok(signals.every(signal => signal.length === 3 && signal.every(Boolean)));
    console.log('自检通过：列表规范化、三档风险、验收清单、项目约定七节、八项诊断。');
  }
}
