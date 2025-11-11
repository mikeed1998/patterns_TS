"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.prisma = exports.PrismaSingleton = void 0;
const client_1 = require("@prisma/client");
class PrismaSingleton {
    constructor() { } // Impide new PrismaSingleton()
    static getInstance() {
        if (!PrismaSingleton.instance) {
            console.log('🔄 Creando instancia única de Prisma Client...');
            PrismaSingleton.instance = new client_1.PrismaClient({
                log: ['query', 'info', 'warn', 'error'], // Opcional: ver logs
            });
            // Manejar eventos de conexión
            PrismaSingleton.setupConnectionHandlers();
        }
        return PrismaSingleton.instance;
    }
    static setupConnectionHandlers() {
        PrismaSingleton.instance.$connect()
            .then(() => {
            console.log('✅ Conectado a MySQL via Prisma');
        })
            .catch((error) => {
            console.error('❌ Error conectando con Prisma:', error);
        });
        // Manejar cierre graceful
        process.on('beforeExit', () => __awaiter(this, void 0, void 0, function* () {
            yield PrismaSingleton.disconnect();
        }));
        process.on('SIGINT', () => __awaiter(this, void 0, void 0, function* () {
            yield PrismaSingleton.disconnect();
            process.exit(0);
        }));
    }
    static disconnect() {
        return __awaiter(this, void 0, void 0, function* () {
            if (PrismaSingleton.instance) {
                yield PrismaSingleton.instance.$disconnect();
                console.log('🔌 Prisma Client desconectado');
            }
        });
    }
}
exports.PrismaSingleton = PrismaSingleton;
PrismaSingleton.isConnecting = false;
// Exportamos una instancia directa para fácil uso
exports.prisma = PrismaSingleton.getInstance();
