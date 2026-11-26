
function tinhsongay() {
    let thang = parseInt(document.getElementById("thang").value);

    let ngay;

    switch (thang) {
        case 1: case 3: case 5: case 7:
        case 8: case 10: case 12:
            ngay = 31;
            break;

        case 4: case 6: case 9: case 11:
            ngay = 30;
            break;

        case 2:
            ngay = "28 hoặc 29";
            break;

        default:
            ngay = 0;
    }

    if (ngay == 0) {
        document.getElementById("result").innerText =
            "Tháng không hợp lệ";
    } else {
        document.getElementById("result").innerText =
            "Tháng " + thang + " có " + ngay + " ngày";
    }
}
