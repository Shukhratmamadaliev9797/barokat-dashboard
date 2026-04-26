export declare abstract class Extender {
    id: number;
    createdAt: Date;
    updatedAt: Date;
    deletedAt?: Date;
    isActive: boolean;
}
export declare abstract class PaymentExtender extends Extender {
    amount: number;
}
