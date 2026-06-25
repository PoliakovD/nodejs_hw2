const EventEmitter = require('events');

class Logger extends EventEmitter {

    log(message) {

        console.log(`[Log]: ${message}`);

        this.emit('messageLogged', {
            id: Math.floor(Math.random() * 100) + 1, // Случайное число от 1 до 100
            url: 'http://my-logger.com'
        });
    }
}


const logger = new Logger();

logger.on('messageLogged', (data) => {
    console.log('Слушатель перехватил событие! Данные:', data);
});


logger.log('Приложение успешно запущено.');
logger.log('Второе системное уведомление.');