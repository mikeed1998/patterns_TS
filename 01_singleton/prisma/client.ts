import { PrismaClient } from '@prisma/client';


export class PrismaSingleton {
    private static instance: PrismaClient;
    private static isConnecting: boolean = false;

    private constructor() {} // Impide new PrismaSingleton()

    public static getInstance(): PrismaClient {
        if (!PrismaSingleton.instance) {
            console.log('🔄 Creando instancia única de Prisma Client...');
            PrismaSingleton.instance = new PrismaClient({
                log: ['query', 'info', 'warn', 'error'], // Opcional: ver logs
            });

            // Manejar eventos de conexión
            PrismaSingleton.setupConnectionHandlers();
        }
        
        return PrismaSingleton.instance;
    }

    private static setupConnectionHandlers(): void {
        PrismaSingleton.instance.$connect()
            .then(() => {
                console.log('✅ Conectado a MySQL via Prisma');
            })
            .catch((error) => {
                console.error('❌ Error conectando con Prisma:', error);
            });

        // Manejar cierre graceful
        process.on('beforeExit', async () => {
            await PrismaSingleton.disconnect();
        });

        process.on('SIGINT', async () => {
            await PrismaSingleton.disconnect();
            process.exit(0);
        });
    }

    public static async disconnect(): Promise<void> {
        if (PrismaSingleton.instance) {
            await PrismaSingleton.instance.$disconnect();
            console.log('🔌 Prisma Client desconectado');
        }
    }
}

// Exportamos una instancia directa para fácil uso
export const prisma = PrismaSingleton.getInstance();