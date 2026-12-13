import {mkdirSync, readFileSync, writeFileSync} from 'node:fs';

// Keep trailingSlash: false for existing articles while serving both entry URLs.
const html = readFileSync('build/system-info.html');
const target = 'build/system-info/index.html';
mkdirSync('build/system-info', {recursive: true});
try {
  writeFileSync(target, html, {flag: 'wx'});
} catch (error) {
  if (error.code !== 'EEXIST' || !html.equals(readFileSync(target))) throw error;
}
