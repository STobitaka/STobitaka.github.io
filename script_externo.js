//for(let i = 0; i < 5; i++){
//    console.log(i);
//}

let form = document.getElementById("id_formulario");

form.addEventListener("submit", evento => {
    evento.preventDefault();

    let nome = document.getElementById("id_nome").value;
    let email = document.getElementById("id_email").value;
    let idade = document.getElementById("id_idade").value;
    let radio = document.querySelector('input[name="radio_s"]:checked').value;

    console.log();

    let checkbox = document.querySelectorAll('input[name="checkbox_tech]');
    let checks_selecionados = "Checkboxes selecionados: ";
    for(let i = 0; i < checkbox.length; i++){
        console.log(checkbox[i]);
        if(checkbox[i].checked){
            checks_selecionados += ` ${checkbox[i].value} `;
        }
    }

    console.log(checks_selecionados)

    let bloco = document.createElement("div");
    bloco.setAttribute("class", "caixa");
    bloco.innerHTML =
    `${nome}  ${email}  ${idade}  ${radio}  ${checks_selecionados}`;
    document.body.appendChild(bloco);
});

