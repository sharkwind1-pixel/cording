/* /* function a(callback) {
    setTimeout(() => {
        console.log("A");
        callback();
    }, 1000);
}

function b(callback) {
    setTimeout(() => {
        console.log("B");
        callback();
    }, 1000);
}

function c(callback) {
    setTimeout(() => {
        console.log("C");
        callback();
    }, 1000);
}

a(function () {
    b(function () {
        c(function () {
            console.log("완성!");
        });
    });
});
 */
/* 
function a() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("A");
            resolve();
        }, 1000);
    });
}

function b() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("B");
            resolve();
        }, 1000);
    });
}

function c() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("C");
            resolve();
        }, 1000);
    });
}

function d() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("D");
            resolve();
        }, 1000);
    });
}

function test() {
    a()
        .then(() => b())
        .then(() => c())
        .then(() => d())
        .then(() => {
            console.log("완성");
        });
}
test();
  */

function step(name, fail = false) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log(`step${name}실행`);
            if (fail) {
                reject(new Error(`[${name}]에서 오류 발생`));
            } else {
                resolve();
            }
        }, 1000);
    });
}

async function testAsync() {
    try {
        await step("A");
        await step("B");
        await step("C", true);
        await step("D");
    } catch (error) {
        console.error("비동기 작업 중 에러 발생", error.message);
    } finally {
        console.log("done");
    }
}

testAsync();
