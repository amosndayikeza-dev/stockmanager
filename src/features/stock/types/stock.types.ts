export type MovementType = 'IN' | 'OUT' | 'ADJUSTMENT';

export type MovementReason =
  | 'SUPPLIER_RESTOCK'      // Réassort fournisseur
  | 'CUSTOMER_RETURN'       // Retour client
  | 'POS_SALE'              // Vente caisse
  | 'B2B_SALE'              // Vente B2B
  | 'BREAKAGE_DAMAGE'       // Casse / Perte
  | 'EXPIRED_DLUO'          // Produit périmé
  | 'STORE_TRANSFER'        // Transfert boutique
  | 'SAMPLE_GIFT'           // Don / Échantillon
  | 'INVENTORY_AUDIT';      // Régularisation inventaire


  export interface StockMovement {
    id: string;
    productId: string;
    productName: string;     // Dénormalisation pour l'historique rapide
    type: MovementType;
    reason: MovementReason;
    quantity: number;
    stockBefore: number;
    stockAfter: number;
    referenceDocument?: string; // N° BL, Ticket
    notes?: string;
    createdAt: string;       // Date ISO
}