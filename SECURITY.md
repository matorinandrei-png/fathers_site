# Почта и секреты

Сайт — статический экспорт для GitHub Pages. Форма использует публичные
клиентские каналы EmailJS, Formspree и FormSubmit, а не SMTP из браузера.
Пароль Gmail и пароль приложения в эту схему не попадают. Публичный контакт
художника `matorin.andrei@gmail.com`, Service ID, Template ID и Public Key
EmailJS, а также ID формы Formspree намеренно видны посетителям и не являются
секретами: они лежат в опубликованном JavaScript. Приватный ключ EmailJS
(Private Key), дающий право отправлять письма от имени подключённого ящика с
любого сайта, в браузер, репозиторий и сборку не добавляется: подключение Gmail
выполняется в кабинете EmailJS.

В Settings → Secrets and variables → Actions → Secrets следует хранить настоящие
секреты развёртывания, когда они потребуются. Не передавайте их в `next build`,
`next.config.ts` через `env`, `NEXT_PUBLIC_*`, `public/` или `out/`: содержимое
статической сборки доступно всем посетителям. GitHub Secrets скрывает значение
в настройках и логах Actions, но не делает опубликованный JavaScript секретным.
Сейчас workflow Pages не требует пользовательских секретов; его публичные
настройки остаются в Actions Variables. Checkout не сохраняет GitHub-доступы
для последующих команд сборки.

Файлы `.env*`, кроме шаблона `.env.example`, исключены из Git. Не вставляйте
секреты в исходники, документацию, переписку или команды с видимыми аргументами.
Если пароль уже попал в Git, сначала отзовите/замените его: удаления из последнего
коммита недостаточно, он остаётся в истории.

При переходе на собственный SMTP потребуется отдельный сервер. SMTP-доступы
должны попадать из защищённого хранилища только в окружение этого сервера.
GitHub Pages не запускает такой обработчик. Никогда не используйте ключ API
архива заявок FormSubmit в браузере: он даёт доступ к сообщениям посетителей.
Пароли кабинетов FormSubmit, Formspree и EmailJS — тоже секреты: в них видны
все заявки. Адрес приёма формы остаётся публичным; в Formspree ограничьте
использование ID доменом сайта (Restrict to Domain).

Форма передаёт данные только после согласия, не прикладывает cookies, исключает
параметры и фрагмент URL страницы и не следует HTTP-перенаправлениям с данными
заявки. Заявка уходит в EmailJS — сервис отправляет её через Gmail художника;
если EmailJS не подтвердил приём, тот же текст получает Formspree, затем
FormSubmit. Ответы сервисов не вставляются в HTML. Антиспам: скрытые поля
`_honey` (FormSubmit) и `_gotcha` (Formspree) остаются пустыми для посетителя.
Service worker не кеширует POST или внешние запросы.

Официальные инструкции: [GitHub Secrets](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets),
[публичные переменные Next.js](https://nextjs.org/docs/app/guides/environment-variables#bundling-environment-variables-for-the-browser),
[FormSubmit](https://formsubmit.co/documentation),
[EmailJS](https://www.emailjs.com/docs/),
[Formspree](https://help.formspree.io/).
