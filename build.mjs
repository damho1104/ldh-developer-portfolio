import { createHash } from 'node:crypto';
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { projects } from './projects.mjs';

const renderText = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[character]);

const groups = [
  {
    id: 'work', path: 'work/', title: '실무 프로젝트', indexId: 'work-cases', indexLabel: '실무 프로젝트 요약',
    homeExample: ['C사 IoT 플랫폼', '기기 연동 서비스 4종을 운영하고, 가상 기기로 펌웨어 변경과 통신 실패를 재현하는 QA 환경을 만들었습니다.'],
    description: '이담호의 실무 프로젝트. C사 IoT 플랫폼, 의료 SaaS 플랫폼, 사내 개발망·AWS 접속 체계 개편, 사내 AI 운영 플랫폼.'
  },
  {
    id: 'personal', path: 'personal/', title: '개인 프로젝트', indexId: 'personal-cases', indexLabel: '개인 프로젝트 요약',
    homeExample: ['LLM Wiki', '여러 코딩 에이전트의 작업 기록을 모아 설계 결정에서 원본 세션까지 찾아가는 도구를 만들었습니다.'],
    description: '직접 개발한 개인 프로젝트. LLM Wiki, Synology Markdown Note, Lotto Manager와 BOJUNG.'
  },
  {
    id: 'contribution', path: 'open-source/', title: '오픈소스 기여', indexId: 'oss-cases', indexLabel: '오픈소스 기여 요약',
    homeExample: ['Nginx Proxy Guard', '호스트별 트래픽 조회 API와 대시보드를 구현했고, 원본 저장소에 병합됐습니다.'],
    description: 'Nginx Proxy Guard, Dolgate, recly, Omni, nutalert, exo, Whisper-WebUI의 병합된 기여와 검증 근거.'
  }
];

const home = {
  id: 'home', path: '', title: '홈',
  description: '백엔드 · 플랫폼 엔지니어 이담호. IoT 백엔드, 의료 SaaS, AWS 개발망, 운영 자동화 프로젝트와 오픈소스 기여.'
};
const pages = [home, ...groups];

const profileUrl = 'https://github.com/damho1104';
const socialImageFile = 'social-preview.png';
const siteBase = process.env.SITE_URL ? new URL(process.env.SITE_URL) : null;
if (siteBase) {
  if (!['http:', 'https:'].includes(siteBase.protocol) || siteBase.search || siteBase.hash || siteBase.username || siteBase.password) {
    throw new Error('SITE_URL must be a public HTTP(S) base URL without credentials, a query, or a fragment.');
  }
  siteBase.pathname = siteBase.pathname.replace(/\/*$/, '/');
}
const stylesheet = await readFile(new URL('./styles.css', import.meta.url));
const stylesheetVersion = createHash('sha256').update(stylesheet).digest('hex').slice(0, 12);
const avatar = await readFile(new URL('./assets/github-avatar.jpg', import.meta.url));
const avatarVersion = createHash('sha256').update(avatar).digest('hex').slice(0, 12);

function branch({ label, nodes }) {
  return `
    <div class="branch">
      <span class="branch-label">${renderText(label)}</span>
      <ol class="flow flow-secondary">
        ${nodes.map((node) => `<li class="node">${renderText(node)}</li>`).join('')}
      </ol>
    </div>`;
}

function flowNode(node, active) {
  if (Array.isArray(node)) {
    const [name, detail] = node;
    return `<li class="node${active ? ' node-active' : ''}">
      <strong>${renderText(name)}</strong>
      <small>${renderText(detail)}</small>
    </li>`;
  }

  return `<li class="node node-group">
    <strong>${renderText(node.label)}</strong>
    <ul class="node-options" role="list">
      ${node.items.map((item) => `<li>${renderText(item)}</li>`).join('')}
    </ul>
  </li>`;
}

function diagram(id, { title, nodes, key, anchor, branch: secondary }) {
  return `
    <figure class="diagram"${anchor ? ` id="${renderText(anchor)}"` : ''} aria-labelledby="${id}-diagram">
      <figcaption id="${id}-diagram"><span>구성</span>${renderText(title)}</figcaption>
      <div class="diagram-body">
        <ol class="flow flow-main">
          ${nodes.map((node, index) => flowNode(node, index === key)).join('')}
        </ol>
        ${secondary ? branch(secondary) : ''}
      </div>
    </figure>`;
}

function facts(entries, className) {
  return `<dl class="${className}">${entries.map(([label, value]) =>
    `<div><dt>${renderText(label)}</dt><dd>${renderText(value)}</dd></div>`).join('')}</dl>`;
}

function workstream(item) {
  const id = renderText(item.id);
  return `
    <section class="workstream" id="${id}" aria-labelledby="${id}-title">
      <div class="workstream-copy">
        <h4 id="${id}-title">${renderText(item.title)}</h4>
        <p>${renderText(item.purpose)}</p>
        <div class="project-notes">
          ${facts([['내가 한 일', item.contribution], ['확인한 내용', item.proof]], 'facts')}
          ${facts([['장점', item.advantage], ['단점', item.drawback]], 'tradeoffs')}
        </div>
      </div>
      ${diagram(id, item.diagram)}
    </section>`;
}

function projectEvidence(p, root) {
  if (p.example) {
    const { anchor, title, intro, rows } = p.example;
    return `<section class="evidence"${anchor ? ` id="${renderText(anchor)}"` : ''}>
      <h4>${renderText(title)}</h4>
      ${intro ? `<p>${renderText(intro)}</p>` : ''}
      ${facts(rows, 'evidence-rows')}
    </section>`;
  }

  if (p.sampleNote) {
    const { title, decision, rationale, source } = p.sampleNote;
    return `<section class="evidence" id="${p.id}-sample" aria-labelledby="${p.id}-sample-title" tabindex="-1">
      <h4 id="${p.id}-sample-title">지식 노트에서 원본 세션 찾아보기</h4>
      <p>공개용 가상 데이터로 재현한 LLM Wiki의 출처 추적 흐름입니다.</p>
      <div class="sample-note">
        <p class="sample-file">Knowledge Vault <span aria-hidden="true">/</span> <code>retry-policy.md</code></p>
        <h5>${renderText(title)}</h5>
        ${facts([['결정', decision], ['근거', rationale]], 'evidence-rows')}
        <details>
          <summary>예시 원본 세션 열기</summary>
          <div class="sample-session">
            <p class="sample-file">Session Vault <span aria-hidden="true">/</span> <code>sample-retry-session.md</code></p>
            ${facts(source, 'evidence-rows')}
          </div>
        </details>
      </div>
    </section>`;
  }

  if (p.media) {
    return `<section class="evidence">
      <h4>${renderText(p.media.title)}</h4>
      <div class="evidence-images">
        ${p.media.items.map(({ file, width, height, alt, caption }) => `<figure>
          <img src="${root}assets/${renderText(file)}" width="${width}" height="${height}" loading="lazy" decoding="async" alt="${renderText(alt)}">
          <figcaption>${renderText(caption)}</figcaption>
        </figure>`).join('')}
      </div>
    </section>`;
  }

  if (p.audioDemo) {
    const { title, intro, tracks } = p.audioDemo;
    return `<section class="evidence">
      <h4>${renderText(title)}</h4>
      <p>${renderText(intro)}</p>
      <div class="evidence-audio">
        ${tracks.map(([label, file]) => `<figure>
          <figcaption>${renderText(label)}</figcaption>
          <audio src="${root}assets/${renderText(file)}" controls preload="none" aria-label="${renderText(label)}"></audio>
        </figure>`).join('')}
      </div>
    </section>`;
  }

  return '';
}

function prNumber(url) {
  return new URL(url).pathname.split('/').at(-1);
}

function project(p, indexId, root) {
  const id = renderText(p.id);
  const isContribution = p.group === 'contribution';
  const links = p.links ?? [];
  const repository = isContribution ? new URL('..', links[0][1]).href : '';
  const sourceLinks = (repository ? [['GitHub 저장소', repository], ...links] : links).map(([label, url]) =>
    `<a class="text-link" href="${renderText(url)}">${renderText(label)}<span aria-hidden="true">↗</span></a>`).join('');
  const brief = [['내가 한 일', p.contribution]];
  if (p.proof) brief.push(['확인한 내용', p.proof]);
  return `
    <article class="project" id="${id}" aria-labelledby="${id}-title" tabindex="-1">
      <header class="project-intro">
        <h3 id="${id}-title">${renderText(p.title)}</h3>
        <p>${renderText(p.overview ?? p.purpose)}</p>
        ${sourceLinks ? `<div class="project-sources">${sourceLinks}</div>` : ''}
        ${p.sampleNote ? `<a class="text-link" href="#${id}-sample">샘플 바로 보기 <span aria-hidden="true">↓</span></a>` : ''}
      </header>
      <div class="project-notes project-brief">
        ${facts(brief, 'facts')}
      </div>
      ${p.stack ? `<section class="project-stack" aria-labelledby="${id}-stack-title">
        <h4 id="${id}-stack-title">기술과 쓰임</h4>
        ${facts(p.stack, 'stack-list')}
      </section>` : ''}
      ${diagram(id, p.diagram)}
      <div class="project-notes">
        ${facts(isContribution ? [['효과', p.advantage], ['적용 범위', p.drawback]] : [['장점', p.advantage], ['제약', p.drawback]], 'tradeoffs')}
      </div>
      ${projectEvidence(p, root)}
      ${p.workstreams?.map(workstream).join('') ?? ''}
      <div class="project-actions">
        <a class="text-link" href="#${indexId}" data-keep-project>요약으로 <span aria-hidden="true">↑</span></a>
      </div>
    </article>`;
}

function projectList(items) {
  return `
    <ul>
      ${items.map((p) => `<li${p.group === 'contribution' && p.links.length > 1 ? ' class="multiple-prs"' : ''}>
        <a class="case-select" href="#${renderText(p.id)}">
          <strong>${renderText(p.short)}</strong>
          <span class="case-description">${renderText(p.overview ?? p.summary)}${p.overview ? `<small>기여 · ${renderText(p.summary)}</small>` : ''}</span>
          <span class="overview-arrow" aria-hidden="true">↘</span>
        </a>
        ${p.group === 'contribution' ? `<div class="overview-prs">
          ${p.links.map(([, url]) => `<a href="${renderText(url)}" aria-label="${renderText(p.short)} 병합 PR #${prNumber(url)}">PR #${prNumber(url)} <span aria-hidden="true">↗</span></a>`).join('')}
        </div>` : ''}
      </li>`).join('')}
    </ul>`;
}

function group({ id, title, indexId, indexLabel }, root) {
  const items = projects.filter((p) => p.group === id);
  const indexClass = id === 'contribution' ? 'case-index contribution-index' : 'case-index';
  return `
    <section class="project-group" id="${id}" aria-labelledby="${id}-title">
      <header class="group-header"><h2 id="${id}-title">${title}</h2></header>
      <nav class="${indexClass}" id="${indexId}" aria-label="${indexLabel}" tabindex="-1">
        ${projectList(items)}
      </nav>
      ${items.map((p) => project(p, indexId, root)).join('')}
    </section>`;
}

function homePage() {
  return `
    <section class="home-intro" id="home" aria-labelledby="home-title">
      <h1 id="home-title">이담호</h1>
      <p class="home-role">백엔드 · 플랫폼 엔지니어</p>
      <p class="home-summary"><strong>Kotlin과 Spring WebFlux</strong>로 IoT 기기 연동 백엔드와 의료 SaaS를 개발해 왔습니다. AWS 개발망 접속을 정비하고 반복 운영 작업을 자동화했습니다. 장애가 나면 로그와 이벤트를 따라 원인을 좁히고, 같은 조건에서 수정 결과를 확인합니다.</p>
      <ul class="home-achievements" aria-label="실무 성과">
        <li><strong><a href="./work/#iot-query-performance" aria-label="IoT 일간 조회 p95 81% 단축 상세">81%</a></strong><span>IoT 일간 조회 p95 단축<small>QA에서 98.4ms → 18.9ms</small></span></li>
        <li><strong>26개</strong><span>가상 기기 QA에서<br> 재현 가능한 결함 지점</span></li>
        <li><strong>33건</strong><span>배정된 QA 결함 모두 종결<small>2026년 9월까지 QA 인계 17회차 참여</small></span></li>
      </ul>
    </section>
    <nav class="home-destinations" aria-label="포트폴리오 둘러보기">
      <ul>
        ${groups.map((category) => {
          const count = projects.filter((p) => p.group === category.id).length;
          const unit = category.id === 'contribution' ? '저장소' : '프로젝트';
          const [projectName, result] = category.homeExample;
          return `<li><a href="./${category.path}">
            <div><h2>${category.title}</h2><p><strong>${projectName}</strong> ${result}</p></div>
            <span class="home-count">${unit} ${count}개</span>
            <span class="home-arrow" aria-hidden="true">→</span>
          </a></li>`;
        }).join('')}
      </ul>
    </nav>`;
}

function projectNavigation() {
  return `<script>
    (() => {
      const list = document.querySelector('.case-index');
      const choices = Array.from(list.querySelectorAll('.case-select'));
      function markCurrentProject() {
        const target = document.querySelector(':target') ?? document.getElementById(location.hash.slice(1));
        const project = target?.closest('.project');
        const current = choices.find(link => link.hash === '#' + project?.id) ?? choices[0];
        choices.forEach(link => {
          if (link === current) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      }
      addEventListener('hashchange', markCurrentProject);
      addEventListener('pageshow', markCurrentProject);
      markCurrentProject();

      document.querySelectorAll('[data-keep-project]').forEach(link => {
        link.addEventListener('click', event => {
          if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          const target = document.getElementById(link.hash.slice(1));
          target.focus({ preventScroll: true });
          target.scrollIntoView();
        });
      });
    })();
  </script>`;
}

function legacyLinks(current, root) {
  const movedGroups = current.id === 'home' ? groups.map((g) => g.id)
    : current.id === 'personal' ? ['contribution'] : [];
  if (!movedGroups.length) return '';

  const moved = Object.fromEntries(groups.filter((g) => movedGroups.includes(g.id)).flatMap((g) => {
    const projectIds = projects.filter((p) => p.group === g.id).flatMap((p) =>
      [p.id, p.diagram.anchor, p.sampleNote && `${p.id}-sample`, ...(p.workstreams ?? []).map((item) => item.id)].filter(Boolean));
    const ids = [g.id, g.indexId, ...projectIds];
    const entries = ids.map((id) => [`#${id}`, `${root}${g.path}#${id}`]);
    if (g.id === 'work') entries.push(['#projects', `${root}${g.path}#projects`]);
    if (g.id === 'contribution') entries.push(['#oss-title', `${root}${g.path}#${g.indexId}`]);
    return entries;
  }));

  return `<script>
    (() => {
      const links = ${JSON.stringify(moved)};
      const followLegacyLink = () => {
        const destination = links[location.hash];
        if (destination) location.replace(new URL(destination, location.href));
      };
      addEventListener('hashchange', followLegacyLink);
      followLegacyLink();
    })();
  </script>`;
}

function page(current) {
  const isHome = current.id === 'home';
  const root = isHome ? './' : '../';
  const socialImageUrl = siteBase ? new URL(socialImageFile, siteBase).href : `${root}${socialImageFile}`;
  const title = isHome ? '이담호 | 백엔드 · 플랫폼 엔지니어' : `${current.title} | 이담호`;
  const categoryLinks = groups.map((item) => {
    const isCurrent = item === current;
    return `<a href="${root}${item.path}"${isCurrent ? ' aria-current="page"' : ''}>${item.title} <span aria-hidden="true">→</span></a>`;
  }).join('');
  return `<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light dark">
  <meta name="theme-color" content="#f6f8f8" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#1c2022" media="(prefers-color-scheme: dark)">
  <title>${renderText(title)}</title>
  <meta name="description" content="${renderText(current.description)}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="ko_KR">
  <meta property="og:title" content="${renderText(title)}">
  <meta property="og:description" content="${renderText(current.description)}">
  <meta property="og:image" content="${renderText(socialImageUrl)}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="이담호 · 백엔드 및 플랫폼 엔지니어 포트폴리오">
  ${siteBase ? `<meta property="og:url" content="${renderText(new URL(current.path, siteBase).href)}">` : ''}
  <meta name="twitter:card" content="summary_large_image">
  <link rel="stylesheet" href="${root}styles.css?v=${stylesheetVersion}">
  ${legacyLinks(current, root)}
</head>
<body id="top" tabindex="-1"${current.id === 'contribution' ? ' class="contribution-page"' : ''}>
  <a class="skip-link" href="#${current.id}">본문으로 건너뛰기</a>
  <div class="shell">
    <header class="profile-rail" ${isHome ? 'aria-label="포트폴리오"' : 'aria-labelledby="page-title"'}>
      <div class="profile-content">
        <div class="profile-identity">
          <a class="profile-avatar" href="${root}" aria-label="홈으로"${isHome ? ' aria-current="page"' : ''}>
            <img src="${root}github-avatar.jpg?v=${avatarVersion}" width="46" height="46" alt="">
          </a>
          ${isHome ? '' : '<h1 id="page-title">이담호</h1>'}
        </div>
        ${isHome ? '' : `<div class="profile-copy">
          <p class="role">백엔드 · 플랫폼 엔지니어</p>
          <p class="profile-summary">서비스의 데이터 흐름을 설계하고,<br class="desktop-break"> 운영에서 생기는 문제를 검증합니다.</p>
        </div>`}
        <nav class="profile-nav" aria-label="주 메뉴">
          ${categoryLinks}
          <a href="${profileUrl}">GitHub <span aria-hidden="true">↗</span></a>
        </nav>
      </div>
    </header>
    <main id="${isHome ? 'main-content' : 'projects'}">
      ${isHome ? homePage() : group(current, root)}
      <footer class="site-footer">
        <a href="#top"${isHome ? '' : ' data-keep-project'}>맨 위로 <span aria-hidden="true">↑</span></a>
      </footer>
    </main>
  </div>
  ${isHome ? '' : projectNavigation()}
</body>
</html>
`;
}

const out = new URL('./dist/', import.meta.url);
const evidenceAssets = projects.flatMap(p => [
  ...(p.media?.items.map(item => item.file) ?? []),
  ...(p.audioDemo?.tracks.map(([, file]) => file) ?? [])
]);
await Promise.all([
  ...pages.map((category) => mkdir(new URL(category.path, out), { recursive: true })),
  mkdir(new URL('assets/', out), { recursive: true })
]);
await Promise.all([
  ...pages.map((category) => writeFile(new URL(`${category.path}index.html`, out), page(category))),
  writeFile(new URL('styles.css', out), stylesheet),
  writeFile(new URL('github-avatar.jpg', out), avatar),
  copyFile(new URL(`./assets/${socialImageFile}`, import.meta.url), new URL(socialImageFile, out)),
  ...evidenceAssets.map(file => copyFile(new URL(`./assets/${file}`, import.meta.url), new URL(`assets/${file}`, out)))
]);
