
function xemgia() {
    let ten = document.getElementById("ten_hoa_qua").value;

    let gia;

    switch (ten.toLowerCase().trim()) {
        case "ổi":
            gia = 20000;
            break;

        case "dưa hấu":
            gia = 20000;
            break;

        case "táo":
            gia = 30000;
            break;

        case "cam":
            gia = 40000;
            break;

        case "chôm chôm":
            gia = 40000;
            break;

        case "măng cụt":
            gia = 50000;
            break;

        default:
            gia = 0;
    }

    if (gia == 0) {
        document.getElementById("result").innerText =
            "Tìm không thấy";
    } else {
        document.getElementById("result").innerText =
            gia + " VNĐ/kg";
    }
}
