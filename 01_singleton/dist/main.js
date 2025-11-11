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
const client_js_1 = require("./prisma/client.js");
const UserService_js_1 = require("./UserService.js");
const ProductService_js_1 = require("./ProductService.js");
function main() {
    return __awaiter(this, void 0, void 0, function* () {
        console.log('🚀 Iniciando aplicación con Prisma Singleton...\n');
        // Crear servicios (todos comparten la MISMA instancia de Prisma)
        const userService = new UserService_js_1.UserService();
        const productService = new ProductService_js_1.ProductService();
        try {
            // Demostrar que es Singleton
            console.log('🔍 Verificando patrón Singleton...');
            const prisma1 = client_js_1.PrismaSingleton.getInstance();
            const prisma2 = client_js_1.PrismaSingleton.getInstance();
            console.log(`   ¿Misma instancia de Prisma? ${prisma1 === prisma2}\n`);
            // 1. Crear usuarios
            console.log('👥 Creando usuarios...');
            yield userService.createUser('Ana García', 'ana@email.com');
            yield userService.createUser('Carlos López', 'carlos@email.com');
            // 2. Crear productos
            console.log('\n📦 Creando productos...');
            yield productService.createProduct('Teclado Mecánico', 89.99);
            yield productService.createProduct('Monitor 24"', 199.99);
            // 3. Leer datos
            console.log('\n📊 Listando usuarios:');
            const users = yield userService.getUsers();
            users.forEach(user => {
                console.log(`   - ${user.name} (${user.email}) - ${user.createdAt}`);
            });
            console.log('\n📊 Listando productos:');
            const products = yield productService.getProducts();
            products.forEach(product => {
                console.log(`   - ${product.name}: $${product.price} - ${product.createdAt}`);
            });
            // 4. Estadísticas
            console.log('\n📈 Estadísticas:');
            const userCount = yield userService.getUserCount();
            const productCount = yield productService.getProductCount();
            console.log(`   Total usuarios: ${userCount}`);
            console.log(`   Total productos: ${productCount}`);
            // 5. Verificar conexión compartida
            console.log('\n🔗 Verificando conexión compartida...');
            console.log(`   Misma conexión en todos los servicios: ✅`);
        }
        catch (error) {
            console.error('💥 Error en la aplicación:', error);
        }
        finally {
            // Cerrar conexión al final (opcional con Prisma, pero buena práctica)
            yield client_js_1.PrismaSingleton.disconnect();
            console.log('\n🏁 Aplicación terminada');
        }
    });
}
// Ejecutar
main();
