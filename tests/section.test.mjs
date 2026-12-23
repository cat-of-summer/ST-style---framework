// Section rhythm: --section-pad* tokens from $section-pads and the [section] attribute.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { compileString } from 'sass';

const build = (config = '') => compileString(
  `@use 'src/main/config'${config ? ` with (${config})` : ''};\n@use 'src/main';`,
  { loadPaths: ['.'], style: 'compressed' },
).css;

// :root declarations of the tokens, keyed by media query ('' = no media).
function tokens(css, root = ':root') {
  const out = {};
  const esc = root.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`(?:@media\\(([^)]*)\\)\\{)?${esc}\\{([^}]*--section-pad[^}]*)\\}`, 'g');
  for (const [, media = '', body] of css.matchAll(re)) {
    for (const decl of body.split(';')) {
      const [name, value] = decl.split(/:(.*)/s).map((s) => s?.trim());
      if (name?.startsWith('--section-pad')) (out[media] ??= {})[name] = value;
    }
  }
  return out;
}

test('defaults: three tokens on :root, re-set at md and lp in --space-step units', () => {
  const t = tokens(build());
  assert.deepEqual(t[''], {
    '--section-pad-sm': 'calc(8 * var(--space-step))',
    '--section-pad': 'calc(12 * var(--space-step))',
    '--section-pad-lg': 'calc(16 * var(--space-step))',
  });
  assert.equal(t['min-width: 768px']['--section-pad'], 'calc(16 * var(--space-step))');
  assert.equal(t['min-width: 1024px']['--section-pad-lg'], 'calc(30 * var(--space-step))');
  assert.deepEqual(Object.keys(t).sort(), ['', 'min-width: 1024px', 'min-width: 768px']);
});

test('project map is deep-merged: a length is kept, null drops a step, new steps are added', () => {
  const t = tokens(build('$section-pads: (md: (base: 4rem, lg: 24), lg: (md: null))'));
  assert.equal(t['']['--section-pad'], '4rem');
  assert.equal(t['']['--section-pad-sm'], 'calc(8 * var(--space-step))');
  assert.equal(t['min-width: 768px']['--section-pad'], 'calc(16 * var(--space-step))');
  assert.equal(t['min-width: 768px']['--section-pad-lg'], undefined);
  assert.deepEqual(t['min-width: 1280px'], { '--section-pad': 'calc(24 * var(--space-step))' });
});

test('custom $breakpoints without md / lp: default steps are skipped, null for them is allowed', () => {
  const bp = '$breakpoints: (sm: (min: 480px), xl: (min: 1200px))';
  assert.deepEqual(Object.keys(tokens(build(bp))), ['']);
  const t = tokens(build(`${bp}, $section-pads: (sm: (md: null, lp: null), md: (md: null, lp: null, xl: 20))`));
  assert.deepEqual(Object.keys(t).sort(), ['', 'min-width: 1200px']);
  assert.deepEqual(t['min-width: 1200px'], { '--section-pad': 'calc(20 * var(--space-step))' });
  assert.throws(() => build(`${bp}, $section-pads: (md: (md: 20))`), /unknown breakpoint `md`/);
});

test('[section]: padding-block from the tokens, sizes, sides and breakpoint prefixes', () => {
  const css = build();
  assert.match(css, /\*\[section\]\{--section-size: ?var\(--section-pad\);--section-start: ?var\(--section-size\);--section-end: ?var\(--section-size\);padding-block:var\(--section-start\) var\(--section-end\)\}/);
  assert.match(css, /\*\[section~=sm\]\{--section-size: ?var\(--section-pad-sm\)\}/);
  assert.match(css, /\*\[section~=start-none\]\{--section-start: ?0px\}/);
  assert.match(css, /@media\(min-width: 1024px\)\{[^@]*\*\[section~=lp-lg\]\{--section-size: ?var\(--section-pad-lg\)\}/);
});

test('$scope: tokens and rules stay inside the scope root', () => {
  const css = build("$scale: false, $font-size: 16px, $scope: '.st-ui'");
  assert.equal(tokens(css, ':where(.st-ui)')['']['--section-pad'], 'calc(12 * var(--space-step))');
  assert.doesNotMatch(css, /:root\{[^}]*--section-pad/);
  assert.match(css, /:where\(\.st-ui\) \*\[section\]\{/);
});

test('config mistakes stop the build', () => {
  assert.throws(() => build('$section-pads: (md: (tablet: 10))'), /unknown breakpoint `tablet`/);
  assert.throws(() => build('$section-pads: (md: (tablet: null))'), /unknown breakpoint `tablet`/);
  assert.throws(() => build('$section-pads: (xl: (base: 10))'), /unknown size `xl`/);
  assert.throws(() => build('$section-pads: (md: (base: none))'), /a number or a length/);
  assert.throws(() => build('$section-pads: (md: (base: null))'), /needs a `base` value/);
});
