// Reset: what the `all: unset` rule must leave alone.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { compileString } from 'sass';

const { css } = compileString("@use 'src/main/config';\n@use 'src/main';", { loadPaths: ['.'], style: 'compressed' });

test('unset skips sprite icons: in Firefox the copy inside <use> has no svg ancestor', () => {
  const [, kept] = css.match(/:where\(\*:not\(([^)]*)\)[^{]*\{all:unset/) ?? [];
  const list = kept?.split(',').map((s) => s.trim()) ?? [];
  for (const selector of ['svg', 'svg *', 'symbol', 'symbol *', 'use']) assert.ok(list.includes(selector), selector);
});
