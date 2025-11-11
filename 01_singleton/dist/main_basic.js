"use strict";
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var _a, _Singleton_instance;
class Singleton {
    constructor() { } // Impide new Singleton()
    static get instance() {
        if (!__classPrivateFieldGet(_a, _a, "f", _Singleton_instance)) {
            __classPrivateFieldSet(_a, _a, new _a(), "f", _Singleton_instance);
        }
        return __classPrivateFieldGet(_a, _a, "f", _Singleton_instance);
    }
    someBusinessLogic() { }
}
_a = Singleton;
_Singleton_instance = { value: void 0 }; // Campo privado
;
function clientCode() {
    const s1 = Singleton.instance;
    const s2 = Singleton.instance;
    const s3 = Singleton.instance;
    const s4 = Singleton.instance;
    const s5 = Singleton.instance;
    const s6 = Singleton.instance;
    const s7 = Singleton.instance;
    const s8 = Singleton.instance;
    if (s1 === s2 && s1 === s3 && s1 === s4 && s1 === s5 && s1 === s6 && s1 === s7 && s1 === s8) {
        console.log('Singleton works, both variables contain the same instance.');
    }
    else {
        console.log("Singleton failed, variables contain different instances.");
    }
}
clientCode();
