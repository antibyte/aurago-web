const assert = require('node:assert/strict');
const fs = require('node:fs');
const { test } = require('node:test');

test('each app has one icon position, a category and both previews', () => {
    const html = fs.readFileSync('index.html', 'utf8');
    const apps = JSON.parse(html.match(/const apps = (\[[\s\S]*?\n    \]);/)[1]);
    const ids = apps.map(([id]) => id);
    assert.deepEqual(ids, [...new Set(ids)].sort(), 'icon sheet order');
    assert.ok(html.includes(`<em>${ids.length} Apps.</em>`));
    assert.ok(html.includes(`<em>${ids.length} apps.</em>`));
    for (const [, category] of apps) assert.ok(html.includes(`data-group="${category}"`), category);
    const recent = html.match(/const newest = new Set\(\[(.+?)\]\)/)[1];
    for (const [, id] of recent.matchAll(/'([^']+)'/g)) assert.ok(ids.includes(id), id);
    const previews = ids.flatMap(id => [id + '-de.webp', id + '-en.webp']);
    assert.deepEqual(fs.readdirSync('screens/apps').sort(), previews.sort());
});

test('the dock links real apps to a bilingual desktop tour', () => {
    const html = fs.readFileSync('index.html', 'utf8');
    const apps = JSON.parse(html.match(/const apps = (\[[\s\S]*?\n    \]);/)[1]);
    const picks = [...html.matchAll(/data-pick="([\w-]+)"[^>]*><i [^>]*data-app="([\w-]+)"/g)];
    assert.equal(picks.length, 5);
    for (const [, , id] of picks) assert.ok(apps.some(([app]) => app === id), id);
    const themes = [...html.matchAll(/class="theme-shot"[^>]*data-view="([\w-]+)"/g)];
    const views = [...picks, ...themes].map(([, view]) => view);
    assert.equal(new Set(views).size, 11);
    for (const view of views) {
        for (const lang of ['de', 'en']) assert.ok(fs.existsSync(`screens/${view}-${lang}.webp`), view);
    }
});
