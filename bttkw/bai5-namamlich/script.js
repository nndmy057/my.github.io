
function doinam() {
    let year = parseInt(document.getElementById("year").value);

    if (isNaN(year) || year <= 0) {
        document.getElementById("result").innerText = "Năm không hợp lệ";
        return;
    }

    let can = ["Canh", "Tân", "Nhâm", "Quý", "Giáp",
               "Ất", "Bính", "Đinh", "Mậu", "Kỷ"];

    let chi = ["Thân", "Dậu", "Tuất", "Hợi", "Tý", "Sửu",
               "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi"];

    let namCan = year % 10;
    let namChi = year % 12;

    let ketqua = can[namCan] + " " + chi[namChi];

    document.getElementById("result").innerText =
        "Năm âm lịch là: " + ketqua;
}
