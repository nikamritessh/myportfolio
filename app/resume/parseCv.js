import { readFileSync } from 'fs';
import { join } from 'path';

function loadCvTex() {
  return readFileSync(join(process.cwd(), 'cv.tex'), 'utf8')
    .replace(/\\%/g, '\u0000PERCENT\u0000')
    .replace(/%[^\n]*/g, '')
    .replace(/\u0000PERCENT\u0000/g, '\\%');
}

function unescapeTex(text) {
  return String(text)
    .replace(/\\&/g, '&')
    .replace(/\\%/g, '%')
    .replace(/\\_/g, '_')
    .replace(/\\#/g, '#')
    .replace(/\\\{/g, '{')
    .replace(/\\\}/g, '}')
    .replace(/\\textbar\{\}/g, '|')
    .replace(/\\textbar/g, '|')
    .replace(/--/g, '–')
    .replace(/~/g, ' ');
}

function takeArgs(src, start, count) {
  const args = [];
  let i = start;
  for (let n = 0; n < count; n += 1) {
    while (i < src.length && /\s/.test(src[i])) i += 1;
    if (src[i] !== '{') return null;
    let depth = 0;
    let j = i;
    for (; j < src.length; j += 1) {
      if (src[j] === '{') depth += 1;
      else if (src[j] === '}') {
        depth -= 1;
        if (depth === 0) {
          args.push(src.slice(i + 1, j));
          i = j + 1;
          break;
        }
      }
    }
    if (depth !== 0) return null;
  }
  return { args, end: i };
}

function eachCommand(raw, command, argCount, fn) {
  let i = 0;
  const needle = `\\${command}`;
  while (i < raw.length) {
    const idx = raw.indexOf(needle, i);
    if (idx === -1) break;
    const after = raw[idx + needle.length];
    if (after && /[A-Za-z]/.test(after)) {
      i = idx + needle.length;
      continue;
    }
    const taken = takeArgs(raw, idx + needle.length, argCount);
    if (!taken) break;
    fn(taken.args, taken.end);
    i = taken.end;
  }
}

function stripLeftoverTex(text, { trim = true } = {}) {
  const cleaned = unescapeTex(text)
    .replace(/\\(?:small|footnotesize|normalsize|LARGE|bfseries|raggedright)/g, '')
    .replace(/\\color\{[^}]+\}/g, '')
    .replace(/\\vspace\{[^}]+\}/g, '')
    .replace(/\\mbox\{([^}]*)\}/g, '$1')
    .replace(/\\\\(?:\[[^\]]*\])?/g, ' ')
    .replace(/\\[a-zA-Z]+\*?(\[[^\]]*\])?/g, '')
    .replace(/[{}]/g, '')
    .replace(/\s*\|\s*$/g, ' ')
    .replace(/\s+/g, ' ');
  return trim ? cleaned.trim() : cleaned;
}

export function parseInline(raw) {
  const text = unescapeTex(raw);
  const parts = [];
  const re =
    /\\href\{([^}]+)\}\{([^}]*)\}|\\textbf\{([^}]*)\}|\\textit\{([^}]*)\}|\\emph\{([^}]*)\}/g;
  let last = 0;
  let match;
  while ((match = re.exec(text))) {
    if (match.index > last) {
      const chunk = stripLeftoverTex(text.slice(last, match.index), { trim: false });
      if (chunk.trim()) parts.push({ type: 'text', text: chunk });
    }
    if (match[1] != null) {
      parts.push({
        type: 'link',
        href: match[1].replace(/\\&/g, '&'),
        text: stripLeftoverTex(match[2]),
      });
    } else if (match[3] != null) {
      parts.push({ type: 'strong', text: stripLeftoverTex(match[3]) });
    } else {
      parts.push({ type: 'em', text: stripLeftoverTex(match[4] || match[5] || '') });
    }
    last = match.index + match[0].length;
  }
  const tail = stripLeftoverTex(text.slice(last), { trim: false });
  if (tail.trim()) parts.push({ type: 'text', text: tail });
  return parts.filter((part) => part.text);
}

function documentBody(tex) {
  const start = tex.indexOf('\\begin{document}');
  const end = tex.indexOf('\\end{document}');
  return tex.slice(start + '\\begin{document}'.length, end);
}

function splitMeta(line) {
  return unescapeTex(line)
    .split('|')
    .map((part) => part.trim())
    .filter((part) => part && part !== '|');
}

function parseContacts(lines) {
  const contacts = [];
  const seen = new Set();

  const push = (contact) => {
    const key = `${contact.kind}:${contact.label}`;
    if (!contact.label || seen.has(key)) return;
    seen.add(key);
    contacts.push(contact);
  };

  lines.forEach((line) => {
    const hrefs = [];
    eachCommand(line, 'href', 2, ([href, label]) => {
      hrefs.push({
        href: href.replace(/\\&/g, '&'),
        label: stripLeftoverTex(label),
      });
    });

    hrefs.forEach(({ href, label }) => {
      const lower = `${href} ${label}`.toLowerCase();
      if (lower.includes('mail') || label.includes('@')) {
        push({ kind: 'email', label, href });
      } else if (lower.includes('linkedin')) {
        push({ kind: 'linkedin', label: label || 'LinkedIn', href });
      } else if (lower.includes('github')) {
        push({ kind: 'github', label: label || 'GitHub', href });
      } else {
        push({ kind: 'web', label: label || 'Website', href });
      }
    });

    splitMeta(line.replace(/\\href\{[^}]+\}\{[^}]*\}/g, '')).forEach((segment) => {
      const clean = stripLeftoverTex(segment);
      if (!clean) return;
      if (/@/.test(clean)) {
        push({ kind: 'email', label: clean, href: `mailto:${clean}` });
      } else if (/\+?\d[\d\s-]{8,}/.test(clean)) {
        push({
          kind: 'phone',
          label: clean,
          href: `tel:${clean.replace(/[^\d+]/g, '')}`,
        });
      } else if (/portfolio|linkedin|github/i.test(clean)) {
        return;
      } else {
        push({ kind: 'location', label: clean });
      }
    });
  });

  const order = ['location', 'phone', 'email', 'web', 'linkedin', 'github'];
  return contacts.sort((a, b) => order.indexOf(a.kind) - order.indexOf(b.kind));
}

function parseHeader(body) {
  const center = body.match(/\\begin\{center\}([\s\S]*?)\\end\{center\}/);
  if (!center) {
    return { name: '', tagline: '', contacts: [] };
  }
  const lines = center[1]
    .split(/\\\\(?:\[[^\]]*\])?/)
    .map((line) => line.trim())
    .filter(Boolean);

  return {
    name: stripLeftoverTex(lines[0] || ''),
    tagline: stripLeftoverTex(lines[1] || ''),
    contacts: parseContacts(lines.slice(2)),
  };
}

function bullets(raw) {
  const items = [];
  eachCommand(raw, 'resumeItem', 1, ([item]) => {
    items.push(parseInline(item));
  });
  return items;
}

function parseSkills(raw) {
  const skills = [];
  eachCommand(raw, 'resumeSkillLine', 2, ([label, value]) => {
    skills.push({
      label: stripLeftoverTex(label),
      items: unescapeTex(value)
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
    });
  });
  return skills;
}

function parseExperience(raw) {
  const roles = [];
  eachCommand(raw, 'resumeSubheading', 4, ([role, dates, org, location], end) => {
    const next = raw.indexOf('\\resumeSubheading', end);
    const chunk = raw.slice(end, next === -1 ? raw.length : next);
    let tech = '';
    eachCommand(chunk, 'resumeTechStack', 1, ([value]) => {
      tech = unescapeTex(value);
    });
    roles.push({
      role: stripLeftoverTex(role),
      dates: stripLeftoverTex(dates),
      org: stripLeftoverTex(org),
      location: stripLeftoverTex(location),
      tech: tech
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
      items: bullets(chunk),
      current: /present/i.test(dates),
    });
  });
  return roles;
}

function parseProjects(raw) {
  const projects = [];
  let i = 0;
  while (i < raw.length) {
    const idx = raw.indexOf('\\begin{resumeProject}', i);
    if (idx === -1) break;
    const taken = takeArgs(raw, idx + '\\begin{resumeProject}'.length, 2);
    if (!taken) break;
    const endEnv = raw.indexOf('\\end{resumeProject}', taken.end);
    if (endEnv === -1) break;
    const [name, tech] = taken.args;
    projects.push({
      name: stripLeftoverTex(name),
      tech: unescapeTex(tech)
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
      items: bullets(raw.slice(taken.end, endEnv)),
    });
    i = endEnv + '\\end{resumeProject}'.length;
  }
  return projects;
}

function parseEducation(raw) {
  const rows = [];
  eachCommand(raw, 'resumeEducationLine', 4, ([degree, year, school, detail]) => {
    rows.push({
      degree: stripLeftoverTex(degree),
      year: stripLeftoverTex(year),
      school: stripLeftoverTex(school),
      detail: stripLeftoverTex(detail),
    });
  });
  return rows;
}

function paragraphText(raw) {
  return stripLeftoverTex(
    raw
      .replace(/\\(?:resumeItemListStart|resumeItemListEnd|resumeSubHeadingListStart|resumeSubHeadingListEnd)/g, '')
      .replace(/\\begin\{itemize\}[\s\S]*?\\end\{itemize\}/g, '')
      .replace(/\\vspace\{[^}]+\}/g, '')
      .replace(/\\small/g, ''),
  );
}

function splitSections(body) {
  const withoutHeader = body.replace(/\\begin\{center\}[\s\S]*?\\end\{center\}/, '');
  const parts = withoutHeader.split(/\\section\{([^}]+)\}/);
  const sections = {};
  for (let i = 1; i < parts.length; i += 2) {
    sections[unescapeTex(parts[i]).trim().toLowerCase()] = parts[i + 1] || '';
  }
  return sections;
}

function findSection(sections, ...keys) {
  const entry = Object.entries(sections).find(([title]) =>
    keys.some((key) => title.includes(key)),
  );
  return entry ? entry[1] : '';
}

export function parseResume() {
  const body = documentBody(loadCvTex());
  const header = parseHeader(body);
  const sections = splitSections(body);

  const summaryRaw = findSection(sections, 'summary');
  const languagesRaw = findSection(sections, 'language');

  return {
    ...header,
    summary: parseInline(summaryRaw) || [{ type: 'text', text: paragraphText(summaryRaw) }],
    skills: parseSkills(findSection(sections, 'skill')),
    experience: parseExperience(findSection(sections, 'experience')),
    projects: parseProjects(findSection(sections, 'project')),
    education: parseEducation(findSection(sections, 'education')),
    certifications: bullets(findSection(sections, 'certification')),
    achievements: bullets(findSection(sections, 'achievement')),
    languages: paragraphText(languagesRaw)
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean),
  };
}
