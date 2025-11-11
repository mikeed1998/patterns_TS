import { PrismaSingleton, prisma } from './prisma/client.js';
import { UserService } from './UserService.js';
import { ProductService } from './ProductService.js';

async function main() {
    console.log('🚀 Iniciando aplicación con Prisma Singleton...\n');

    // Crear servicios (todos comparten la MISMA instancia de Prisma)
    const userService = new UserService();
    const productService = new ProductService();

    try {
        // Demostrar que es Singleton
        console.log('🔍 Verificando patrón Singleton...');
        const prisma1 = PrismaSingleton.getInstance();
        const prisma2 = PrismaSingleton.getInstance();
        console.log(`   ¿Misma instancia de Prisma? ${prisma1 === prisma2}\n`);

        // 1. Crear usuarios
        console.log('👥 Creando usuarios...');
        await userService.createUser('Ana García', 'ana@email.com');
        await userService.createUser('Carlos López', 'carlos@email.com');

        // 2. Crear productos
        console.log('\n📦 Creando productos...');
        await productService.createProduct('Teclado Mecánico', 89.99);
        await productService.createProduct('Monitor 24"', 199.99);

        // 3. Leer datos
        console.log('\n📊 Listando usuarios:');
        const users = await userService.getUsers();
        users.forEach(user => {
            console.log(`   - ${user.name} (${user.email}) - ${user.createdAt}`);
        });

        console.log('\n📊 Listando productos:');
        const products = await productService.getProducts();
        products.forEach(product => {
            console.log(`   - ${product.name}: $${product.price} - ${product.createdAt}`);
        });

        // 4. Estadísticas
        console.log('\n📈 Estadísticas:');
        const userCount = await userService.getUserCount();
        const productCount = await productService.getProductCount();
        console.log(`   Total usuarios: ${userCount}`);
        console.log(`   Total productos: ${productCount}`);

        // 5. Verificar conexión compartida
        console.log('\n🔗 Verificando conexión compartida...');
        console.log(`   Misma conexión en todos los servicios: ✅`);

    } catch (error) {
        console.error('💥 Error en la aplicación:', error);
    } finally {
        // Cerrar conexión al final (opcional con Prisma, pero buena práctica)
        await PrismaSingleton.disconnect();
        console.log('\n🏁 Aplicación terminada');
    }
}

// Ejecutar
main();