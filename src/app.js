function login(username, password) {
    if (username === "admin" && password === "123") {
        console.log("Login sukses");
    } else {
        console.log("Login gagal");
    }
}

login("admin", "123");  