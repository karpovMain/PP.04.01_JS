/* eslint-disable no-console */
const { existsSync, readFileSync, writeFileSync } = require('fs');
const { createServer } = require('http');

const DB_FILE = './students_db.json'; 
const URI_PREFIX = '/api/students';   
const PORT = 3000;

class ApiError extends Error {
    constructor(statusCode, data) {
        super();
        this.statusCode = statusCode;
        this.data = data;
    }
}

function drainJson(req) {
    return new Promise((resolve) => {
        let data = '';
        req.on('data', (chunk) => {
            data += chunk;
        });
        req.on('end', () => {
            try {
                resolve(JSON.parse(data));
            } catch (e) {
                resolve({});
            }
        });
    });
}

// валидация данных студента
function makeStudentFromData(data) {
    const errors = [];
    const student = {
        surname: data.surname && String(data.surname).trim(),
        name: data.name && String(data.name).trim(),
        patronymic: data.patronymic && String(data.patronymic).trim(),
        birthDate: data.birthDate, 
        startYear: data.startYear,
        faculty: data.faculty && String(data.faculty).trim(),
    };

    if (!student.surname) errors.push({ field: 'surname', message: 'Фамилия обязательна' });
    if (!student.name) errors.push({ field: 'name', message: 'Имя обязательно' });
    if (!student.faculty) errors.push({ field: 'faculty', message: 'Факультет обязателен' });
    if (!student.startYear) errors.push({ field: 'startYear', message: 'Год начала обязателен' });

    if (errors.length) throw new ApiError(422, { errors });
    return student;
}

function getStudentList() {
    try {
        const data = readFileSync(DB_FILE, { encoding: 'utf8' });
        return JSON.parse(data);
    } catch (e) {
        return [];
    }
}

function createStudentItem(data) {
    const newItem = makeStudentFromData(data);
    newItem.id = Date.now().toString(); 
    const list = getStudentList();
    list.push(newItem);
    writeFileSync(DB_FILE, JSON.stringify(list), { encoding: 'utf8' });
    return newItem;
}

function deleteStudentItem(itemId) {
    const list = getStudentList();
    const itemIndex = list.findIndex(({ id }) => id === itemId);
    if (itemIndex === -1) throw new ApiError(404, { message: 'Student Not Found' });
    list.splice(itemIndex, 1);
    writeFileSync(DB_FILE, JSON.stringify(list), { encoding: 'utf8' });
    return {};
}

if (!existsSync(DB_FILE)) writeFileSync(DB_FILE, '[]', { encoding: 'utf8' });

createServer(async (req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        res.end();
        return;
    }

    if (!req.url || !req.url.startsWith(URI_PREFIX)) {
        res.statusCode = 404;
        res.end(JSON.stringify({ message: 'Not Found' }));
        return;
    }

    const [uri, query] = req.url.substr(URI_PREFIX.length).split('?');
    
    try {
        const body = await (async () => {
            if (uri === '' || uri === '/') {
                if (req.method === 'GET') return getStudentList();
                if (req.method === 'POST') {
                    const newStudent = createStudentItem(await drainJson(req));
                    res.statusCode = 201;
                    return newStudent;
                }
            } else {
                const itemId = uri.substr(1);
                if (req.method === 'DELETE') {
                    deleteStudentItem(itemId);
                    return { success: true };
                }
            }
            return null;
        })();
        res.end(JSON.stringify(body));
    } catch (err) {
        if (err instanceof ApiError) {
            res.writeHead(err.statusCode);
            res.end(JSON.stringify(err.data));
        } else {
            res.statusCode = 500;
            res.end(JSON.stringify({ message: 'Server Error' }));
            console.error(err);
        }
    }
})
.on('listening', () => {
    console.log(`Сервер студентов запущен: http://localhost:${PORT}`);
    console.log(`API: ${URI_PREFIX}`);
})
.listen(PORT);