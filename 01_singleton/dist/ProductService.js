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
exports.ProductService = void 0;
const client_1 = require("./prisma/client");
class ProductService {
    createProduct(name, price) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                yield client_1.prisma.product.create({
                    data: {
                        name,
                        price
                    }
                });
                console.log(`📦 Producto creado: ${name} ($${price})`);
            }
            catch (error) {
                console.error('❌ Error creando producto:', error);
                throw error;
            }
        });
    }
    getProducts() {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const products = yield client_1.prisma.product.findMany({
                    orderBy: {
                        createdAt: 'desc'
                    }
                });
                return products;
            }
            catch (error) {
                console.error('❌ Error obteniendo productos:', error);
                throw error;
            }
        });
    }
    getProductCount() {
        return __awaiter(this, void 0, void 0, function* () {
            return yield client_1.prisma.product.count();
        });
    }
}
exports.ProductService = ProductService;
