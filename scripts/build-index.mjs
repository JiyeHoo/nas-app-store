import { lstatSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import { isDeepStrictEqual } from 'node:util';
import { validateTemplate } from './lib/template-schema.mjs';

const appsDir = new URL('../apps/', import.meta.url);
const indexPath = new URL('../index.json', import.meta.url);
const maxBytes = 2 * 1024 * 1024;

function readJson(file) {
  const stat = lstatSync(file);
  if (!stat.isFile() || stat.size > maxBytes) throw new Error('需要 2 MiB 以内的 JSON 文件');
  return JSON.parse(readFileSync(file, 'utf8'));
}

function buildIndex() {
  const apps = readdirSync(appsDir, {withFileTypes:true}).filter(entry => !entry.name.startsWith('.'))
    .sort((a,b) => a.name.localeCompare(b.name, 'en')).map(entry => {
      try {
        if (!entry.isDirectory()) throw new Error('应用应存放在独立目录');
        const file = new URL(encodeURIComponent(entry.name) + '/manifest.json', appsDir);
        const manifest = readJson(file);
        if (manifest?.id !== entry.name) throw new Error('清单 ID 必须和目录名一致');
        validateTemplate(manifest, {remote:true});
        return manifest;
      } catch (error) {
        throw new Error('apps/' + entry.name + '/manifest.json · ' + error.message);
      }
    });

  const fields = {schemaVersion:1, storeName:'NAS App Relay 社区应用商店',
    repo:process.env.GITHUB_REPOSITORY || 'JiyeHoo/nas-app-store', apps};
  let previous;
  try { previous = readJson(indexPath); } catch { /* Regenerate missing or invalid output. */ }
  if (previous && Number.isFinite(Date.parse(previous.generatedAt))) {
    const {generatedAt, ...oldFields} = previous;
    if (isDeepStrictEqual(fields, oldFields)) return apps.length;
  }
  const json = JSON.stringify({generatedAt:new Date().toISOString(), ...fields}, null, 2) + '\n';
  if (Buffer.byteLength(json) > maxBytes) throw new Error('生成的商店索引超出 2 MiB');
  const staging = new URL('../.index-' + randomUUID() + '.tmp', import.meta.url);
  try {
    writeFileSync(staging, json, {flag:'wx'});
    renameSync(staging, indexPath);
  } finally {
    rmSync(staging, {force:true});
  }
  return apps.length;
}

try {
  console.log('已校验 ' + buildIndex() + ' 个应用，index.json 可供控制台读取');
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
