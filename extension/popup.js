document.getElementById("load").onclick = async () => {
    let res = await fetch("http://localhost:5000/api/activity");
    let data = await res.json();

    let output = "";
    data.forEach(item => {
        output += `${item.site} - ${(item.time / 60000).toFixed(2)} mins <br>`;
    });

    document.getElementById("data").innerHTML = output;
};