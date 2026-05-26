
class contato {
    constructor(nome, email, telefone, contato) {
        this.nome = nome;
        this.email = email;
        this.telefone = telefone;
        this.contato = contato;
    }
}


function toggleSubmitButton(checkbox) {
    const btnEnviar = document.getElementById("btn-enviar");
    if (checkbox.checked) {
        btnEnviar.disabled = false;
    } else {
        btnEnviar.disabled = true;
    }
}


function Post(form) {
    event.preventDefault();

    let data = new contato(
        form.elements.namedItem("nome").value,
        form.elements.namedItem("email").value,
        form.elements.namedItem("telefone").value,
        form.elements.namedItem("contato").value
    );

    console.log(data);

    alert(
        "Obrigado " + data.nome +
        ", seus dados foram enviados com sucesso!"
    );

    form.reset();

    document.getElementById("btn-enviar").disabled = true;
}