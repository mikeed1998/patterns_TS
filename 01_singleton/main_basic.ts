

class Singleton {
    static #instance: Singleton;    // Campo privado

    private constructor() { }   // Impide new Singleton()

    public static get instance(): Singleton {   // Método estático que controla la creación
        if(!Singleton.#instance) {
             Singleton.#instance = new Singleton();
        }

        return Singleton.#instance;
    }

    public someBusinessLogic() { }
};

function clientCode() {
    const s1 = Singleton.instance;
    const s2 = Singleton.instance;
    const s3 = Singleton.instance;
    const s4 = Singleton.instance;
    const s5 = Singleton.instance;
    const s6 = Singleton.instance;
    const s7 = Singleton.instance;
    const s8 = Singleton.instance;

    if(s1 === s2 && s1 === s3 && s1 === s4 && s1 === s5 && s1 === s6 && s1 === s7 && s1 === s8) {
        console.log('Singleton works, both variables contain the same instance.');
    } else {
        console.log("Singleton failed, variables contain different instances.");
    }
}

clientCode();


