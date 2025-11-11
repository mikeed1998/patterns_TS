import { prisma } from './prisma/client.js';


export class UserService {
    
    public async createUser(name: string, email: string): Promise<void> {
        try {
            await prisma.user.create({
                data: {
                    name,
                    email
                }
            });
            console.log(`👤 Usuario creado: ${name} (${email})`);
        } catch (error) {
            console.error('❌ Error creando usuario:', error);
            throw error;
        }
    }

    public async getUsers(): Promise<any[]> {
        try {
            const users = await prisma.user.findMany({
                orderBy: {
                    createdAt: 'desc'
                }
            });
            return users;
        } catch (error) {
            console.error('❌ Error obteniendo usuarios:', error);
            throw error;
        }
    }

    public async getUserCount(): Promise<number> {
        return await prisma.user.count();
    }
}