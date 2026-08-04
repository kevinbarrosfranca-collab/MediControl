export interface DosageInfo {
  adults: string;
  children?: string;
  elderly?: string;
  adjustments?: string;
}

export interface Medication {
  id: string;
  name: string;
  activeIngredient: string;
  commercialNames?: string[];
  indications: string;
  howToUse: DosageInfo;
  sideEffects: string;
  contraindications: string;
  storageInstructions?: string;
}
