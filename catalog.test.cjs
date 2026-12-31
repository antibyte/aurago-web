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
