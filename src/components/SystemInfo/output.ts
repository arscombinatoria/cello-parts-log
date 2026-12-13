import {details, summary} from './fields';
import type {Snapshot} from './collect';

export function copyText({capturedAt, fields}: Snapshot) {
  const lines = ['取得日時：' + capturedAt];
  for (const {title, rows} of summary) {
    lines.push('【' + title + '】');
    for (const [id, label] of rows) lines.push(label + '：' + fields[id]);
  }
  return lines.join('\n');
}

export function jsonText({capturedAt, fields}: Snapshot) {
  const data = Object.fromEntries([...summary, ...details].map(({title, rows}) =>
    [title, Object.fromEntries(rows.map(([id, label]) => [label, fields[id]]))]));
  return JSON.stringify({取得日時: capturedAt, ...data}, null, 2);
}

export function download(text: string) {
  const link = document.createElement('a');
  if (!('download' in link)) throw new Error();
  const url = URL.createObjectURL(new Blob([text], {type: 'application/json;charset=utf-8'}));
  try {
    link.href = url;
    link.download = 'system-info.json';
    document.body.append(link);
    link.click();
  } finally {
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 30000);
  }
}
