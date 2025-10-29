const timer = {
    name: "park",
    timeout: function () {
        setTimeout(() => {
            console.log(this.name);
        }, 1000);
    },
};
timer.timeout();

class User {
    constructor(firstname, lastname) {
        this.firstname = firstname;
        this.lastname = lastname;
    }

    getFullName() {
        return `${this.firstname}, ${this.firstname}`;
    }
}
