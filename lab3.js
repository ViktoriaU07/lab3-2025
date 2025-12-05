console.log("--- Start Lab 3 ---");

function invokeAfterDelay(func, delay) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let result = func();
            resolve(result);
        }, delay);
    });
}

function getRandomInt() {
    return Math.floor(Math.random() * 11);
}

invokeAfterDelay(getRandomInt, 1000).then((num) => {
    console.log(`Завдання 1: Випадкове число = ${num}`);
    
    runTask2();
});


function produceRandomAfterDelay(func, delay) {

    return invokeAfterDelay(func, delay);
}

function runTask2() {
    console.log("\n--- Завдання 2 ---");
    
    let p1 = produceRandomAfterDelay(getRandomInt, 1000);
    let p2 = produceRandomAfterDelay(getRandomInt, 1000);

    Promise.all([p1, p2]).then((results) => {
        let sum = results[0] + results[1];
        console.log(`Число 1: ${results[0]}, Число 2: ${results[1]}`);
        console.log(`Сума: ${sum}`);
        
        runTask3();
    });
}


function sleep(ms) {
    return new Promise((resolve) => {
        setTimeout(resolve, ms);
    });
}

async function runTask3() {
    console.log("\n--- Завдання 3 ---");
    console.log("Чекаємо 1 секунду...");
    await sleep(1000);
    console.log("Прокинулись!");
    
    runTask4();
}


const dbUsers = [
    { id: 0, name: "Anton", age: 25, city: "Kyiv" },
    { id: 1, name: "Borys", age: 30, city: "Lviv" },
    { id: 2, name: "Oleg", age: 19, city: "Odessa" },
    { id: 3, name: "Anna", age: 22, city: "Dnipro" }
];

function getUser(id) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let user = dbUsers.find(u => u.id === id);
            
            if (user) {
                resolve(user);
            } else {
                reject('User not found');
            }
        }, 1000);
    });
}

function runTask4() {
    console.log("\n--- Завдання 4 ---");
    getUser(1)
        .then(u => console.log("Знайдено:", u))
        .catch(err => console.log("Помилка:", err))
        .finally(() => runTask5());
}


async function loadUsers(idsArray) {
    let resultUsers = [];

    for (let i = 0; i < idsArray.length; i++) {
        try {
            let id = idsArray[i];
            let user = await getUser(id);
            resultUsers.push(user);
        } catch (err) {
            console.log(`Помилка завантаження id=${idsArray[i]}: ${err}`);
        }
    }
    return resultUsers;
}

function runTask5() {
    console.log("\n--- Завдання 5 ---");
    loadUsers([0, 2, 10]).then((users) => {
        console.log("Завантажені користувачі:", users);
        runTask6();
    });
}


function logCall(callback) {
    return new Promise((resolve) => {
        setTimeout(() => {
            let now = new Date().toLocaleTimeString();
            console.log(`Час: ${now}`);
            if (callback) callback();
            resolve();
        }, 1000);
    });
}

function runTask6() {
    console.log("\n--- Завдання 6 ---");
    
    logCall()
        .then(() => logCall())
        .then(() => logCall())
        .then(() => logCall())
        .then(() => {
            runTask7();
        });
}


async function showUsers(ids) {
    console.log("\n--- Завдання 7: showUsers (Async/Await) ---");
    console.log('loading');

    try {
        let users = await loadUsers(ids);
        console.log("Результат:", users);
    } catch (e) {
        console.log("Щось пішло не так");
    } finally {
        console.log('loading finished');
    }
}

function runTask7() {

    showUsers([1, 3]);
}