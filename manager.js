var Tarefa = /** @class */ (function () {
    function Tarefa(titulo, descricao) {
        this.data = new Date();
        this.titulo = titulo;
        this.descricao = descricao;
    }
    Tarefa.prototype.renderizar = function () {
        var card = document.createElement('div');
        card.innerHTML = "<strong>".concat(this.titulo, "</strong><br>").concat(this.descricao, " <br>Tarefa criada em: ").concat(this.data.toLocaleString());
        card.classList.add("tarefa-card");
        var checar = document.createElement('input');
        checar.type = "checkbox";
        card.appendChild(checar);
        checar.addEventListener('click', function () {
            card.classList.toggle("concluido");
        });
        return card;
    };
    return Tarefa;
}());
var btn = document.querySelector("#adicionarTarefa");
btn.addEventListener('click', function () {
    var _a;
    var titulo = document.querySelector("#titulo");
    var descricao = document.querySelector("#descricao");
    var card = new Tarefa(titulo.value, descricao.value);
    (_a = document.querySelector(".displayTarefas")) === null || _a === void 0 ? void 0 : _a.appendChild(card.renderizar());
});
