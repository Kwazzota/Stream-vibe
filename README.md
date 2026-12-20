# StreamVibe

[Открыть демо](https://kwazzota.github.io/Stream-vibe/) · [Каталог](https://kwazzota.github.io/Stream-vibe/movies.html) · [Сериал](https://kwazzota.github.io/Stream-vibe/show.html) · [Тарифы](https://kwazzota.github.io/Stream-vibe/subscriptions.html)

Учебный интерфейс стримингового сервиса по видеомастер-классу. На шести страницах я практиковал сборку статических страниц из JSX-компонентов, адаптивную вёрстку и работу с интерактивными элементами на JavaScript.

<p align="center">
  <a href="docs/screenshots/desktop.webp"><img src="docs/screenshots/desktop.webp" width="72%" alt="Главная страница на компьютере"></a>
  <a href="docs/screenshots/mobile.webp"><img src="docs/screenshots/mobile.webp" width="21%" alt="Главная страница на телефоне"></a>
</p>

## Что посмотреть в демо

- Пролистайте подборки в каталоге и сравните количество видимых карточек на разных экранах. Для слайдеров я использовал Swiper.
- Сравните страницы [фильма](https://kwazzota.github.io/Stream-vibe/movie.html) и сериала. В исходниках можно проследить, как из общих компонентов собираются разные страницы.
- На странице [поддержки](https://kwazzota.github.io/Stream-vibe/support.html) попробуйте ввести номер телефона в поле с маской IMask.

## Как устроен проект

Minista и Vite собирают страницы из `src/pages` в статический HTML. Стили написаны на SCSS с именованием по БЭМ. За поведение интерфейса в браузере отвечают скрипты в `src/modules`.

Демо охватывает интерфейс каталога, карточки контента, тарифы и поддержку. Видеостриминг, оплата подписки и отправка обращений на сервер выходят за рамки учебной работы. Часть ссылок служит заглушками.

## Локальный запуск

Установите Node.js и выполните в корне проекта

```sh
npm ci
npm start
```

Откройте [локальную версию](http://localhost:5173/Stream-vibe/). Для сборки в каталог `dist` и просмотра результата выполните

```sh
npm run build
npm run preview
```
