document.querySelector("button").addEventListener("click", function() {
    const birthdate = document.getElementById("birthdate").value;
    const result = document.getElementById("result");
    const today = new Date();
    const birthDate = new Date(birthdate);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    // menghitung umur, 0=tahun monthDiff=pengurangan bulan, 
    // apakah sudah melewati ulang tahun atau belum jika belum maka usia dikurang 1 tahun
    // jika sudah maka ditambah 1 tahun sesuai tahun sekarang
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    } 

    if (!birthdate) { //notifikasi jika user belum mengisi tanggal lahir 
        alert("please enter a form birthdate");
    }
    result.value = age;
});