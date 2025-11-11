import { prisma } from './prisma/client'


export class ProductService {
    
    public async createProduct(name: string, price: number): Promise<void> {
        try {
            await prisma.product.create({
                data: {
                    name,
                    price
                }
            });
            console.log(`📦 Producto creado: ${name} ($${price})`);
        } catch (error) {
            console.error('❌ Error creando producto:', error);
            throw error;
        }
    }

    public async getProducts(): Promise<any[]> {
        try {
            const products = await prisma.product.findMany({
                orderBy: {
                    createdAt: 'desc'
                }
            });
            return products;
        } catch (error) {
            console.error('❌ Error obteniendo productos:', error);
            throw error;
        }
    }

    public async getProductCount(): Promise<number> {
        return await prisma.product.count();
    }
}