const http = require('http');

const PORT = 3000;
const HOSTNAME = '127.0.0.1';

const server = http.createServer((req, res) => {
    try {

        if (req.method !== 'GET') {
            res.statusCode = 501;
            res.setHeader('Content-Type', 'text/plain; charset=utf-8');
            res.end('Метод не поддерживается (Not Implemented)\n');
            return;
        }


        const baseURL = `http://${req.headers.host}`;
        const parsedUrl = new URL(req.url, baseURL);
        const pathname = parsedUrl.pathname;


        console.log(`Получен запрос: ${req.method} ${pathname}`);

        switch (pathname) {

            case '/':
                res.statusCode = 200;
                res.setHeader('Content-Type', 'text/plain; charset=utf-8');
                res.end('Главная страница\n');
                break;


            case '/api/data':
                res.statusCode = 200;
                res.setHeader('Content-Type', 'application/json; charset=utf-8');

                const jsonResponse = {
                    message: "Данные из API"
                };


                res.end(JSON.stringify(jsonResponse));
                break;


            default:
                res.statusCode = 404;
                res.setHeader('Content-Type', 'text/plain; charset=utf-8');
                res.end('Страница не найдена\n');
                break;
        }

    } catch (error) {

        console.error('Ошибка при обработке запроса:', error);
        res.statusCode = 500;
        res.setHeader('Content-Type', 'text/plain; charset=utf-8');
        res.end('Внутренняя ошибка сервера (Internal Server Error)\n');
    }
});


server.listen(PORT, HOSTNAME, () => {
    console.log(`Сервер запущен и слушает http://${HOSTNAME}:${PORT}/`);
});