import fs from 'fs';
import path from 'path';

const filePath = path.join(process.cwd(), 'src', 'data', 'medications.ts');
let content = fs.readFileSync(filePath, 'utf8');

// A mapping of active ingredients to common commercial names in Brazil
const commercialNamesMap = {
  "Amoxicilina": ["Amoxil", "Velamox", "Novamox"],
  "Azitromicina": ["Astro", "Zithromax", "Zitromax"],
  "Atenolol": ["Angipress", "Atenol", "Atenobal"],
  "Ácido Acetilsalicílico": ["Aspirina", "AAS", "Somalgina"],
  "Formoterol + Budesonida": ["Alenia", "Symbicort", "Foraseq"],
  "Cloridrato de Amitriptilina": ["Tryptanol", "Amytril", "Neo Amitriptilin"],
  "Besilato de Anlodipino": ["Pressat", "Cordarex", "Amlocor"],
  "Alprazolam": ["Frontal", "Apraz", "Zoldac"],
  "Aciclovir": ["Zovirax", "Ezopen", "Aciclor"],
  "Alopurinol": ["Zyloric", "Lopurax"],
  "Fumarato de Bisoprolol": ["Concor", "Iccor", "Bisotens"],
  "Bromazepam": ["Lexotan", "Somalium", "Novazepam"],
  "Butilbrometo de escopolamina": ["Buscopan", "Neocopan"],
  "Butilbrometo de Escopolamina": ["Buscopan", "Neocopan"],
  "Sulfametoxazol + Trimetoprima": ["Bactrim", "Infectrin", "Bac-Sulfa"],
  "Benzilpenicilina Benzatina": ["Benzetacil", "Bepeben"],
  "Betametasona": ["Celestone", "Diprospan", "Beta-Long"],
  "Baclofeno": ["Lioresal", "Baclon"],
  "Bezafibrato": ["Cedur", "Bezalip"],
  "Bromoprida": ["Digesan", "Plamet", "Pridecil"],
  "Budesonida": ["Busonid", "Noex", "Miflonide"],
  "Captopril": ["Capoten", "Capotril"],
  "Cefalexina": ["Keflex", "Cefacimed"],
  "Clonazepam": ["Rivotril", "Clonotril"],
  "Cloridrato de Ciprofloxacino": ["Cipro", "Quinoflox"],
  "Bromidrato de Citalopram": ["Cipramil", "Procimax"],
  "Claritromicina": ["Klaricid", "Claritrom"],
  "Carvedilol": ["Coreg", "Ictus", "Karvil"],
  "Cetoconazol": ["Nizoral", "Cetonax"],
  "Cloridrato de Ciclobenzaprina": ["Miosan", "Musculare"],
  "Cilostazol": ["Vasativ", "Cebralat"],
  "Diazepam": ["Valium", "Dienpax"],
  "Diclofenaco": ["Cataflam", "Voltaren"],
  "Dipirona Sódica": ["Novalgina", "Lisador", "Neosaldina"],
  "Dexametasona": ["Decadron", "Dexason"],
  "Domperidona": ["Motilium", "Peridal"],
  "Cloridrato de Duloxetina": ["Cymbalta", "Velija"],
  "Maleato de Dexclorfeniramina": ["Polaramine", "Histamin"],
  "Digoxina": ["Digoxina"],
  "Diosmina + Hesperidina": ["Daflon", "Venaflon"],
  "Mesilato de Doxazosina": ["Cardura", "Duomo"],
  "Maleato de Enalapril": ["Renitec", "Enalabal"],
  "Oxalato de Escitalopram": ["Lexapro", "Exodus"],
  "Esomeprazol": ["Nexium", "Esop"],
  "Espironolactona": ["Aldactone", "Diacqua"],
  "Ezetimiba": ["Zetia", "Zient"],
  "Eritromicina": ["Ilosone", "Eritrex"],
  "Maytenus ilicifolia": ["Espinheira Santa"],
  "Estriol": ["Ovestrion", "Stele"],
  "Enoxaparina Sódica": ["Clexane", "Versa"],
  "Cloridrato de Fluoxetina": ["Prozac", "Daforin"],
  "Furosemida": ["Lasix", "Neosemid"],
  "Finasterida": ["Propecia", "Proscar"],
  "Fluconazol": ["Zoltec", "Triazol"],
  "Cloridrato de Fexofenadina": ["Allegra", "Fexx"],
  "Propionato de Fluticasona": ["Flixonase", "Avamys"],
  "Fenitoína": ["Hidantal", "Epelin"]
};

// We will use a regex to match each medication object and inject commercialNames
// if it doesn't already exist.

const updatedContent = content.replace(/("activeIngredient":\s*"([^"]+)",)/g, (match, p1, p2) => {
  if (commercialNamesMap[p2]) {
    const names = commercialNamesMap[p2].map(n => `"${n}"`).join(', ');
    return `${p1}\n    "commercialNames": [${names}],`;
  }
  return match;
});

fs.writeFileSync(filePath, updatedContent, 'utf8');
console.log('Medications updated with commercial names.');
