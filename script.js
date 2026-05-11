function KirimData() {
    var name = document.getElementById("nama").value;
    var nim = document.getElementById("nim").value;
    var peminatan = "";
    var selectedPeminatan = document.querySelector('input[name="peminatan"]:checked');

    var Alamat = document.getElementById("alamat").value;
    var angkatan = document.getElementById("angkatan").value;
    var tanggal = document.getElementById("tanggal").value;

    alert(
        "Nama : " + name +
        "\nNIM : " + nim +
        "\nPeminatan : " + peminatan +
        "\nAlamat : " + Alamat +
        "\nAngkatan : " + angkatan +
        "\nTanggal : " + tanggal
    );
}