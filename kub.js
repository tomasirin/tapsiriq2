
let hesablaBtn = document.querySelector('#hesabla');
let neticeYeri = document.querySelector('#netice');


hesablaBtn.onclick = function() {

    let a = document.querySelector('#kub_a').value;
    let v = a * a * a;

    if (a !== "") {
        neticeYeri.innerHTML = v;
    } else {
        neticeYeri.innerHTML = "Rəqəm daxil edin!";
    }
}