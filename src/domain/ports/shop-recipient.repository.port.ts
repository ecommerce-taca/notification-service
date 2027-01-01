export abstract class ShopRecipientRepositoryPort {
  abstract upsertOwner(shopId: string, userId: string, version: number): Promise<void>;
  abstract findOwner(shopId: string): Promise<string | null>;
}

