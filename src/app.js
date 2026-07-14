

function login(username, password) {
    if (username === "admin" && password === "123") {
        console.log("Login berhasil user");
        console.log("Login sukses");
feature-login
    } else {
        console.log("Login gagal");
    }
}

login("admin", "123");  

let tugas = [];

function tambahTugas(nama) {
    tugas.push(nama);
}

function lihatTugas() {
    console.log(tugas);
}

function hapusTugas(index) {
    tugas.splice(index, 1);
}

tambahTugas("Belajar Git");
lihatTugas();
feature-crud
let daftarTugas = [
    "Belajar Git",
    "Membuat Aplikasi",
    "Upload Project"
];

function cariTugas(kataKunci) {
    let hasil = daftarTugas.filter(tugas =>
        tugas.toLowerCase().includes(kataKunci.toLowerCase())
    );

    return hasil;
}

console.log(cariTugas("git"));
feature-search
