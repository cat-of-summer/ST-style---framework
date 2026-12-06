<!-- DOCGEN:START -->
# index.scss
<!-- DOCGEN:END -->

# Бандл `main`

Исходник: `src/main/index.scss` → собирается в `dist/main.min.css`. Authored в SCSS (partials в `src/main/`, конфиг в `src/main/_config.scss`); сборка — `npm run build`. Этот документ описывает **скомпилированный** CSS и разметку.

> [!warning] 1rem = 10px, а не 16px
> По умолчанию `1rem` равен **10px** (`html { font-size: 62.5% }` или шкала в `vw`), поэтому rem из сторонних
> сниппетов, библиотек и UI kit выйдет в 1,6 раза мельче: `1.6rem` здесь 16px, а не 25,6px. Размер из
> макета делится на `font` (16px → `1.6rem`). Чужому коду с `1rem = 16px` нужны `$scale: false` и
> `$font-size: 16px` ("Сторонний UI kit"); страницам внутри чужого интерфейса - `$scope`.

**Брейкпоинты** (префикс подключается с `min-width`, без префикса - с 0px): `xs` 360px, `sm` 576px, `md` 768px,
`lp` 1024px, `lg` 1280px, `dt` 1536px, `xl` 1920px. Работают во всех адаптивных атрибутах:

```html
<div col="12 sm-6 lp-4" m="3 lg-6" ds="none md-block" lc="3 dt-0">
```

Значение действует вверх, пока его не перекроет следующий префикс: `col="12 lp-4"` - 12 колонок до 1023px и
по 4 колонки (3 в ряд) на всех ширинах от 1024px, включая `dt` и `xl`. Подробнее - "Брейкпоинты".

## Что это

`main` — основной бандл CSS-фреймворка ST_style. Реализует систему утилитарных HTML-атрибутов, CSS-сброс, типографику, систему отступов, grid-сетку, управление видимостью и базовые компоненты (`icon`, `mask`, `shape`, `editor`).

**Ключевой принцип**: стили управляются через HTML-атрибуты (`mt="6"`, `col="12 lg-3"`, `ds="none lg-block"`), а не классы. Под капотом — CSS Custom Properties: атрибут устанавливает переменную, а правило-«применятель» читает эту переменную.

**Подход к адаптивности**: mobile-first. Базовые значения — без медиа-запроса (для `xs`, ≥0px). Для каждого брейкпоинта добавляется `min-width` медиа-запрос, который переопределяет CSS Custom Property.

---

## Чек-лист: элемент макета → атрибут

Проходить при сборке **каждого** компонента, до того как писать свой CSS. Если элемент попадает
в строку таблицы и значение лежит на шкале, берётся атрибут, а не своё правило с медиазапросом.
Граница описана ниже, в "Атрибуты или SCSS".

| Элемент макета | Атрибут | Пример |
|----------------|---------|--------|
| Кнопка-иконка: крестик, бургер, стрелка, соцсеть, «наверх» | `icon` — зона клика шире иконки | `<button icon aria-label="Закрыть">…</button>` |
| Одноцветная иконка, цвет из CSS | `mask` + `--mask`, `--color` | `<i icon="square" mask style="--mask: url(x.svg)">` |
| Показать/скрыть на ступени | `ds` | `ds="none lp-flex"` |
| Flex/grid-ряд с промежутками | `ds="flex gap-N"`, `grid="gap-N"` | `ds="flex gap-4"` |
| Колонки | `grid` + `col` | `col="12 md-6 lp-4"` |
| Вертикальные отступы | `m`, `mt`, `mb`, `p`, `pt`, `pb` | `mt="6 lp-12"` |
| Обёртка секции, поля по бокам | `container` + `gutter` в `$breakpoints` | `<div container>` |
| Абсолютное/фиксированное позиционирование, центр | `ps` | `ps="absolute center"` |
| Обрезка, прокрутка по оси | `ov` | `ov="hidden"`, `ov="scroll y"` |
| Текст в N строк с многоточием | `lc` | `lc="2 lp-3"` |
| Размер и вес текста из токенов | `tx`, `fw` | `tx="h3" fw="semibold"` |
| Кастомный чекбокс/радио | `label` + `checkbox`/`radio` | см. «Формы» |
| HTML из CMS | `.editor` | `<div class="editor">` |
| Размер по контенту / во весь родитель | `fluid` / `cover` | `fluid`, `cover` |
| Картинка заполняет бокс заданной высоты (фото карточки, фон блока) | `cover` на `img`: без него `img` держит свои пропорции | `<img cover src="…">` |
| Картинка с `<source>` или зум внутри неподвижной рамки | `picture`; в остальных случаях хватает голого `img` ("CSS Reset → `img` и `picture`") | `<picture><source …><img …></picture>` |
| Плашка, тег или кнопка капсом: буквы ровно по центру, как в Figma | `trim`; высоту макета держит `@include st.trim-pad()`. Плашка - `inline-block`; в кнопке `flex`/`inline-flex` `trim` ставится на `span` с подписью | `<span class="tag" trim>`, `<button class="btn"><span trim>…</span></button>` |
| Приглушённая стеклянная плашка (`backdrop-filter`) | `dim` вместо `opacity` | `<div class="glass" dim>` |
| Фигура из Figma: срезанные или скошенные углы, произвольный многоугольник | `shape` (форму строит st-script `Shape`), цвета - `--shape-bg`, `--shape-line` | `<div shape="594 237 | M10 1L1 10…Z">` |
| Заголовок, строки которого в макете выровнены по длине | `balance` | `<h2 balance>` |
| Медиазапрос в своём SCSS | `st.up()`, `st.down()` | см. «SCSS-хелперы» |
| Своя сетка в SCSS | `st.cols(N)`, `st.fr()` — не голый `1fr` | `@include st.cols(4)` |

> [!warning] Проверить отдельно
> - **Зона клика не видна** ни на скриншоте, ни в попиксельном сравнении. Мелкие кнопки
>   (меньше 24px) без `icon` — ошибка, даже если вёрстка совпала с макетом. Проверять и то, что
>   спрятано в закрытых модалках и меню.
> - У `[icon]` `box-sizing: content-box`: явный `width` с `padding` увеличивает кнопку.
> - Reset снимает с `button`, `input`, `textarea` **всё**. Для фокуса с клавиатуры возвращена
>   браузерная рамка; рамка в цветах проекта задаётся токенами `--focus-ring`, `--focus-offset`
>   ("CSS Reset → Фокус"). Что ещё снято - "CSS Reset → Что снимает reset и как вернуть".
> - Что-то съехало после подключения или обновления - сначала "Диагностика" ниже.

### Атрибуты или SCSS

| Где | Что задавать |
|-----|--------------|
| Атрибут в шаблоне | раскладку и отступы, значение которых лежит на шкале: колонки, показ по ступеням, отступы между блоками, кратные `--space-step` |
| SCSS блока | значения из макета вне шага шкалы, состояния (`:hover`, модификаторы) и всё, что повторяется в каждом экземпляре компонента |

Отступ 18px при шаге 4px пишется в SCSS блока как `st.rem(18px)`: подгонять его под ближайший шаг
не нужно. Одно свойство задаётся в одном месте, либо атрибутом, либо в SCSS.

---

## Диагностика: симптом → причина → решение

Сюда стоит заглянуть до того, как писать правило-заплатку: большинство расхождений с макетом
после подключения или обновления фреймворка - известные следствия reset.

| Симптом | Причина | Решение |
|---------|---------|---------|
| Картинка схлопнулась до нуля или не заполняет бокс по высоте | `img { height: auto }`: высоту родителя reset не берёт | `cover` на `img` или `height: 100%` в своём CSS. Картинке под `object-fit` высоту задаёт она сама, а не контейнер |
| `picture` с `aspect-ratio` или своей высотой: под картинкой пустая полоса | размер задан только `picture`, у `img` остаётся `height: auto` | `cover` на `img` |
| `<img width="24" height="24">` растянулся на всего родителя | `width: 100%` из reset сильнее атрибутов: они держат пропорции до загрузки, а размер не задают | размер в CSS: `width: 2.4rem` |
| Родитель выше мелкой картинки | голый `img` строчный: картинка ниже строки, и родитель берёт высоту строки | `display: block` на `img` или обёртка `picture` |
| Мобильная вёрстка перестала расти на широких телефонах и планшетах | `min()` или `clamp()` на `html { font-size }` поверх шкалы | убрать ограничение; другая вёрстка на планшете - отдельный брейкпоинт со своим `design` ("Масштабирование") |
| Текст 12px вместо размера макета | `$font-sizes` не настроены: `--fs-p` по умолчанию `1.2rem` | задать `$font-sizes` из макета ("Размеры шрифтов") |
| Иконка в `absolute`-боксе у края (`left: 99%`) сжалась до 1px | у `svg` без атрибута `width` - `max-width: 100%`, а ширина бокса без `width` считается по содержимому и у края почти нулевая | атрибут `width` на `svg`, ширина боксу (`width: max-content` или явная) либо `max-width: none` на `svg` |
| Иконка в колонке `min-content` (иконка баннера, тоста) схлопнулась до 0x0 | до 1.4: `svg { max-width: 100% }` у всех `svg`, а процентный `max-width` обнуляет минимальную ширину заменяемого элемента | с 1.4 у `svg` с атрибутом `width` ограничения нет. Иконке без атрибута - `width` на `svg` или `max-width: none` |
| Логотип `<svg width="…">` вылез из узкой колонки после обновления на 1.4 | `max-width: 100%` теперь только у `svg` без атрибута `width` | `max-width: 100%` на этом `svg` в своём CSS или убрать атрибут `width`, оставив `viewBox` |
| `textarea` с `rows` перестал расти по тексту после обновления на 1.4 | `field-sizing: content` теперь только у `textarea` без `rows`: он отменяет высоту из `rows` | нужен рост по тексту - убрать `rows`; нужна высота `rows` - ничего не делать |
| `textarea rows="8"` в одну строку | до 1.4: `field-sizing: content` у всех `textarea` | с 1.4 исправлено; на старой версии - `field-sizing: fixed` на поле |
| UI kit (Primer, Bootstrap) после подключения мельче в 1.6 раза | `html { font-size: 62.5% }`: по умолчанию `1rem = 10px`, а kit рассчитан на `1rem = 16px` | `$scale: false` и `$font-size: 16px` ("Сторонний UI kit") |
| Атрибут `fs="…"` ничего не меняет | такого атрибута нет | размер шрифта - `tx`, вес - `fw`, обрезка строк - `lc` |
| Сайдбар с `position: sticky` не прилипает | `overflow-x: hidden` на предке: элемент становится scroll-контейнером, и sticky считается от него, а не от окна | reset ставит на `html` и `body` `overflow-x: clip`. На своих обёртках - `overflow-x: clip` вместо `hidden`; цепочку предков проверяет `getComputedStyle(el).overflowX` |
| Сетка на широком экране не такая, как на узком (лишняя колонка на `dt`/`xl`) | где-то в `col` стоит значение с префиксом `dt-` или `xl-`: `col="12 lp-4 dt-3"` - это 4 колонки, а не 3 | искать `dt-`/`xl-` в разметке: `grep -rn 'col="[^"]*(dt|xl)-' .`. Сам фреймворк сетку на `dt` не меняет |
| Непонятно, какое правило дало элементу размер | - | "Почему у элемента такой размер" ниже |
| Браузерная рамка фокуса не в цветах проекта | reset возвращает UA-рамку для `:focus-visible` | `:root { --focus-ring: 2px solid …; --focus-offset: 2px }` ("CSS Reset → Фокус") |
| Капс в плашке или кнопке сидит выше центра | над прописными остаётся место под выносные элементы шрифта | атрибут `trim`, высоту макета - `@include st.trim-pad()` ("Атрибут `trim`") |
| `trim` ничего не меняет | плашка `flex`/`inline-flex` (`[icon]`, `ds="flex"`) или на ней `lc` | плашке `display: inline-block`; во flex-элементе `trim` ставится на `span` с текстом |
| Тексты сдвинулись на 2–8px после обновления на 1.2 | строчные элементы стоят на `baseline`, а не на `middle` | ожидаемо: так ближе к макету, править не нужно |
| GSAP ScrollTrigger: съезжают пины и точки `start`/`end`, особенно после перезагрузки или ресайза | `scroll-behavior: smooth` на `html` превращает сброс прокрутки при замерах в анимацию | `$scroll-behavior: auto` ("CSS Reset") |
| Пропали отступы, маркеры, подчёркивания | `all: unset` | "CSS Reset → Что снимает reset и как вернуть" |

### Почему у элемента такой размер

Отдельного инструмента нет: какое правило победило, браузер показывает сам.

1. DevTools -> элемент -> вкладка **Computed** -> свойство (`height`, `max-width`, `field-sizing`) -> раскрыть:
   видно правило-победитель с файлом и строкой и перебитые правила под ним.
2. Правила reset узнаются по селектору `:where(…)`: их специфичность 0, любой класс kit или проекта их
   перебивает. Если победил `:where(…)` - у элемента нет своего правила на это свойство.
3. Размер из `width`/`height` не объясняет картину - смотреть `max-width`, `min-width`, `field-sizing`, `display`
   и размер родителя: у сетки по содержимому (`min-content`, `auto`) и у `absolute` без ширины размер считается
   от содержимого.

Агенту со стендом layout - `matched_rules` (все правила элемента с источником) и `computed_styles` по селектору.

---

## Справочник атрибутов

Все атрибутные утилиты бандла. Колонка «Когда ставить» — повод взять атрибут, а не писать своё правило.

| Атрибут | Что делает | Когда ставить | Пример |
|---------|------------|---------------|--------|
| `container` | max-width и боковые поля по `$breakpoints` | обёртка содержимого каждой секции | `<div container>` |
| `grid` | CSS Grid на N колонок `minmax(0, 1fr)` + `gap-*` | ряд карточек, колонки контента | `grid="gap-4"`, `grid="10"` |
| `col` | span и старт ячейки, по брейкпоинтам | каждый прямой потомок `grid` | `col="12 md-6 lp-4"` |
| `ds` | display по брейкпоинтам + `gap-*` для flex/grid | показать/скрыть на ступени, flex-ряд | `ds="none lp-flex gap-4"` |
| `m`, `mt`, `mb` | вертикальный margin по шкале `--space-step` | отступы между блоками | `mt="6 lp-12"` |
| `p`, `pt`, `pb` | вертикальный padding по шкале | внутренние отступы секций и карточек | `p="8 lp-16"` |
| `tx` | размер шрифта из токена `--fs-*` | текст, размер которого есть в токенах | `tx="h3"` |
| `fw` | вес шрифта из токена `--fw-*` | вес отличается от унаследованного | `fw="semibold"` |
| `lc` | обрезка в N строк с многоточием | превью текста, заголовки карточек | `lc="2 lp-3"` |
| `balance` | `text-wrap: balance` | заголовок, в макете выровненный по строкам | `<h2 balance>` |
| `ps` | position, центрирование | абсолют/фикс, бейджи, оверлеи | `ps="absolute center"` |
| `ov` | overflow по осям | обрезка, горизонтальная прокрутка | `ov="scroll x"` |
| `icon` | flex-центровка + невидимая зона клика `--icon-area` | **любая** кнопка-иконка: крестик, бургер, стрелка, соцсеть | `<button icon aria-label="Меню">` |
| `mask` | одноцветная иконка через `mask` | иконка, цвет которой задаётся из CSS | `mask style="--mask: url(x.svg)"` |
| `fluid` | `fit-content` по обеим осям | размер по содержимому | `fluid` |
| `cover` | `100%` по обеим осям | растянуть на весь родитель; у `img` и `picture` - заполнить бокс с обрезкой | `cover` |
| `trim` | `text-box: trim-both cap alphabetic`; `trim="ex"` - по высоте строчных | плашка, тег (`inline-block`), подпись `span` внутри flex-кнопки: поля считаются от букв | `<span trim>` |
| `dim` | `opacity` у прямых потомков, а не у самого элемента | приглушить плашку с `backdrop-filter`, не гася размытие | `<div dim style="--dim: .4">` |
| `shape` | фон и обводка фигуры из Figma (svg от st-script `Shape`): углы сохраняют размер, прямые участки тянутся; цвета наследуются от родителя | плашка или карточка со срезанными углами, скошенный блок | `<div shape="…">` |
| `checkbox`, `radio` | стилизуемый чекбокс/радио | `span` внутри `label` с нативным `input` | см. «Формы» |
| `hidden="visually"` | скрыть с экрана, оставить скринридеру; при фокусе внутри элемент виден | подпись кнопки-иконки, live-регион, ссылка «К содержимому» | `<span hidden="visually">Закрыть</span>` |
| `hidden="off"` | `hidden` без скрытия: элемент виден | атрибут ставит скрипт или шаблон, а скрывать не нужно | `<div hidden="off">` |

---

## Подключение

Пакет опубликован в публичном npm, токен не нужен:

```bash
npm install @cat-of-summer/st-style
```

```js
import '@cat-of-summer/st-style/main.css';      // → dist/main.min.css
import '@cat-of-summer/st-style/effects.css';   // → dist/effects.min.css
```

CDN (jsDelivr), версию подставить нужную:

```
https://cdn.jsdelivr.net/npm/@cat-of-summer/st-style@<версия>/dist/main.min.css
```

Кастомизация при сборке — `@use '.../scss/main/config' with (...)`, миксины брейкпоинтов для
своих SCSS — см. «SCSS-хелперы: брейкпоинты и сетки».

### Проверка CSS-переменных

Ссылка на необъявленную переменную (`var(--bgColor-attention-emphasis)` при опечатке или
переименовании токена) проходит молча: свойство становится невалидным и сбрасывается. Пакет
ставит CLI `st-style-check-vars`, который находит такие ссылки в собранном CSS:

```bash
npx st-style-check-vars --strict dist/ node_modules/@cat-of-summer/st-style/dist/
# dist/assets/app.css:1:5821  --bgColor-attention-emphasis is not defined
```

- Проверяются `var(--x)` **без** fallback. `var(--x, …)` не помечается.
- Вложенный в fallback `var(--y, var(--x))` помечается, только если не объявлена и `--y`: иначе цепочка
  разрешается раньше. Так цепочки токенов kit (`var(--fgColor-default, var(--color-fg-default))` в Primer,
  старое имя - запасным) не шумят. Если не объявлено всё звено, сообщение называет обе переменные:
  `--x is not defined (fallback of --y, not defined either)`. Скобки разбираются с учётом вложенности
  (`var(--y, calc(var(--x) * 2))`).
- Объявления (`--x: …`, `@property --x`) собираются со **всех** переданных файлов и каталогов
  разом, поэтому CSS фреймворка передаётся вместе с проектным.
- `--strict` — код выхода 1 при находках (CI, `postbuild`, шаг после purge). Без него — только
  предупреждения.
- `--ignore <префикс>` (повторяемый) — пропустить переменные, которые задаются из JS или
  inline-стилем: `--ignore --js-`.

Из Node — та же проверка функцией:
`import { findUndefinedVars } from '@cat-of-summer/st-style/check-vars'`, на входе
`[{ file, css }]`. Сборка самого фреймворка (`npm run build`) прогоняет её по своему `dist/`.

---

## Сторонний UI kit (Primer, Bootstrap)

Сетка, отступы и типографика - атрибутами st-style, компоненты - классами kit.

### Порядок подключения

st-style **до** kit: `main.min.css`, `effects.min.css`, затем CSS kit, затем свой CSS.

- Reset написан на `:where()`, его специфичность 0. Правило kit с тегом или классом (`h1`, `p`, `label`,
  `.Button`) побеждает его при любом порядке: базовые отступы и веса заголовков приходят из kit.
- Порядок решает, когда у правила kit тоже нулевая специфичность (`*`, `::before`, `:where(…)`): подключённый
  позже st-style стёр бы его `all: unset`.
- Атрибут st-style (`[p]`, `[mt]` - 0,1,0) и класс kit (0,1,0) на **одном** элементе спорят за одно свойство -
  побеждает подключённый позже, то есть kit. Атрибут ставить на обёртку компонента или переопределять своим правилом.

Если порядок не гарантирован (CSS-in-JS вставляет стили kit в `<head>` во время работы), st-style кладётся в
каскадный слой: всё неслоёное (kit, проект) побеждает его независимо от порядка.

```css
@import url('@cat-of-summer/st-style/main.css') layer(st-style);
```

```scss
@use 'sass:meta';
@use '@cat-of-summer/st-style/scss/main/config' with ($scale: false, $font-size: 16px);
@layer st-style {
  @include meta.load-css('@cat-of-summer/st-style/scss/main');
}
```

В слое `!important` работает наоборот: `!important` слоя побеждает неслоёный `!important`, поэтому `tx`, `fw`,
`lc` и `[hidden]` перебивают `!important`-утилиты kit на том же элементе. Если kit сам разложен по слоям,
слой st-style объявляется первым: `@layer st-style, <слои kit>;`, иначе неслоёный st-style перебьёт весь kit.

### Настройки под rem kit

Kit считает `1rem = 16px`, а st-style по умолчанию ставит `html { font-size: 62.5% }` (`1rem = 10px`) с шкалой в
`vw` - весь kit мельчает. Шкала st-style подгоняется под kit:

```scss
@use '@cat-of-summer/st-style/scss/main/config' with (
  $scale: false,         // html без vw: зум и размер шрифта браузера работают
  $font-size: 16px,      // html { font-size: 100% } - 1rem kit не меняется
  $space-step: 0.25rem,  // шаг 4px: mt="4" = 16px
  $line-height: 1.5,
  $hyphens: manual,
  // Primer: title large / medium / small, body medium / small
  $font-sizes: (h1: 2rem, h2: 1.25rem, h3: 1rem, h4: 1rem, h5: 0.875rem, h6: 0.75rem, p: 0.875rem),
);
@use '@cat-of-summer/st-style/scss/main';
```

- Primer: размеры - из токенов `--text-title-size-large` (2rem), `-medium` (1.25rem), `-small` (1rem),
  `--text-body-size-medium` (0.875rem), `-small` (0.75rem); line-height тела 1.5; сетка 4px.
- Bootstrap 5.3: `$font-sizes: (h1: 2.5rem, h2: 2rem, h3: 1.75rem, h4: 1.5rem, h5: 1.25rem, h6: 1rem, p: 1rem)`
  (`$h1-font-size` … `$h6-font-size`), `$line-height: 1.5`; `$spacers` кратны `0.25rem`, тот же `$space-step`.
- В `$font-sizes` нужны все ключи `h1`-`h6` и `p`: reset ссылается на них. Свои ключи добавляются к ним
  (`display: 2.5rem` -> `tx="display"`).
- С готовым `main.css`, без пересборки: `html { font-size: 100% }` и токены на `:root`
  (`--fs-p: .875rem; --space-step: .25rem`).

### Что ещё бывает нужно вернуть

| Что | Почему | Что делать |
|-----|--------|------------|
| Иконка kit 0x0 в баннере, тосте | `max-width: 100%` у `svg` без атрибута `width` | Octicons, Bootstrap Icons ставят `width` - ничего; иконке без атрибута - `max-width: none` |
| Поле `textarea` в одну строку | у поля нет `rows`, `field-sizing: content` | `rows` на поле |
| Список kit без маркеров | `li { list-style: none }` | `list-style: revert` на нужном списке |
| Ссылки без подчёркивания | `all: unset`, а kit подчёркивание не ставит | `text-decoration: underline` в своём CSS |

---

## Встраивание в чужую страницу (`$scope`)

Страница модуля в админке CMS, виджет на чужом сайте: глобальный reset переделал бы интерфейс хоста. С `$scope`
всё st-style действует только внутри корня:

```scss
@use '@cat-of-summer/st-style/scss/main/config' with (
  $scope: '.st-ui',
  $scale: false,
  $font-size: 16px,      // корневой размер шрифта хоста
  $space-step: 0.25rem,
  $font-sizes: (h1: 2rem, h2: 1.5rem, h3: 1.25rem, h4: 1rem, h5: 0.875rem, h6: 0.75rem, p: 0.875rem),
);
@use '@cat-of-summer/st-style/scss/main';

@use '@cat-of-summer/st-style/scss/effects/config' with ($scope: '.st-ui');
@use '@cat-of-summer/st-style/scss/effects';
```

```html
<div class="st-ui">
  <div grid="gap-4"><div col="12 md-6" mt="4">…</div></div>
</div>
```

| Правила | Без `$scope` | С `$scope: '.st-ui'` |
|---------|--------------|----------------------|
| reset, атрибуты, `.editor`, эффекты | вся страница | потомки `.st-ui`: `:where(.st-ui) *[mt~="4"]`, специфичность прежняя |
| токены `--fs-*`, `--fw-*`, `--space-step`, `--td-*` | `:root` | `.st-ui` |
| `body`: `font-size`, `font-weight`, `line-height`, `overflow-wrap`, `hyphens`, `user-select` | `body` | `.st-ui` |
| `html`: сглаживание шрифта, `text-rendering` | `html` | `.st-ui` |
| `html`: шкала `font-size`, `overflow-x`, `scrollbar-gutter`, `scroll-behavior`, `text-size-adjust`; `body`: `overflow-x`, правка `position: fixed` | выводятся | не выводятся: страница принадлежит хосту |

> [!note] Sticky и `overflow-x` под `$scope`
> Под `$scope` reset не ставит `overflow-x` на `html` и `body`: страница принадлежит хосту. Если хост
> гасит горизонтальную прокрутку через `overflow-x: hidden` на `html`, `body` или обёртке, эти элементы
> становятся scroll-контейнерами, и `position: sticky` внутри `.st-ui` не прилипает к окну. Решение на
> стороне хоста: `overflow-x: clip` вместо `hidden` (запасное `hidden` оставить строкой выше для старых браузеров).
| `@property`, `@keyframes` | глобально | глобально |

- `$scope` требует `$scale: false`: `html` остаётся за хостом, `1rem` - его корневой размер. Сборка с
  `$scale: true` падает с ошибкой. `$font-size` - корневой размер хоста (обычно 16px), `$font-sizes` и
  `$space-step` - в rem этого размера: умолчания (`p: 1.2rem`) рассчитаны на `1rem = 10px`.
- `$scope` задаётся в обоих конфигах одинаково: у бандлов нет общих настроек.
- Корень - обёртка: reset и атрибуты действуют на его потомков, на самом `.st-ui` - только токены и
  body-правила. Атрибуты ставятся на элементы внутри.
- Токены переопределяются на корне (`.st-ui { --fs-p: 1rem }`), а не на `:root`: корень объявляет их сам, и
  значение с `:root` до потомков не дойдёт.
- Имена анимаций (`pulse`, `spin`, …) глобальные: `@keyframes` хоста с тем же именем перебьёт эффект или наоборот.
- Стили хоста со специфичностью выше нуля (`.admin div`, `#content a`) по-прежнему достают элементы внутри
  `.st-ui`. Полная изоляция от CSS хоста - Shadow DOM или `iframe`.

---

## Брейкпоинты

Единая шкала задаётся картой `$breakpoints` в `src/main/_config.scss` и управляет
утилитами, масштабом шрифта **и** контейнером. Базовое (без префикса) значение
действует с ≥0px; префикс брейкпоинта подключается с его `min-width`.

| Префикс | min-width | Описание               |
|---------|-----------|------------------------|
| *(нет)* | 0px       | Базовое, все экраны    |
| `xs`    | 360px     | Телефон                |
| `sm`    | 576px     | Большой телефон        |
| `md`    | 768px     | Планшеты               |
| `lp`    | 1024px    | Ноутбуки               |
| `lg`    | 1280px    | Широкие экраны         |
| `dt`    | 1536px    | Десктопы               |
| `xl`    | 1920px    | Широкоформатные        |

Поля брейкпоинта:

| Поле | Обязательно | По умолчанию | Смысл |
|------|-------------|--------------|-------|
| `min` | да | — | порог `min-width` |
| `design` | нет | `min` | ширина макета, к которой откалибрована шкала |
| `font` | нет | `$font-size` (10px) | чему равен `1rem` на ширине `design` |
| `container` | нет | fluid | max-width `[container]` в px на ширине `design` |
| `gutter` | нет | предыдущая ступень | горизонтальные поля `[container]` в px на ширине `design` |

> **Note:** базовое (безпрефиксное) значение действует на всех ширинах. `m="3 lg-6"` —
> это «3 везде, 6 на lg+». `m="xs-3"` — 3 начиная с ≥360px. Имена/пороги брейкпоинтов
> меняются в одном месте — `$breakpoints`.

---

## Масштабирование: `html { font-size: …vw }`

На каждом брейкпоинте `html` получает `font-size: font / design × 100vw`. На ширине
`design` это ровно `font` px, дальше — пропорционально ширине окна. Ниже первого
брейкпоинта действует его шкала, выше последнего масштабирование продолжается.

```css
html { font-size: 2.7777777778vw }                                  /* <360: шкала xs */
@media (min-width: 360px) { html { font-size: 2.7777777778vw } }    /* 10 / 360 */
@media (min-width: 768px) { html { font-size: 1.3020833333vw } }    /* 10 / 768 */
/* … */
```

Все размеры фреймворка — в `rem`: токены шрифта `--fs-*`, шаг отступов
`--space-step`, max-width `[container]`. Поэтому внутри брейкпоинта раскладка
масштабируется целиком и выглядит одинаково:

| Ширина | 1rem | `h1` (3.2rem) | `p="5"` (5 × 0.4rem) |
|--------|------|---------------|----------------------|
| 768px (md)  | 10px   | 32px   | 20px |
| 1023px (md) | 13.3px | 42.6px | 26.6px |
| 1024px (lp) | 10px   | 32px   | 20px |

На границе брейкпоинта масштаб скачком переходит к шкале следующего — это и есть
«жёсткое» масштабирование: у каждого брейкпоинта своя картинка макета.

Размеры из макета переводятся делением на `font`: 16px → `1.6rem`, 320px → `32rem`.

> [!warning]
> Шрифт в `vw` почти не реагирует на масштаб браузера (Ctrl +/−): при зуме меняется
> ширина вьюпорта в CSS-пикселях, и `1rem` пересчитывается обратно.

**Свой макет** — build-time конфиг:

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

Без пересборки значение ступени меняют правилом на `html` в проектном CSS, тоже в `vw`:
`@media (min-width: 768px) { html { font-size: calc(12 / 768 * 100vw) } }`.

> [!warning] Не ограничивать `html font-size` поверх шкалы
> `min()`, `max()` и `clamp()` на `html` отключают модель масштабирования. Например,
> `min(calc(10 / 380 * 100vw), 12px)` останавливает рост на 456px: шире вёрстка не масштабируется и
> на разных устройствах выглядит по-разному. Нужна другая вёрстка на планшете - отдельный
> брейкпоинт со своим `design`. Нужен постоянный размер на всём сайте - `$scale: false`.

---

## SCSS-хелперы: брейкпоинты и сетки

Модуль `scss/main/media` (`src/main/_media.scss`) даёт миксины и функции по той же карте
`$breakpoints`, что и бандл. CSS он не выводит.

| API | Результат |
|-----|-----------|
| `@include up(lp) { … }` | `@media (min-width: <min lp>)` — тот же порог, что у префикса `lp-` |
| `@include down(md) { … }` | `@media (max-width: <min md> − 0.02px)` |
| `@include between(md, lp) { … }` | от `min md` до `min lp` не включая |
| `rem(24px)` | `2.4rem` — px макета делятся на `$font-size` |
| `rem(24px, lp)` | делятся на `font` ступени `lp` |
| `bp(lp)` | карта ступени; неизвестное имя останавливает сборку с ошибкой |
| `@include cols(4)` | `grid-template-columns: repeat(4, minmax(0, 1fr))` |
| `fr()`, `fr(2)` | `minmax(0, 1fr)`, `minmax(0, 2fr)` - трек для своего шаблона колонок |
| `@include trim-pad(st.rem(3px))` | `padding-block` плашки с `trim`, при котором высота как в макете: `calc((1lh - 1cap) / 2 + 3px)`; без поддержки `text-box` - просто `3px`. `trim-pad($pad, ex)` - для `trim="ex"` |

Чтобы брейкпоинты задавались в одном месте, конфиг настраивается в проектном partial, а все
файлы подключают его, а не пакет напрямую:

```scss
// _st.scss
@forward '@cat-of-summer/st-style/scss/main/config' with (
  $breakpoints: (
    xs: (min: 320px,  design: 380px,  container: 340px,  gutter: 20px),
    md: (min: 768px,  container: 700px),
    lp: (min: 1024px, design: 1440px, container: 1200px, gutter: 40px),
  )
);
@forward '@cat-of-summer/st-style/scss/main/media';
```

```scss
// global.scss
@use 'st';
@use '@cat-of-summer/st-style/scss/main';

// header.scss — компилируется отдельно, но видит те же брейкпоинты
@use 'st';
.hbar { height: st.rem(56px); @include st.up(lp) { height: st.rem(80px, lp); } }
```

Своих миксинов `lp`/`md`/`mob` в проекте не заводить: при смене `$breakpoints` они разойдутся
с фреймворком.

> [!warning] Голый `1fr` в своих сетках
> `1fr` — это `minmax(auto, 1fr)`: колонка не сужается меньше min-content своего содержимого.
> Заголовок с `white-space: nowrap` или длинное слово («ОБРАЗОВАТЕЛЬНЫХ») раздувают колонку,
> соседние сжимаются, сетка вылезает за экран. Колонки задавать через `st.cols(N)` или
> `st.fr()`: `grid-template-columns: st.fr(2) st.fr()`. `[grid]` уже так устроен.

---

## `:root` — кастомные свойства

### Размеры шрифтов

Токены — длины в `rem` из карты `$font-sizes`. Значения px — на ширине `design`
при `font: 10px`:

| Переменная  | Значение | px на эталоне |
|-------------|----------|---------------|
| `--fs-h1`   | 3.2rem   | 32px |
| `--fs-h2`   | 2.4rem   | 24px |
| `--fs-h3`   | 2rem     | 20px |
| `--fs-h4`   | 1.8rem   | 18px |
| `--fs-h5`   | 1.6rem   | 16px |
| `--fs-h6`   | 1.4rem   | 14px |
| `--fs-p`    | 1.2rem   | 12px |

Их применяют `h1`–`p`, `[tx]`, `input/textarea/button`, `body` (`--fs-p`) и `.editor`.

> [!warning] `$font-sizes` задаётся из макета при подключении
> Значения по умолчанию - заготовка, а не типографика проекта: основной текст с ними 12px. Токены
> берут `body`, абзацы, поля, кнопки и контент `.editor`, поэтому расхождение часто всплывает
> поздно, на тексте из CMS.

Карта одна на все ступени. Размеры другой ступени задаются токенами на `:root`:

```scss
@include st.up(lp) {
    :root { --fs-h1: 7.2rem; --fs-p: 2rem; }
}
```

**Свои токены.** Добавь ключ в карту `$font-sizes` (сгенерит `[tx="lead"]`) либо
задай рантайм-переменную и применяй как обычную длину:

```css
:root { --fs-lead: 1.8rem; }
```
```html
<p tx style="--tx: var(--fs-lead)">…</p>
<p style="font-size: var(--fs-lead)">…</p>   <!-- то же самое -->
```

### Веса шрифтов

| Переменная        | Значение |
|-------------------|----------|
| `--fw-thin`       | 100      |
| `--fw-extralight` | 200      |
| `--fw-light`      | 300      |
| `--fw-normal`     | 400      |
| `--fw-medium`     | 500      |
| `--fw-semibold`   | 600      |
| `--fw-bold`       | 700      |
| `--fw-extrabold`  | 800      |
| `--fw-black`      | 900      |

### Шкала отступов

```css
--space-step: 0.4rem;
```

**Формула**: `mt="N"` → `margin-top: calc(N * var(--space-step))` = `N × 0.4rem`
(4px на эталонной ширине).

Утилиты `m/mt/mb`, `p/pt/pb`, `gap` хранят **число-множитель** в custom-property (`--mt`, `--mb`, `--pt`, `--pb`, `--gap`, `--gap-x`, `--gap-y`), а applier умножает на `--space-step` через `calc()`. Переопредели `--space-step` на обёртке — и все отступы внутри перемасштабируются одним значением.

Шкала множителей: `0..25` для margin/padding, `1..15` для gap.

---

## CSS Reset

Фреймворк включает полный сброс браузерных стилей:

```css
:where(*:not(svg, svg *, img, video, canvas, iframe), *::before, *::after) {
    all: unset;
    display: revert;
    box-sizing: border-box;
}
```

> [!warning]
> `all: unset` снимает с элементов форм всё: рамку, фон, курсор у `input`, outline фокуса.
> Поля и кнопки стилизуются с нуля. Рамка фокуса с клавиатуры возвращена (см. "Фокус" ниже).

- **`img`: `width: 100%; height: auto; object-fit: cover; object-position: center`** - картинка во всю ширину родителя, высота по пропорциям файла. Заполнить бокс заданной высоты (фото карточки, фон блока) - атрибут `cover` на `img`: `width/height: 100%`, `object-fit: cover` обрежет лишнее. С `aspect-ratio` бокс задан и без `cover`: картинка обрежется, а не растянется. `height: 100%` по умолчанию не ставится: процентная высота работает только при родителе с заданной высотой, иначе у `position: absolute` картинка получает высоту containing block и режется в полоску, а в grid и с `aspect-ratio` высота ссылается сама на себя и строка сетки едет
- `iframe`: `width: 100%; height: 100%` - встраиванию (видео, карта) нужна обёртка с размером или `aspect-ratio`
- `html`: `font-size` в `vw` по брейкпоинтам (см. "Масштабирование"), `overflow-x: clip` (запасное `hidden` для браузеров без `clip`; `clip` не делает элемент scroll-контейнером, поэтому `position: sticky` внутри работает), `scrollbar-gutter: stable`, `scroll-behavior` из `$scroll-behavior` (по умолчанию `smooth`, см. выноску про GSAP ниже), `text-size-adjust: none`, `-webkit-font-smoothing: antialiased`, `-moz-osx-font-smoothing: grayscale`, `text-rendering: optimizeLegibility`
- `body`: `overflow-x: clip` (запасное `hidden`), `font-size: var(--fs-p)`, `line-height` из `$line-height` (по умолчанию `1`), `overflow-wrap: break-word`, `hyphens` из `$hyphens` (по умолчанию `auto`); `user-select` — только при `$user-select: none`
- ширина `html` и `body` не задаётся: при классической полосе прокрутки `100vw` сделал бы их шире окна на ширину полосы
- место под полосу прокрутки зарезервировано всегда (`scrollbar-gutter: stable`): макет не сдвигается, когда полоса появляется или скролл блокируют через `overflow: hidden` на `html`/`body`. Блокировкам, которые ставят `body` в `position: fixed` inline-стилем, reset задаёт `width: auto !important; right: 0`, чтобы `body` не заходил под зарезервированное место. На оверлейных полосах (macOS, мобильные) правило ничего не меняет. Отключить — `html { scrollbar-gutter: auto }`
- `vertical-align: middle` — только у медиа (`svg`, `img`, `video`, `canvas`, `iframe`), полей (`input`, `select`, `textarea`, `button`, `meter`, `progress`), `span[checkbox|radio]` и `[icon~="inline"]`. Строчный текст (`mark`, `code`, `a`, `span`) стоит на `baseline`: с `middle` строчный элемент другого размера проседал ниже строки на 1–2px
- `picture`, `video`, `canvas`, `svg`: `display: block; height: auto`; `max-width: 100%` - у `picture`, `video`, `canvas` и у `svg` **без** атрибута `width`. `max-width` не даёт иллюстрации вылезти из узкой колонки и ужимает её по ширине. У `svg width="16"` (иконки) ограничения нет: процентный `max-width` обнуляет минимальную ширину заменяемого элемента, и в колонке `min-content` иконка стала бы 0x0 (см. выноску ниже)
- `input`, `textarea`, `button`: `font-size: var(--fs-p)`; outline фокуса снят `all: unset` и возвращён только для `:focus-visible` (см. "Фокус")
- `button`, `input[type="button|submit|reset"]`: `text-align: center` - браузерное центрирование подписи, которое `all: unset` заменил бы выравниванием родителя
- `textarea`: `resize: vertical`; без `rows` ещё `field-sizing: content` - поле растёт по тексту. С `rows` высота из `rows`: `field-sizing: content` её отменил бы
- `table`: `border-collapse: collapse; border-spacing: 0`
- `li`: `list-style: none`
- `:disabled`: `cursor: not-allowed`
- `input` типов `checkbox`, `radio`, `range`: `appearance: auto` — нативный вид возвращён (без него `all: unset` оставляет пустое место); у `checkbox` и `radio` ещё `cursor: pointer`. Свой контрол — `appearance: none` на поле
- при `$reduced-motion: true` и `prefers-reduced-motion: reduce` все анимации и переходы сокращаются до 1ms
- `h1–h6`,`p`: `font-weight: inherit; overflow-wrap: break-word`
- `p`: `text-wrap: pretty`. Заголовки переносятся жадно, как в Figma; баланс строк включается атрибутом `balance`
- `h1–p`: размеры из `--fs-*` переменных
- `button`: без фона и бордера
- `a`, `button`: `cursor: pointer`

> [!warning] Картинка под `object-fit` держит высоту сама
> Контейнер с заданной высотой картинку не растягивает: у `img` `height: auto`, и без своей высоты
> она остаётся по пропорциям файла или схлопывается, если файл ещё не загружен. Картинке, которая
> заполняет бокс (фото карточки или новости, фон блока), нужен атрибут `cover` или
> `height: 100%` в своём CSS.

> [!warning] `svg` без атрибута `width` в боксе без ширины
> `max-width: 100%` считается от ширины бокса. У `position: absolute` без `width` ширина берётся по
> содержимому и ограничена местом до края контейнера: иконка на `left: 99.92%` (ракета в конце
> таймлайна) сжимается до 1px. Иконке нужен атрибут `width` (тогда ограничения нет), боксу - ширина
> (`width: max-content` или явная), либо самому `svg` - `max-width: none`.

> [!warning] `scroll-behavior: smooth` конфликтует с GSAP ScrollTrigger
> При пересчёте ScrollTrigger сбрасывает прокрутку в 0, чтобы измерить позиции. С `smooth` сброс
> становится анимацией, замеры идут при ненулевой прокрутке, и пины и точки `start`/`end` съезжают.
> На проекте с ScrollTrigger плавность из CSS отключается:
>
> ```scss
> @use '@cat-of-summer/st-style/scss/main/config' with ($scroll-behavior: auto);
> @use '@cat-of-summer/st-style/scss/main';
> ```
>
> При подключении готового CSS - `html { scroll-behavior: auto }` в своих стилях. Плавный переход
> по якорям тогда делает ScrollToPlugin, плавную прокрутку страницы - ScrollSmoother. При `$scope`
> фреймворк `scroll-behavior` не выводит, настройка не действует.

### `img` и `picture`

`picture` **не обязателен**: голый `img` занимает тот же размер. Обёртка ставится, когда она что-то
делает.

| Случай | Разметка |
|--------|----------|
| Обычная картинка | `<img src="…" alt="">` |
| Фото в боксе карточки, фон блока | `<img cover src="…" alt="">` |
| Несколько форматов или свой кадр на ступени | `<picture><source …><img …></picture>` |
| Зум внутри неподвижной рамки | `<picture><img scale="hover" …></picture>`: `overflow: hidden` у `picture` обрезает увеличенный `img` |
| HTML из CMS | как пришёл, внутри `.editor`: оборачивать не нужно |

Какой элемент получает размер:

- `cover` на `picture` заполняет бокс вместе с вложенным `img`.
- Если размер задан самому `picture` (`aspect-ratio`, `height` в CSS), `cover` ставится на `img`.
  Без него `img` остаётся по пропорциям файла, и под ним пустая полоса.
- Атрибуты `width` и `height` у `img` держат пропорции до загрузки и убирают сдвиг вёрстки, но
  ширину задаёт `width: 100%` из reset. Иконке-картинке размер задаётся в CSS.
- Голый `img` строчный. Если картинка ниже строки, родитель берёт высоту строки: нужен
  `display: block` на `img` или обёртка `picture`.

### Фокус

`all: unset` снимает и рамку фокуса. Reset возвращает её только для фокуса с клавиатуры
(WCAG 2.4.7), при клике мышью рамки нет:

```css
:where(:focus-visible) {
    outline: var(--focus-ring, revert);
    outline-offset: var(--focus-offset, revert);
}
```

Пока токены не заданы, рамка браузерная (`revert`). Рамка в цветах проекта задаётся одной строкой,
без своего правила `:focus-visible`:

```css
:root { --focus-ring: 2px solid #6366f1; --focus-offset: 2px; }
```

Токены наследуются, поэтому на тёмной секции рамку перекрашивает родитель:
`.dark { --focus-ring: 2px solid #fff }`. Специфичность правила нулевая: элементу с особой рамкой
хватает обычного `.btn:focus-visible { outline: … }`. Убирать рамку целиком нельзя: с клавиатуры
станет не видно, где фокус.

### Кросс-браузерные правки

Reset фреймворка делает «агрессивные» шаги — `display: block` на медиа
(`picture/video/canvas/svg`), а при `$user-select: none` ещё и `user-select: none` на `body`. Чтобы они не ломали штатное
поведение, добавлены точечные восстановления:

- **`html { text-size-adjust: none }`** — отключает раздувание шрифта в landscape на
  мобильном Safari (с `-webkit-` префиксом).
- **`:where(input, textarea) { -webkit-user-select: auto }`** — на Safari `user-select: none`
  у `body` блокирует выделение и редактирование текста в полях; правило возвращает ввод.
- **`:where(textarea) { white-space: revert }`** — фикс переноса строк в `<textarea>` (Safari).
- **`::placeholder { color: unset }`** — сбрасывает приглушённый UA-цвет плейсхолдера
  (фреймворк ровняет только шрифт плейсхолдера).
- **`:where(meter) { appearance: revert }`** — возвращает `<meter>` возможность стилизации.
- **`:where([contenteditable]:not([contenteditable="false"]))`** — `user-modify: read-write`
  + `-webkit-user-select: auto` + `overflow-wrap: break-word`: редактируемые области остаются
  рабочими, несмотря на `user-select: none` у `body`.
- **`:where(dialog:modal) { all: revert }`** + `:where(summary) { list-style: none }`
  + `::-webkit-details-marker { display: none }` — глобальный сброс `border/margin/padding`
  ломает нативный модальный `<dialog>` и добавляет лишний маркер `<details>`; правила это
  восстанавливают (безвредны, если нативные элементы не используются).
- **`[hidden]:not([hidden~="off"]):not([hidden~="visually"]) { display: none !important }`** —
  стоит сразу после сброса. `display: revert` из reset — авторское правило, оно перебивает
  UA-правило `[hidden]`, и без этой правки элемент с `hidden` оставался бы видимым. Правило **не**
  в `:where()`: специфичность с `!important` побеждает и проектные классы, и `ds` (0,1,0
  `!important`), поэтому `<div hidden ds="flex">` скрыт. Два значения меняют поведение:
  `hidden="visually"` прячет элемент только с экрана (скринридер его читает, а при фокусе внутри он
  снова виден), `hidden="off"` не прячет вовсе.

### Что снимает reset и как вернуть

| Что пропало | Почему | Как вернуть |
|-------------|---------|-------------|
| Растягивание `img` на высоту родителя | `height: auto`: процентная высота ломала absolute-картинки и сетки | атрибут `cover` на `img` или `height: 100%` в своём CSS |
| Размер `svg` без атрибута `width` в `absolute`-боксе без ширины | `max-width: 100%` от ширины бокса, которая у края почти нулевая | атрибут `width` на `svg`, ширина боксу или `max-width: none` на `svg` |
| Outline фокуса мышью у ссылок, кнопок, полей | `all: unset`; для клавиатуры возвращён через `:where(:focus-visible)` | цвет и толщина - `--focus-ring`, отступ - `--focus-offset` |
| `vertical-align: middle` у строчного текста | намеренно: `mark`, `code`, `a` проседали ниже строки | `vertical-align: middle` на нужном элементе |
| Рамка, фон, `appearance` у `input`, `button`, `select` | `all: unset` | стилизовать с нуля или `appearance: revert`. У `checkbox`, `radio`, `range` нативный вид уже возвращён |
| Маркеры списков | `li { list-style: none }` | `li { list-style: revert }` — `.editor` маркеры тоже не возвращает |
| Отступы и жирность у `h1–h6`, `p`, `ul`, `blockquote` | `all: unset` | `m`/`p`, `fw`, свой CSS; для CMS-контента — `.editor` |
| Подчёркивание и цвет ссылок | `all: unset` | `text-decoration: underline`, свой цвет |
| Выделение текста мышью | `body { user-select: none }` при `$user-select: none` | `user-select: text` на нужном блоке |
| Баланс строк заголовков | не включён намеренно | атрибут `balance` |
| Скрытие по `hidden` | `display: revert` перебивает UA | уже возвращено правилом `[hidden]` выше, ничего делать не нужно |

---

## Атрибут `tx` — размер шрифта (именованный токен)

Применяется к **любому** элементу. Устанавливает `font-size` с `!important` из
токенов `--fs-*`.

```html
<p tx="h2">Крупный текст</p>
<span tx="h5">Маленький заголовок</span>
<div tx="p">Обычный текст</div>
<p tx style="--tx: 1.8rem">Свой размер</p>
```

| Значение  | Токен     | px на эталоне |
|-----------|-----------|---------------|
| `tx="h1"` | `--fs-h1` | 32px |
| `tx="h2"` | `--fs-h2` | 24px |
| `tx="h3"` | `--fs-h3` | 20px |
| `tx="h4"` | `--fs-h4` | 18px |
| `tx="h5"` | `--fs-h5` | 16px |
| `tx="h6"` | `--fs-h6` | 14px |
| `tx="p"`  | `--fs-p`  | 12px |

Голый `tx` без значения — `1rem` (или `--tx`, если задан). Кастомные ключи
добавляются в карту `$font-sizes` конфига → появляется `tx="lead"`.

---

## Атрибут `fw` — вес шрифта

Применяется к **любому** элементу. Устанавливает `font-weight` с `!important`.

```html
<h3 fw="light">Лёгкий заголовок</h3>
<span fw="extrabold">Жирный текст</span>
<p fw="normal">Обычный текст</p>
```

| Значение          | font-weight |
|-------------------|-------------|
| `fw="thin"`       | 100         |
| `fw="extralight"` | 200         |
| `fw="light"`      | 300         |
| `fw="normal"`     | 400         |
| `fw="medium"`     | 500         |
| `fw="semibold"`   | 600         |
| `fw="bold"`       | 700         |
| `fw="extrabold"`  | 800         |
| `fw="black"`      | 900         |

---

## Атрибут `ps` — position элемента

Применяется к **любому** элементу. Устанавливает `position` с `!important`. Значение `center` делает: `left: 50%; top: 50%; transform: translate(-50%, -50%)`.

```html
<h3 ps="relative">Лёгкий заголовок</h3>
<span ps="absolute center">Жирный текст</span>
<p ps="fixed">Обычный текст</p>
```

| Значение          | position    |
|-------------------|-------------|
| `ps~="relative"`  | relative    |
| `ps~="absolute"`  | absolute    |
| `ps~="fixed"`     | fixed       |
| `ps~="sticky"`    | sticky      |

Центрирование

```
ps="center"
```

- размещает элемент по центру контейнера
- центрирование происходит по X и Y одновременно

---

Частичное центрирование

```
ps="center-x"
```

- центрирует элемент по горизонтали

```
ps="center-y"
```

- центрирует элемент по вертикали

---

Комбинированное использование

```
ps="absolute center"
ps="fixed center-x center-y"
```

- применяется позиционирование + центрирование

---

Правила интерпретации

1. `ps` всегда определяет поведение position-логики элемента
2. `center` имеет приоритет над частичными модификаторами
3. `center-x` и `center-y` могут использоваться независимо или совместно
4. Центрирование применяется только к позиционируемым элементам (absolute / fixed / sticky)

---

Примеры использования

```
<h3 ps="relative">Title</h3>

<div ps="absolute center">
    Centered modal
</div>

<span ps="fixed center-x">
    Horizontally centered bar
</span>

<p ps="sticky center-y">
    Vertically aligned block
</p>
```

---

## Атрибут `ov` — overflow элемента

Применяется к **любому** элементу. Устанавливает `overflow` с `!important`.

```html
<div ov="hidden">…</div>
<div ov="x">…</div>          <!-- содержимое выходит только по горизонтали -->
<div ov="scroll x">…</div>   <!-- горизонтальная прокрутка -->
```

Ось в значении — та, по которой содержимое остаётся доступным; другая ось обрезается через `clip`.
В паре с `auto` браузер вычисляет `clip` как `hidden` (так требует спецификация), на вид разницы нет.

| Значение          | overflow                                  |
|-------------------|-------------------------------------------|
| `ov=""`            | overflow-x: visible; overflow-y: visible |
| `ov="x"`           | overflow-x: visible; overflow-y: clip    |
| `ov="y"`           | overflow-x: clip; overflow-y: visible    |
| `ov="scroll"`      | overflow-x: auto; overflow-y: auto       |
| `ov="scroll x"`    | overflow-x: auto; overflow-y: clip       |
| `ov="scroll y"`    | overflow-x: clip; overflow-y: auto       |
| `ov="hidden"`      | overflow-x: hidden; overflow-y: hidden   |

---

## Система ограничения количества строк в элементе — `lc`

> **Важно**: фреймворк управляет ограничением количества через свойства `-webkit-line-clamp: var(--line-clamp) !important;` `display: -webkit-box !important;` `-webkit-box-orient: vertical !important;` `overflow: hidden !important`, где `--line-clamp` изначально `0`, при значение `0` устанавливается `-webkit-line-clamp: none` и может быть числом **0-10**;

### Синтаксис

```html
<!-- Одно значение (применяется на всех размерах экрана) -->
<p lc="0">       <!-- не применяется -->
<p lc="1">          <!-- 1 строка -->
<p lc="5">        <!-- 5 строк -->

<!-- Responsive: несколько значений через пробел -->
<!-- Значения применяются в порядке брейкпоинтов, ПОСЛЕДНЕЕ выигрывает -->
<p lc="3 lg-6">  <!-- 3 строки на xs/sm/md/lp, 6 строк на lg+ -->
<p lc="4 md-0 lg-10"> <!-- 4 строки → не применяется → 10 строк -->
```

### Доступные значения

Числа **1–10** для каждого брейкпоинта:

```
lc="0"  lc="1"  lc="2"  ...  lc="10"       -- базовые (без префикса, ≥0px)
lc="xs-0" ... lc="xs-10"                    -- ≥360px
lc="sm-0" ... lc="sm-10"                    -- ≥576px
lc="md-0" ... lc="md-10"                    -- ≥768px
lc="lp-0" ... lc="lp-10"                    -- ≥1024px
lc="lg-0" ... lc="lg-10"                    -- ≥1280px
lc="dt-0" ... lc="dt-10"                    -- ≥1536px
lc="xl-0" ... lc="xl-10"                    -- ≥1920px
```

---


## Система отступов — `m`, `mt`, `mb`, `p`, `pt`, `pb`

> **Важно**: фреймворк управляет **только вертикальными** отступами (top / bottom). Горизонтальные (`margin-left`, `margin-right`, `padding-left`, `padding-right`) задаются в компонентных CSS-файлах.

### Атрибуты

| Атрибут | Свойство                             |
|---------|--------------------------------------|
| `m`     | `margin-top` + `margin-bottom`       |
| `mt`    | `margin-top`                         |
| `mb`    | `margin-bottom`                      |
| `p`     | `padding-top` + `padding-bottom`     |
| `pt`    | `padding-top`                        |
| `pb`    | `padding-bottom`                     |

### Синтаксис

```html
<!-- Одно значение (применяется на всех размерах экрана) -->
<section mt="6">       <!-- margin-top: 2.4rem -->
<div mb="12">          <!-- margin-bottom: 4.8rem -->
<article p="5">        <!-- padding-top: 2rem + padding-bottom: 2rem -->

<!-- Responsive: несколько значений через пробел -->
<!-- Значения применяются в порядке брейкпоинтов, ПОСЛЕДНЕЕ выигрывает -->
<section mt="3 lg-6">  <!-- mt: 1.2rem на xs/sm/md/lp, 2.4rem на lg+ -->
<div mb="4 md-8 lg-12"> <!-- mb: 1.6rem → 3.2rem → 4.8rem -->
```

### Доступные значения

Числа **0–25** (шаг ×0.4rem) для каждого брейкпоинта:

```
mt="0"  mt="1"  mt="2"  ...  mt="25"       -- базовые (без префикса, ≥0px)
mt="xs-0" ... mt="xs-25"                    -- ≥360px
mt="sm-0" ... mt="sm-25"                    -- ≥576px
mt="md-0" ... mt="md-25"                    -- ≥768px
mt="lp-0" ... mt="lp-25"                    -- ≥1024px
mt="lg-0" ... mt="lg-25"                    -- ≥1280px
mt="dt-0" ... mt="dt-25"                    -- ≥1536px
mt="xl-0" ... mt="xl-25"                    -- ≥1920px
```

Те же диапазоны доступны для `mb`, `m`, `p`, `pt`, `pb`.

### Примеры из реального проекта

```html
<section mt="3">                       <!-- секция: отступ сверху 1.2rem -->
<section mt="6">                       <!-- секция: отступ сверху 2.4rem -->
<div mb="12">                          <!-- блок: отступ снизу 4.8rem -->
<nav mt="16">                          <!-- навигация: отступ сверху 6.4rem -->
<button class="button" p="5">          <!-- кнопка: padding по вертикали 2rem -->
```

---

## Секции и контейнер

### `section`

Семантический тег `<section>` автоматически получает: `position: relative; width: 100%; margin: auto`.

### Атрибут `container`

Обёртка с адаптивным `max-width`. Применяется к любому элементу, значение не нужно.

```html
<div container>...</div>
```

**Адаптивный `max-width`** — из значений `container` в `$breakpoints`. Задаются в px на
эталонной ширине, а в CSS попадают в `rem` (`container / font`), поэтому контейнер
масштабируется вместе со шрифтом и отступами. Ниже первой ступени контейнер fluid — 100%:

| Ширина экрана | max-width | на эталоне |
|---------------|-----------|------------|
| <360px        | 100% (fluid) | — |
| ≥360px (xs)   | 34rem  | 340px  |
| ≥576px (sm)   | 54rem  | 540px  |
| ≥768px (md)   | 72rem  | 720px  |
| ≥1024px (lp)  | 96rem  | 960px  |
| ≥1280px (lg)  | 120rem | 1200px |
| ≥1536px (dt)  | 132rem | 1320px |
| ≥1920px (xl)  | 160rem | 1600px |

Базовые стили: `position: relative; width: 100%; margin: auto` (через `:where()` — нулевая специфичность, легко переопределяется проектом).

**Горизонтальные поля** — поле `gutter` ступени в `$breakpoints`, в px на ширине `design`. В CSS
попадает `padding-left/right` в `rem`. Ступень без `gutter` наследует поля предыдущей, ниже первой
ступени действуют поля первой. `box-sizing: border-box`, поэтому `container` — внешняя ширина,
поля входят в неё:

```scss
$breakpoints: (
  xs: (min: 320px,  design: 380px,  container: 380px,  gutter: 20px),  // контент 340px
  lp: (min: 1024px, design: 1440px, container: 1280px, gutter: 40px),  // контент 1200px
)
```

В дефолтной карте `gutter` не задан, контейнер без полей.

### Паттерн вёрстки секции

```html
<section mt="6">
    <div container>
        <div grid="gap-4">…</div>
    </div>
</section>
```

---

## Grid-система — атрибуты `grid` и `col`

### Контейнер `grid`

```html
<div grid="">         <!-- 12-колоночная CSS Grid -->
<div grid="12">       <!-- то же самое, явно -->
<div grid="10">       <!-- 10-колоночная CSS Grid -->
```

Применяет: `display: grid; grid-template-columns: repeat(N, minmax(0, 1fr))`.

Колонки равные при любом содержимом: `minmax(0, 1fr)` не даёт треку раздуваться до
min-content (в отличие от голого `1fr`). Длинное слово в узкой колонке переносится
(`overflow-wrap: break-word` из reset), а текст с `nowrap` обрезается `ov` или `lc`, а не
растягивает сетку. Для своих сеток в SCSS — `st.cols()` / `st.fr()` (см. «SCSS-хелперы»).

Количество колонок хранится в переменной `--grid-columns` (12 по умолчанию).

### Колонки `col`

Дочерние элементы внутри `grid`-контейнера получают атрибут `col`.

**Span (ширина в колонках):**

```html
<div col="6">          <!-- занимает 6 из 12 колонок -->
<div col="12">         <!-- на всю ширину -->
<div col="3">          <!-- 3 из 12 (25%) -->
```

**Responsive span:**

```html
<!-- Несколько значений через пробел — mobile-first -->
<div col="12 lg-3">    <!-- 12 колонок на мобилке, 3 на lg+ -->
<div col="12 md-6 lg-4">  <!-- 12 → 6 → 4 колонки -->
```

**Позиция начала `start`:**

```html
<div col="start-2">        <!-- начать со 2-й колонки (xs) -->
<div col="lg-start-3">     <!-- начать с 3-й колонки только на lg+ -->
<div col="4 start-2">      <!-- span 4, начало со 2-й -->
<div col="4 lg-start-4">   <!-- span 4 (xs), start-4 на lg+ -->
```

> [!warning] Колонки наследуются вверх
> `col="12 sm-6 lp-4 dt-3"` даёт 3 колонки на `lp`/`lg` и 4 на `dt`: каждый префикс действует до следующего.
> Нужны три колонки на любой ширине от `lp` - не ставьте `dt-` и `xl-`. Разметку из примеров
> (`examples/cards.html` намеренно показывает 4 колонки на `dt`) копируйте вместе с префиксами.

**Доступные значения span**: 1–12 для каждого брейкпоинта (`xs`, `sm`, `md`, `lp`, `lg`, `dt`, `xl`).

**Доступные значения start**: `start-1` ... `start-12` для каждого брейкпоинта.

Для управления отступами можно использовать атрибут gap (подробнее в блоке про ds (display)):

```html
<div grid="gap-1">
<div grid="12 gap-x-5">
<div grid="10 gap-y-3">
```

### Полный пример паттерна карточек

```html
<!-- 4 карточки в ряд на десктопе, 1 на мобилке -->
<section mt="6">
    <div container>
        <div class="services" grid="">
            <article col="12 lg-3" sheen="hover" shadow="hover focus" tabindex="0">
                <!-- содержимое карточки -->
            </article>
            <article col="12 lg-3" sheen="hover" shadow="hover focus" tabindex="0">
                <!-- содержимое карточки -->
            </article>
        </div>
    </div>
</section>
```

---

## Атрибут `ds` — управление отображением

Управляет CSS-свойством `display` с `!important`. Позволяет показывать/скрывать элементы на разных брейкпоинтах.

### Значения

| Значение  | display       |
|-----------|---------------|
| `none`    | none          |
| `block`   | block         |
| `flex`    | flex          |
| `grid`    | grid          |
| `inline`  | inline        |

### Min-width (mobile-first)

```html
<div ds="none">                 <!-- скрыт на всех экранах -->
<div ds="flex">                 <!-- flex на всех экранах -->
<div ds="none lg-block">        <!-- скрыт до lg, block на lg+ -->
<div ds="block lg-none">        <!-- block до lg, скрыт на lg+ -->
<div ds="none md-flex lg-none"> <!-- flex только на md–lp -->
```

Префиксы: `xs-` (≥360px), `sm-` (≥576px), `md-`, `lp-`, `lg-`, `dt-`, `xl-`. Базовое значение — без префикса (≥0px).

### Gap. Также `gap` используется для управления расстоянием между дочерними элементами контейнера, работает для `grid` и `flex` контейнеров.

Префиксы: `gap-`, `gap-x-`, `gap-y`.

1. `gap-*` задаёт базовый общий промежуток.
2. `gap-x-*` переопределяет только горизонтальную ось.
3. `gap-y-*` переопределяет только вертикальную ось.

Возможные значения от 0 до 15.

### Паттерн из реального проекта

```html
<!-- Кнопка только на мобилке -->
<div container mt="6" ds="block lg-none">
    <button class="button button--wide button--orange" p="5">Забронировать</button>
</div>

<!-- Блок с блокцитатой только на десктопе -->
<div ds="none lg-flex gap-4" class="gallery__blockquote_container">...</div>

<!-- Кнопки навигации слайдера только на десктопе -->
<div class="swiper-button-prev" ds="none lg-grid gap-x-2 gap-y-9">...</div>
```

---

## Атрибут `icon`

Создаёт flex-контейнер для иконок с увеличенной зоной клика. Ставится на **каждую** кнопку,
видимая часть которой — иконка: крестик модалки, бургер, поиск, стрелки слайдера и пагинации,
соцсети, «наверх».

```html
<button icon aria-label="Закрыть">
    <svg width="15" height="15">…</svg>
</button>

<div icon="">
    <svg ...></svg>
</div>

<!-- Квадратный (aspect-ratio 1:1) -->
<div icon="square">...</div>

<!-- Inline (не нарушает поток текста) -->
<span icon="inline">...</span>
```

**Что применяется:**
- `display: flex; justify-content: center; align-items: center`
- `cursor: pointer`
- `width: max-content; height: max-content`
- `box-sizing: content-box`
- `::after` — расширяет зону клика на `var(--icon-area, 1rem)` во все стороны (прозрачный слой, `z-index: 10`)
- Дочерние элементы: `flex: auto`
- `icon="inline"`: `display: inline-flex; vertical-align: middle` — иконка в строке текста центрируется по нему

**Размер зоны** — переменная `--icon-area`: `style="--icon-area: 1.5rem"` или правилом в классе.
Иконка 15×15 с зоной `1rem` на эталоне даёт цель 35×35px.

**С явными размерами.** Класс проекта с той же специфичностью, подключённый после фреймворка,
перебивает `width/height: max-content`, так что `width: 1.5rem; height: 1.5rem` работает. Но
`box-sizing` остаётся `content-box`: `padding` добавится к размеру, а не войдёт в него.

Слой `::after` перекрывает соседей на `--icon-area`. Если две иконки стоят ближе, чем
`2 × --icon-area`, уменьшить переменную, чтобы зоны не накладывались.

**Паттерн для иконки через маску:**

```html
<div icon="square" mask="" class="color_violet" style="--mask: url('/icons/workspace.png')"></div>
```

---

## Атрибут `mask`

CSS-маска для монохромных SVG/PNG иконок. Позволяет управлять цветом иконки через CSS-переменную `--color`.

```html
<!-- Базовый синтаксис -->
<div mask="" style="--mask: url('/path/to/icon.svg'); --color: #542D8C"></div>

<!-- Вместе с icon и цветовым классом -->
<div icon="square" mask="" class="color_violet" style="--mask: url('/icons/icon.png')"></div>
```

**Как работает:**
```css
*[mask]:where(:not(input, textarea, select)) {
    mask: var(--mask, none) no-repeat center / contain;
    background-color: var(--color, #000);  /* цвет иконки */
}
```

Переменные: `--mask` (URL), `--color` (цвет, по умолчанию `#000`). На элементе они не объявляются,
поэтому цвет приходит и от родителя: `.card:hover { --color: var(--accent) }` перекрасит все
иконки карточки (см. «Переменные: наследование и значения по умолчанию»). `--color` наследуется
от любого предка, который его задаёт.

На полях формы (`input`, `textarea`, `select`) утилита не действует: этот же атрибут ставит маска ввода st-script (`<input mask="+7 (999) 999-99-99">`).

> **Паттерн**: сам элемент становится цветной заливкой, «вырезанной» по форме маски. Цвет задаётся через CSS-класс (`.color_violet`, `.color_orange`) или напрямую через `--color`.

---

## Атрибут `fluid`

Подстраивает размер элемента под контент (не растягивается на всю ширину/высоту).

```html
<div fluid="">  <!-- width: fit-content; height: fit-content -->
```

---

## Атрибут `cover`

Растягивает элемент на 100% ширины и высоты родителя.

```html
<div cover="">  <!-- width: 100%; height: 100% -->

<!-- фото карточки: бокс задан родителем, лишнее обрезает object-fit: cover из reset -->
<div class="card__pic"><img cover src="photo.jpg" alt=""></div>
```

У `img` по умолчанию `height: auto` (см. "CSS Reset"), поэтому заполнение бокса включается
именно этим атрибутом. На `picture` он заполняет бокс вместе с вложенным `img`. Нужен `contain` -
`object-fit: contain` в своём CSS.

---

## Атрибут `trim` - посадка букв в плашке

`text-box: trim-both cap alphabetic`: строка обрезается сверху по высоте прописных, снизу по
базовой линии. Поля плашки отсчитываются от самих букв, и капс встаёт ровно по центру - как в
Figma (там это настройка Vertical trim). Без обрезки над капсом остаётся место под выносные
элементы шрифта, и тег 10/16 с полями 3/10 визуально сидит выше центра.

```html
<span class="tag" trim>Новинка</span>
<span class="tag" trim="ex">строчные</span>   <!-- по высоте строчных: trim-both ex alphabetic -->
```

У обрезанной плашки высота меньше на половину интерлиньяжа сверху и снизу. Чтобы высота
совпала с макетом (тег 16 + 3 + 3 = 22px), поле считает SCSS-хелпер:

```scss
@use 'st';
.tag { @include st.trim-pad(st.rem(3px)); padding-inline: st.rem(10px); }
// padding-block: calc((1lh - 1cap) / 2 + 0.3rem) - под @supports (text-box: …)
```

**Плашка задана высотой.** В Figma у плашки обычно высота и обводка, а не поля. Поле для `trim-pad`
считается так: `$pad = (высота - 2 × обводка - line-height) / 2`. Тег 22px с обводкой 1px и текстом
10/16: `(22 - 2 - 16) / 2 = 2px`.

```scss
.tag {
    display: inline-block;              // не inline-flex: см. выноску ниже
    border: 1px solid;
    font-size: st.rem(10px); line-height: st.rem(16px);
    @include st.trim-pad(st.rem(2px));  // 22px и с поддержкой text-box, и без неё
}
```

> [!note] Поддержка
> Chrome 133, Safari 18.2, Firefox 154 (Baseline с 2026-08). В браузере без `text-box`
> атрибут ничего не делает, а `trim-pad` отдаёт обычное поле `$pad`: плашка выглядит как без
> `trim`. Вместе с `lc` обрезка не работает.

> [!warning] Обрезка не действует на `flex` и `inline-flex`
> Текст flex-контейнера попадает в анонимный flex-элемент, а `text-box-trim` не наследуется:
> `<span trim style="display: inline-flex">` выглядит как без `trim`. Плашке - `inline-block`. Если
> flex нужен (иконка рядом с текстом, `[icon]`, `ds="flex"`), `trim` ставится на `span` с текстом
> внутри.

**Кнопка `inline-flex`.** Подпись - отдельный `span` с `trim`: он flex-элемент, обрезка на нём
работает, а `align-items: center` ставит капс по центру кнопки.

```html
<button class="btn"><span class="btn__label" trim>Записаться</span></button>
```

```scss
.btn {
    display: inline-flex; align-items: center; justify-content: center;
    height: st.rem(48px);              // высота задана: поля по вертикали не нужны
    padding-inline: st.rem(24px);
}
.btn--auto { height: auto; @include st.trim-pad(st.rem(8px)); }  // высота: строка + 2 × 8px
```

**Без поддержки `text-box`** подпись сдвигают верхним полем:
`padding-top = cap + descent - ascent` в долях кегля (при отрицательном значении - `padding-bottom`).
У Bebas Neue (ascent 0.75, descent 0.25, cap 0.7) это `0.2em`:

```scss
@supports not (text-box: trim-both cap alphabetic) {
    .btn__label { padding-top: 0.2em; }
}
```

> [!warning]
> Плашка во flex-ряду растягивается до высоты соседей (`align-items: stretch`), и обрезанный
> текст уходит к верху. Ряду с тегами - `align-items: center` или `start`.

---

## Атрибут `dim` - приглушить содержимое

`opacity` у прямых потомков элемента, а не у него самого: `*[dim] > * { opacity: var(--dim, 0.5) }`.

```html
<div class="glass" dim>
    <span>Скоро</span>
</div>
<div class="glass" dim style="--dim: .3">…</div>
```

> [!warning] `opacity` и `backdrop-filter` на одном элементе
> `opacity` меньше 1 делает элемент отдельным слоем и гасит **весь** результат, включая размытую
> подложку `backdrop-filter`: стекло становится прозрачным. В Figma прозрачность слоя размытие
> фона не трогает, поэтому "приглушённая стеклянная плашка" из макета в браузере выглядит иначе.
> Для таких плашек - `dim`: фон и размытие остаются, бледнеет содержимое. Текст прямо внутри
> элемента (без тега) `dim` не затрагивает - оберните его в `span`.

---

## Атрибут `shape` - фигура из Figma

Фон и обводка фигуры по пути из Figma: срезанные и скошенные углы, произвольный многоугольник.
Углы сохраняют размер, прямые участки тянутся под реальный размер элемента. Фигуру строит
st-script `Shape`: кладёт первым ребёнком `<svg class="shape-layer"><path/></svg>` и клипает элемент
тем же путём (`clip-path: path()`). Формат атрибута и брейкпоинты - в документации st-script,
модуль `shape`. Здесь - только CSS.

```html
<div shape="594 237 | M10.4 1L1 10.2V134.4L10.4 144H594V1Z" shape-lp="…">…</div>
```

**Что применяется:**
- `[shape]`: `position: relative; isolation: isolate` (специфичность 0);
- `> .shape-layer`: на весь элемент под содержимым (`z-index: -1`), без событий мыши;
- `path`: `fill: var(--shape-bg)`, `stroke: var(--shape-line)`, `stroke-width: var(--shape-width, 2px)`,
  плавная смена цветов. Элемент клипается тем же путём, поэтому видна внутренняя половина обводки:
  2px дают линию 1px.

| Переменная | Если не задана |
|---|---|
| `--shape-bg` | `transparent` |
| `--shape-line` | `transparent` |
| `--shape-width` | `2px` |
| `--shape-duration`, `--shape-ease` | `.3s`, `ease` |

**Умолчания не объявлены на `[shape]`** - только фолбэками в `var()`. Объявление на самом элементе
перекрыло бы родителя, а родитель здесь главный случай: фигуру ставят на дочерний `__bg`, чтобы
клип не срезал выступающие картинки, и ховер родителя должен до неё доходить.

```html
<article class="tech">
    <div class="tech__bg" shape="…"></div>        <!-- фигура - на слое, не на карточке -->
    <img class="tech__img" src="…" alt="">        <!-- выступает за фигуру и не обрезается -->
    <h3><a href="/tech/1">Технология</a></h3>
</article>
```

```css
.tech { position: relative; isolation: isolate; --shape-bg: #17181d; --shape-line: rgb(255 255 255 / .1); }
.tech:hover { --shape-bg: rgb(40 41 31 / .81); --shape-line: rgb(231 235 112 / .3); }
.tech__bg { position: absolute; inset: 0; z-index: -1; }   /* под содержимым, внутри isolation родителя */
```

Цвета задаёт родитель, они наследуются в `__bg`. Слою `z-index: -1` нужен родитель с
`isolation: isolate`, иначе слой уйдёт под фон секции.

---

## Класс `.editor`

Восстанавливает типографические стили для HTML-контента, генерируемого CMS (WYSIWYG-редактором). По умолчанию CSS Reset обнуляет все отступы — `.editor` их возвращает.

```html
<div class="editor">
    <h2>Заголовок</h2>
    <p>Текст абзаца</p>
    <ul><li>Пункт</li></ul>
    <table>...</table>
</div>
```

**Что восстанавливается:**
- `h1–h6`: `margin: 1.6rem 0 0.8rem`
- `p`: `margin: 0 0 1rem`
- `a`: `color: blue; text-decoration: underline`
- `strong`, `b`: `font-weight: var(--fw-bold)`
- `em`, `i`: `font-style: italic`
- `ul`, `ol`: `margin: 0 0 1rem 2rem; list-style-position: inside`
- `li`: `list-style: initial; margin-bottom: 0.5rem`
- `blockquote`: `padding-left: 1rem`
- `hr`: `border-top: 1px solid #ccc; margin: 2rem 0`
- `table`: `width: 100%; border-collapse: collapse`
- `th`, `td`: `padding: 0.5rem 1rem; border: 1px solid #ccc`
- `iframe`: `aspect-ratio: 16/9`
- `pre`, `code`: `font-family: monospace; background: #f4f4f4`

---

## Формы — `label`, `checkbox`, `radio`

Фреймворк предоставляет базовую архитектуру для кастомных чекбоксов/радио.

**Обёртка `label`:**
```css
label {
    position: relative;
    cursor: pointer;
}
label > input, label > textarea {
    width: 100%; height: 100%; resize: vertical;
}
```

**Кастомный checkbox/radio:**

```html
<label>
    <input type="checkbox">
    <span checkbox>
        <!-- кастомная SVG-галка -->
        <svg>...</svg>
    </span>
    Текст подписи
</label>
```

Нативный `input` скрывается через `opacity: 0; position: absolute; width: 1px; height: 1px`. Видимый элемент с атрибутом `checkbox` или `radio` — кастомный.

---

## Структура HTML-документа (рекомендуемый паттерн)

```html
<!DOCTYPE html>
<html lang="ru">
<head>
    <!-- CSS: сначала фреймворк, потом проектные стили -->
    <link rel="stylesheet" href="main.min.css">
    <link rel="stylesheet" href="effects.min.css">
    <link rel="stylesheet" href="root.css">        <!-- переменные проекта -->
    <link rel="stylesheet" href="header.css">
    <link rel="stylesheet" href="main.css">
    <link rel="stylesheet" href="footer.css">
</head>
<body>

<header>
    <div container>
        <!-- шапка с навигацией -->
    </div>
</header>

<main>

    <!-- Каждая секция: section > [container] > контент -->
    <section mt="3">
        <div container>
            <div class="section__header">
                <div class="section__title">
                    <h2>Заголовок секции</h2>
                </div>
                <div class="section__subtitle">
                    <h3 fw="light">Подзаголовок</h3>
                </div>
            </div>
        </div>
    </section>

    <!-- Секция с grid-карточками -->
    <section mt="6">
        <div container>
            <div class="cards" grid="">
                <article col="12 lg-3" sheen="hover" shadow="hover" tabindex="0">
                    <!-- карточка -->
                </article>
            </div>
        </div>
    </section>

</main>

<footer>
    <div container>
        <!-- подвал -->
    </div>
</footer>

</body>
</html>
```

---

## `root.css` — переопределение проектных переменных

Каждый проект создаёт `root.css`, который расширяет фреймворк проектными цветами, размерами и компонентами:

```css
html {
    font-family: 'YourFont';
}

:root {
    /* Цветовая палитра проекта */
    --color_orange: #F15A24;
    --color_orange__hover: #D14E1E;
    --color_orange__active: #B9451A;
    --color_violet: #542D8C;
    --color_violet__hover: #452472;
    --color_violet__active: #381e5e;
    --color_violet__disabled: #B4ABC7;
    --color_violet__pale: rgba(84, 45, 140, 0.1);

    /* Настройки утилит и эффектов фреймворка - для всего сайта */
    --underline-offset: -3px;
    --icon-area: 1.2rem;
}
```

**Общий порядок подключения стилей:**
1. `main.min.css` - базовый фреймворк
2. `effects.min.css` - анимации
3. Внешние библиотеки и UI kit (Swiper, Primer, Bootstrap) - после reset, чтобы он не стёр их правила с нулевой
   специфичностью (см. "Сторонний UI kit")
4. `root.css` - проектные переменные
5. `header.css`, `main.css`, `footer.css`, `modals.css` - компоненты

---

## Переменные: наследование и значения по умолчанию

Настройки утилит (`--color` у `mask`, `--icon-area`, цвета и размеры эффектов, `--shape-*`, `--focus-ring`)
**не объявляются на элементе**. Значение по умолчанию стоит фолбэком в месте
использования - `var(--x, default)`, - поэтому переменная, заданная выше по дереву, доходит до
элемента обычным наследованием: с `:root`, с родителя в `:hover`, из `style`.

```css
/* так устроены утилиты фреймворка */
*[mask] { background-color: var(--color, #000); }

/* и поэтому работает темизация от родителя */
.card:hover { --color: var(--accent); --glow-color: var(--accent); }
```

Тот же принцип - для своих атрибутных утилит и компонентов проекта.

> [!warning] Антипаттерн: значение по умолчанию объявлено на элементе
> ```css
> [shape] { --shape-bg: var(--bg-card); }        /* объявление на каждом [shape] */
> [shape] svg path { fill: var(--shape-bg); }
> .tech:hover { --shape-bg: var(--bg-hover); }   /* не доходит до .tech__bg[shape] */
> ```
> Когда фигура стоит на дочернем `.tech__bg`, её собственное `--shape-bg` сильнее унаследованного
> от `.tech:hover`: ховер родителя не срабатывает. Правильно - без объявления:
> ```css
> [shape] svg path { fill: var(--shape-bg, var(--bg-card)); }
> ```
> Общее умолчание проекта - на `:root`, а не на каждом элементе.

Объявляются на элементе только **переключатели состояния**, которые ставит токен самого
атрибута: `[ds~="flex"] { --display: flex }`, `[lc~="2"]`, `[p~="4"]`, `[float~="horizontal"]`.
Базовое правило атрибута сбрасывает их (`*[ds] { --display: initial }`), чтобы вложенная
утилита не унаследовала состояние родительской.

---

## Полный справочник атрибутов

Перенесён в начало документа — раздел «Справочник атрибутов» сразу после чек-листа.

---

## Прогрессивные техники

### `@property` — прогрессивная надстройка

Часть переменных зарегистрирована через `@property`. Это **не обязательная часть** фреймворка — корректность наследования обеспечивается локальным reset на родовых селекторах (`*[m]`, `*[col]`, `*[ds]` и т.д.). `@property` — поверх, для браузеров, которые поддерживают (Chrome 85+, Firefox 128+, Safari 16.4+):

| Свойство          | Тип                    | Initial  | Inherits |
|-------------------|------------------------|----------|----------|
| `--space-step`    | `<length>`             | `0.4rem` | да       |
| `--grid-columns`  | `<integer>`            | `12`     | нет      |
| `--col-span`      | `<integer>`            | `12`     | нет      |
| `--col-start`     | `<integer> \| auto`    | `auto`   | нет      |

**Бонусы там, где поддержано:**
- **Type-safety.** Опечатка типа `style="--space-step: 4remm"` не ломает `calc()` — браузер откатывается к `initial-value`.
- **Анимация.** `transition: --space-step 0.3s` начинает работать — можно плавно менять spacing на hover/focus.

В браузерах без `@property` — те же самые селекторы и custom-properties работают как обычные. Никакого degraded experience.

### `:where()` для reset

Все reset-стили (`html`, `body`, `*`, `img`, `h1–p`, `[container] max-width`) обёрнуты в `:where()` — специфичность **0,0,0**. Проектный класс перебивает reset без `!important`:

```css
/* Проектный CSS */
.hero h1 { font-size: 4.8rem; }   /* перебивает :where(h1) { font-size: var(--fs-h1) } */
.wide-section[container] { max-width: 180rem; }  /* перебивает :where([container]) */
```

**Утилитарные атрибуты НЕ обёрнуты** в `:where()` — они должны побеждать обычные классы (`m="5"` сильнее `.card`).

Единственное исключение внутри reset — `[hidden]` (кроме `hidden="off"` и `hidden="visually"`) с `!important`:
атрибут `hidden` должен скрывать элемент при любых классах и `ds` (см. «Кросс-браузерные правки»).
