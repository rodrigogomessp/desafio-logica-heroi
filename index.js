class Hero {
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

    #getTipoAtaque() {
        switch (this.tipo) {
            case "mago":
                return "magia";
            case "guerreiro":
                return "espada";
            case "monge":
                return "artes marciais";
            case "ninja":
                return "shuriken";
            default:
                return "qualquer coisa";
        }
    }

    attack() {
        let ataque = this.#getTipoAtaque();
        console.log(`o ${this.tipo} ${this.nome} de ${this.idade} anos, atacou usando ${ataque}.`);
    }
}

const mago = new Hero("Joãozinho", 17, "mago");
const guerreiro = new Hero("Tião", 40, "guerreiro");
const monge = new Hero("Gladson", 27, "monge");
const ninja = new Hero("Gabriela", 21, "ninja");

mago.attack();
guerreiro.attack();
monge.attack();
ninja.attack();