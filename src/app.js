function login(username, password) {
    if (username === "admin" && password === "123") {
        console.log("Login berhasil");
    } else {
        console.log("Login gagal");
    }
}

login("admin", "123");  