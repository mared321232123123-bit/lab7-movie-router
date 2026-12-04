# Лабораторная работа № 7

## Запуск

Скопируйте `.env.example` в `.env` и укажите ключ [OMDb API](https://www.omdbapi.com/apikey.aspx) в `VITE_OMDB_API_KEY`.

Установите Node.js и выполните из папки с package.json:

~~~powershell
npm.cmd ci
npm.cmd run dev
~~~

## Сборка

~~~powershell
npm.cmd run build
npm.cmd run preview
~~~


Для прямых ссылок на страницы настройте сервер так, чтобы он отдавал `index.html` для маршрутов приложения. Vite делает это при локальном запуске.

## Проверка кода

~~~powershell
npm.cmd run lint
~~~
