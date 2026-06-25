const fs = require('fs/promises');
const path = require('path');


async function processFile() {

    const filePath = path.join(__dirname, 'data.txt');

    try {

        await fs.access(filePath);


        console.log('Файл обнаружен. Читаю содержимое...');
        const content = await fs.readFile(filePath, 'utf-8');
        console.log('--- Текущее содержимое файла ---');
        console.log(content);
        console.log('--------------------------------');

    } catch (error) {

        if (error.code === 'ENOENT') {
            console.log('Файл data.txt не найден. Создаю новый файл...');
            const initialText = "Первая строка\nВторая строка\nТретья строка\n";


            await fs.writeFile(filePath, initialText, 'utf-8');
            console.log('Файл успешно создан.');
        } else {

            console.error('Произошла ошибка при проверке файла:', error);
            return;
        }
    }


    console.log('Добавляю новую строку в конец файла...');
    await fs.appendFile(filePath, "Четвертая строка\n", 'utf-8');


    console.log('Читаю обновленный файл...');
    const finalContent = await fs.readFile(filePath, 'utf-8');

    console.log('\n=== Итоговое содержимое файла ===');
    console.log(finalContent);
}


processFile().catch(err => console.error('Критическая ошибка выполнения:', err));