
function kiemtra() {
    let year = parseInt(document.getElementById("year").value);

    let isLeapYear = false;

    if (year % 400 == 0) {
        isLeapYear = true;
    } else {
        if (year % 4 == 0 && year % 100 != 0) {
            isLeapYear = true;
        } else {
            isLeapYear = false;
        }
    }

    if (isLeapYear == true) {
        document.getElementById("result").innerText =
            year + " là năm nhuận";
    } else {
        document.getElementById("result").innerText =
            year + " không phải là năm nhuận";
    }
}

function tinhngay() {
    let month = parseInt(document.getElementById("month").value);
    let year = parseInt(document.getElementById("year2").value);

    let ngay;

    switch (month) {
        case 1: case 3: case 5: case 7:
        case 8: case 10: case 12:
            ngay = 31;
            break;

        case 4: case 6: case 9: case 11:
            ngay = 30;
            break;

        case 2:
            if (year % 400 == 0 ||
                (year % 4 == 0 && year % 100 != 0)) {
                ngay = 29;
            } else {
                ngay = 28;
            }
            break;

        default:
            ngay = 0;
    }

    if (ngay == 0) {
        document.getElementById("result2").innerText =
            "Tháng không hợp lệ";
    } else {
        document.getElementById("result2").innerText =
            "Tháng " + month + " có " + ngay + " ngày";
    }
}
