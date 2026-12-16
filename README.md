# st-style

Attribute-driven CSS utility framework. Authored in SCSS, shipped as compiled CSS.

- **`main`** - layout/typography/spacing/grid/display utilities + reset and Figma shapes with fixed-size corners (`shape`, drawn by st-script `Shape`).
- **`effects`** — hover/animation effects (`scale`, `pulse`, `float`, `ripple`, …).

Markup uses attributes instead of classes:

```html
<section container>
  <div grid="gap-4">
    <article col="12 md-6" p="4 md-8" tx="p">…</article>
  </div>
</section>
<button scale="hover" shadow="hover active">Click</button>
```

> [!warning] 1rem = 10px
> Масштаб по умолчанию - `1rem = 10px`, а не 16px: rem из сторонних сниппетов и библиотек выйдет в 1,6 раза
> мельче. Для сторонних UI kit - `$scale: false` и `$font-size: 16px` (см. ниже).

Брейкпоинты (префикс действует от `min-width` и выше): `xs` 360px, `sm` 576px, `md` 768px, `lp` 1024px,
`lg` 1280px, `dt` 1536px, `xl` 1920px - например `col="12 sm-6 lp-4"`, `m="3 lg-6"`.

## Документация

Документация лежит в пакете и совпадает с установленной версией:

| Файл в `node_modules/@cat-of-summer/st-style/` | Что там |
|---|---|
| `docs/src/main/index.scss.md` | бандл `main`: чек-лист "элемент макета → атрибут", **диагностика "симптом → причина → решение"**, справочник атрибутов, reset, SCSS-хелперы |
| `docs/src/effects/index.scss.md` | бандл `effects`: эффекты наведения и анимации |
| `src/main/_config.scss` | все настройки сборки с комментариями |

Перед тем как писать свой CSS к компоненту, пройти чек-лист: большинство элементов макета
закрываются атрибутом. Если после подключения или обновления что-то съехало - сначала
"Диагностика".

Вместе со сторонним UI kit (Primer, Bootstrap) st-style подключается **до** kit, со шкалой под его rem
(`$scale: false`, `$font-size: 16px`) - раздел "Сторонний UI kit" в `docs/src/main/index.scss.md`. Для страниц
внутри чужого интерфейса (админка CMS, виджет) - `$scope`, раздел "Встраивание в чужую страницу".

## Масштабирование

`font-size` у `html` задаётся в `vw` отдельно на каждом брейкпоинте:
`font / design × 100vw`. На эталонной ширине `design` получается `1rem = font`
(по умолчанию `design` = `min` брейкпоинта, `font` = 10px). Шрифты (`--fs-*`),
отступы (`--space-step` = 0.4rem) и max-width `[container]` заданы в `rem`, поэтому
внутри брейкпоинта вся раскладка масштабируется пропорционально ширине окна и
выглядит одинаково: md на 768px и на 1000px — одна и та же картинка, просто крупнее.
На границе брейкпоинта масштаб скачком переходит к шкале следующего. Ниже первого и
выше последнего брейкпоинта масштабирование продолжается.

| ширина | 1rem | h1 (3.2rem) |
|--------|------|-------------|
| 768px (md) | 10px | 32px |
| 1023px (md) | 13.3px | 42.6px |
| 1024px (lp) | 10px | 32px |

Размеры из макета переводятся делением на `font`: 16px → `1.6rem`, 320px → `32rem`.
Карту `$font-sizes` задают из макета при подключении: значения по умолчанию - заготовка с основным
текстом 12px (раздел "Размеры шрифтов" в `docs/src/main/index.scss.md`).

```scss
@use '@cat-of-summer/st-style/scss/main/config' with (
  $breakpoints: (
    xs: (min: 360px,  design: 375px,  container: 343px),
    md: (min: 768px,  container: 720px),
    lg: (min: 1280px, design: 1440px, font: 12px, container: 1320px),
  ),
  $font-sizes: (h1: 4rem, h2: 3rem, h3: 2.4rem, h4: 2rem, h5: 1.8rem, h6: 1.6rem, p: 1.4rem),
);
@use '@cat-of-summer/st-style/scss/main';
```

Без пересборки токены переопределяются в CSS (`:root { --fs-h1: 4rem }`), шкала — правилом
на `html`, только значениями в `vw` по ступеням: `min()` и `clamp()` поверх шкалы ломают
масштабирование. `[tx="h1"]` ставит размер токена на любой элемент, свой размер —
`tx style="--tx: 1.8rem"` или просто `font-size: 1.8rem`.

> [!warning]
> Шрифт в `vw` почти не реагирует на масштаб браузера (Ctrl +/−): при зуме меняется
> ширина вьюпорта в CSS-пикселях, и `1rem` пересчитывается обратно. Это плата за
> жёсткое масштабирование макета. При `$scale: false` (ниже) этого эффекта нет.

### Без масштабирования (`$scale: false`)

Для приложений и админок, где кнопки и поля не должны расти вместе с окном,
масштабирование выключается флагом:

```scss
@use '@cat-of-summer/st-style/scss/main/config' with ($scale: false);
@use '@cat-of-summer/st-style/scss/main';
```

Тогда `html { font-size }` на каждом брейкпоинте — фиксированный процент от
браузерных 16px: `font / 16px × 100%` (10px → `62.5%`). `1rem` по-прежнему равен
`font`, так что токены, `rem()` и `[container]` считаются так же, но учитываются
зум и размер шрифта, выбранный пользователем в браузере.

С готовым `main.css` то же самое делается без пересборки — правилом в своём CSS:

```css
html { font-size: 62.5% }
```

## Development

```bash
npm install      # installs sass, builds dist/ via the prepare script
npm run build    # compile src/ → dist/*.min.css
npm run watch    # rebuild on change
npm run check:vars  # fail on var(--x) with no --x declared in dist/ (also: npx st-style-check-vars)
```

Source layout:

```
src/
  main/      index.scss + _*.scss partials  # → dist/main.min.css
             _config.scss (build config), _media.scss (SCSS helpers, no CSS)
  effects/   index.scss + _*.scss partials  # → dist/effects.min.css
```

**Conventions** (`build.mjs` relies on these — no script edits needed to extend):

- A **folder** under `src/` whose name does **not** start with `_` is a *bundle*.
  Its `index.scss` is compiled to `dist/<folder>.min.css`. Drop a new
  `src/<name>/index.scss` and it is built automatically.
- A **file or folder** starting with `_` is shared content (a Sass *partial* /
  partials folder), pulled in via `@use` and never compiled on its own.

`dist/` is generated and git-ignored (only minified output is produced). It is
built on `npm install` (`prepare`), on `npm publish` (`prepack`), and in CI to
attach artifacts to releases.

## Configuration

Each bundle has its own config partial in its folder — `src/main/_config.scss`
and `src/effects/_config.scss` — since the two bundles share no settings.

For `main`, `$breakpoints` is the single source of truth: one map drives all
responsive utilities, the `html` font-size scale and the `[container]` ladder.
Each breakpoint has a `min` (the `min-width` threshold) and optional `design`
(mockup width, default = `min`), `font` (1rem at that width, default
`$font-size` = 10px), `container` (the `[container]` max-width in px at the
design width, emitted in rem; omit it to keep the container fluid there) and
`gutter` (the `[container]` horizontal padding in px at the design width; a step
without it keeps the previous one). Other
`main` knobs are scales (`$space-max`/`$gap-max`/`$lc-max`), `$space-step`,
the typography tokens `$font-sizes`/`$font-weights`, `$section-pads` (section rhythm per
breakpoint → `--section-pad-sm`/`--section-pad`/`--section-pad-lg`, applied by the `section` attribute;
deep-merged into the defaults, so pass only what changes), `$scale` (`true` — vw scale,
`false` — fixed rem, see «Без масштабирования»), `$user-select` (`auto` by
default; `none` forbids text selection on `body`, inputs and contenteditable stay
selectable), `$line-height` and `$hyphens` for `body` (`1` and `auto` by default;
apps usually set `1.5` and `manual`), `$scroll-behavior` for `html` (`smooth` by
default; **conflicts with GSAP ScrollTrigger, set `auto` on projects that use it**),
`$reduced-motion` (`false` by default;
`true` cuts every animation and transition to 1ms under
`prefers-reduced-motion: reduce`) and `$scope` (`null` by default; a selector such as
`'.st-ui'` keeps the reset, attributes and tokens inside that root and leaves `html`
alone, requires `$scale: false`). For `effects`, `$durations` is the duration map and
`$scope` the same root as in `main`.

Project SCSS gets the same breakpoints from `scss/main/media` (`up`, `down`,
`between`, `rem`; plus `cols`, `fr` and `trim-pad`). Configure once in a project partial and `@use` it everywhere:

```scss
// _st.scss
@forward '@cat-of-summer/st-style/scss/main/config' with ($breakpoints: ( … ));
@forward '@cat-of-summer/st-style/scss/main/media';

// any file
@use 'st';
.card { @include st.up(lp) { padding: st.rem(40px, lp); } }
```

Every variable has `!default`, so a consumer overrides it **before** loading the
relevant bundle:

```scss
@use '@cat-of-summer/st-style/scss/main/config' with (
  $breakpoints: (
    xs: (min: 360px,  container: 340px),
    sm: (min: 576px,  container: 540px),
    md: (min: 768px,  container: 720px),
    lg: (min: 1440px, container: 1320px),
  ),
  $space-max: 40
);
@use '@cat-of-summer/st-style/scss/main';

@use '@cat-of-summer/st-style/scss/effects/config' with (
  $durations: (fast: 0.2s, slow: 1s)
);
@use '@cat-of-summer/st-style/scss/effects';
```

Runtime theming (colours, step sizes, durations) is done with CSS custom
properties - override `--space-step`, `--fs-h1`, `--section-pad`, `--td-fast`, … in your own CSS.
Utility and effect knobs (`--color`, `--glow-color`, `--underline-offset`, …) are
never declared on the element: defaults are `var()` fallbacks, so a value set on
`:root` or on a parent (`.card:hover { --glow-color: … }`) reaches it by plain
inheritance.

## Фокус

Reset снимает со всех элементов стили браузера (`all: unset`), но кольцо фокуса
возвращает для фокуса с клавиатуры, при клике мышью рамки нет. Пока токены не заданы,
рамка браузерная; рамка проекта задаётся токенами, без своего правила `:focus-visible`:

```css
:root { --focus-ring: 2px solid #6366f1; --focus-offset: 2px; }
```

Токены наследуются: `.dark { --focus-ring: 2px solid #fff }` перекрашивает рамку в секции.
Специфичность правила нулевая, поэтому особая рамка отдельного элемента - обычным
`.btn:focus-visible { outline: … }`.

Убирать кольцо целиком нельзя: с клавиатуры станет не видно, где фокус (WCAG 2.4.7).

## Тёмная тема

Цветов и тем во фреймворке нет, это задача проекта. Каркас переключения: системная
тема по умолчанию, явный выбор пользователя в `data-theme` на `<html>`, который
хранится в куке.

```css
:root {
  color-scheme: light dark;
  --bg: #fff;
  --fg: #16181d;
}
/* Системная тёмная, если пользователь не выбрал светлую явно */
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) { --bg: #16181d; --fg: #e7eaf0; }
}
/* Явный выбор */
:root[data-theme="light"] { color-scheme: light; }
:root[data-theme="dark"]  { color-scheme: dark; --bg: #16181d; --fg: #e7eaf0; }

body { background: var(--bg); color: var(--fg); }
```

Переключатель (`theme` = `light` / `dark` / `auto`):

```js
function setTheme(theme) {
  const root = document.documentElement;
  if (theme === 'auto') root.removeAttribute('data-theme');
  else root.dataset.theme = theme;
  document.cookie = `theme=${theme}; path=/; max-age=31536000; SameSite=Lax`;
}
```

Чтобы страница не мигала светлой темой при загрузке, `data-theme` должен стоять до
первой отрисовки. Лучше всего — проставить его на сервере из куки при рендере
`<html>`. Если сервера нет — инлайн-скрипт в `<head>` до подключения CSS:

```html
<script>
  const t = document.cookie.match(/(?:^|; )theme=(light|dark)/);
  if (t) document.documentElement.dataset.theme = t[1];
</script>
```

Кука, а не `localStorage`, — как раз для того, чтобы тему видел сервер.

## Releasing

Releases are triggered by **pushing a `v*` tag** (not by ordinary pushes):

```bash
git tag v1.2.3
git push origin v1.2.3
```

`.github/workflows/ci-cd.yml` (reusable workflow from `cat-of-summer/git_toolkit`)
runs on every push. On a `v*` tag it additionally builds `dist/`, creates a GitHub
Release with `main.min.css` and `effects.min.css` attached and, with
`PUBLISH_METHOD=npm`, publishes the package to **npm** (registry.npmjs.org). The
published version is derived from the tag (`v1.2.3` → `1.2.3`), so the tag is the
source of truth.

## A. Use via npm

Пакет опубликован в публичном реестре npm — токен и `.npmrc` не нужны.

### 1. Установить

```bash
npm install @cat-of-summer/st-style
```

### 2. Использовать

Скомпилированный CSS:

```js
import '@cat-of-summer/st-style/main.css';
import '@cat-of-summer/st-style/effects.css';
```

Или SCSS-источник с переопределением конфига (см. **Configuration** выше):

```scss
@use '@cat-of-summer/st-style/scss/main/config' with (
  $breakpoints: ( … )
);
@use '@cat-of-summer/st-style/scss/main';
```

## B. Скачать артефакты релиза

К каждому GitHub Release прикреплены скомпилированные файлы:

```bash
gh release download v1.2.3 -R cat-of-summer/ST-style---framework
```
