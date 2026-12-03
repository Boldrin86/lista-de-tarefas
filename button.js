

function adicionarTarefa(){
    
    let campo = document.getElementById
    //Acessa um campo no HTML
    ("tarefa");
    
    let texto = campo.value.trim();
    //a função TRIM, remove espaços à direita e a esquerda da String
    if(texto===""){
        alert("Digite uma tarefa!");
        return;
    }

    let li = document.createElement("li");
    //Cria uma nova tag no HTML sem precisar acessa-lo

    let span = document.createElement("span");
    span.textContent = texto; 
    //span é como um separador

    span.addEventListener("click", function(){
        span.classList.toggle("concluída");
        //Monitora seus clicks/digitações enquanto o site estiver aberto
    });
    //let, var e const: servem para criar variáveis
    let btnExcluir = document.createElement("button");
    btnExcluir.textContent = "Excluir Tarefa";
    btnExcluir.classList.add("excluir");

    btnExcluir.addEventListener("click", function(){
        li.remove();
    })

    li.appendChild(span);
    li.appendChild(btnExcluir);
    //Adiciona elementos ou cria estruturas HTML = cria um nó

    document.getElementById("lista").appendChild(li);
    
    campo.value="";
    campo.focus();

}