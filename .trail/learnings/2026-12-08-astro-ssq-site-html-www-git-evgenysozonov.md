---
title: "Astro снят с SSQ-site: остаются только собранные html-страницы в www/ в корне репо, git-история не переписывается"
author: EvgenySozonov
date: 2026-12-08
branch: redesign/solstice
cost: { minutes: 35, tokens: 3101953 }
id: l-597d44e0
scope: repo
status: active
src: agent
touches:
  - docs/how-astro-works.md
  - CLAUDE.md
  - www/_astro/BaseLayout.CQaTw9a0.css
  - www/cgi-bin/.htaccess
  - www/cgi-bin/contact.py
  - www/contacts/index.html
  - www/favicon.ico
  - www/favicon.svg
  - www/images/direction-electromontazh.jpg
  - www/images/direction-umniy-dom.jpg
---

## Decided
2026-12-09, владелец: Astro из проекта удаляется полностью, сайт = собранные html-страницы (дистрибутив site/dist, сборка свежее исходников). Страницы переносятся в www/ в корень репо, каталог site/ удаляется целиком. Git-история (73 коммита, все вокруг Astro, запушены на GitHub) НЕ переписывается — «удалить из истории» трактуется как вычистка упоминаний из документов (CLAUDE.md, docs/, скиллы, memory.md). Причина снятия Astro: владелец не понимал, как каркас устроен; обучение не решило — решено строить без фреймворка.
Правило активных ссылок от 18.11 действует только для существующих файлов: при
удалении дерева исходников (Astro снят, site/ удалён) исторические .astro-ссылки
в доках переведены в бэктики, а не переписаны под www/ — это историческая карта
каркаса, помеченная предупреждением в шапке дока. Живые find/grep-команды переписаны
под `find www -name "index.html" | sort` и `grep -rn "href" www --include=index.html`.

## Tried and ruled out
- «Слить всё в один initial-коммит + force-push на GitHub» — отклонено владельцем (вариант предлагался первым, Recommended): необратимо, кэши PR/форков всё равно остались бы.
- «Force-push + архивная ветка с полной историей» — отклонено: история про Astro остаётся «видной».
- «Оставить site/dist как есть» и «HTML в корень репо» — отклонены по структуре: site/ без Astro вводит в заблуждение; смешивать сайт с docs/.claude в корне — грязно.
- Оставить Astro после выяснения причины («не понимаю, как работает») — владелец подтвердил решение уйти после объяснения механики.
- Переписать все ссылки ux-patterns под www/*.html — отклонено: строки и якоря
  каркаса Astro к пост-каскадным HTML не применимы, док стал бы ложной картой.
- Удалить ux-patterns целиком — отклонено: экраны/рёбра/состояния формы остаются
  действующими знаниями.

## Watch out
- dist/ был в .gitignore — собранные страницы вне git; после переноса в www/ нужен коммит, иначе единственный бэкап — локальный диск (git clean их убивает).
- Умирает вместе с Astro: добавление направления строкой в lines.json (далее — ручные правки HTML по 16 страницам), сборка Tailwind/токенов (правка стиля = правка собранного _astro/*.css), тесты/типы/lint, qa-гейты npm run.
- Выживает: инлайн-валидация формы внутри html, CGI cgi-bin/contact.py + .htaccess (AddHandler cgi-script .py), картинки/favicons; контактный CGI от Astro не зависит.
- dist собран при незакоммиченных правках исходников — переносить его, не пересобирать.
- Скиллы ssq-astro-conventions и ssq-typescript-strict подлежат удалению, ssq-deploy-beget/ssq-tailwind-tokens — переписать под rsync www/ без билда.
- python3 -m http.server не исполняет CGI: POST на /cgi-bin/contact.py локально
  даёт 501 (Not Implemented) — это ожидаемо, дым-тест формы только из прода.
- rm -rf каталогов в этой среде требует явного ручного подтверждения владельца
  (шаг с `!rm -rf site`); перед переносом site/dist → www/ сделаны tar-архивы в tmp/.
- cat-heredoc'ом перезаписывать несколько файлов подряд небезопасно: у одной
  heredoc-концевик слился с текстом, deploy-secrets.md остался со старым
  frontmatter при новом теле — поймано только финальным grep-свипом. Пакетные
  правки .md — python-скриптом или отдельными Write/Edit.

## In the code
- переносимый дистрибутив: site/dist/ (16 html, _astro/*.css, cgi-bin/, images/, favicon.*)
- цель: www/ в корне репо; .gitignore: убрать dist/ и .astro/
- шапки-предупреждения: .planning/codebase/*.md (7 файлов), docs/ux-patterns.md
- dead-link → бэктики: python-скрипт re.sub по [label](../site/...) — 27 замен
