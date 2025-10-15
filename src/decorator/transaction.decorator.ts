import { TransactionManager } from 'src/transaction';
import { EntityManager } from 'typeorm';

export function Transactional() {
    return function (
        target: any,
        propertyKey: string,
        descriptor: PropertyDescriptor,
    ) {
        const originalMethod = descriptor.value;

        descriptor.value = async function (...args: any[]) {
            const transactionManager: TransactionManager = this.tm;
            if (!transactionManager) {
                throw new Error('TransactionManager not found in service');
            }

            return transactionManager.withTransaction(async (manager: EntityManager) => {
                return originalMethod.apply(this, [manager, ...args]);
            });
        };

        return descriptor;
    };
}