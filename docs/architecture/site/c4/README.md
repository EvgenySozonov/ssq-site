# C4-модель сайта (Structurizr DSL)

- Источник истины: [workspace.dsl](workspace.dsl) (текст в репо, диффится в git).
- Отображает текущие решения: [ADR-003](../../../adr/site/ADR-003-static-website-no-build.md) (статика без сборки), [ADR-006](../../../adr/site/ADR-006-design-os.md) (Design OS), [ADR-002](../../../adr/site/ADR-002-form-cgi-python-telegram.md) (CGI-форма) и [README.md](../../../../README.md) (секция «Карта URL↔файл»). При изменении решений модель правится той же задачей.
- [workspace.json](workspace.json) — сгенерированный экспорт того же DSL (не править от руки). **Требует перегенерации: экспорт из Structurizr Local в этой среде недоступен** (см. «Экспорт JSON» ниже).

# Как рендерить (Structurizr Local в Docker)

```bash
cd docs/architecture/c4
docker run -d --name ssq-c4 -p 8080:8080 -v "$PWD:/usr/local/structurizr" structurizr/structurizr local
# затем открыть http://localhost:8080
```

- Сервер компилирует [workspace.dsl](workspace.dsl) на загрузке; правки DSL требуют перезапуска: `docker restart ssq-c4`.
- Ошибка компиляции видна тут же: `docker logs ssq-c4 | grep -i exception` (первая строка "Caused by" — суть).
- Образ `structurizr/lite` устарел — используем консолидированный `structurizr/structurizr local`.
- Остановить/удалить: `docker stop ssq-c4 && docker rm ssq-c4`. Контейнер stateless: вся модель — файл в репо.
- Рендер не нужен для CI/деплоя — это визуальный инструмент для просмотра и обсуждения.

## Экспорт JSON

JSON-экспорт делает Structurizr Local через UI ([workspace.json](workspace.json) в каталоге маунта).
На машине владельца Docker/образ недоступны (блокер зафиксирован 2026-12-17) —
до восстановления локального Structurizr JSON остаётся устаревшим и не выдаётся
за актуальный. Не редактировать JSON и не пересобирать base64 вручную.

# Виды в модели

| Вид (key) | Что показывает |
|---|---|
| `Context` | Посетитель, PO, сайт, Telegram API, GitHub — кто с кем общается |
| `Containers` | Статические страницы www/, Design OS токены и CGI contact.py |
| `FormFlow` | Динамический вид: шаги POST → honeypot → валидация → Telegram → коды ответов |
| `Production` | Deployment: Apache+CGI на Beget, env-файл вне docroot, счётчики /tmp |
| `DeployPipeline` | Deployment: MacBook → git → rsync → public_html, rollback-снимки releases |

# Правила ведения

- Изменения архитектуры = правка [workspace.dsl](workspace.dsl) в той же задаче, что и код/решение (см. [../../qa.md](../../../common/qa.md) — дриф-check).
- Не хранить в модели секреты и реальные персональные данные.