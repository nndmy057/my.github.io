
function tinhlai() {
    let vay = parseFloat(document.getElementById("tienvay").value);
    let lai = parseFloat(document.getElementById("laisuat").value);
    let nam = parseInt(document.getElementById("sonam").value);

    if (isNaN(vay) || isNaN(lai) || isNaN(nam) || vay < 0 || lai < 0 || nam < 0) {
        document.getElementById("result").innerText = "Kiểm tra lại thông tin xem";
        return;
    }

    let tien = vay + nam * (vay * lai / 100);

    document.getElementById("result").innerText =
        `Sau ${nam} năm, số tiền cả gốc lẫn lãi phải trả là: ${tien} (triệu đồng)`;
}
