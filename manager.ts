class Tarefa{
    data: Date;
    titulo: string;
    descricao: string;

    constructor(titulo: string, descricao: string,){
        this.data = new Date()
        this.titulo = titulo;
        this.descricao = descricao;
    }

    renderizar(){
        const card = document.createElement('div') as HTMLDivElement;
        card.innerHTML = `<strong>${this.titulo}</strong><br>${this.descricao} <br>Tarefa criada em: ${this.data.toLocaleString()}`;
        card.classList.add("tarefa-card");

        const checar = document.createElement('input') as HTMLInputElement;
        checar.type = "checkbox";

        card.appendChild(checar);

        checar.addEventListener('click', () =>{
            card.classList.toggle("concluido");
        })

        return card;
    }
}

const btn = document.querySelector("#adicionarTarefa") as HTMLButtonElement;

btn.addEventListener('click', () => {
    const titulo = document.querySelector("#titulo") as HTMLInputElement;
    const descricao = document.querySelector("#descricao") as HTMLInputElement;

    const card = new Tarefa(titulo.value, descricao.value);
    document.querySelector(".displayTarefas")?.appendChild(card.renderizar());
})