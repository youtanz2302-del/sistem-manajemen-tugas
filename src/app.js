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
