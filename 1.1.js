function check() {

    document.body.style.fontFamily = "Arial";
    document.body.style.padding = "20px";

    let n = document.getElementById("num").value;
    let res = document.getElementById("res");

    if (isNaN(n) || n.trim() == "") {
        res.innerHTML = "Ошибка: это не число";
        res.style.color = "red";
        return;
    }

    n = Math.abs(parseInt(n));

    let first = n.toString()[0];
    let count = n.toString().length;

    res.innerHTML =
        "Количество цифр: " + count + "<br>" +
        "Первая цифра: " + first;

    res.style.color = "green";
}