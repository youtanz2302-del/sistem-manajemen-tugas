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