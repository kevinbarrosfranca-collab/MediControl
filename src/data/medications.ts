import { Medication } from '../types';

export const medications: Medication[] = [
  {
    "id": "a1",
    "name": "Amoxicilina",
    "activeIngredient": "Amoxicilina",
    "commercialNames": ["Amoxil", "Velamox", "Novamox"],
    "indications": "Infecções bacterianas",
    "howToUse": {
      "adults": "A dose varia conforme a gravidade da infecção. Geralmente 1 a 2 comprimidos ao dia ou a cada 8-12 horas.",
      "children": "A dose deve ser calculada com base no peso corporal (mg/kg/dia).",
      "elderly": "Mesma dose de adultos, avaliando a função renal.",
      "adjustments": "Pode ser necessário ajuste de dose em pacientes com insuficiência renal ou hepática."
    },
    "sideEffects": "Náuseas, vômitos, diarreia, dor abdominal e possíveis reações alérgicas na pele.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "a2",
    "name": "Azitromicina",
    "activeIngredient": "Azitromicina",
    "commercialNames": ["Astro", "Zithromax", "Zitromax"],
    "indications": "Infecções respiratórias",
    "howToUse": {
      "adults": "A posologia deve ser determinada pelo médico de acordo com a condição clínica.",
      "children": "A segurança e eficácia devem ser avaliadas pelo pediatra.",
      "elderly": "Pode ser necessário iniciar com doses menores devido à sensibilidade aumentada.",
      "adjustments": "Consultar o médico para ajustes em caso de problemas renais ou hepáticos."
    },
    "sideEffects": "Pode causar reações adversas leves. Em caso de sintomas persistentes, procure um médico.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "a3",
    "name": "Atenolol",
    "activeIngredient": "Atenolol",
    "commercialNames": ["Angipress", "Atenol", "Atenobal"],
    "indications": "Hipertensão",
    "howToUse": {
      "adults": "Geralmente 1 comprimido ao dia, tomado no mesmo horário.",
      "children": "Uso não recomendado, exceto sob estrita orientação de um especialista.",
      "elderly": "Recomenda-se iniciar com a menor dose possível e ajustar conforme a resposta clínica.",
      "adjustments": "Ajustes podem ser necessários dependendo da função renal e hepática do paciente."
    },
    "sideEffects": "Tontura, dor de cabeça, fadiga, hipotensão (pressão baixa) e, em alguns casos, tosse seca ou inchaço nos tornozelos.",
    "contraindications": "Hipotensão grave, choque cardiogênico, gravidez (para alguns anti-hipertensivos) e alergia aos componentes."
  },
  {
    "id": "a4",
    "name": "Aspirina",
    "activeIngredient": "Ácido Acetilsalicílico",
    "commercialNames": ["Aspirina", "AAS", "Somalgina"],
    "indications": "Dor, febre, inflamação",
    "howToUse": {
      "adults": "1 comprimido a cada 6 a 8 horas, dependendo da intensidade da dor ou febre.",
      "children": "Dose baseada no peso corporal (ex: 10 a 15 mg/kg por dose).",
      "elderly": "Usar a menor dose eficaz pelo menor tempo possível para evitar efeitos adversos.",
      "adjustments": "Evitar uso prolongado em pacientes com problemas renais ou hepáticos."
    },
    "sideEffects": "Desconforto gástrico, azia, náusea. O uso prolongado pode causar problemas renais ou gástricos.",
    "contraindications": "Úlcera gástrica ativa, sangramento gastrointestinal, insuficiência renal grave e alergia aos componentes."
  },
  {
    "id": "a5",
    "name": "Alenia",
    "activeIngredient": "Formoterol + Budesonida",
    "commercialNames": ["Alenia", "Symbicort", "Foraseq"],
    "indications": "Asma",
    "howToUse": {
      "adults": "1 comprimido ao dia (antialérgicos) ou inalações conforme a prescrição médica.",
      "children": "Doses pediátricas específicas por idade e peso. Xaropes são mais indicados.",
      "elderly": "Mesma dose de adultos. Atenção aos efeitos sedativos de alguns antialérgicos.",
      "adjustments": "Sem ajustes específicos na maioria dos casos, exceto insuficiência renal grave para alguns."
    },
    "sideEffects": "Sonolência (em antialérgicos de primeira geração), boca seca, taquicardia leve (broncodilatadores).",
    "contraindications": "Crise de asma aguda (para medicamentos preventivos) e alergia aos componentes."
  },
  {
    "id": "a6",
    "name": "Amitriptilina",
    "activeIngredient": "Cloridrato de Amitriptilina",
    "commercialNames": ["Tryptanol", "Amytril", "Neo Amitriptilin"],
    "indications": "Depressão",
    "howToUse": {
      "adults": "A dose deve ser individualizada. Geralmente inicia-se com uma dose baixa que é aumentada gradualmente.",
      "children": "Uso restrito e apenas sob prescrição e acompanhamento de neuropediatra ou psiquiatra infantil.",
      "elderly": "Iniciar com metade da dose habitual devido à maior sensibilidade aos efeitos no sistema nervoso.",
      "adjustments": "Redução de dose recomendada em caso de insuficiência hepática ou renal."
    },
    "sideEffects": "Sonolência, tontura, boca seca, alterações de peso, disfunção sexual e alterações no sono.",
    "contraindications": "Uso concomitante com inibidores da MAO, glaucoma de ângulo fechado e hipersensibilidade."
  },
  {
    "id": "a7",
    "name": "Anlodipino",
    "activeIngredient": "Besilato de Anlodipino",
    "commercialNames": ["Pressat", "Cordarex", "Amlocor"],
    "indications": "Hipertensão",
    "howToUse": {
      "adults": "Geralmente 1 comprimido ao dia, tomado no mesmo horário.",
      "children": "Uso não recomendado, exceto sob estrita orientação de um especialista.",
      "elderly": "Recomenda-se iniciar com a menor dose possível e ajustar conforme a resposta clínica.",
      "adjustments": "Ajustes podem ser necessários dependendo da função renal e hepática do paciente."
    },
    "sideEffects": "Tontura, dor de cabeça, fadiga, hipotensão (pressão baixa) e, em alguns casos, tosse seca ou inchaço nos tornozelos.",
    "contraindications": "Hipotensão grave, choque cardiogênico, gravidez (para alguns anti-hipertensivos) e alergia aos componentes."
  },
  {
    "id": "a8",
    "name": "Alprazolam",
    "activeIngredient": "Alprazolam",
    "commercialNames": ["Frontal", "Apraz", "Zoldac"],
    "indications": "Ansiedade",
    "howToUse": {
      "adults": "A dose deve ser individualizada. Geralmente inicia-se com uma dose baixa que é aumentada gradualmente.",
      "children": "Uso restrito e apenas sob prescrição e acompanhamento de neuropediatra ou psiquiatra infantil.",
      "elderly": "Iniciar com metade da dose habitual devido à maior sensibilidade aos efeitos no sistema nervoso.",
      "adjustments": "Redução de dose recomendada em caso de insuficiência hepática ou renal."
    },
    "sideEffects": "Sonolência, tontura, boca seca, alterações de peso, disfunção sexual e alterações no sono.",
    "contraindications": "Uso concomitante com inibidores da MAO, glaucoma de ângulo fechado e hipersensibilidade."
  },
  {
    "id": "a9",
    "name": "Aciclovir",
    "activeIngredient": "Aciclovir",
    "commercialNames": ["Zovirax", "Ezopen", "Aciclor"],
    "indications": "Infecções virais (Herpes)",
    "howToUse": {
      "adults": "A dose varia conforme a gravidade da infecção. Geralmente 1 a 2 comprimidos ao dia ou a cada 8-12 horas.",
      "children": "A dose deve ser calculada com base no peso corporal (mg/kg/dia).",
      "elderly": "Mesma dose de adultos, avaliando a função renal.",
      "adjustments": "Pode ser necessário ajuste de dose em pacientes com insuficiência renal ou hepática."
    },
    "sideEffects": "Náuseas, vômitos, diarreia, dor abdominal e possíveis reações alérgicas na pele.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "a10",
    "name": "Alopurinol",
    "activeIngredient": "Alopurinol",
    "commercialNames": ["Zyloric", "Lopurax"],
    "indications": "Gota, ácido úrico alto",
    "howToUse": {
      "adults": "1 comprimido a cada 6 a 8 horas, dependendo da intensidade da dor ou febre.",
      "children": "Dose baseada no peso corporal (ex: 10 a 15 mg/kg por dose).",
      "elderly": "Usar a menor dose eficaz pelo menor tempo possível para evitar efeitos adversos.",
      "adjustments": "Evitar uso prolongado em pacientes com problemas renais ou hepáticos."
    },
    "sideEffects": "Desconforto gástrico, azia, náusea. O uso prolongado pode causar problemas renais ou gástricos.",
    "contraindications": "Úlcera gástrica ativa, sangramento gastrointestinal, insuficiência renal grave e alergia aos componentes."
  },
  {
    "id": "b11",
    "name": "Bisoprolol",
    "activeIngredient": "Fumarato de Bisoprolol",
    "commercialNames": ["Concor", "Iccor", "Bisotens"],
    "indications": "Hipertensão",
    "howToUse": {
      "adults": "Geralmente 1 comprimido ao dia, tomado no mesmo horário.",
      "children": "Uso não recomendado, exceto sob estrita orientação de um especialista.",
      "elderly": "Recomenda-se iniciar com a menor dose possível e ajustar conforme a resposta clínica.",
      "adjustments": "Ajustes podem ser necessários dependendo da função renal e hepática do paciente."
    },
    "sideEffects": "Tontura, dor de cabeça, fadiga, hipotensão (pressão baixa) e, em alguns casos, tosse seca ou inchaço nos tornozelos.",
    "contraindications": "Hipotensão grave, choque cardiogênico, gravidez (para alguns anti-hipertensivos) e alergia aos componentes."
  },
  {
    "id": "b12",
    "name": "Bromazepam",
    "activeIngredient": "Bromazepam",
    "commercialNames": ["Lexotan", "Somalium", "Novazepam"],
    "indications": "Ansiedade",
    "howToUse": {
      "adults": "A dose deve ser individualizada. Geralmente inicia-se com uma dose baixa que é aumentada gradualmente.",
      "children": "Uso restrito e apenas sob prescrição e acompanhamento de neuropediatra ou psiquiatra infantil.",
      "elderly": "Iniciar com metade da dose habitual devido à maior sensibilidade aos efeitos no sistema nervoso.",
      "adjustments": "Redução de dose recomendada em caso de insuficiência hepática ou renal."
    },
    "sideEffects": "Sonolência, tontura, boca seca, alterações de peso, disfunção sexual e alterações no sono.",
    "contraindications": "Uso concomitante com inibidores da MAO, glaucoma de ângulo fechado e hipersensibilidade."
  },
  {
    "id": "b13",
    "name": "Buscopan",
    "activeIngredient": "Butilbrometo de escopolamina",
    "commercialNames": ["Buscopan", "Neocopan"],
    "indications": "Cólicas",
    "howToUse": {
      "adults": "1 comprimido a cada 6 a 8 horas, dependendo da intensidade da dor ou febre.",
      "children": "Dose baseada no peso corporal (ex: 10 a 15 mg/kg por dose).",
      "elderly": "Usar a menor dose eficaz pelo menor tempo possível para evitar efeitos adversos.",
      "adjustments": "Evitar uso prolongado em pacientes com problemas renais ou hepáticos."
    },
    "sideEffects": "Desconforto gástrico, azia, náusea. O uso prolongado pode causar problemas renais ou gástricos.",
    "contraindications": "Úlcera gástrica ativa, sangramento gastrointestinal, insuficiência renal grave e alergia aos componentes."
  },
  {
    "id": "b14",
    "name": "Bactrim",
    "activeIngredient": "Sulfametoxazol + Trimetoprima",
    "commercialNames": ["Bactrim", "Infectrin", "Bac-Sulfa"],
    "indications": "Infecções bacterianas",
    "howToUse": {
      "adults": "A dose varia conforme a gravidade da infecção. Geralmente 1 a 2 comprimidos ao dia ou a cada 8-12 horas.",
      "children": "A dose deve ser calculada com base no peso corporal (mg/kg/dia).",
      "elderly": "Mesma dose de adultos, avaliando a função renal.",
      "adjustments": "Pode ser necessário ajuste de dose em pacientes com insuficiência renal ou hepática."
    },
    "sideEffects": "Náuseas, vômitos, diarreia, dor abdominal e possíveis reações alérgicas na pele.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "b15",
    "name": "Benzetacil",
    "activeIngredient": "Benzilpenicilina Benzatina",
    "commercialNames": ["Benzetacil", "Bepeben"],
    "indications": "Infecções bacterianas",
    "howToUse": {
      "adults": "A dose varia conforme a gravidade da infecção. Geralmente 1 a 2 comprimidos ao dia ou a cada 8-12 horas.",
      "children": "A dose deve ser calculada com base no peso corporal (mg/kg/dia).",
      "elderly": "Mesma dose de adultos, avaliando a função renal.",
      "adjustments": "Pode ser necessário ajuste de dose em pacientes com insuficiência renal ou hepática."
    },
    "sideEffects": "Náuseas, vômitos, diarreia, dor abdominal e possíveis reações alérgicas na pele.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "b16",
    "name": "Betametasona",
    "activeIngredient": "Betametasona",
    "commercialNames": ["Celestone", "Diprospan", "Beta-Long"],
    "indications": "Inflamação, alergias",
    "howToUse": {
      "adults": "1 comprimido a cada 6 a 8 horas, dependendo da intensidade da dor ou febre.",
      "children": "Dose baseada no peso corporal (ex: 10 a 15 mg/kg por dose).",
      "elderly": "Usar a menor dose eficaz pelo menor tempo possível para evitar efeitos adversos.",
      "adjustments": "Evitar uso prolongado em pacientes com problemas renais ou hepáticos."
    },
    "sideEffects": "Desconforto gástrico, azia, náusea. O uso prolongado pode causar problemas renais ou gástricos.",
    "contraindications": "Úlcera gástrica ativa, sangramento gastrointestinal, insuficiência renal grave e alergia aos componentes."
  },
  {
    "id": "b17",
    "name": "Baclofeno",
    "activeIngredient": "Baclofeno",
    "commercialNames": ["Lioresal", "Baclon"],
    "indications": "Espasmos musculares",
    "howToUse": {
      "adults": "A posologia deve ser determinada pelo médico de acordo com a condição clínica.",
      "children": "A segurança e eficácia devem ser avaliadas pelo pediatra.",
      "elderly": "Pode ser necessário iniciar com doses menores devido à sensibilidade aumentada.",
      "adjustments": "Consultar o médico para ajustes em caso de problemas renais ou hepáticos."
    },
    "sideEffects": "Pode causar reações adversas leves. Em caso de sintomas persistentes, procure um médico.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "b18",
    "name": "Bezafibrato",
    "activeIngredient": "Bezafibrato",
    "commercialNames": ["Cedur", "Bezalip"],
    "indications": "Colesterol e triglicerídeos altos",
    "howToUse": {
      "adults": "Geralmente 1 comprimido ao dia, tomado no mesmo horário.",
      "children": "Uso não recomendado, exceto sob estrita orientação de um especialista.",
      "elderly": "Recomenda-se iniciar com a menor dose possível e ajustar conforme a resposta clínica.",
      "adjustments": "Ajustes podem ser necessários dependendo da função renal e hepática do paciente."
    },
    "sideEffects": "Tontura, dor de cabeça, fadiga, hipotensão (pressão baixa) e, em alguns casos, tosse seca ou inchaço nos tornozelos.",
    "contraindications": "Hipotensão grave, choque cardiogênico, gravidez (para alguns anti-hipertensivos) e alergia aos componentes."
  },
  {
    "id": "b19",
    "name": "Bromoprida",
    "activeIngredient": "Bromoprida",
    "commercialNames": ["Digesan", "Plamet", "Pridecil"],
    "indications": "Náuseas e vômitos",
    "howToUse": {
      "adults": "1 comprimido ou cápsula ao dia (em jejum para protetores gástricos) ou conforme os sintomas.",
      "children": "Dose baseada no peso corporal, utilizando preferencialmente formulações líquidas.",
      "elderly": "Mesma dose de adultos, sem necessidade de ajustes na maioria dos casos.",
      "adjustments": "Em caso de insuficiência hepática grave, a dose máxima diária pode ser reduzida."
    },
    "sideEffects": "Dor de cabeça, constipação ou diarreia leve, dor abdominal e gases.",
    "contraindications": "Hipersensibilidade aos componentes da fórmula. Alguns são contraindicados na gravidez."
  },
  {
    "id": "b20",
    "name": "Budesonida",
    "activeIngredient": "Budesonida",
    "commercialNames": ["Busonid", "Noex", "Miflonide"],
    "indications": "Asma, rinite",
    "howToUse": {
      "adults": "1 comprimido ao dia (antialérgicos) ou inalações conforme a prescrição médica.",
      "children": "Doses pediátricas específicas por idade e peso. Xaropes são mais indicados.",
      "elderly": "Mesma dose de adultos. Atenção aos efeitos sedativos de alguns antialérgicos.",
      "adjustments": "Sem ajustes específicos na maioria dos casos, exceto insuficiência renal grave para alguns."
    },
    "sideEffects": "Sonolência (em antialérgicos de primeira geração), boca seca, taquicardia leve (broncodilatadores).",
    "contraindications": "Crise de asma aguda (para medicamentos preventivos) e alergia aos componentes."
  },
  {
    "id": "c21",
    "name": "Captopril",
    "activeIngredient": "Captopril",
    "commercialNames": ["Capoten", "Capotril"],
    "indications": "Hipertensão",
    "howToUse": {
      "adults": "Geralmente 1 comprimido ao dia, tomado no mesmo horário.",
      "children": "Uso não recomendado, exceto sob estrita orientação de um especialista.",
      "elderly": "Recomenda-se iniciar com a menor dose possível e ajustar conforme a resposta clínica.",
      "adjustments": "Ajustes podem ser necessários dependendo da função renal e hepática do paciente."
    },
    "sideEffects": "Tontura, dor de cabeça, fadiga, hipotensão (pressão baixa) e, em alguns casos, tosse seca ou inchaço nos tornozelos.",
    "contraindications": "Hipotensão grave, choque cardiogênico, gravidez (para alguns anti-hipertensivos) e alergia aos componentes."
  },
  {
    "id": "c22",
    "name": "Cefalexina",
    "activeIngredient": "Cefalexina",
    "commercialNames": ["Keflex", "Cefacimed"],
    "indications": "Infecções bacterianas",
    "howToUse": {
      "adults": "A dose varia conforme a gravidade da infecção. Geralmente 1 a 2 comprimidos ao dia ou a cada 8-12 horas.",
      "children": "A dose deve ser calculada com base no peso corporal (mg/kg/dia).",
      "elderly": "Mesma dose de adultos, avaliando a função renal.",
      "adjustments": "Pode ser necessário ajuste de dose em pacientes com insuficiência renal ou hepática."
    },
    "sideEffects": "Náuseas, vômitos, diarreia, dor abdominal e possíveis reações alérgicas na pele.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "c23",
    "name": "Clonazepam",
    "activeIngredient": "Clonazepam",
    "commercialNames": ["Rivotril", "Clonotril"],
    "indications": "Ansiedade, convulsões",
    "howToUse": {
      "adults": "A dose deve ser individualizada. Geralmente inicia-se com uma dose baixa que é aumentada gradualmente.",
      "children": "Uso restrito e apenas sob prescrição e acompanhamento de neuropediatra ou psiquiatra infantil.",
      "elderly": "Iniciar com metade da dose habitual devido à maior sensibilidade aos efeitos no sistema nervoso.",
      "adjustments": "Redução de dose recomendada em caso de insuficiência hepática ou renal."
    },
    "sideEffects": "Sonolência, tontura, boca seca, alterações de peso, disfunção sexual e alterações no sono.",
    "contraindications": "Uso concomitante com inibidores da MAO, glaucoma de ângulo fechado e hipersensibilidade."
  },
  {
    "id": "c24",
    "name": "Ciprofloxacino",
    "activeIngredient": "Cloridrato de Ciprofloxacino",
    "commercialNames": ["Cipro", "Quinoflox"],
    "indications": "Infecções bacterianas",
    "howToUse": {
      "adults": "A dose varia conforme a gravidade da infecção. Geralmente 1 a 2 comprimidos ao dia ou a cada 8-12 horas.",
      "children": "A dose deve ser calculada com base no peso corporal (mg/kg/dia).",
      "elderly": "Mesma dose de adultos, avaliando a função renal.",
      "adjustments": "Pode ser necessário ajuste de dose em pacientes com insuficiência renal ou hepática."
    },
    "sideEffects": "Náuseas, vômitos, diarreia, dor abdominal e possíveis reações alérgicas na pele.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "c25",
    "name": "Citalopram",
    "activeIngredient": "Bromidrato de Citalopram",
    "commercialNames": ["Cipramil", "Procimax"],
    "indications": "Depressão",
    "howToUse": {
      "adults": "A dose deve ser individualizada. Geralmente inicia-se com uma dose baixa que é aumentada gradualmente.",
      "children": "Uso restrito e apenas sob prescrição e acompanhamento de neuropediatra ou psiquiatra infantil.",
      "elderly": "Iniciar com metade da dose habitual devido à maior sensibilidade aos efeitos no sistema nervoso.",
      "adjustments": "Redução de dose recomendada em caso de insuficiência hepática ou renal."
    },
    "sideEffects": "Sonolência, tontura, boca seca, alterações de peso, disfunção sexual e alterações no sono.",
    "contraindications": "Uso concomitante com inibidores da MAO, glaucoma de ângulo fechado e hipersensibilidade."
  },
  {
    "id": "c26",
    "name": "Claritromicina",
    "activeIngredient": "Claritromicina",
    "commercialNames": ["Klaricid", "Claritrom"],
    "indications": "Infecções bacterianas",
    "howToUse": {
      "adults": "A dose varia conforme a gravidade da infecção. Geralmente 1 a 2 comprimidos ao dia ou a cada 8-12 horas.",
      "children": "A dose deve ser calculada com base no peso corporal (mg/kg/dia).",
      "elderly": "Mesma dose de adultos, avaliando a função renal.",
      "adjustments": "Pode ser necessário ajuste de dose em pacientes com insuficiência renal ou hepática."
    },
    "sideEffects": "Náuseas, vômitos, diarreia, dor abdominal e possíveis reações alérgicas na pele.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "c27",
    "name": "Carvedilol",
    "activeIngredient": "Carvedilol",
    "commercialNames": ["Coreg", "Ictus", "Karvil"],
    "indications": "Insuficiência cardíaca",
    "howToUse": {
      "adults": "Geralmente 1 comprimido ao dia, tomado no mesmo horário.",
      "children": "Uso não recomendado, exceto sob estrita orientação de um especialista.",
      "elderly": "Recomenda-se iniciar com a menor dose possível e ajustar conforme a resposta clínica.",
      "adjustments": "Ajustes podem ser necessários dependendo da função renal e hepática do paciente."
    },
    "sideEffects": "Tontura, dor de cabeça, fadiga, hipotensão (pressão baixa) e, em alguns casos, tosse seca ou inchaço nos tornozelos.",
    "contraindications": "Hipotensão grave, choque cardiogênico, gravidez (para alguns anti-hipertensivos) e alergia aos componentes."
  },
  {
    "id": "c28",
    "name": "Cetoconazol",
    "activeIngredient": "Cetoconazol",
    "commercialNames": ["Nizoral", "Cetonax"],
    "indications": "Infecções fúngicas",
    "howToUse": {
      "adults": "A dose varia conforme a gravidade da infecção. Geralmente 1 a 2 comprimidos ao dia ou a cada 8-12 horas.",
      "children": "A dose deve ser calculada com base no peso corporal (mg/kg/dia).",
      "elderly": "Mesma dose de adultos, avaliando a função renal.",
      "adjustments": "Pode ser necessário ajuste de dose em pacientes com insuficiência renal ou hepática."
    },
    "sideEffects": "Náuseas, vômitos, diarreia, dor abdominal e possíveis reações alérgicas na pele.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "c29",
    "name": "Ciclobenzaprina",
    "activeIngredient": "Cloridrato de Ciclobenzaprina",
    "commercialNames": ["Miosan", "Musculare"],
    "indications": "Espasmos musculares",
    "howToUse": {
      "adults": "A posologia deve ser determinada pelo médico de acordo com a condição clínica.",
      "children": "A segurança e eficácia devem ser avaliadas pelo pediatra.",
      "elderly": "Pode ser necessário iniciar com doses menores devido à sensibilidade aumentada.",
      "adjustments": "Consultar o médico para ajustes em caso de problemas renais ou hepáticos."
    },
    "sideEffects": "Pode causar reações adversas leves. Em caso de sintomas persistentes, procure um médico.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "c30",
    "name": "Cilostazol",
    "activeIngredient": "Cilostazol",
    "commercialNames": ["Vasativ", "Cebralat"],
    "indications": "Problemas circulatórios",
    "howToUse": {
      "adults": "Geralmente 1 comprimido ao dia, tomado no mesmo horário.",
      "children": "Uso não recomendado, exceto sob estrita orientação de um especialista.",
      "elderly": "Recomenda-se iniciar com a menor dose possível e ajustar conforme a resposta clínica.",
      "adjustments": "Ajustes podem ser necessários dependendo da função renal e hepática do paciente."
    },
    "sideEffects": "Tontura, dor de cabeça, fadiga, hipotensão (pressão baixa) e, em alguns casos, tosse seca ou inchaço nos tornozelos.",
    "contraindications": "Hipotensão grave, choque cardiogênico, gravidez (para alguns anti-hipertensivos) e alergia aos componentes."
  },
  {
    "id": "d31",
    "name": "Diazepam",
    "activeIngredient": "Diazepam",
    "commercialNames": ["Valium", "Dienpax"],
    "indications": "Ansiedade",
    "howToUse": {
      "adults": "A dose deve ser individualizada. Geralmente inicia-se com uma dose baixa que é aumentada gradualmente.",
      "children": "Uso restrito e apenas sob prescrição e acompanhamento de neuropediatra ou psiquiatra infantil.",
      "elderly": "Iniciar com metade da dose habitual devido à maior sensibilidade aos efeitos no sistema nervoso.",
      "adjustments": "Redução de dose recomendada em caso de insuficiência hepática ou renal."
    },
    "sideEffects": "Sonolência, tontura, boca seca, alterações de peso, disfunção sexual e alterações no sono.",
    "contraindications": "Uso concomitante com inibidores da MAO, glaucoma de ângulo fechado e hipersensibilidade."
  },
  {
    "id": "d32",
    "name": "Diclofenaco",
    "activeIngredient": "Diclofenaco",
    "commercialNames": ["Cataflam", "Voltaren"],
    "indications": "Dor, inflamação",
    "howToUse": {
      "adults": "1 comprimido a cada 6 a 8 horas, dependendo da intensidade da dor ou febre.",
      "children": "Dose baseada no peso corporal (ex: 10 a 15 mg/kg por dose).",
      "elderly": "Usar a menor dose eficaz pelo menor tempo possível para evitar efeitos adversos.",
      "adjustments": "Evitar uso prolongado em pacientes com problemas renais ou hepáticos."
    },
    "sideEffects": "Desconforto gástrico, azia, náusea. O uso prolongado pode causar problemas renais ou gástricos.",
    "contraindications": "Úlcera gástrica ativa, sangramento gastrointestinal, insuficiência renal grave e alergia aos componentes."
  },
  {
    "id": "d33",
    "name": "Dipirona",
    "activeIngredient": "Dipirona Monoidratada",
    "commercialNames": ["Novalgina", "Lisador", "Neosaldina", "Anador", "Baralgin"],
    "indications": "Analgésico e antitérmico, sendo utilizada para o alívio de dores (como dor de cabeça, dor muscular, dor de dente, cólicas) e para reduzir a febre.",
    "howToUse": {
      "adults": "Comprimidos (500mg a 1g): 1 a 2 comprimidos até 4 vezes ao dia. Gotas (500mg/mL): 20 a 40 gotas, até 4 vezes ao dia. Dose máxima: 4g por dia.",
      "children": "Crianças a partir de 3 meses e peso maior que 5 kg: dose ajustada ao peso (geralmente 1 gota por kg, até 4 vezes ao dia). Crianças menores de 15 anos não devem usar comprimidos de 1g.",
      "elderly": "Usar a menor dose efetiva possível. Acompanhamento necessário para disfunção renal ou hepática.",
      "adjustments": "Em pacientes com insuficiência renal ou hepática, o uso de altas doses e de forma prolongada deve ser evitado."
    },
    "sideEffects": "Geralmente bem tolerada. Raros: reações alérgicas (coceira, vermelhidão, falta de ar), hipotensão, e reações no sangue (como agranulocitose) ou choque anafilático.",
    "contraindications": "Alergia à dipirona ou outras pirazolonas. Asma analgésica, deficiência da medula óssea, porfiria hepática aguda, primeiros e últimos 3 meses de gravidez.",
    "storageInstructions": "Conservar em temperatura ambiente (15°C a 30°C), protegido da luz e umidade."
  },
  {
    "id": "d34",
    "name": "Dexametasona",
    "activeIngredient": "Dexametasona",
    "commercialNames": ["Decadron", "Dexason"],
    "indications": "Inflamação, alergias",
    "howToUse": {
      "adults": "1 comprimido a cada 6 a 8 horas, dependendo da intensidade da dor ou febre.",
      "children": "Dose baseada no peso corporal (ex: 10 a 15 mg/kg por dose).",
      "elderly": "Usar a menor dose eficaz pelo menor tempo possível para evitar efeitos adversos.",
      "adjustments": "Evitar uso prolongado em pacientes com problemas renais ou hepáticos."
    },
    "sideEffects": "Desconforto gástrico, azia, náusea. O uso prolongado pode causar problemas renais ou gástricos.",
    "contraindications": "Úlcera gástrica ativa, sangramento gastrointestinal, insuficiência renal grave e alergia aos componentes."
  },
  {
    "id": "d35",
    "name": "Domperidona",
    "activeIngredient": "Domperidona",
    "commercialNames": ["Motilium", "Peridal"],
    "indications": "Náuseas, vômitos",
    "howToUse": {
      "adults": "1 comprimido ou cápsula ao dia (em jejum para protetores gástricos) ou conforme os sintomas.",
      "children": "Dose baseada no peso corporal, utilizando preferencialmente formulações líquidas.",
      "elderly": "Mesma dose de adultos, sem necessidade de ajustes na maioria dos casos.",
      "adjustments": "Em caso de insuficiência hepática grave, a dose máxima diária pode ser reduzida."
    },
    "sideEffects": "Dor de cabeça, constipação ou diarreia leve, dor abdominal e gases.",
    "contraindications": "Hipersensibilidade aos componentes da fórmula. Alguns são contraindicados na gravidez."
  },
  {
    "id": "d36",
    "name": "Duloxetina",
    "activeIngredient": "Cloridrato de Duloxetina",
    "commercialNames": ["Cymbalta", "Velija"],
    "indications": "Depressão, dor neuropática",
    "howToUse": {
      "adults": "1 comprimido a cada 6 a 8 horas, dependendo da intensidade da dor ou febre.",
      "children": "Dose baseada no peso corporal (ex: 10 a 15 mg/kg por dose).",
      "elderly": "Usar a menor dose eficaz pelo menor tempo possível para evitar efeitos adversos.",
      "adjustments": "Evitar uso prolongado em pacientes com problemas renais ou hepáticos."
    },
    "sideEffects": "Desconforto gástrico, azia, náusea. O uso prolongado pode causar problemas renais ou gástricos.",
    "contraindications": "Úlcera gástrica ativa, sangramento gastrointestinal, insuficiência renal grave e alergia aos componentes."
  },
  {
    "id": "d37",
    "name": "Dexclorfeniramina",
    "activeIngredient": "Maleato de Dexclorfeniramina",
    "commercialNames": ["Polaramine", "Histamin"],
    "indications": "Alergias",
    "howToUse": {
      "adults": "1 comprimido ao dia (antialérgicos) ou inalações conforme a prescrição médica.",
      "children": "Doses pediátricas específicas por idade e peso. Xaropes são mais indicados.",
      "elderly": "Mesma dose de adultos. Atenção aos efeitos sedativos de alguns antialérgicos.",
      "adjustments": "Sem ajustes específicos na maioria dos casos, exceto insuficiência renal grave para alguns."
    },
    "sideEffects": "Sonolência (em antialérgicos de primeira geração), boca seca, taquicardia leve (broncodilatadores).",
    "contraindications": "Crise de asma aguda (para medicamentos preventivos) e alergia aos componentes."
  },
  {
    "id": "d38",
    "name": "Digoxina",
    "activeIngredient": "Digoxina",
    "commercialNames": ["Digoxina"],
    "indications": "Insuficiência cardíaca",
    "howToUse": {
      "adults": "Geralmente 1 comprimido ao dia, tomado no mesmo horário.",
      "children": "Uso não recomendado, exceto sob estrita orientação de um especialista.",
      "elderly": "Recomenda-se iniciar com a menor dose possível e ajustar conforme a resposta clínica.",
      "adjustments": "Ajustes podem ser necessários dependendo da função renal e hepática do paciente."
    },
    "sideEffects": "Tontura, dor de cabeça, fadiga, hipotensão (pressão baixa) e, em alguns casos, tosse seca ou inchaço nos tornozelos.",
    "contraindications": "Hipotensão grave, choque cardiogênico, gravidez (para alguns anti-hipertensivos) e alergia aos componentes."
  },
  {
    "id": "d39",
    "name": "Diosmina",
    "activeIngredient": "Diosmina + Hesperidina",
    "commercialNames": ["Daflon", "Venaflon"],
    "indications": "Varizes, insuficiência venosa",
    "howToUse": {
      "adults": "Geralmente 1 comprimido ao dia, tomado no mesmo horário.",
      "children": "Uso não recomendado, exceto sob estrita orientação de um especialista.",
      "elderly": "Recomenda-se iniciar com a menor dose possível e ajustar conforme a resposta clínica.",
      "adjustments": "Ajustes podem ser necessários dependendo da função renal e hepática do paciente."
    },
    "sideEffects": "Tontura, dor de cabeça, fadiga, hipotensão (pressão baixa) e, em alguns casos, tosse seca ou inchaço nos tornozelos.",
    "contraindications": "Hipotensão grave, choque cardiogênico, gravidez (para alguns anti-hipertensivos) e alergia aos componentes."
  },
  {
    "id": "d40",
    "name": "Doxazosina",
    "activeIngredient": "Mesilato de Doxazosina",
    "commercialNames": ["Cardura", "Duomo"],
    "indications": "Hipertensão, hiperplasia prostática",
    "howToUse": {
      "adults": "Geralmente 1 comprimido ao dia, tomado no mesmo horário.",
      "children": "Uso não recomendado, exceto sob estrita orientação de um especialista.",
      "elderly": "Recomenda-se iniciar com a menor dose possível e ajustar conforme a resposta clínica.",
      "adjustments": "Ajustes podem ser necessários dependendo da função renal e hepática do paciente."
    },
    "sideEffects": "Tontura, dor de cabeça, fadiga, hipotensão (pressão baixa) e, em alguns casos, tosse seca ou inchaço nos tornozelos.",
    "contraindications": "Hipotensão grave, choque cardiogênico, gravidez (para alguns anti-hipertensivos) e alergia aos componentes."
  },
  {
    "id": "e41",
    "name": "Enalapril",
    "activeIngredient": "Maleato de Enalapril",
    "commercialNames": ["Renitec", "Enalabal"],
    "indications": "Hipertensão",
    "howToUse": {
      "adults": "Geralmente 1 comprimido ao dia, tomado no mesmo horário.",
      "children": "Uso não recomendado, exceto sob estrita orientação de um especialista.",
      "elderly": "Recomenda-se iniciar com a menor dose possível e ajustar conforme a resposta clínica.",
      "adjustments": "Ajustes podem ser necessários dependendo da função renal e hepática do paciente."
    },
    "sideEffects": "Tontura, dor de cabeça, fadiga, hipotensão (pressão baixa) e, em alguns casos, tosse seca ou inchaço nos tornozelos.",
    "contraindications": "Hipotensão grave, choque cardiogênico, gravidez (para alguns anti-hipertensivos) e alergia aos componentes."
  },
  {
    "id": "e42",
    "name": "Escitalopram",
    "activeIngredient": "Oxalato de Escitalopram",
    "commercialNames": ["Lexapro", "Exodus"],
    "indications": "Depressão, ansiedade",
    "howToUse": {
      "adults": "A dose deve ser individualizada. Geralmente inicia-se com uma dose baixa que é aumentada gradualmente.",
      "children": "Uso restrito e apenas sob prescrição e acompanhamento de neuropediatra ou psiquiatra infantil.",
      "elderly": "Iniciar com metade da dose habitual devido à maior sensibilidade aos efeitos no sistema nervoso.",
      "adjustments": "Redução de dose recomendada em caso de insuficiência hepática ou renal."
    },
    "sideEffects": "Sonolência, tontura, boca seca, alterações de peso, disfunção sexual e alterações no sono.",
    "contraindications": "Uso concomitante com inibidores da MAO, glaucoma de ângulo fechado e hipersensibilidade."
  },
  {
    "id": "e43",
    "name": "Esomeprazol",
    "activeIngredient": "Esomeprazol",
    "commercialNames": ["Nexium", "Esop"],
    "indications": "Refluxo, úlcera",
    "howToUse": {
      "adults": "1 comprimido ou cápsula ao dia (em jejum para protetores gástricos) ou conforme os sintomas.",
      "children": "Dose baseada no peso corporal, utilizando preferencialmente formulações líquidas.",
      "elderly": "Mesma dose de adultos, sem necessidade de ajustes na maioria dos casos.",
      "adjustments": "Em caso de insuficiência hepática grave, a dose máxima diária pode ser reduzida."
    },
    "sideEffects": "Dor de cabeça, constipação ou diarreia leve, dor abdominal e gases.",
    "contraindications": "Hipersensibilidade aos componentes da fórmula. Alguns são contraindicados na gravidez."
  },
  {
    "id": "e44",
    "name": "Espironolactona",
    "activeIngredient": "Espironolactona",
    "commercialNames": ["Aldactone", "Diacqua"],
    "indications": "Hipertensão, edema",
    "howToUse": {
      "adults": "Geralmente 1 comprimido ao dia, tomado no mesmo horário.",
      "children": "Uso não recomendado, exceto sob estrita orientação de um especialista.",
      "elderly": "Recomenda-se iniciar com a menor dose possível e ajustar conforme a resposta clínica.",
      "adjustments": "Ajustes podem ser necessários dependendo da função renal e hepática do paciente."
    },
    "sideEffects": "Tontura, dor de cabeça, fadiga, hipotensão (pressão baixa) e, em alguns casos, tosse seca ou inchaço nos tornozelos.",
    "contraindications": "Hipotensão grave, choque cardiogênico, gravidez (para alguns anti-hipertensivos) e alergia aos componentes."
  },
  {
    "id": "e45",
    "name": "Ezetimiba",
    "activeIngredient": "Ezetimiba",
    "commercialNames": ["Zetia", "Zient"],
    "indications": "Colesterol alto",
    "howToUse": {
      "adults": "Geralmente 1 comprimido ao dia, tomado no mesmo horário.",
      "children": "Uso não recomendado, exceto sob estrita orientação de um especialista.",
      "elderly": "Recomenda-se iniciar com a menor dose possível e ajustar conforme a resposta clínica.",
      "adjustments": "Ajustes podem ser necessários dependendo da função renal e hepática do paciente."
    },
    "sideEffects": "Tontura, dor de cabeça, fadiga, hipotensão (pressão baixa) e, em alguns casos, tosse seca ou inchaço nos tornozelos.",
    "contraindications": "Hipotensão grave, choque cardiogênico, gravidez (para alguns anti-hipertensivos) e alergia aos componentes."
  },
  {
    "id": "e46",
    "name": "Eritromicina",
    "activeIngredient": "Eritromicina",
    "commercialNames": ["Ilosone", "Eritrex"],
    "indications": "Infecções bacterianas",
    "howToUse": {
      "adults": "A dose varia conforme a gravidade da infecção. Geralmente 1 a 2 comprimidos ao dia ou a cada 8-12 horas.",
      "children": "A dose deve ser calculada com base no peso corporal (mg/kg/dia).",
      "elderly": "Mesma dose de adultos, avaliando a função renal.",
      "adjustments": "Pode ser necessário ajuste de dose em pacientes com insuficiência renal ou hepática."
    },
    "sideEffects": "Náuseas, vômitos, diarreia, dor abdominal e possíveis reações alérgicas na pele.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "e47",
    "name": "Escopolamina",
    "activeIngredient": "Butilbrometo de Escopolamina",
    "commercialNames": ["Buscopan", "Neocopan"],
    "indications": "Cólicas",
    "howToUse": {
      "adults": "1 comprimido a cada 6 a 8 horas, dependendo da intensidade da dor ou febre.",
      "children": "Dose baseada no peso corporal (ex: 10 a 15 mg/kg por dose).",
      "elderly": "Usar a menor dose eficaz pelo menor tempo possível para evitar efeitos adversos.",
      "adjustments": "Evitar uso prolongado em pacientes com problemas renais ou hepáticos."
    },
    "sideEffects": "Desconforto gástrico, azia, náusea. O uso prolongado pode causar problemas renais ou gástricos.",
    "contraindications": "Úlcera gástrica ativa, sangramento gastrointestinal, insuficiência renal grave e alergia aos componentes."
  },
  {
    "id": "e48",
    "name": "Espinheira Santa",
    "activeIngredient": "Maytenus ilicifolia",
    "commercialNames": ["Espinheira Santa"],
    "indications": "Problemas gástricos",
    "howToUse": {
      "adults": "1 comprimido ou cápsula ao dia (em jejum para protetores gástricos) ou conforme os sintomas.",
      "children": "Dose baseada no peso corporal, utilizando preferencialmente formulações líquidas.",
      "elderly": "Mesma dose de adultos, sem necessidade de ajustes na maioria dos casos.",
      "adjustments": "Em caso de insuficiência hepática grave, a dose máxima diária pode ser reduzida."
    },
    "sideEffects": "Dor de cabeça, constipação ou diarreia leve, dor abdominal e gases.",
    "contraindications": "Hipersensibilidade aos componentes da fórmula. Alguns são contraindicados na gravidez."
  },
  {
    "id": "e49",
    "name": "Estriol",
    "activeIngredient": "Estriol",
    "commercialNames": ["Ovestrion", "Stele"],
    "indications": "Sintomas da menopausa",
    "howToUse": {
      "adults": "1 comprimido ao dia, preferencialmente no mesmo horário, seguindo a cartela.",
      "children": "Apenas após a menarca (primeira menstruação) e sob orientação ginecológica.",
      "elderly": "Uso específico para terapia de reposição hormonal na menopausa, na menor dose eficaz.",
      "adjustments": "Contraindicado em casos de insuficiência hepática grave."
    },
    "sideEffects": "Náuseas, dor nas mamas, alterações de humor, dor de cabeça e leve retenção de líquidos.",
    "contraindications": "Histórico de trombose, câncer de mama ou útero, doença hepática grave e gravidez."
  },
  {
    "id": "e50",
    "name": "Enoxaparina",
    "activeIngredient": "Enoxaparina Sódica",
    "commercialNames": ["Clexane", "Versa"],
    "indications": "Prevenção de trombose",
    "howToUse": {
      "adults": "Geralmente 1 comprimido ao dia, tomado no mesmo horário.",
      "children": "Uso não recomendado, exceto sob estrita orientação de um especialista.",
      "elderly": "Recomenda-se iniciar com a menor dose possível e ajustar conforme a resposta clínica.",
      "adjustments": "Ajustes podem ser necessários dependendo da função renal e hepática do paciente."
    },
    "sideEffects": "Tontura, dor de cabeça, fadiga, hipotensão (pressão baixa) e, em alguns casos, tosse seca ou inchaço nos tornozelos.",
    "contraindications": "Hipotensão grave, choque cardiogênico, gravidez (para alguns anti-hipertensivos) e alergia aos componentes."
  },
  {
    "id": "f51",
    "name": "Fluoxetina",
    "activeIngredient": "Cloridrato de Fluoxetina",
    "commercialNames": ["Prozac", "Daforin"],
    "indications": "Depressão, ansiedade",
    "howToUse": {
      "adults": "A dose deve ser individualizada. Geralmente inicia-se com uma dose baixa que é aumentada gradualmente.",
      "children": "Uso restrito e apenas sob prescrição e acompanhamento de neuropediatra ou psiquiatra infantil.",
      "elderly": "Iniciar com metade da dose habitual devido à maior sensibilidade aos efeitos no sistema nervoso.",
      "adjustments": "Redução de dose recomendada em caso de insuficiência hepática ou renal."
    },
    "sideEffects": "Sonolência, tontura, boca seca, alterações de peso, disfunção sexual e alterações no sono.",
    "contraindications": "Uso concomitante com inibidores da MAO, glaucoma de ângulo fechado e hipersensibilidade."
  },
  {
    "id": "f52",
    "name": "Furosemida",
    "activeIngredient": "Furosemida",
    "commercialNames": ["Lasix", "Neosemid"],
    "indications": "Edema, hipertensão",
    "howToUse": {
      "adults": "Geralmente 1 comprimido ao dia, tomado no mesmo horário.",
      "children": "Uso não recomendado, exceto sob estrita orientação de um especialista.",
      "elderly": "Recomenda-se iniciar com a menor dose possível e ajustar conforme a resposta clínica.",
      "adjustments": "Ajustes podem ser necessários dependendo da função renal e hepática do paciente."
    },
    "sideEffects": "Tontura, dor de cabeça, fadiga, hipotensão (pressão baixa) e, em alguns casos, tosse seca ou inchaço nos tornozelos.",
    "contraindications": "Hipotensão grave, choque cardiogênico, gravidez (para alguns anti-hipertensivos) e alergia aos componentes."
  },
  {
    "id": "f53",
    "name": "Finasterida",
    "activeIngredient": "Finasterida",
    "commercialNames": ["Propecia", "Proscar"],
    "indications": "Hiperplasia prostática, calvície",
    "howToUse": {
      "adults": "A posologia deve ser determinada pelo médico de acordo com a condição clínica.",
      "children": "A segurança e eficácia devem ser avaliadas pelo pediatra.",
      "elderly": "Pode ser necessário iniciar com doses menores devido à sensibilidade aumentada.",
      "adjustments": "Consultar o médico para ajustes em caso de problemas renais ou hepáticos."
    },
    "sideEffects": "Pode causar reações adversas leves. Em caso de sintomas persistentes, procure um médico.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "f54",
    "name": "Fluconazol",
    "activeIngredient": "Fluconazol",
    "commercialNames": ["Zoltec", "Triazol"],
    "indications": "Infecções fúngicas",
    "howToUse": {
      "adults": "A dose varia conforme a gravidade da infecção. Geralmente 1 a 2 comprimidos ao dia ou a cada 8-12 horas.",
      "children": "A dose deve ser calculada com base no peso corporal (mg/kg/dia).",
      "elderly": "Mesma dose de adultos, avaliando a função renal.",
      "adjustments": "Pode ser necessário ajuste de dose em pacientes com insuficiência renal ou hepática."
    },
    "sideEffects": "Náuseas, vômitos, diarreia, dor abdominal e possíveis reações alérgicas na pele.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "f55",
    "name": "Fexofenadina",
    "activeIngredient": "Cloridrato de Fexofenadina",
    "commercialNames": ["Allegra", "Fexx"],
    "indications": "Alergias",
    "howToUse": {
      "adults": "1 comprimido ao dia (antialérgicos) ou inalações conforme a prescrição médica.",
      "children": "Doses pediátricas específicas por idade e peso. Xaropes são mais indicados.",
      "elderly": "Mesma dose de adultos. Atenção aos efeitos sedativos de alguns antialérgicos.",
      "adjustments": "Sem ajustes específicos na maioria dos casos, exceto insuficiência renal grave para alguns."
    },
    "sideEffects": "Sonolência (em antialérgicos de primeira geração), boca seca, taquicardia leve (broncodilatadores).",
    "contraindications": "Crise de asma aguda (para medicamentos preventivos) e alergia aos componentes."
  },
  {
    "id": "f56",
    "name": "Fluticasona",
    "activeIngredient": "Propionato de Fluticasona",
    "commercialNames": ["Flixonase", "Avamys"],
    "indications": "Asma, rinite",
    "howToUse": {
      "adults": "1 comprimido ao dia (antialérgicos) ou inalações conforme a prescrição médica.",
      "children": "Doses pediátricas específicas por idade e peso. Xaropes são mais indicados.",
      "elderly": "Mesma dose de adultos. Atenção aos efeitos sedativos de alguns antialérgicos.",
      "adjustments": "Sem ajustes específicos na maioria dos casos, exceto insuficiência renal grave para alguns."
    },
    "sideEffects": "Sonolência (em antialérgicos de primeira geração), boca seca, taquicardia leve (broncodilatadores).",
    "contraindications": "Crise de asma aguda (para medicamentos preventivos) e alergia aos componentes."
  },
  {
    "id": "f57",
    "name": "Fenitoína",
    "activeIngredient": "Fenitoína",
    "commercialNames": ["Hidantal", "Epelin"],
    "indications": "Epilepsia",
    "howToUse": {
      "adults": "A dose deve ser individualizada. Geralmente inicia-se com uma dose baixa que é aumentada gradualmente.",
      "children": "Uso restrito e apenas sob prescrição e acompanhamento de neuropediatra ou psiquiatra infantil.",
      "elderly": "Iniciar com metade da dose habitual devido à maior sensibilidade aos efeitos no sistema nervoso.",
      "adjustments": "Redução de dose recomendada em caso de insuficiência hepática ou renal."
    },
    "sideEffects": "Sonolência, tontura, boca seca, alterações de peso, disfunção sexual e alterações no sono.",
    "contraindications": "Uso concomitante com inibidores da MAO, glaucoma de ângulo fechado e hipersensibilidade."
  },
  {
    "id": "f58",
    "name": "Fenobarbital",
    "activeIngredient": "Fenobarbital",
    "indications": "Epilepsia",
    "howToUse": {
      "adults": "A dose deve ser individualizada. Geralmente inicia-se com uma dose baixa que é aumentada gradualmente.",
      "children": "Uso restrito e apenas sob prescrição e acompanhamento de neuropediatra ou psiquiatra infantil.",
      "elderly": "Iniciar com metade da dose habitual devido à maior sensibilidade aos efeitos no sistema nervoso.",
      "adjustments": "Redução de dose recomendada em caso de insuficiência hepática ou renal."
    },
    "sideEffects": "Sonolência, tontura, boca seca, alterações de peso, disfunção sexual e alterações no sono.",
    "contraindications": "Uso concomitante com inibidores da MAO, glaucoma de ângulo fechado e hipersensibilidade."
  },
  {
    "id": "f59",
    "name": "Fentanil",
    "activeIngredient": "Citrato de Fentanila",
    "indications": "Dor intensa",
    "howToUse": {
      "adults": "1 comprimido a cada 6 a 8 horas, dependendo da intensidade da dor ou febre.",
      "children": "Dose baseada no peso corporal (ex: 10 a 15 mg/kg por dose).",
      "elderly": "Usar a menor dose eficaz pelo menor tempo possível para evitar efeitos adversos.",
      "adjustments": "Evitar uso prolongado em pacientes com problemas renais ou hepáticos."
    },
    "sideEffects": "Desconforto gástrico, azia, náusea. O uso prolongado pode causar problemas renais ou gástricos.",
    "contraindications": "Úlcera gástrica ativa, sangramento gastrointestinal, insuficiência renal grave e alergia aos componentes."
  },
  {
    "id": "f60",
    "name": "Formoterol",
    "activeIngredient": "Fumarato de Formoterol",
    "indications": "Asma, DPOC",
    "howToUse": {
      "adults": "1 comprimido ao dia (antialérgicos) ou inalações conforme a prescrição médica.",
      "children": "Doses pediátricas específicas por idade e peso. Xaropes são mais indicados.",
      "elderly": "Mesma dose de adultos. Atenção aos efeitos sedativos de alguns antialérgicos.",
      "adjustments": "Sem ajustes específicos na maioria dos casos, exceto insuficiência renal grave para alguns."
    },
    "sideEffects": "Sonolência (em antialérgicos de primeira geração), boca seca, taquicardia leve (broncodilatadores).",
    "contraindications": "Crise de asma aguda (para medicamentos preventivos) e alergia aos componentes."
  },
  {
    "id": "g61",
    "name": "Gabapentina",
    "activeIngredient": "Gabapentina",
    "indications": "Dor neuropática, epilepsia",
    "howToUse": {
      "adults": "1 comprimido a cada 6 a 8 horas, dependendo da intensidade da dor ou febre.",
      "children": "Dose baseada no peso corporal (ex: 10 a 15 mg/kg por dose).",
      "elderly": "Usar a menor dose eficaz pelo menor tempo possível para evitar efeitos adversos.",
      "adjustments": "Evitar uso prolongado em pacientes com problemas renais ou hepáticos."
    },
    "sideEffects": "Desconforto gástrico, azia, náusea. O uso prolongado pode causar problemas renais ou gástricos.",
    "contraindications": "Úlcera gástrica ativa, sangramento gastrointestinal, insuficiência renal grave e alergia aos componentes."
  },
  {
    "id": "g62",
    "name": "Glibenclamida",
    "activeIngredient": "Glibenclamida",
    "indications": "Diabetes tipo 2",
    "howToUse": {
      "adults": "Dose individualizada conforme os níveis de glicose ou hormônios. Geralmente 1 a 2 vezes ao dia.",
      "children": "Uso específico para diabetes tipo 1 (insulina) ou sob orientação em casos de obesidade/diabetes tipo 2.",
      "elderly": "Atenção especial ao risco de hipoglicemia. Iniciar com doses menores.",
      "adjustments": "Ajuste rigoroso em pacientes com insuficiência renal (alguns medicamentos são contraindicados)."
    },
    "sideEffects": "Hipoglicemia (tremores, suor frio), desconforto gastrointestinal, náusea e diarreia.",
    "contraindications": "Cetoacidose diabética, insuficiência renal grave (para alguns antidiabéticos) e alergia."
  },
  {
    "id": "g63",
    "name": "Glimepirida",
    "activeIngredient": "Glimepirida",
    "indications": "Diabetes tipo 2",
    "howToUse": {
      "adults": "Dose individualizada conforme os níveis de glicose ou hormônios. Geralmente 1 a 2 vezes ao dia.",
      "children": "Uso específico para diabetes tipo 1 (insulina) ou sob orientação em casos de obesidade/diabetes tipo 2.",
      "elderly": "Atenção especial ao risco de hipoglicemia. Iniciar com doses menores.",
      "adjustments": "Ajuste rigoroso em pacientes com insuficiência renal (alguns medicamentos são contraindicados)."
    },
    "sideEffects": "Hipoglicemia (tremores, suor frio), desconforto gastrointestinal, náusea e diarreia.",
    "contraindications": "Cetoacidose diabética, insuficiência renal grave (para alguns antidiabéticos) e alergia."
  },
  {
    "id": "g64",
    "name": "Glipizida",
    "activeIngredient": "Glipizida",
    "indications": "Diabetes tipo 2",
    "howToUse": {
      "adults": "Dose individualizada conforme os níveis de glicose ou hormônios. Geralmente 1 a 2 vezes ao dia.",
      "children": "Uso específico para diabetes tipo 1 (insulina) ou sob orientação em casos de obesidade/diabetes tipo 2.",
      "elderly": "Atenção especial ao risco de hipoglicemia. Iniciar com doses menores.",
      "adjustments": "Ajuste rigoroso em pacientes com insuficiência renal (alguns medicamentos são contraindicados)."
    },
    "sideEffects": "Hipoglicemia (tremores, suor frio), desconforto gastrointestinal, náusea e diarreia.",
    "contraindications": "Cetoacidose diabética, insuficiência renal grave (para alguns antidiabéticos) e alergia."
  },
  {
    "id": "g65",
    "name": "Ginkgo Biloba",
    "activeIngredient": "Ginkgo Biloba",
    "indications": "Distúrbios de memória e circulação",
    "howToUse": {
      "adults": "A posologia deve ser determinada pelo médico de acordo com a condição clínica.",
      "children": "A segurança e eficácia devem ser avaliadas pelo pediatra.",
      "elderly": "Pode ser necessário iniciar com doses menores devido à sensibilidade aumentada.",
      "adjustments": "Consultar o médico para ajustes em caso de problemas renais ou hepáticos."
    },
    "sideEffects": "Pode causar reações adversas leves. Em caso de sintomas persistentes, procure um médico.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "g66",
    "name": "Glucagon",
    "activeIngredient": "Glucagon",
    "indications": "Hipoglicemia severa",
    "howToUse": {
      "adults": "Dose individualizada conforme os níveis de glicose ou hormônios. Geralmente 1 a 2 vezes ao dia.",
      "children": "Uso específico para diabetes tipo 1 (insulina) ou sob orientação em casos de obesidade/diabetes tipo 2.",
      "elderly": "Atenção especial ao risco de hipoglicemia. Iniciar com doses menores.",
      "adjustments": "Ajuste rigoroso em pacientes com insuficiência renal (alguns medicamentos são contraindicados)."
    },
    "sideEffects": "Hipoglicemia (tremores, suor frio), desconforto gastrointestinal, náusea e diarreia.",
    "contraindications": "Cetoacidose diabética, insuficiência renal grave (para alguns antidiabéticos) e alergia."
  },
  {
    "id": "g67",
    "name": "Gentamicina",
    "activeIngredient": "Sulfato de Gentamicina",
    "indications": "Infecções bacterianas",
    "howToUse": {
      "adults": "A dose varia conforme a gravidade da infecção. Geralmente 1 a 2 comprimidos ao dia ou a cada 8-12 horas.",
      "children": "A dose deve ser calculada com base no peso corporal (mg/kg/dia).",
      "elderly": "Mesma dose de adultos, avaliando a função renal.",
      "adjustments": "Pode ser necessário ajuste de dose em pacientes com insuficiência renal ou hepática."
    },
    "sideEffects": "Náuseas, vômitos, diarreia, dor abdominal e possíveis reações alérgicas na pele.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "g68",
    "name": "Guaifenesina",
    "activeIngredient": "Guaifenesina",
    "indications": "Tosse com catarro",
    "howToUse": {
      "adults": "1 comprimido ao dia (antialérgicos) ou inalações conforme a prescrição médica.",
      "children": "Doses pediátricas específicas por idade e peso. Xaropes são mais indicados.",
      "elderly": "Mesma dose de adultos. Atenção aos efeitos sedativos de alguns antialérgicos.",
      "adjustments": "Sem ajustes específicos na maioria dos casos, exceto insuficiência renal grave para alguns."
    },
    "sideEffects": "Sonolência (em antialérgicos de primeira geração), boca seca, taquicardia leve (broncodilatadores).",
    "contraindications": "Crise de asma aguda (para medicamentos preventivos) e alergia aos componentes."
  },
  {
    "id": "g69",
    "name": "Galantamina",
    "activeIngredient": "Bromidrato de Galantamina",
    "indications": "Doença de Alzheimer",
    "howToUse": {
      "adults": "A dose deve ser individualizada. Geralmente inicia-se com uma dose baixa que é aumentada gradualmente.",
      "children": "Uso restrito e apenas sob prescrição e acompanhamento de neuropediatra ou psiquiatra infantil.",
      "elderly": "Iniciar com metade da dose habitual devido à maior sensibilidade aos efeitos no sistema nervoso.",
      "adjustments": "Redução de dose recomendada em caso de insuficiência hepática ou renal."
    },
    "sideEffects": "Sonolência, tontura, boca seca, alterações de peso, disfunção sexual e alterações no sono.",
    "contraindications": "Uso concomitante com inibidores da MAO, glaucoma de ângulo fechado e hipersensibilidade."
  },
  {
    "id": "g70",
    "name": "Gliclazida",
    "activeIngredient": "Gliclazida",
    "indications": "Diabetes tipo 2",
    "howToUse": {
      "adults": "Dose individualizada conforme os níveis de glicose ou hormônios. Geralmente 1 a 2 vezes ao dia.",
      "children": "Uso específico para diabetes tipo 1 (insulina) ou sob orientação em casos de obesidade/diabetes tipo 2.",
      "elderly": "Atenção especial ao risco de hipoglicemia. Iniciar com doses menores.",
      "adjustments": "Ajuste rigoroso em pacientes com insuficiência renal (alguns medicamentos são contraindicados)."
    },
    "sideEffects": "Hipoglicemia (tremores, suor frio), desconforto gastrointestinal, náusea e diarreia.",
    "contraindications": "Cetoacidose diabética, insuficiência renal grave (para alguns antidiabéticos) e alergia."
  },
  {
    "id": "h71",
    "name": "Haloperidol",
    "activeIngredient": "Haloperidol",
    "indications": "Esquizofrenia, psicoses",
    "howToUse": {
      "adults": "A dose deve ser individualizada. Geralmente inicia-se com uma dose baixa que é aumentada gradualmente.",
      "children": "Uso restrito e apenas sob prescrição e acompanhamento de neuropediatra ou psiquiatra infantil.",
      "elderly": "Iniciar com metade da dose habitual devido à maior sensibilidade aos efeitos no sistema nervoso.",
      "adjustments": "Redução de dose recomendada em caso de insuficiência hepática ou renal."
    },
    "sideEffects": "Sonolência, tontura, boca seca, alterações de peso, disfunção sexual e alterações no sono.",
    "contraindications": "Uso concomitante com inibidores da MAO, glaucoma de ângulo fechado e hipersensibilidade."
  },
  {
    "id": "h72",
    "name": "Hidroclorotiazida",
    "activeIngredient": "Hidroclorotiazida",
    "indications": "Hipertensão, edema",
    "howToUse": {
      "adults": "Geralmente 1 comprimido ao dia, tomado no mesmo horário.",
      "children": "Uso não recomendado, exceto sob estrita orientação de um especialista.",
      "elderly": "Recomenda-se iniciar com a menor dose possível e ajustar conforme a resposta clínica.",
      "adjustments": "Ajustes podem ser necessários dependendo da função renal e hepática do paciente."
    },
    "sideEffects": "Tontura, dor de cabeça, fadiga, hipotensão (pressão baixa) e, em alguns casos, tosse seca ou inchaço nos tornozelos.",
    "contraindications": "Hipotensão grave, choque cardiogênico, gravidez (para alguns anti-hipertensivos) e alergia aos componentes."
  },
  {
    "id": "h73",
    "name": "Hidroxicloroquina",
    "activeIngredient": "Sulfato de Hidroxicloroquina",
    "indications": "Malária, lúpus, artrite",
    "howToUse": {
      "adults": "A dose varia conforme a gravidade da infecção. Geralmente 1 a 2 comprimidos ao dia ou a cada 8-12 horas.",
      "children": "A dose deve ser calculada com base no peso corporal (mg/kg/dia).",
      "elderly": "Mesma dose de adultos, avaliando a função renal.",
      "adjustments": "Pode ser necessário ajuste de dose em pacientes com insuficiência renal ou hepática."
    },
    "sideEffects": "Náuseas, vômitos, diarreia, dor abdominal e possíveis reações alérgicas na pele.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "h74",
    "name": "Hidrocortisona",
    "activeIngredient": "Hidrocortisona",
    "indications": "Inflamação, alergias",
    "howToUse": {
      "adults": "1 comprimido a cada 6 a 8 horas, dependendo da intensidade da dor ou febre.",
      "children": "Dose baseada no peso corporal (ex: 10 a 15 mg/kg por dose).",
      "elderly": "Usar a menor dose eficaz pelo menor tempo possível para evitar efeitos adversos.",
      "adjustments": "Evitar uso prolongado em pacientes com problemas renais ou hepáticos."
    },
    "sideEffects": "Desconforto gástrico, azia, náusea. O uso prolongado pode causar problemas renais ou gástricos.",
    "contraindications": "Úlcera gástrica ativa, sangramento gastrointestinal, insuficiência renal grave e alergia aos componentes."
  },
  {
    "id": "h75",
    "name": "Hidroxizina",
    "activeIngredient": "Cloridrato de Hidroxizina",
    "indications": "Alergias, ansiedade",
    "howToUse": {
      "adults": "A dose deve ser individualizada. Geralmente inicia-se com uma dose baixa que é aumentada gradualmente.",
      "children": "Uso restrito e apenas sob prescrição e acompanhamento de neuropediatra ou psiquiatra infantil.",
      "elderly": "Iniciar com metade da dose habitual devido à maior sensibilidade aos efeitos no sistema nervoso.",
      "adjustments": "Redução de dose recomendada em caso de insuficiência hepática ou renal."
    },
    "sideEffects": "Sonolência, tontura, boca seca, alterações de peso, disfunção sexual e alterações no sono.",
    "contraindications": "Uso concomitante com inibidores da MAO, glaucoma de ângulo fechado e hipersensibilidade."
  },
  {
    "id": "h76",
    "name": "Heparina",
    "activeIngredient": "Heparina Sódica",
    "indications": "Prevenção de trombose",
    "howToUse": {
      "adults": "Geralmente 1 comprimido ao dia, tomado no mesmo horário.",
      "children": "Uso não recomendado, exceto sob estrita orientação de um especialista.",
      "elderly": "Recomenda-se iniciar com a menor dose possível e ajustar conforme a resposta clínica.",
      "adjustments": "Ajustes podem ser necessários dependendo da função renal e hepática do paciente."
    },
    "sideEffects": "Tontura, dor de cabeça, fadiga, hipotensão (pressão baixa) e, em alguns casos, tosse seca ou inchaço nos tornozelos.",
    "contraindications": "Hipotensão grave, choque cardiogênico, gravidez (para alguns anti-hipertensivos) e alergia aos componentes."
  },
  {
    "id": "h77",
    "name": "Hialuronato de Sódio",
    "activeIngredient": "Hialuronato de Sódio",
    "indications": "Osteoartrite, lubrificação ocular",
    "howToUse": {
      "adults": "1 comprimido a cada 6 a 8 horas, dependendo da intensidade da dor ou febre.",
      "children": "Dose baseada no peso corporal (ex: 10 a 15 mg/kg por dose).",
      "elderly": "Usar a menor dose eficaz pelo menor tempo possível para evitar efeitos adversos.",
      "adjustments": "Evitar uso prolongado em pacientes com problemas renais ou hepáticos."
    },
    "sideEffects": "Desconforto gástrico, azia, náusea. O uso prolongado pode causar problemas renais ou gástricos.",
    "contraindications": "Úlcera gástrica ativa, sangramento gastrointestinal, insuficiência renal grave e alergia aos componentes."
  },
  {
    "id": "h78",
    "name": "Hidralazina",
    "activeIngredient": "Cloridrato de Hidralazina",
    "indications": "Hipertensão",
    "howToUse": {
      "adults": "Geralmente 1 comprimido ao dia, tomado no mesmo horário.",
      "children": "Uso não recomendado, exceto sob estrita orientação de um especialista.",
      "elderly": "Recomenda-se iniciar com a menor dose possível e ajustar conforme a resposta clínica.",
      "adjustments": "Ajustes podem ser necessários dependendo da função renal e hepática do paciente."
    },
    "sideEffects": "Tontura, dor de cabeça, fadiga, hipotensão (pressão baixa) e, em alguns casos, tosse seca ou inchaço nos tornozelos.",
    "contraindications": "Hipotensão grave, choque cardiogênico, gravidez (para alguns anti-hipertensivos) e alergia aos componentes."
  },
  {
    "id": "h79",
    "name": "Halotano",
    "activeIngredient": "Halotano",
    "indications": "Anestesia geral",
    "howToUse": {
      "adults": "A posologia deve ser determinada pelo médico de acordo com a condição clínica.",
      "children": "A segurança e eficácia devem ser avaliadas pelo pediatra.",
      "elderly": "Pode ser necessário iniciar com doses menores devido à sensibilidade aumentada.",
      "adjustments": "Consultar o médico para ajustes em caso de problemas renais ou hepáticos."
    },
    "sideEffects": "Pode causar reações adversas leves. Em caso de sintomas persistentes, procure um médico.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "h80",
    "name": "Hesperidina",
    "activeIngredient": "Hesperidina + Diosmina",
    "indications": "Insuficiência venosa",
    "howToUse": {
      "adults": "A posologia deve ser determinada pelo médico de acordo com a condição clínica.",
      "children": "A segurança e eficácia devem ser avaliadas pelo pediatra.",
      "elderly": "Pode ser necessário iniciar com doses menores devido à sensibilidade aumentada.",
      "adjustments": "Consultar o médico para ajustes em caso de problemas renais ou hepáticos."
    },
    "sideEffects": "Pode causar reações adversas leves. Em caso de sintomas persistentes, procure um médico.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "i81",
    "name": "Ibuprofeno",
    "activeIngredient": "Ibuprofeno",
    "indications": "Dor, febre, inflamação",
    "howToUse": {
      "adults": "1 comprimido a cada 6 a 8 horas, dependendo da intensidade da dor ou febre.",
      "children": "Dose baseada no peso corporal (ex: 10 a 15 mg/kg por dose).",
      "elderly": "Usar a menor dose eficaz pelo menor tempo possível para evitar efeitos adversos.",
      "adjustments": "Evitar uso prolongado em pacientes com problemas renais ou hepáticos."
    },
    "sideEffects": "Desconforto gástrico, azia, náusea. O uso prolongado pode causar problemas renais ou gástricos.",
    "contraindications": "Úlcera gástrica ativa, sangramento gastrointestinal, insuficiência renal grave e alergia aos componentes."
  },
  {
    "id": "i82",
    "name": "Ivermectina",
    "activeIngredient": "Ivermectina",
    "indications": "Parasitoses",
    "howToUse": {
      "adults": "A posologia deve ser determinada pelo médico de acordo com a condição clínica.",
      "children": "A segurança e eficácia devem ser avaliadas pelo pediatra.",
      "elderly": "Pode ser necessário iniciar com doses menores devido à sensibilidade aumentada.",
      "adjustments": "Consultar o médico para ajustes em caso de problemas renais ou hepáticos."
    },
    "sideEffects": "Pode causar reações adversas leves. Em caso de sintomas persistentes, procure um médico.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "i83",
    "name": "Insulina Glargina",
    "activeIngredient": "Insulina Glargina",
    "indications": "Diabetes",
    "howToUse": {
      "adults": "Dose individualizada conforme os níveis de glicose ou hormônios. Geralmente 1 a 2 vezes ao dia.",
      "children": "Uso específico para diabetes tipo 1 (insulina) ou sob orientação em casos de obesidade/diabetes tipo 2.",
      "elderly": "Atenção especial ao risco de hipoglicemia. Iniciar com doses menores.",
      "adjustments": "Ajuste rigoroso em pacientes com insuficiência renal (alguns medicamentos são contraindicados)."
    },
    "sideEffects": "Hipoglicemia (tremores, suor frio), desconforto gastrointestinal, náusea e diarreia.",
    "contraindications": "Cetoacidose diabética, insuficiência renal grave (para alguns antidiabéticos) e alergia."
  },
  {
    "id": "i84",
    "name": "Itraconazol",
    "activeIngredient": "Itraconazol",
    "indications": "Infecções fúngicas",
    "howToUse": {
      "adults": "A dose varia conforme a gravidade da infecção. Geralmente 1 a 2 comprimidos ao dia ou a cada 8-12 horas.",
      "children": "A dose deve ser calculada com base no peso corporal (mg/kg/dia).",
      "elderly": "Mesma dose de adultos, avaliando a função renal.",
      "adjustments": "Pode ser necessário ajuste de dose em pacientes com insuficiência renal ou hepática."
    },
    "sideEffects": "Náuseas, vômitos, diarreia, dor abdominal e possíveis reações alérgicas na pele.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "i85",
    "name": "Ivabradina",
    "activeIngredient": "Cloridrato de Ivabradina",
    "indications": "Insuficiência cardíaca, angina",
    "howToUse": {
      "adults": "Geralmente 1 comprimido ao dia, tomado no mesmo horário.",
      "children": "Uso não recomendado, exceto sob estrita orientação de um especialista.",
      "elderly": "Recomenda-se iniciar com a menor dose possível e ajustar conforme a resposta clínica.",
      "adjustments": "Ajustes podem ser necessários dependendo da função renal e hepática do paciente."
    },
    "sideEffects": "Tontura, dor de cabeça, fadiga, hipotensão (pressão baixa) e, em alguns casos, tosse seca ou inchaço nos tornozelos.",
    "contraindications": "Hipotensão grave, choque cardiogênico, gravidez (para alguns anti-hipertensivos) e alergia aos componentes."
  },
  {
    "id": "i86",
    "name": "Ipratrópio",
    "activeIngredient": "Brometo de Ipratrópio",
    "indications": "Asma, DPOC",
    "howToUse": {
      "adults": "1 comprimido ao dia (antialérgicos) ou inalações conforme a prescrição médica.",
      "children": "Doses pediátricas específicas por idade e peso. Xaropes são mais indicados.",
      "elderly": "Mesma dose de adultos. Atenção aos efeitos sedativos de alguns antialérgicos.",
      "adjustments": "Sem ajustes específicos na maioria dos casos, exceto insuficiência renal grave para alguns."
    },
    "sideEffects": "Sonolência (em antialérgicos de primeira geração), boca seca, taquicardia leve (broncodilatadores).",
    "contraindications": "Crise de asma aguda (para medicamentos preventivos) e alergia aos componentes."
  },
  {
    "id": "i87",
    "name": "Indometacina",
    "activeIngredient": "Indometacina",
    "indications": "Dor, inflamação severa",
    "howToUse": {
      "adults": "1 comprimido a cada 6 a 8 horas, dependendo da intensidade da dor ou febre.",
      "children": "Dose baseada no peso corporal (ex: 10 a 15 mg/kg por dose).",
      "elderly": "Usar a menor dose eficaz pelo menor tempo possível para evitar efeitos adversos.",
      "adjustments": "Evitar uso prolongado em pacientes com problemas renais ou hepáticos."
    },
    "sideEffects": "Desconforto gástrico, azia, náusea. O uso prolongado pode causar problemas renais ou gástricos.",
    "contraindications": "Úlcera gástrica ativa, sangramento gastrointestinal, insuficiência renal grave e alergia aos componentes."
  },
  {
    "id": "i88",
    "name": "Isossorbida",
    "activeIngredient": "Mononitrato de Isossorbida",
    "indications": "Angina",
    "howToUse": {
      "adults": "Geralmente 1 comprimido ao dia, tomado no mesmo horário.",
      "children": "Uso não recomendado, exceto sob estrita orientação de um especialista.",
      "elderly": "Recomenda-se iniciar com a menor dose possível e ajustar conforme a resposta clínica.",
      "adjustments": "Ajustes podem ser necessários dependendo da função renal e hepática do paciente."
    },
    "sideEffects": "Tontura, dor de cabeça, fadiga, hipotensão (pressão baixa) e, em alguns casos, tosse seca ou inchaço nos tornozelos.",
    "contraindications": "Hipotensão grave, choque cardiogênico, gravidez (para alguns anti-hipertensivos) e alergia aos componentes."
  },
  {
    "id": "i89",
    "name": "Ibuprofeno + Arginina",
    "activeIngredient": "Ibuprofeno + Arginina",
    "indications": "Dor rápida",
    "howToUse": {
      "adults": "1 comprimido a cada 6 a 8 horas, dependendo da intensidade da dor ou febre.",
      "children": "Dose baseada no peso corporal (ex: 10 a 15 mg/kg por dose).",
      "elderly": "Usar a menor dose eficaz pelo menor tempo possível para evitar efeitos adversos.",
      "adjustments": "Evitar uso prolongado em pacientes com problemas renais ou hepáticos."
    },
    "sideEffects": "Desconforto gástrico, azia, náusea. O uso prolongado pode causar problemas renais ou gástricos.",
    "contraindications": "Úlcera gástrica ativa, sangramento gastrointestinal, insuficiência renal grave e alergia aos componentes."
  },
  {
    "id": "i90",
    "name": "Imiquimode",
    "activeIngredient": "Imiquimode",
    "indications": "Verrugas genitais, ceratose actínica",
    "howToUse": {
      "adults": "A posologia deve ser determinada pelo médico de acordo com a condição clínica.",
      "children": "A segurança e eficácia devem ser avaliadas pelo pediatra.",
      "elderly": "Pode ser necessário iniciar com doses menores devido à sensibilidade aumentada.",
      "adjustments": "Consultar o médico para ajustes em caso de problemas renais ou hepáticos."
    },
    "sideEffects": "Pode causar reações adversas leves. Em caso de sintomas persistentes, procure um médico.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "j91",
    "name": "Januvia",
    "activeIngredient": "Sitagliptina",
    "indications": "Diabetes tipo 2",
    "howToUse": {
      "adults": "Dose individualizada conforme os níveis de glicose ou hormônios. Geralmente 1 a 2 vezes ao dia.",
      "children": "Uso específico para diabetes tipo 1 (insulina) ou sob orientação em casos de obesidade/diabetes tipo 2.",
      "elderly": "Atenção especial ao risco de hipoglicemia. Iniciar com doses menores.",
      "adjustments": "Ajuste rigoroso em pacientes com insuficiência renal (alguns medicamentos são contraindicados)."
    },
    "sideEffects": "Hipoglicemia (tremores, suor frio), desconforto gastrointestinal, náusea e diarreia.",
    "contraindications": "Cetoacidose diabética, insuficiência renal grave (para alguns antidiabéticos) e alergia."
  },
  {
    "id": "j92",
    "name": "Jardiance",
    "activeIngredient": "Empagliflozina",
    "indications": "Diabetes tipo 2",
    "howToUse": {
      "adults": "Dose individualizada conforme os níveis de glicose ou hormônios. Geralmente 1 a 2 vezes ao dia.",
      "children": "Uso específico para diabetes tipo 1 (insulina) ou sob orientação em casos de obesidade/diabetes tipo 2.",
      "elderly": "Atenção especial ao risco de hipoglicemia. Iniciar com doses menores.",
      "adjustments": "Ajuste rigoroso em pacientes com insuficiência renal (alguns medicamentos são contraindicados)."
    },
    "sideEffects": "Hipoglicemia (tremores, suor frio), desconforto gastrointestinal, náusea e diarreia.",
    "contraindications": "Cetoacidose diabética, insuficiência renal grave (para alguns antidiabéticos) e alergia."
  },
  {
    "id": "j93",
    "name": "Jentadueto",
    "activeIngredient": "Linagliptina + Metformina",
    "indications": "Diabetes tipo 2",
    "howToUse": {
      "adults": "Dose individualizada conforme os níveis de glicose ou hormônios. Geralmente 1 a 2 vezes ao dia.",
      "children": "Uso específico para diabetes tipo 1 (insulina) ou sob orientação em casos de obesidade/diabetes tipo 2.",
      "elderly": "Atenção especial ao risco de hipoglicemia. Iniciar com doses menores.",
      "adjustments": "Ajuste rigoroso em pacientes com insuficiência renal (alguns medicamentos são contraindicados)."
    },
    "sideEffects": "Hipoglicemia (tremores, suor frio), desconforto gastrointestinal, náusea e diarreia.",
    "contraindications": "Cetoacidose diabética, insuficiência renal grave (para alguns antidiabéticos) e alergia."
  },
  {
    "id": "j94",
    "name": "Janumet",
    "activeIngredient": "Sitagliptina + Metformina",
    "indications": "Diabetes tipo 2",
    "howToUse": {
      "adults": "Dose individualizada conforme os níveis de glicose ou hormônios. Geralmente 1 a 2 vezes ao dia.",
      "children": "Uso específico para diabetes tipo 1 (insulina) ou sob orientação em casos de obesidade/diabetes tipo 2.",
      "elderly": "Atenção especial ao risco de hipoglicemia. Iniciar com doses menores.",
      "adjustments": "Ajuste rigoroso em pacientes com insuficiência renal (alguns medicamentos são contraindicados)."
    },
    "sideEffects": "Hipoglicemia (tremores, suor frio), desconforto gastrointestinal, náusea e diarreia.",
    "contraindications": "Cetoacidose diabética, insuficiência renal grave (para alguns antidiabéticos) e alergia."
  },
  {
    "id": "j95",
    "name": "Jakavi",
    "activeIngredient": "Ruxolitinibe",
    "indications": "Mielofibrose",
    "howToUse": {
      "adults": "A posologia deve ser determinada pelo médico de acordo com a condição clínica.",
      "children": "A segurança e eficácia devem ser avaliadas pelo pediatra.",
      "elderly": "Pode ser necessário iniciar com doses menores devido à sensibilidade aumentada.",
      "adjustments": "Consultar o médico para ajustes em caso de problemas renais ou hepáticos."
    },
    "sideEffects": "Pode causar reações adversas leves. Em caso de sintomas persistentes, procure um médico.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "j96",
    "name": "Jevtana",
    "activeIngredient": "Cabazitaxel",
    "indications": "Câncer de próstata",
    "howToUse": {
      "adults": "Dose estritamente calculada pelo médico oncologista ou reumatologista (frequentemente por área corporal ou peso).",
      "children": "Protocolos pediátricos específicos em ambiente hospitalar ou especializado.",
      "elderly": "Ajuste de dose frequente devido à fragilidade e função orgânica reduzida.",
      "adjustments": "Monitoramento constante da função renal, hepática e hemograma para ajustes."
    },
    "sideEffects": "Fadiga intensa, náuseas, queda de cabelo, maior risco de infecções e alterações no sangue.",
    "contraindications": "Infecções ativas graves, gravidez, lactação e hipersensibilidade grave prévia."
  },
  {
    "id": "j97",
    "name": "Jaypirca",
    "activeIngredient": "Pirtobrutinibe",
    "indications": "Linfoma",
    "howToUse": {
      "adults": "Dose estritamente calculada pelo médico oncologista ou reumatologista (frequentemente por área corporal ou peso).",
      "children": "Protocolos pediátricos específicos em ambiente hospitalar ou especializado.",
      "elderly": "Ajuste de dose frequente devido à fragilidade e função orgânica reduzida.",
      "adjustments": "Monitoramento constante da função renal, hepática e hemograma para ajustes."
    },
    "sideEffects": "Fadiga intensa, náuseas, queda de cabelo, maior risco de infecções e alterações no sangue.",
    "contraindications": "Infecções ativas graves, gravidez, lactação e hipersensibilidade grave prévia."
  },
  {
    "id": "j98",
    "name": "Juxtapid",
    "activeIngredient": "Lomitapida",
    "indications": "Hipercolesterolemia familiar",
    "howToUse": {
      "adults": "Geralmente 1 comprimido ao dia, tomado no mesmo horário.",
      "children": "Uso não recomendado, exceto sob estrita orientação de um especialista.",
      "elderly": "Recomenda-se iniciar com a menor dose possível e ajustar conforme a resposta clínica.",
      "adjustments": "Ajustes podem ser necessários dependendo da função renal e hepática do paciente."
    },
    "sideEffects": "Tontura, dor de cabeça, fadiga, hipotensão (pressão baixa) e, em alguns casos, tosse seca ou inchaço nos tornozelos.",
    "contraindications": "Hipotensão grave, choque cardiogênico, gravidez (para alguns anti-hipertensivos) e alergia aos componentes."
  },
  {
    "id": "j99",
    "name": "Jinarc",
    "activeIngredient": "Tolvaptano",
    "indications": "Doença renal policística",
    "howToUse": {
      "adults": "A posologia deve ser determinada pelo médico de acordo com a condição clínica.",
      "children": "A segurança e eficácia devem ser avaliadas pelo pediatra.",
      "elderly": "Pode ser necessário iniciar com doses menores devido à sensibilidade aumentada.",
      "adjustments": "Consultar o médico para ajustes em caso de problemas renais ou hepáticos."
    },
    "sideEffects": "Pode causar reações adversas leves. Em caso de sintomas persistentes, procure um médico.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "j100",
    "name": "Jurnista",
    "activeIngredient": "Hidromorfona",
    "indications": "Dor severa",
    "howToUse": {
      "adults": "1 comprimido a cada 6 a 8 horas, dependendo da intensidade da dor ou febre.",
      "children": "Dose baseada no peso corporal (ex: 10 a 15 mg/kg por dose).",
      "elderly": "Usar a menor dose eficaz pelo menor tempo possível para evitar efeitos adversos.",
      "adjustments": "Evitar uso prolongado em pacientes com problemas renais ou hepáticos."
    },
    "sideEffects": "Desconforto gástrico, azia, náusea. O uso prolongado pode causar problemas renais ou gástricos.",
    "contraindications": "Úlcera gástrica ativa, sangramento gastrointestinal, insuficiência renal grave e alergia aos componentes."
  },
  {
    "id": "k101",
    "name": "Kaletra",
    "activeIngredient": "Lopinavir + Ritonavir",
    "indications": "HIV",
    "howToUse": {
      "adults": "A dose varia conforme a gravidade da infecção. Geralmente 1 a 2 comprimidos ao dia ou a cada 8-12 horas.",
      "children": "A dose deve ser calculada com base no peso corporal (mg/kg/dia).",
      "elderly": "Mesma dose de adultos, avaliando a função renal.",
      "adjustments": "Pode ser necessário ajuste de dose em pacientes com insuficiência renal ou hepática."
    },
    "sideEffects": "Náuseas, vômitos, diarreia, dor abdominal e possíveis reações alérgicas na pele.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "k102",
    "name": "Keflex",
    "activeIngredient": "Cefalexina",
    "commercialNames": ["Keflex", "Cefacimed"],
    "indications": "Infecções bacterianas",
    "howToUse": {
      "adults": "A dose varia conforme a gravidade da infecção. Geralmente 1 a 2 comprimidos ao dia ou a cada 8-12 horas.",
      "children": "A dose deve ser calculada com base no peso corporal (mg/kg/dia).",
      "elderly": "Mesma dose de adultos, avaliando a função renal.",
      "adjustments": "Pode ser necessário ajuste de dose em pacientes com insuficiência renal ou hepática."
    },
    "sideEffects": "Náuseas, vômitos, diarreia, dor abdominal e possíveis reações alérgicas na pele.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "k103",
    "name": "Ketoconazol",
    "activeIngredient": "Cetoconazol",
    "commercialNames": ["Nizoral", "Cetonax"],
    "indications": "Infecções fúngicas",
    "howToUse": {
      "adults": "A dose varia conforme a gravidade da infecção. Geralmente 1 a 2 comprimidos ao dia ou a cada 8-12 horas.",
      "children": "A dose deve ser calculada com base no peso corporal (mg/kg/dia).",
      "elderly": "Mesma dose de adultos, avaliando a função renal.",
      "adjustments": "Pode ser necessário ajuste de dose em pacientes com insuficiência renal ou hepática."
    },
    "sideEffects": "Náuseas, vômitos, diarreia, dor abdominal e possíveis reações alérgicas na pele.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "k104",
    "name": "Ketorolaco",
    "activeIngredient": "Trometamol Cetorolaco",
    "indications": "Dor intensa",
    "howToUse": {
      "adults": "1 comprimido a cada 6 a 8 horas, dependendo da intensidade da dor ou febre.",
      "children": "Dose baseada no peso corporal (ex: 10 a 15 mg/kg por dose).",
      "elderly": "Usar a menor dose eficaz pelo menor tempo possível para evitar efeitos adversos.",
      "adjustments": "Evitar uso prolongado em pacientes com problemas renais ou hepáticos."
    },
    "sideEffects": "Desconforto gástrico, azia, náusea. O uso prolongado pode causar problemas renais ou gástricos.",
    "contraindications": "Úlcera gástrica ativa, sangramento gastrointestinal, insuficiência renal grave e alergia aos componentes."
  },
  {
    "id": "k105",
    "name": "Kóide",
    "activeIngredient": "Betametasona + Dexclorfeniramina",
    "indications": "Alergias graves",
    "howToUse": {
      "adults": "1 comprimido ao dia (antialérgicos) ou inalações conforme a prescrição médica.",
      "children": "Doses pediátricas específicas por idade e peso. Xaropes são mais indicados.",
      "elderly": "Mesma dose de adultos. Atenção aos efeitos sedativos de alguns antialérgicos.",
      "adjustments": "Sem ajustes específicos na maioria dos casos, exceto insuficiência renal grave para alguns."
    },
    "sideEffects": "Sonolência (em antialérgicos de primeira geração), boca seca, taquicardia leve (broncodilatadores).",
    "contraindications": "Crise de asma aguda (para medicamentos preventivos) e alergia aos componentes."
  },
  {
    "id": "k106",
    "name": "Kollagenase",
    "activeIngredient": "Colagenase",
    "indications": "Cicatrização de feridas",
    "howToUse": {
      "adults": "A posologia deve ser determinada pelo médico de acordo com a condição clínica.",
      "children": "A segurança e eficácia devem ser avaliadas pelo pediatra.",
      "elderly": "Pode ser necessário iniciar com doses menores devido à sensibilidade aumentada.",
      "adjustments": "Consultar o médico para ajustes em caso de problemas renais ou hepáticos."
    },
    "sideEffects": "Pode causar reações adversas leves. Em caso de sintomas persistentes, procure um médico.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "k107",
    "name": "Kelo-cote",
    "activeIngredient": "Polissiloxano",
    "indications": "Cicatrizes e queloides",
    "howToUse": {
      "adults": "A posologia deve ser determinada pelo médico de acordo com a condição clínica.",
      "children": "A segurança e eficácia devem ser avaliadas pelo pediatra.",
      "elderly": "Pode ser necessário iniciar com doses menores devido à sensibilidade aumentada.",
      "adjustments": "Consultar o médico para ajustes em caso de problemas renais ou hepáticos."
    },
    "sideEffects": "Pode causar reações adversas leves. Em caso de sintomas persistentes, procure um médico.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "k108",
    "name": "Kadcyla",
    "activeIngredient": "Trastuzumabe entansina",
    "indications": "Câncer de mama",
    "howToUse": {
      "adults": "Dose estritamente calculada pelo médico oncologista ou reumatologista (frequentemente por área corporal ou peso).",
      "children": "Protocolos pediátricos específicos em ambiente hospitalar ou especializado.",
      "elderly": "Ajuste de dose frequente devido à fragilidade e função orgânica reduzida.",
      "adjustments": "Monitoramento constante da função renal, hepática e hemograma para ajustes."
    },
    "sideEffects": "Fadiga intensa, náuseas, queda de cabelo, maior risco de infecções e alterações no sangue.",
    "contraindications": "Infecções ativas graves, gravidez, lactação e hipersensibilidade grave prévia."
  },
  {
    "id": "k109",
    "name": "Keytruda",
    "activeIngredient": "Pembrolizumabe",
    "indications": "Melanoma, câncer de pulmão",
    "howToUse": {
      "adults": "Dose estritamente calculada pelo médico oncologista ou reumatologista (frequentemente por área corporal ou peso).",
      "children": "Protocolos pediátricos específicos em ambiente hospitalar ou especializado.",
      "elderly": "Ajuste de dose frequente devido à fragilidade e função orgânica reduzida.",
      "adjustments": "Monitoramento constante da função renal, hepática e hemograma para ajustes."
    },
    "sideEffects": "Fadiga intensa, náuseas, queda de cabelo, maior risco de infecções e alterações no sangue.",
    "contraindications": "Infecções ativas graves, gravidez, lactação e hipersensibilidade grave prévia."
  },
  {
    "id": "k110",
    "name": "Kivexa",
    "activeIngredient": "Abacavir + Lamivudina",
    "indications": "HIV",
    "howToUse": {
      "adults": "A dose varia conforme a gravidade da infecção. Geralmente 1 a 2 comprimidos ao dia ou a cada 8-12 horas.",
      "children": "A dose deve ser calculada com base no peso corporal (mg/kg/dia).",
      "elderly": "Mesma dose de adultos, avaliando a função renal.",
      "adjustments": "Pode ser necessário ajuste de dose em pacientes com insuficiência renal ou hepática."
    },
    "sideEffects": "Náuseas, vômitos, diarreia, dor abdominal e possíveis reações alérgicas na pele.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "l111",
    "name": "Losartana",
    "activeIngredient": "Losartana Potássica",
    "commercialNames": ["Cozaar", "Aradois", "Corus", "Losacor", "Zaart"],
    "indications": "Tratamento da hipertensão (pressão alta) e insuficiência cardíaca. Redução do risco de morbidade e mortalidade cardiovascular em pacientes hipertensos com hipertrofia ventricular esquerda. Proteção renal em pacientes com diabetes tipo 2 e proteinúria.",
    "howToUse": {
      "adults": "A dose usual inicial e de manutenção é de 50 mg uma vez ao dia. Pode ser aumentada para 100 mg uma vez ao dia, dependendo da resposta da pressão arterial.",
      "children": "Pode ser indicada para crianças acima de 6 anos com hipertensão, em doses ajustadas pelo peso, sob estrita orientação médica.",
      "elderly": "Para a maioria dos idosos não há necessidade de ajuste inicial da dose. Porém, deve-se considerar uma dose inicial menor (25 mg) para pacientes acima de 75 anos.",
      "adjustments": "Deve-se considerar dose inicial menor (25 mg) para pacientes com histórico de insuficiência hepática ou depleção de volume de líquido (ex: uso de altas doses de diuréticos)."
    },
    "sideEffects": "Tontura, fadiga, hipotensão (pressão baixa), astenia. Menos comuns: dor de cabeça, distúrbios do sono, alterações renais e elevação do potássio no sangue.",
    "contraindications": "Alergia à losartana ou componentes da fórmula. Contraindicada na gravidez (segundo e terceiro trimestres podem causar lesão severa ao feto) e amamentação. Uso concomitante com alisquireno em pacientes com diabetes ou insuficiência renal.",
    "storageInstructions": "Conservar em temperatura ambiente (entre 15 e 30°C), protegido da luz e umidade. Manter na embalagem original."
  },
  {
    "id": "l112",
    "name": "Loratadina",
    "activeIngredient": "Loratadina",
    "indications": "Alergias",
    "howToUse": {
      "adults": "1 comprimido ao dia (antialérgicos) ou inalações conforme a prescrição médica.",
      "children": "Doses pediátricas específicas por idade e peso. Xaropes são mais indicados.",
      "elderly": "Mesma dose de adultos. Atenção aos efeitos sedativos de alguns antialérgicos.",
      "adjustments": "Sem ajustes específicos na maioria dos casos, exceto insuficiência renal grave para alguns."
    },
    "sideEffects": "Sonolência (em antialérgicos de primeira geração), boca seca, taquicardia leve (broncodilatadores).",
    "contraindications": "Crise de asma aguda (para medicamentos preventivos) e alergia aos componentes."
  },
  {
    "id": "l113",
    "name": "Levotiroxina",
    "activeIngredient": "Levotiroxina Sódica",
    "indications": "Hipotireoidismo",
    "howToUse": {
      "adults": "A posologia deve ser determinada pelo médico de acordo com a condição clínica.",
      "children": "A segurança e eficácia devem ser avaliadas pelo pediatra.",
      "elderly": "Pode ser necessário iniciar com doses menores devido à sensibilidade aumentada.",
      "adjustments": "Consultar o médico para ajustes em caso de problemas renais ou hepáticos."
    },
    "sideEffects": "Pode causar reações adversas leves. Em caso de sintomas persistentes, procure um médico.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "l114",
    "name": "Lansoprazol",
    "activeIngredient": "Lansoprazol",
    "indications": "Refluxo, úlcera",
    "howToUse": {
      "adults": "1 comprimido ou cápsula ao dia (em jejum para protetores gástricos) ou conforme os sintomas.",
      "children": "Dose baseada no peso corporal, utilizando preferencialmente formulações líquidas.",
      "elderly": "Mesma dose de adultos, sem necessidade de ajustes na maioria dos casos.",
      "adjustments": "Em caso de insuficiência hepática grave, a dose máxima diária pode ser reduzida."
    },
    "sideEffects": "Dor de cabeça, constipação ou diarreia leve, dor abdominal e gases.",
    "contraindications": "Hipersensibilidade aos componentes da fórmula. Alguns são contraindicados na gravidez."
  },
  {
    "id": "l115",
    "name": "Levodopa",
    "activeIngredient": "Levodopa + Carbidopa",
    "indications": "Doença de Parkinson",
    "howToUse": {
      "adults": "A dose deve ser individualizada. Geralmente inicia-se com uma dose baixa que é aumentada gradualmente.",
      "children": "Uso restrito e apenas sob prescrição e acompanhamento de neuropediatra ou psiquiatra infantil.",
      "elderly": "Iniciar com metade da dose habitual devido à maior sensibilidade aos efeitos no sistema nervoso.",
      "adjustments": "Redução de dose recomendada em caso de insuficiência hepática ou renal."
    },
    "sideEffects": "Sonolência, tontura, boca seca, alterações de peso, disfunção sexual e alterações no sono.",
    "contraindications": "Uso concomitante com inibidores da MAO, glaucoma de ângulo fechado e hipersensibilidade."
  },
  {
    "id": "l116",
    "name": "Levofloxacino",
    "activeIngredient": "Levofloxacino",
    "indications": "Infecções bacterianas",
    "howToUse": {
      "adults": "A dose varia conforme a gravidade da infecção. Geralmente 1 a 2 comprimidos ao dia ou a cada 8-12 horas.",
      "children": "A dose deve ser calculada com base no peso corporal (mg/kg/dia).",
      "elderly": "Mesma dose de adultos, avaliando a função renal.",
      "adjustments": "Pode ser necessário ajuste de dose em pacientes com insuficiência renal ou hepática."
    },
    "sideEffects": "Náuseas, vômitos, diarreia, dor abdominal e possíveis reações alérgicas na pele.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "l117",
    "name": "Lítio",
    "activeIngredient": "Carbonato de Lítio",
    "indications": "Transtorno bipolar",
    "howToUse": {
      "adults": "A dose deve ser individualizada. Geralmente inicia-se com uma dose baixa que é aumentada gradualmente.",
      "children": "Uso restrito e apenas sob prescrição e acompanhamento de neuropediatra ou psiquiatra infantil.",
      "elderly": "Iniciar com metade da dose habitual devido à maior sensibilidade aos efeitos no sistema nervoso.",
      "adjustments": "Redução de dose recomendada em caso de insuficiência hepática ou renal."
    },
    "sideEffects": "Sonolência, tontura, boca seca, alterações de peso, disfunção sexual e alterações no sono.",
    "contraindications": "Uso concomitante com inibidores da MAO, glaucoma de ângulo fechado e hipersensibilidade."
  },
  {
    "id": "l118",
    "name": "Loperamida",
    "activeIngredient": "Cloridrato de Loperamida",
    "indications": "Diarreia",
    "howToUse": {
      "adults": "1 comprimido ou cápsula ao dia (em jejum para protetores gástricos) ou conforme os sintomas.",
      "children": "Dose baseada no peso corporal, utilizando preferencialmente formulações líquidas.",
      "elderly": "Mesma dose de adultos, sem necessidade de ajustes na maioria dos casos.",
      "adjustments": "Em caso de insuficiência hepática grave, a dose máxima diária pode ser reduzida."
    },
    "sideEffects": "Dor de cabeça, constipação ou diarreia leve, dor abdominal e gases.",
    "contraindications": "Hipersensibilidade aos componentes da fórmula. Alguns são contraindicados na gravidez."
  },
  {
    "id": "l119",
    "name": "Lorazepam",
    "activeIngredient": "Lorazepam",
    "indications": "Ansiedade",
    "howToUse": {
      "adults": "A dose deve ser individualizada. Geralmente inicia-se com uma dose baixa que é aumentada gradualmente.",
      "children": "Uso restrito e apenas sob prescrição e acompanhamento de neuropediatra ou psiquiatra infantil.",
      "elderly": "Iniciar com metade da dose habitual devido à maior sensibilidade aos efeitos no sistema nervoso.",
      "adjustments": "Redução de dose recomendada em caso de insuficiência hepática ou renal."
    },
    "sideEffects": "Sonolência, tontura, boca seca, alterações de peso, disfunção sexual e alterações no sono.",
    "contraindications": "Uso concomitante com inibidores da MAO, glaucoma de ângulo fechado e hipersensibilidade."
  },
  {
    "id": "l120",
    "name": "Liraglutida",
    "activeIngredient": "Liraglutida",
    "indications": "Diabetes tipo 2, obesidade",
    "howToUse": {
      "adults": "Dose individualizada conforme os níveis de glicose ou hormônios. Geralmente 1 a 2 vezes ao dia.",
      "children": "Uso específico para diabetes tipo 1 (insulina) ou sob orientação em casos de obesidade/diabetes tipo 2.",
      "elderly": "Atenção especial ao risco de hipoglicemia. Iniciar com doses menores.",
      "adjustments": "Ajuste rigoroso em pacientes com insuficiência renal (alguns medicamentos são contraindicados)."
    },
    "sideEffects": "Hipoglicemia (tremores, suor frio), desconforto gastrointestinal, náusea e diarreia.",
    "contraindications": "Cetoacidose diabética, insuficiência renal grave (para alguns antidiabéticos) e alergia."
  },
  {
    "id": "m121",
    "name": "Metformina",
    "activeIngredient": "Cloridrato de Metformina",
    "indications": "Diabetes tipo 2",
    "howToUse": {
      "adults": "Dose individualizada conforme os níveis de glicose ou hormônios. Geralmente 1 a 2 vezes ao dia.",
      "children": "Uso específico para diabetes tipo 1 (insulina) ou sob orientação em casos de obesidade/diabetes tipo 2.",
      "elderly": "Atenção especial ao risco de hipoglicemia. Iniciar com doses menores.",
      "adjustments": "Ajuste rigoroso em pacientes com insuficiência renal (alguns medicamentos são contraindicados)."
    },
    "sideEffects": "Hipoglicemia (tremores, suor frio), desconforto gastrointestinal, náusea e diarreia.",
    "contraindications": "Cetoacidose diabética, insuficiência renal grave (para alguns antidiabéticos) e alergia."
  },
  {
    "id": "m122",
    "name": "Metoprolol",
    "activeIngredient": "Succinato de Metoprolol",
    "indications": "Hipertensão",
    "howToUse": {
      "adults": "Geralmente 1 comprimido ao dia, tomado no mesmo horário.",
      "children": "Uso não recomendado, exceto sob estrita orientação de um especialista.",
      "elderly": "Recomenda-se iniciar com a menor dose possível e ajustar conforme a resposta clínica.",
      "adjustments": "Ajustes podem ser necessários dependendo da função renal e hepática do paciente."
    },
    "sideEffects": "Tontura, dor de cabeça, fadiga, hipotensão (pressão baixa) e, em alguns casos, tosse seca ou inchaço nos tornozelos.",
    "contraindications": "Hipotensão grave, choque cardiogênico, gravidez (para alguns anti-hipertensivos) e alergia aos componentes."
  },
  {
    "id": "m123",
    "name": "Meloxicam",
    "activeIngredient": "Meloxicam",
    "indications": "Dor, inflamação",
    "howToUse": {
      "adults": "1 comprimido a cada 6 a 8 horas, dependendo da intensidade da dor ou febre.",
      "children": "Dose baseada no peso corporal (ex: 10 a 15 mg/kg por dose).",
      "elderly": "Usar a menor dose eficaz pelo menor tempo possível para evitar efeitos adversos.",
      "adjustments": "Evitar uso prolongado em pacientes com problemas renais ou hepáticos."
    },
    "sideEffects": "Desconforto gástrico, azia, náusea. O uso prolongado pode causar problemas renais ou gástricos.",
    "contraindications": "Úlcera gástrica ativa, sangramento gastrointestinal, insuficiência renal grave e alergia aos componentes."
  },
  {
    "id": "m124",
    "name": "Montelucaste",
    "activeIngredient": "Montelucaste de Sódio",
    "indications": "Asma, rinite",
    "howToUse": {
      "adults": "1 comprimido ao dia (antialérgicos) ou inalações conforme a prescrição médica.",
      "children": "Doses pediátricas específicas por idade e peso. Xaropes são mais indicados.",
      "elderly": "Mesma dose de adultos. Atenção aos efeitos sedativos de alguns antialérgicos.",
      "adjustments": "Sem ajustes específicos na maioria dos casos, exceto insuficiência renal grave para alguns."
    },
    "sideEffects": "Sonolência (em antialérgicos de primeira geração), boca seca, taquicardia leve (broncodilatadores).",
    "contraindications": "Crise de asma aguda (para medicamentos preventivos) e alergia aos componentes."
  },
  {
    "id": "m125",
    "name": "Mirtazapina",
    "activeIngredient": "Mirtazapina",
    "indications": "Depressão",
    "howToUse": {
      "adults": "A dose deve ser individualizada. Geralmente inicia-se com uma dose baixa que é aumentada gradualmente.",
      "children": "Uso restrito e apenas sob prescrição e acompanhamento de neuropediatra ou psiquiatra infantil.",
      "elderly": "Iniciar com metade da dose habitual devido à maior sensibilidade aos efeitos no sistema nervoso.",
      "adjustments": "Redução de dose recomendada em caso de insuficiência hepática ou renal."
    },
    "sideEffects": "Sonolência, tontura, boca seca, alterações de peso, disfunção sexual e alterações no sono.",
    "contraindications": "Uso concomitante com inibidores da MAO, glaucoma de ângulo fechado e hipersensibilidade."
  },
  {
    "id": "m126",
    "name": "Metoclopramida",
    "activeIngredient": "Cloridrato de Metoclopramida",
    "indications": "Náuseas, vômitos",
    "howToUse": {
      "adults": "1 comprimido ou cápsula ao dia (em jejum para protetores gástricos) ou conforme os sintomas.",
      "children": "Dose baseada no peso corporal, utilizando preferencialmente formulações líquidas.",
      "elderly": "Mesma dose de adultos, sem necessidade de ajustes na maioria dos casos.",
      "adjustments": "Em caso de insuficiência hepática grave, a dose máxima diária pode ser reduzida."
    },
    "sideEffects": "Dor de cabeça, constipação ou diarreia leve, dor abdominal e gases.",
    "contraindications": "Hipersensibilidade aos componentes da fórmula. Alguns são contraindicados na gravidez."
  },
  {
    "id": "m127",
    "name": "Miconazol",
    "activeIngredient": "Nitrato de Miconazol",
    "indications": "Infecções fúngicas",
    "howToUse": {
      "adults": "A dose varia conforme a gravidade da infecção. Geralmente 1 a 2 comprimidos ao dia ou a cada 8-12 horas.",
      "children": "A dose deve ser calculada com base no peso corporal (mg/kg/dia).",
      "elderly": "Mesma dose de adultos, avaliando a função renal.",
      "adjustments": "Pode ser necessário ajuste de dose em pacientes com insuficiência renal ou hepática."
    },
    "sideEffects": "Náuseas, vômitos, diarreia, dor abdominal e possíveis reações alérgicas na pele.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "m128",
    "name": "Morfina",
    "activeIngredient": "Sulfato de Morfina",
    "indications": "Dor intensa",
    "howToUse": {
      "adults": "1 comprimido a cada 6 a 8 horas, dependendo da intensidade da dor ou febre.",
      "children": "Dose baseada no peso corporal (ex: 10 a 15 mg/kg por dose).",
      "elderly": "Usar a menor dose eficaz pelo menor tempo possível para evitar efeitos adversos.",
      "adjustments": "Evitar uso prolongado em pacientes com problemas renais ou hepáticos."
    },
    "sideEffects": "Desconforto gástrico, azia, náusea. O uso prolongado pode causar problemas renais ou gástricos.",
    "contraindications": "Úlcera gástrica ativa, sangramento gastrointestinal, insuficiência renal grave e alergia aos componentes."
  },
  {
    "id": "m129",
    "name": "Metotrexato",
    "activeIngredient": "Metotrexato",
    "indications": "Artrite reumatoide, câncer",
    "howToUse": {
      "adults": "1 comprimido a cada 6 a 8 horas, dependendo da intensidade da dor ou febre.",
      "children": "Dose baseada no peso corporal (ex: 10 a 15 mg/kg por dose).",
      "elderly": "Usar a menor dose eficaz pelo menor tempo possível para evitar efeitos adversos.",
      "adjustments": "Evitar uso prolongado em pacientes com problemas renais ou hepáticos."
    },
    "sideEffects": "Desconforto gástrico, azia, náusea. O uso prolongado pode causar problemas renais ou gástricos.",
    "contraindications": "Úlcera gástrica ativa, sangramento gastrointestinal, insuficiência renal grave e alergia aos componentes."
  },
  {
    "id": "m130",
    "name": "Mebendazol",
    "activeIngredient": "Mebendazol",
    "indications": "Parasitoses intestinais",
    "howToUse": {
      "adults": "A posologia deve ser determinada pelo médico de acordo com a condição clínica.",
      "children": "A segurança e eficácia devem ser avaliadas pelo pediatra.",
      "elderly": "Pode ser necessário iniciar com doses menores devido à sensibilidade aumentada.",
      "adjustments": "Consultar o médico para ajustes em caso de problemas renais ou hepáticos."
    },
    "sideEffects": "Pode causar reações adversas leves. Em caso de sintomas persistentes, procure um médico.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "n131",
    "name": "Naproxeno",
    "activeIngredient": "Naproxeno",
    "indications": "Dor, inflamação",
    "howToUse": {
      "adults": "1 comprimido a cada 6 a 8 horas, dependendo da intensidade da dor ou febre.",
      "children": "Dose baseada no peso corporal (ex: 10 a 15 mg/kg por dose).",
      "elderly": "Usar a menor dose eficaz pelo menor tempo possível para evitar efeitos adversos.",
      "adjustments": "Evitar uso prolongado em pacientes com problemas renais ou hepáticos."
    },
    "sideEffects": "Desconforto gástrico, azia, náusea. O uso prolongado pode causar problemas renais ou gástricos.",
    "contraindications": "Úlcera gástrica ativa, sangramento gastrointestinal, insuficiência renal grave e alergia aos componentes."
  },
  {
    "id": "n132",
    "name": "Nimesulida",
    "activeIngredient": "Nimesulida",
    "indications": "Dor, febre, inflamação",
    "howToUse": {
      "adults": "1 comprimido a cada 6 a 8 horas, dependendo da intensidade da dor ou febre.",
      "children": "Dose baseada no peso corporal (ex: 10 a 15 mg/kg por dose).",
      "elderly": "Usar a menor dose eficaz pelo menor tempo possível para evitar efeitos adversos.",
      "adjustments": "Evitar uso prolongado em pacientes com problemas renais ou hepáticos."
    },
    "sideEffects": "Desconforto gástrico, azia, náusea. O uso prolongado pode causar problemas renais ou gástricos.",
    "contraindications": "Úlcera gástrica ativa, sangramento gastrointestinal, insuficiência renal grave e alergia aos componentes."
  },
  {
    "id": "n133",
    "name": "Nortriptilina",
    "activeIngredient": "Cloridrato de Nortriptilina",
    "indications": "Depressão",
    "howToUse": {
      "adults": "A dose deve ser individualizada. Geralmente inicia-se com uma dose baixa que é aumentada gradualmente.",
      "children": "Uso restrito e apenas sob prescrição e acompanhamento de neuropediatra ou psiquiatra infantil.",
      "elderly": "Iniciar com metade da dose habitual devido à maior sensibilidade aos efeitos no sistema nervoso.",
      "adjustments": "Redução de dose recomendada em caso de insuficiência hepática ou renal."
    },
    "sideEffects": "Sonolência, tontura, boca seca, alterações de peso, disfunção sexual e alterações no sono.",
    "contraindications": "Uso concomitante com inibidores da MAO, glaucoma de ângulo fechado e hipersensibilidade."
  },
  {
    "id": "n134",
    "name": "Neomicina",
    "activeIngredient": "Sulfato de Neomicina",
    "indications": "Infecções bacterianas da pele",
    "howToUse": {
      "adults": "A dose varia conforme a gravidade da infecção. Geralmente 1 a 2 comprimidos ao dia ou a cada 8-12 horas.",
      "children": "A dose deve ser calculada com base no peso corporal (mg/kg/dia).",
      "elderly": "Mesma dose de adultos, avaliando a função renal.",
      "adjustments": "Pode ser necessário ajuste de dose em pacientes com insuficiência renal ou hepática."
    },
    "sideEffects": "Náuseas, vômitos, diarreia, dor abdominal e possíveis reações alérgicas na pele.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "n135",
    "name": "Nistatina",
    "activeIngredient": "Nistatina",
    "indications": "Infecções fúngicas (Candidíase)",
    "howToUse": {
      "adults": "A dose varia conforme a gravidade da infecção. Geralmente 1 a 2 comprimidos ao dia ou a cada 8-12 horas.",
      "children": "A dose deve ser calculada com base no peso corporal (mg/kg/dia).",
      "elderly": "Mesma dose de adultos, avaliando a função renal.",
      "adjustments": "Pode ser necessário ajuste de dose em pacientes com insuficiência renal ou hepática."
    },
    "sideEffects": "Náuseas, vômitos, diarreia, dor abdominal e possíveis reações alérgicas na pele.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "n136",
    "name": "Nifedipino",
    "activeIngredient": "Nifedipino",
    "indications": "Hipertensão, angina",
    "howToUse": {
      "adults": "Geralmente 1 comprimido ao dia, tomado no mesmo horário.",
      "children": "Uso não recomendado, exceto sob estrita orientação de um especialista.",
      "elderly": "Recomenda-se iniciar com a menor dose possível e ajustar conforme a resposta clínica.",
      "adjustments": "Ajustes podem ser necessários dependendo da função renal e hepática do paciente."
    },
    "sideEffects": "Tontura, dor de cabeça, fadiga, hipotensão (pressão baixa) e, em alguns casos, tosse seca ou inchaço nos tornozelos.",
    "contraindications": "Hipotensão grave, choque cardiogênico, gravidez (para alguns anti-hipertensivos) e alergia aos componentes."
  },
  {
    "id": "n137",
    "name": "Nitrofurantoína",
    "activeIngredient": "Nitrofurantoína",
    "indications": "Infecção urinária",
    "howToUse": {
      "adults": "A dose varia conforme a gravidade da infecção. Geralmente 1 a 2 comprimidos ao dia ou a cada 8-12 horas.",
      "children": "A dose deve ser calculada com base no peso corporal (mg/kg/dia).",
      "elderly": "Mesma dose de adultos, avaliando a função renal.",
      "adjustments": "Pode ser necessário ajuste de dose em pacientes com insuficiência renal ou hepática."
    },
    "sideEffects": "Náuseas, vômitos, diarreia, dor abdominal e possíveis reações alérgicas na pele.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "n138",
    "name": "Nitroglicerina",
    "activeIngredient": "Nitroglicerina",
    "indications": "Angina",
    "howToUse": {
      "adults": "Geralmente 1 comprimido ao dia, tomado no mesmo horário.",
      "children": "Uso não recomendado, exceto sob estrita orientação de um especialista.",
      "elderly": "Recomenda-se iniciar com a menor dose possível e ajustar conforme a resposta clínica.",
      "adjustments": "Ajustes podem ser necessários dependendo da função renal e hepática do paciente."
    },
    "sideEffects": "Tontura, dor de cabeça, fadiga, hipotensão (pressão baixa) e, em alguns casos, tosse seca ou inchaço nos tornozelos.",
    "contraindications": "Hipotensão grave, choque cardiogênico, gravidez (para alguns anti-hipertensivos) e alergia aos componentes."
  },
  {
    "id": "n139",
    "name": "Norfloxacino",
    "activeIngredient": "Norfloxacino",
    "indications": "Infecção urinária",
    "howToUse": {
      "adults": "A dose varia conforme a gravidade da infecção. Geralmente 1 a 2 comprimidos ao dia ou a cada 8-12 horas.",
      "children": "A dose deve ser calculada com base no peso corporal (mg/kg/dia).",
      "elderly": "Mesma dose de adultos, avaliando a função renal.",
      "adjustments": "Pode ser necessário ajuste de dose em pacientes com insuficiência renal ou hepática."
    },
    "sideEffects": "Náuseas, vômitos, diarreia, dor abdominal e possíveis reações alérgicas na pele.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "n140",
    "name": "Nasonex",
    "activeIngredient": "Furoato de Mometasona",
    "indications": "Rinite alérgica",
    "howToUse": {
      "adults": "1 comprimido ao dia (antialérgicos) ou inalações conforme a prescrição médica.",
      "children": "Doses pediátricas específicas por idade e peso. Xaropes são mais indicados.",
      "elderly": "Mesma dose de adultos. Atenção aos efeitos sedativos de alguns antialérgicos.",
      "adjustments": "Sem ajustes específicos na maioria dos casos, exceto insuficiência renal grave para alguns."
    },
    "sideEffects": "Sonolência (em antialérgicos de primeira geração), boca seca, taquicardia leve (broncodilatadores).",
    "contraindications": "Crise de asma aguda (para medicamentos preventivos) e alergia aos componentes."
  },
  {
    "id": "o141",
    "name": "Omeprazol",
    "activeIngredient": "Omeprazol",
    "indications": "Refluxo, úlcera",
    "howToUse": {
      "adults": "1 comprimido ou cápsula ao dia (em jejum para protetores gástricos) ou conforme os sintomas.",
      "children": "Dose baseada no peso corporal, utilizando preferencialmente formulações líquidas.",
      "elderly": "Mesma dose de adultos, sem necessidade de ajustes na maioria dos casos.",
      "adjustments": "Em caso de insuficiência hepática grave, a dose máxima diária pode ser reduzida."
    },
    "sideEffects": "Dor de cabeça, constipação ou diarreia leve, dor abdominal e gases.",
    "contraindications": "Hipersensibilidade aos componentes da fórmula. Alguns são contraindicados na gravidez."
  },
  {
    "id": "o142",
    "name": "Ondansetrona",
    "activeIngredient": "Cloridrato de Ondansetrona",
    "indications": "Náuseas, vômitos",
    "howToUse": {
      "adults": "1 comprimido ou cápsula ao dia (em jejum para protetores gástricos) ou conforme os sintomas.",
      "children": "Dose baseada no peso corporal, utilizando preferencialmente formulações líquidas.",
      "elderly": "Mesma dose de adultos, sem necessidade de ajustes na maioria dos casos.",
      "adjustments": "Em caso de insuficiência hepática grave, a dose máxima diária pode ser reduzida."
    },
    "sideEffects": "Dor de cabeça, constipação ou diarreia leve, dor abdominal e gases.",
    "contraindications": "Hipersensibilidade aos componentes da fórmula. Alguns são contraindicados na gravidez."
  },
  {
    "id": "o143",
    "name": "Oxcarbazepina",
    "activeIngredient": "Oxcarbazepina",
    "indications": "Epilepsia",
    "howToUse": {
      "adults": "A dose deve ser individualizada. Geralmente inicia-se com uma dose baixa que é aumentada gradualmente.",
      "children": "Uso restrito e apenas sob prescrição e acompanhamento de neuropediatra ou psiquiatra infantil.",
      "elderly": "Iniciar com metade da dose habitual devido à maior sensibilidade aos efeitos no sistema nervoso.",
      "adjustments": "Redução de dose recomendada em caso de insuficiência hepática ou renal."
    },
    "sideEffects": "Sonolência, tontura, boca seca, alterações de peso, disfunção sexual e alterações no sono.",
    "contraindications": "Uso concomitante com inibidores da MAO, glaucoma de ângulo fechado e hipersensibilidade."
  },
  {
    "id": "o144",
    "name": "Olanzapina",
    "activeIngredient": "Olanzapina",
    "indications": "Esquizofrenia, transtorno bipolar",
    "howToUse": {
      "adults": "A dose deve ser individualizada. Geralmente inicia-se com uma dose baixa que é aumentada gradualmente.",
      "children": "Uso restrito e apenas sob prescrição e acompanhamento de neuropediatra ou psiquiatra infantil.",
      "elderly": "Iniciar com metade da dose habitual devido à maior sensibilidade aos efeitos no sistema nervoso.",
      "adjustments": "Redução de dose recomendada em caso de insuficiência hepática ou renal."
    },
    "sideEffects": "Sonolência, tontura, boca seca, alterações de peso, disfunção sexual e alterações no sono.",
    "contraindications": "Uso concomitante com inibidores da MAO, glaucoma de ângulo fechado e hipersensibilidade."
  },
  {
    "id": "o145",
    "name": "Oxibutinina",
    "activeIngredient": "Cloridrato de Oxibutinina",
    "indications": "Incontinência urinária",
    "howToUse": {
      "adults": "A posologia deve ser determinada pelo médico de acordo com a condição clínica.",
      "children": "A segurança e eficácia devem ser avaliadas pelo pediatra.",
      "elderly": "Pode ser necessário iniciar com doses menores devido à sensibilidade aumentada.",
      "adjustments": "Consultar o médico para ajustes em caso de problemas renais ou hepáticos."
    },
    "sideEffects": "Pode causar reações adversas leves. Em caso de sintomas persistentes, procure um médico.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "o146",
    "name": "Ofloxacino",
    "activeIngredient": "Ofloxacino",
    "indications": "Infecções bacterianas",
    "howToUse": {
      "adults": "A dose varia conforme a gravidade da infecção. Geralmente 1 a 2 comprimidos ao dia ou a cada 8-12 horas.",
      "children": "A dose deve ser calculada com base no peso corporal (mg/kg/dia).",
      "elderly": "Mesma dose de adultos, avaliando a função renal.",
      "adjustments": "Pode ser necessário ajuste de dose em pacientes com insuficiência renal ou hepática."
    },
    "sideEffects": "Náuseas, vômitos, diarreia, dor abdominal e possíveis reações alérgicas na pele.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "o147",
    "name": "Orlistate",
    "activeIngredient": "Orlistate",
    "indications": "Obesidade",
    "howToUse": {
      "adults": "Dose individualizada conforme os níveis de glicose ou hormônios. Geralmente 1 a 2 vezes ao dia.",
      "children": "Uso específico para diabetes tipo 1 (insulina) ou sob orientação em casos de obesidade/diabetes tipo 2.",
      "elderly": "Atenção especial ao risco de hipoglicemia. Iniciar com doses menores.",
      "adjustments": "Ajuste rigoroso em pacientes com insuficiência renal (alguns medicamentos são contraindicados)."
    },
    "sideEffects": "Hipoglicemia (tremores, suor frio), desconforto gastrointestinal, náusea e diarreia.",
    "contraindications": "Cetoacidose diabética, insuficiência renal grave (para alguns antidiabéticos) e alergia."
  },
  {
    "id": "o148",
    "name": "Oxacilina",
    "activeIngredient": "Oxacilina Sódica",
    "indications": "Infecções bacterianas",
    "howToUse": {
      "adults": "A dose varia conforme a gravidade da infecção. Geralmente 1 a 2 comprimidos ao dia ou a cada 8-12 horas.",
      "children": "A dose deve ser calculada com base no peso corporal (mg/kg/dia).",
      "elderly": "Mesma dose de adultos, avaliando a função renal.",
      "adjustments": "Pode ser necessário ajuste de dose em pacientes com insuficiência renal ou hepática."
    },
    "sideEffects": "Náuseas, vômitos, diarreia, dor abdominal e possíveis reações alérgicas na pele.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "o149",
    "name": "Oximetazolina",
    "activeIngredient": "Cloridrato de Oximetazolina",
    "indications": "Congestão nasal",
    "howToUse": {
      "adults": "1 comprimido ao dia (antialérgicos) ou inalações conforme a prescrição médica.",
      "children": "Doses pediátricas específicas por idade e peso. Xaropes são mais indicados.",
      "elderly": "Mesma dose de adultos. Atenção aos efeitos sedativos de alguns antialérgicos.",
      "adjustments": "Sem ajustes específicos na maioria dos casos, exceto insuficiência renal grave para alguns."
    },
    "sideEffects": "Sonolência (em antialérgicos de primeira geração), boca seca, taquicardia leve (broncodilatadores).",
    "contraindications": "Crise de asma aguda (para medicamentos preventivos) e alergia aos componentes."
  },
  {
    "id": "o150",
    "name": "Olmesartana",
    "activeIngredient": "Olmesartana Medoxomila",
    "indications": "Hipertensão",
    "howToUse": {
      "adults": "Geralmente 1 comprimido ao dia, tomado no mesmo horário.",
      "children": "Uso não recomendado, exceto sob estrita orientação de um especialista.",
      "elderly": "Recomenda-se iniciar com a menor dose possível e ajustar conforme a resposta clínica.",
      "adjustments": "Ajustes podem ser necessários dependendo da função renal e hepática do paciente."
    },
    "sideEffects": "Tontura, dor de cabeça, fadiga, hipotensão (pressão baixa) e, em alguns casos, tosse seca ou inchaço nos tornozelos.",
    "contraindications": "Hipotensão grave, choque cardiogênico, gravidez (para alguns anti-hipertensivos) e alergia aos componentes."
  },
  {
    "id": "p151",
    "name": "Paracetamol",
    "activeIngredient": "Paracetamol",
    "indications": "Dor, febre",
    "howToUse": {
      "adults": "1 comprimido a cada 6 a 8 horas, dependendo da intensidade da dor ou febre.",
      "children": "Dose baseada no peso corporal (ex: 10 a 15 mg/kg por dose).",
      "elderly": "Usar a menor dose eficaz pelo menor tempo possível para evitar efeitos adversos.",
      "adjustments": "Evitar uso prolongado em pacientes com problemas renais ou hepáticos."
    },
    "sideEffects": "Desconforto gástrico, azia, náusea. O uso prolongado pode causar problemas renais ou gástricos.",
    "contraindications": "Úlcera gástrica ativa, sangramento gastrointestinal, insuficiência renal grave e alergia aos componentes."
  },
  {
    "id": "p152",
    "name": "Prednisona",
    "activeIngredient": "Prednisona",
    "indications": "Inflamação, alergias",
    "howToUse": {
      "adults": "1 comprimido a cada 6 a 8 horas, dependendo da intensidade da dor ou febre.",
      "children": "Dose baseada no peso corporal (ex: 10 a 15 mg/kg por dose).",
      "elderly": "Usar a menor dose eficaz pelo menor tempo possível para evitar efeitos adversos.",
      "adjustments": "Evitar uso prolongado em pacientes com problemas renais ou hepáticos."
    },
    "sideEffects": "Desconforto gástrico, azia, náusea. O uso prolongado pode causar problemas renais ou gástricos.",
    "contraindications": "Úlcera gástrica ativa, sangramento gastrointestinal, insuficiência renal grave e alergia aos componentes."
  },
  {
    "id": "p153",
    "name": "Pantoprazol",
    "activeIngredient": "Pantoprazol",
    "indications": "Refluxo, úlcera",
    "howToUse": {
      "adults": "1 comprimido ou cápsula ao dia (em jejum para protetores gástricos) ou conforme os sintomas.",
      "children": "Dose baseada no peso corporal, utilizando preferencialmente formulações líquidas.",
      "elderly": "Mesma dose de adultos, sem necessidade de ajustes na maioria dos casos.",
      "adjustments": "Em caso de insuficiência hepática grave, a dose máxima diária pode ser reduzida."
    },
    "sideEffects": "Dor de cabeça, constipação ou diarreia leve, dor abdominal e gases.",
    "contraindications": "Hipersensibilidade aos componentes da fórmula. Alguns são contraindicados na gravidez."
  },
  {
    "id": "p154",
    "name": "Pregabalina",
    "activeIngredient": "Pregabalina",
    "indications": "Dor neuropática, ansiedade",
    "howToUse": {
      "adults": "1 comprimido a cada 6 a 8 horas, dependendo da intensidade da dor ou febre.",
      "children": "Dose baseada no peso corporal (ex: 10 a 15 mg/kg por dose).",
      "elderly": "Usar a menor dose eficaz pelo menor tempo possível para evitar efeitos adversos.",
      "adjustments": "Evitar uso prolongado em pacientes com problemas renais ou hepáticos."
    },
    "sideEffects": "Desconforto gástrico, azia, náusea. O uso prolongado pode causar problemas renais ou gástricos.",
    "contraindications": "Úlcera gástrica ativa, sangramento gastrointestinal, insuficiência renal grave e alergia aos componentes."
  },
  {
    "id": "p155",
    "name": "Prometazina",
    "activeIngredient": "Cloridrato de Prometazina",
    "indications": "Alergias, enjoo",
    "howToUse": {
      "adults": "1 comprimido ao dia (antialérgicos) ou inalações conforme a prescrição médica.",
      "children": "Doses pediátricas específicas por idade e peso. Xaropes são mais indicados.",
      "elderly": "Mesma dose de adultos. Atenção aos efeitos sedativos de alguns antialérgicos.",
      "adjustments": "Sem ajustes específicos na maioria dos casos, exceto insuficiência renal grave para alguns."
    },
    "sideEffects": "Sonolência (em antialérgicos de primeira geração), boca seca, taquicardia leve (broncodilatadores).",
    "contraindications": "Crise de asma aguda (para medicamentos preventivos) e alergia aos componentes."
  },
  {
    "id": "p156",
    "name": "Propranolol",
    "activeIngredient": "Cloridrato de Propranolol",
    "indications": "Hipertensão, ansiedade",
    "howToUse": {
      "adults": "Geralmente 1 comprimido ao dia, tomado no mesmo horário.",
      "children": "Uso não recomendado, exceto sob estrita orientação de um especialista.",
      "elderly": "Recomenda-se iniciar com a menor dose possível e ajustar conforme a resposta clínica.",
      "adjustments": "Ajustes podem ser necessários dependendo da função renal e hepática do paciente."
    },
    "sideEffects": "Tontura, dor de cabeça, fadiga, hipotensão (pressão baixa) e, em alguns casos, tosse seca ou inchaço nos tornozelos.",
    "contraindications": "Hipotensão grave, choque cardiogênico, gravidez (para alguns anti-hipertensivos) e alergia aos componentes."
  },
  {
    "id": "p157",
    "name": "Paroxetina",
    "activeIngredient": "Cloridrato de Paroxetina",
    "indications": "Depressão, ansiedade",
    "howToUse": {
      "adults": "A dose deve ser individualizada. Geralmente inicia-se com uma dose baixa que é aumentada gradualmente.",
      "children": "Uso restrito e apenas sob prescrição e acompanhamento de neuropediatra ou psiquiatra infantil.",
      "elderly": "Iniciar com metade da dose habitual devido à maior sensibilidade aos efeitos no sistema nervoso.",
      "adjustments": "Redução de dose recomendada em caso de insuficiência hepática ou renal."
    },
    "sideEffects": "Sonolência, tontura, boca seca, alterações de peso, disfunção sexual e alterações no sono.",
    "contraindications": "Uso concomitante com inibidores da MAO, glaucoma de ângulo fechado e hipersensibilidade."
  },
  {
    "id": "p158",
    "name": "Penicilina",
    "activeIngredient": "Benzilpenicilina",
    "indications": "Infecções bacterianas",
    "howToUse": {
      "adults": "A dose varia conforme a gravidade da infecção. Geralmente 1 a 2 comprimidos ao dia ou a cada 8-12 horas.",
      "children": "A dose deve ser calculada com base no peso corporal (mg/kg/dia).",
      "elderly": "Mesma dose de adultos, avaliando a função renal.",
      "adjustments": "Pode ser necessário ajuste de dose em pacientes com insuficiência renal ou hepática."
    },
    "sideEffects": "Náuseas, vômitos, diarreia, dor abdominal e possíveis reações alérgicas na pele.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "p159",
    "name": "Piroxicam",
    "activeIngredient": "Piroxicam",
    "indications": "Dor, inflamação",
    "howToUse": {
      "adults": "1 comprimido a cada 6 a 8 horas, dependendo da intensidade da dor ou febre.",
      "children": "Dose baseada no peso corporal (ex: 10 a 15 mg/kg por dose).",
      "elderly": "Usar a menor dose eficaz pelo menor tempo possível para evitar efeitos adversos.",
      "adjustments": "Evitar uso prolongado em pacientes com problemas renais ou hepáticos."
    },
    "sideEffects": "Desconforto gástrico, azia, náusea. O uso prolongado pode causar problemas renais ou gástricos.",
    "contraindications": "Úlcera gástrica ativa, sangramento gastrointestinal, insuficiência renal grave e alergia aos componentes."
  },
  {
    "id": "p160",
    "name": "Pravastatina",
    "activeIngredient": "Pravastatina Sódica",
    "indications": "Colesterol alto",
    "howToUse": {
      "adults": "Geralmente 1 comprimido ao dia, tomado no mesmo horário.",
      "children": "Uso não recomendado, exceto sob estrita orientação de um especialista.",
      "elderly": "Recomenda-se iniciar com a menor dose possível e ajustar conforme a resposta clínica.",
      "adjustments": "Ajustes podem ser necessários dependendo da função renal e hepática do paciente."
    },
    "sideEffects": "Tontura, dor de cabeça, fadiga, hipotensão (pressão baixa) e, em alguns casos, tosse seca ou inchaço nos tornozelos.",
    "contraindications": "Hipotensão grave, choque cardiogênico, gravidez (para alguns anti-hipertensivos) e alergia aos componentes."
  },
  {
    "id": "q161",
    "name": "Quetiapina",
    "activeIngredient": "Fumarato de Quetiapina",
    "indications": "Esquizofrenia, transtorno bipolar",
    "howToUse": {
      "adults": "A dose deve ser individualizada. Geralmente inicia-se com uma dose baixa que é aumentada gradualmente.",
      "children": "Uso restrito e apenas sob prescrição e acompanhamento de neuropediatra ou psiquiatra infantil.",
      "elderly": "Iniciar com metade da dose habitual devido à maior sensibilidade aos efeitos no sistema nervoso.",
      "adjustments": "Redução de dose recomendada em caso de insuficiência hepática ou renal."
    },
    "sideEffects": "Sonolência, tontura, boca seca, alterações de peso, disfunção sexual e alterações no sono.",
    "contraindications": "Uso concomitante com inibidores da MAO, glaucoma de ângulo fechado e hipersensibilidade."
  },
  {
    "id": "q162",
    "name": "Quinapril",
    "activeIngredient": "Cloridrato de Quinapril",
    "indications": "Hipertensão",
    "howToUse": {
      "adults": "Geralmente 1 comprimido ao dia, tomado no mesmo horário.",
      "children": "Uso não recomendado, exceto sob estrita orientação de um especialista.",
      "elderly": "Recomenda-se iniciar com a menor dose possível e ajustar conforme a resposta clínica.",
      "adjustments": "Ajustes podem ser necessários dependendo da função renal e hepática do paciente."
    },
    "sideEffects": "Tontura, dor de cabeça, fadiga, hipotensão (pressão baixa) e, em alguns casos, tosse seca ou inchaço nos tornozelos.",
    "contraindications": "Hipotensão grave, choque cardiogênico, gravidez (para alguns anti-hipertensivos) e alergia aos componentes."
  },
  {
    "id": "q163",
    "name": "Qtern",
    "activeIngredient": "Saxagliptina + Dapagliflozina",
    "indications": "Diabetes tipo 2",
    "howToUse": {
      "adults": "Dose individualizada conforme os níveis de glicose ou hormônios. Geralmente 1 a 2 vezes ao dia.",
      "children": "Uso específico para diabetes tipo 1 (insulina) ou sob orientação em casos de obesidade/diabetes tipo 2.",
      "elderly": "Atenção especial ao risco de hipoglicemia. Iniciar com doses menores.",
      "adjustments": "Ajuste rigoroso em pacientes com insuficiência renal (alguns medicamentos são contraindicados)."
    },
    "sideEffects": "Hipoglicemia (tremores, suor frio), desconforto gastrointestinal, náusea e diarreia.",
    "contraindications": "Cetoacidose diabética, insuficiência renal grave (para alguns antidiabéticos) e alergia."
  },
  {
    "id": "q164",
    "name": "Qsymia",
    "activeIngredient": "Fentermina + Topiramato",
    "indications": "Obesidade",
    "howToUse": {
      "adults": "Dose individualizada conforme os níveis de glicose ou hormônios. Geralmente 1 a 2 vezes ao dia.",
      "children": "Uso específico para diabetes tipo 1 (insulina) ou sob orientação em casos de obesidade/diabetes tipo 2.",
      "elderly": "Atenção especial ao risco de hipoglicemia. Iniciar com doses menores.",
      "adjustments": "Ajuste rigoroso em pacientes com insuficiência renal (alguns medicamentos são contraindicados)."
    },
    "sideEffects": "Hipoglicemia (tremores, suor frio), desconforto gastrointestinal, náusea e diarreia.",
    "contraindications": "Cetoacidose diabética, insuficiência renal grave (para alguns antidiabéticos) e alergia."
  },
  {
    "id": "q165",
    "name": "Quetros",
    "activeIngredient": "Quetiapina",
    "indications": "Esquizofrenia",
    "howToUse": {
      "adults": "A dose deve ser individualizada. Geralmente inicia-se com uma dose baixa que é aumentada gradualmente.",
      "children": "Uso restrito e apenas sob prescrição e acompanhamento de neuropediatra ou psiquiatra infantil.",
      "elderly": "Iniciar com metade da dose habitual devido à maior sensibilidade aos efeitos no sistema nervoso.",
      "adjustments": "Redução de dose recomendada em caso de insuficiência hepática ou renal."
    },
    "sideEffects": "Sonolência, tontura, boca seca, alterações de peso, disfunção sexual e alterações no sono.",
    "contraindications": "Uso concomitante com inibidores da MAO, glaucoma de ângulo fechado e hipersensibilidade."
  },
  {
    "id": "q166",
    "name": "Quelatus",
    "activeIngredient": "Minerais Quelatados",
    "indications": "Suplementação mineral",
    "howToUse": {
      "adults": "A posologia deve ser determinada pelo médico de acordo com a condição clínica.",
      "children": "A segurança e eficácia devem ser avaliadas pelo pediatra.",
      "elderly": "Pode ser necessário iniciar com doses menores devido à sensibilidade aumentada.",
      "adjustments": "Consultar o médico para ajustes em caso de problemas renais ou hepáticos."
    },
    "sideEffects": "Pode causar reações adversas leves. Em caso de sintomas persistentes, procure um médico.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "q167",
    "name": "Quinina",
    "activeIngredient": "Sulfato de Quinina",
    "indications": "Malária",
    "howToUse": {
      "adults": "A dose varia conforme a gravidade da infecção. Geralmente 1 a 2 comprimidos ao dia ou a cada 8-12 horas.",
      "children": "A dose deve ser calculada com base no peso corporal (mg/kg/dia).",
      "elderly": "Mesma dose de adultos, avaliando a função renal.",
      "adjustments": "Pode ser necessário ajuste de dose em pacientes com insuficiência renal ou hepática."
    },
    "sideEffects": "Náuseas, vômitos, diarreia, dor abdominal e possíveis reações alérgicas na pele.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "q168",
    "name": "Quetamina",
    "activeIngredient": "Cloridrato de Cetamina",
    "indications": "Anestesia, depressão resistente",
    "howToUse": {
      "adults": "A dose deve ser individualizada. Geralmente inicia-se com uma dose baixa que é aumentada gradualmente.",
      "children": "Uso restrito e apenas sob prescrição e acompanhamento de neuropediatra ou psiquiatra infantil.",
      "elderly": "Iniciar com metade da dose habitual devido à maior sensibilidade aos efeitos no sistema nervoso.",
      "adjustments": "Redução de dose recomendada em caso de insuficiência hepática ou renal."
    },
    "sideEffects": "Sonolência, tontura, boca seca, alterações de peso, disfunção sexual e alterações no sono.",
    "contraindications": "Uso concomitante com inibidores da MAO, glaucoma de ângulo fechado e hipersensibilidade."
  },
  {
    "id": "q169",
    "name": "Qlaira",
    "activeIngredient": "Valerato de Estradiol + Dienogeste",
    "indications": "Anticoncepcional",
    "howToUse": {
      "adults": "1 comprimido ao dia, preferencialmente no mesmo horário, seguindo a cartela.",
      "children": "Apenas após a menarca (primeira menstruação) e sob orientação ginecológica.",
      "elderly": "Uso específico para terapia de reposição hormonal na menopausa, na menor dose eficaz.",
      "adjustments": "Contraindicado em casos de insuficiência hepática grave."
    },
    "sideEffects": "Náuseas, dor nas mamas, alterações de humor, dor de cabeça e leve retenção de líquidos.",
    "contraindications": "Histórico de trombose, câncer de mama ou útero, doença hepática grave e gravidez."
  },
  {
    "id": "q170",
    "name": "Q-brexza",
    "activeIngredient": "Glicopirrônio",
    "indications": "Hiperidrose",
    "howToUse": {
      "adults": "A posologia deve ser determinada pelo médico de acordo com a condição clínica.",
      "children": "A segurança e eficácia devem ser avaliadas pelo pediatra.",
      "elderly": "Pode ser necessário iniciar com doses menores devido à sensibilidade aumentada.",
      "adjustments": "Consultar o médico para ajustes em caso de problemas renais ou hepáticos."
    },
    "sideEffects": "Pode causar reações adversas leves. Em caso de sintomas persistentes, procure um médico.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "r171",
    "name": "Ramipril",
    "activeIngredient": "Ramipril",
    "indications": "Hipertensão",
    "howToUse": {
      "adults": "Geralmente 1 comprimido ao dia, tomado no mesmo horário.",
      "children": "Uso não recomendado, exceto sob estrita orientação de um especialista.",
      "elderly": "Recomenda-se iniciar com a menor dose possível e ajustar conforme a resposta clínica.",
      "adjustments": "Ajustes podem ser necessários dependendo da função renal e hepática do paciente."
    },
    "sideEffects": "Tontura, dor de cabeça, fadiga, hipotensão (pressão baixa) e, em alguns casos, tosse seca ou inchaço nos tornozelos.",
    "contraindications": "Hipotensão grave, choque cardiogênico, gravidez (para alguns anti-hipertensivos) e alergia aos componentes."
  },
  {
    "id": "r172",
    "name": "Ranitidina",
    "activeIngredient": "Cloridrato de Ranitidina",
    "indications": "Úlcera, refluxo",
    "howToUse": {
      "adults": "1 comprimido ou cápsula ao dia (em jejum para protetores gástricos) ou conforme os sintomas.",
      "children": "Dose baseada no peso corporal, utilizando preferencialmente formulações líquidas.",
      "elderly": "Mesma dose de adultos, sem necessidade de ajustes na maioria dos casos.",
      "adjustments": "Em caso de insuficiência hepática grave, a dose máxima diária pode ser reduzida."
    },
    "sideEffects": "Dor de cabeça, constipação ou diarreia leve, dor abdominal e gases.",
    "contraindications": "Hipersensibilidade aos componentes da fórmula. Alguns são contraindicados na gravidez."
  },
  {
    "id": "r173",
    "name": "Rivaroxabana",
    "activeIngredient": "Rivaroxabana",
    "indications": "Prevenção de trombose",
    "howToUse": {
      "adults": "Geralmente 1 comprimido ao dia, tomado no mesmo horário.",
      "children": "Uso não recomendado, exceto sob estrita orientação de um especialista.",
      "elderly": "Recomenda-se iniciar com a menor dose possível e ajustar conforme a resposta clínica.",
      "adjustments": "Ajustes podem ser necessários dependendo da função renal e hepática do paciente."
    },
    "sideEffects": "Tontura, dor de cabeça, fadiga, hipotensão (pressão baixa) e, em alguns casos, tosse seca ou inchaço nos tornozelos.",
    "contraindications": "Hipotensão grave, choque cardiogênico, gravidez (para alguns anti-hipertensivos) e alergia aos componentes."
  },
  {
    "id": "r174",
    "name": "Rivotril",
    "activeIngredient": "Clonazepam",
    "commercialNames": ["Rivotril", "Clonotril"],
    "indications": "Ansiedade, convulsões",
    "howToUse": {
      "adults": "A dose deve ser individualizada. Geralmente inicia-se com uma dose baixa que é aumentada gradualmente.",
      "children": "Uso restrito e apenas sob prescrição e acompanhamento de neuropediatra ou psiquiatra infantil.",
      "elderly": "Iniciar com metade da dose habitual devido à maior sensibilidade aos efeitos no sistema nervoso.",
      "adjustments": "Redução de dose recomendada em caso de insuficiência hepática ou renal."
    },
    "sideEffects": "Sonolência, tontura, boca seca, alterações de peso, disfunção sexual e alterações no sono.",
    "contraindications": "Uso concomitante com inibidores da MAO, glaucoma de ângulo fechado e hipersensibilidade."
  },
  {
    "id": "r175",
    "name": "Rosuvastatina",
    "activeIngredient": "Rosuvastatina Cálcica",
    "indications": "Colesterol alto",
    "howToUse": {
      "adults": "Geralmente 1 comprimido ao dia, tomado no mesmo horário.",
      "children": "Uso não recomendado, exceto sob estrita orientação de um especialista.",
      "elderly": "Recomenda-se iniciar com a menor dose possível e ajustar conforme a resposta clínica.",
      "adjustments": "Ajustes podem ser necessários dependendo da função renal e hepática do paciente."
    },
    "sideEffects": "Tontura, dor de cabeça, fadiga, hipotensão (pressão baixa) e, em alguns casos, tosse seca ou inchaço nos tornozelos.",
    "contraindications": "Hipotensão grave, choque cardiogênico, gravidez (para alguns anti-hipertensivos) e alergia aos componentes."
  },
  {
    "id": "r176",
    "name": "Risperidona",
    "activeIngredient": "Risperidona",
    "indications": "Esquizofrenia, autismo",
    "howToUse": {
      "adults": "A dose deve ser individualizada. Geralmente inicia-se com uma dose baixa que é aumentada gradualmente.",
      "children": "Uso restrito e apenas sob prescrição e acompanhamento de neuropediatra ou psiquiatra infantil.",
      "elderly": "Iniciar com metade da dose habitual devido à maior sensibilidade aos efeitos no sistema nervoso.",
      "adjustments": "Redução de dose recomendada em caso de insuficiência hepática ou renal."
    },
    "sideEffects": "Sonolência, tontura, boca seca, alterações de peso, disfunção sexual e alterações no sono.",
    "contraindications": "Uso concomitante com inibidores da MAO, glaucoma de ângulo fechado e hipersensibilidade."
  },
  {
    "id": "r177",
    "name": "Ropinirol",
    "activeIngredient": "Cloridrato de Ropinirol",
    "indications": "Doença de Parkinson",
    "howToUse": {
      "adults": "A dose deve ser individualizada. Geralmente inicia-se com uma dose baixa que é aumentada gradualmente.",
      "children": "Uso restrito e apenas sob prescrição e acompanhamento de neuropediatra ou psiquiatra infantil.",
      "elderly": "Iniciar com metade da dose habitual devido à maior sensibilidade aos efeitos no sistema nervoso.",
      "adjustments": "Redução de dose recomendada em caso de insuficiência hepática ou renal."
    },
    "sideEffects": "Sonolência, tontura, boca seca, alterações de peso, disfunção sexual e alterações no sono.",
    "contraindications": "Uso concomitante com inibidores da MAO, glaucoma de ângulo fechado e hipersensibilidade."
  },
  {
    "id": "r178",
    "name": "Ritonavir",
    "activeIngredient": "Ritonavir",
    "indications": "HIV",
    "howToUse": {
      "adults": "A dose varia conforme a gravidade da infecção. Geralmente 1 a 2 comprimidos ao dia ou a cada 8-12 horas.",
      "children": "A dose deve ser calculada com base no peso corporal (mg/kg/dia).",
      "elderly": "Mesma dose de adultos, avaliando a função renal.",
      "adjustments": "Pode ser necessário ajuste de dose em pacientes com insuficiência renal ou hepática."
    },
    "sideEffects": "Náuseas, vômitos, diarreia, dor abdominal e possíveis reações alérgicas na pele.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "r179",
    "name": "Rifampicina",
    "activeIngredient": "Rifampicina",
    "indications": "Tuberculose",
    "howToUse": {
      "adults": "A dose varia conforme a gravidade da infecção. Geralmente 1 a 2 comprimidos ao dia ou a cada 8-12 horas.",
      "children": "A dose deve ser calculada com base no peso corporal (mg/kg/dia).",
      "elderly": "Mesma dose de adultos, avaliando a função renal.",
      "adjustments": "Pode ser necessário ajuste de dose em pacientes com insuficiência renal ou hepática."
    },
    "sideEffects": "Náuseas, vômitos, diarreia, dor abdominal e possíveis reações alérgicas na pele.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "r180",
    "name": "Roxitromicina",
    "activeIngredient": "Roxitromicina",
    "indications": "Infecções bacterianas",
    "howToUse": {
      "adults": "A dose varia conforme a gravidade da infecção. Geralmente 1 a 2 comprimidos ao dia ou a cada 8-12 horas.",
      "children": "A dose deve ser calculada com base no peso corporal (mg/kg/dia).",
      "elderly": "Mesma dose de adultos, avaliando a função renal.",
      "adjustments": "Pode ser necessário ajuste de dose em pacientes com insuficiência renal ou hepática."
    },
    "sideEffects": "Náuseas, vômitos, diarreia, dor abdominal e possíveis reações alérgicas na pele.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "s181",
    "name": "Sertralina",
    "activeIngredient": "Cloridrato de Sertralina",
    "indications": "Depressão, ansiedade",
    "howToUse": {
      "adults": "A dose deve ser individualizada. Geralmente inicia-se com uma dose baixa que é aumentada gradualmente.",
      "children": "Uso restrito e apenas sob prescrição e acompanhamento de neuropediatra ou psiquiatra infantil.",
      "elderly": "Iniciar com metade da dose habitual devido à maior sensibilidade aos efeitos no sistema nervoso.",
      "adjustments": "Redução de dose recomendada em caso de insuficiência hepática ou renal."
    },
    "sideEffects": "Sonolência, tontura, boca seca, alterações de peso, disfunção sexual e alterações no sono.",
    "contraindications": "Uso concomitante com inibidores da MAO, glaucoma de ângulo fechado e hipersensibilidade."
  },
  {
    "id": "s182",
    "name": "Sinvastatina",
    "activeIngredient": "Sinvastatina",
    "indications": "Colesterol alto",
    "howToUse": {
      "adults": "Geralmente 1 comprimido ao dia, tomado no mesmo horário.",
      "children": "Uso não recomendado, exceto sob estrita orientação de um especialista.",
      "elderly": "Recomenda-se iniciar com a menor dose possível e ajustar conforme a resposta clínica.",
      "adjustments": "Ajustes podem ser necessários dependendo da função renal e hepática do paciente."
    },
    "sideEffects": "Tontura, dor de cabeça, fadiga, hipotensão (pressão baixa) e, em alguns casos, tosse seca ou inchaço nos tornozelos.",
    "contraindications": "Hipotensão grave, choque cardiogênico, gravidez (para alguns anti-hipertensivos) e alergia aos componentes."
  },
  {
    "id": "s183",
    "name": "Secnidazol",
    "activeIngredient": "Secnidazol",
    "indications": "Parasitoses",
    "howToUse": {
      "adults": "A posologia deve ser determinada pelo médico de acordo com a condição clínica.",
      "children": "A segurança e eficácia devem ser avaliadas pelo pediatra.",
      "elderly": "Pode ser necessário iniciar com doses menores devido à sensibilidade aumentada.",
      "adjustments": "Consultar o médico para ajustes em caso de problemas renais ou hepáticos."
    },
    "sideEffects": "Pode causar reações adversas leves. Em caso de sintomas persistentes, procure um médico.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "s184",
    "name": "Sildenafila",
    "activeIngredient": "Citrato de Sildenafila",
    "indications": "Disfunção erétil",
    "howToUse": {
      "adults": "A posologia deve ser determinada pelo médico de acordo com a condição clínica.",
      "children": "A segurança e eficácia devem ser avaliadas pelo pediatra.",
      "elderly": "Pode ser necessário iniciar com doses menores devido à sensibilidade aumentada.",
      "adjustments": "Consultar o médico para ajustes em caso de problemas renais ou hepáticos."
    },
    "sideEffects": "Pode causar reações adversas leves. Em caso de sintomas persistentes, procure um médico.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "s185",
    "name": "Salbutamol",
    "activeIngredient": "Sulfato de Salbutamol",
    "indications": "Asma",
    "howToUse": {
      "adults": "1 comprimido ao dia (antialérgicos) ou inalações conforme a prescrição médica.",
      "children": "Doses pediátricas específicas por idade e peso. Xaropes são mais indicados.",
      "elderly": "Mesma dose de adultos. Atenção aos efeitos sedativos de alguns antialérgicos.",
      "adjustments": "Sem ajustes específicos na maioria dos casos, exceto insuficiência renal grave para alguns."
    },
    "sideEffects": "Sonolência (em antialérgicos de primeira geração), boca seca, taquicardia leve (broncodilatadores).",
    "contraindications": "Crise de asma aguda (para medicamentos preventivos) e alergia aos componentes."
  },
  {
    "id": "s186",
    "name": "Sibutramina",
    "activeIngredient": "Cloridrato de Sibutramina",
    "indications": "Obesidade",
    "howToUse": {
      "adults": "Dose individualizada conforme os níveis de glicose ou hormônios. Geralmente 1 a 2 vezes ao dia.",
      "children": "Uso específico para diabetes tipo 1 (insulina) ou sob orientação em casos de obesidade/diabetes tipo 2.",
      "elderly": "Atenção especial ao risco de hipoglicemia. Iniciar com doses menores.",
      "adjustments": "Ajuste rigoroso em pacientes com insuficiência renal (alguns medicamentos são contraindicados)."
    },
    "sideEffects": "Hipoglicemia (tremores, suor frio), desconforto gastrointestinal, náusea e diarreia.",
    "contraindications": "Cetoacidose diabética, insuficiência renal grave (para alguns antidiabéticos) e alergia."
  },
  {
    "id": "s187",
    "name": "Sulfametoxazol",
    "activeIngredient": "Sulfametoxazol + Trimetoprima",
    "commercialNames": ["Bactrim", "Infectrin", "Bac-Sulfa"],
    "indications": "Infecções bacterianas",
    "howToUse": {
      "adults": "A dose varia conforme a gravidade da infecção. Geralmente 1 a 2 comprimidos ao dia ou a cada 8-12 horas.",
      "children": "A dose deve ser calculada com base no peso corporal (mg/kg/dia).",
      "elderly": "Mesma dose de adultos, avaliando a função renal.",
      "adjustments": "Pode ser necessário ajuste de dose em pacientes com insuficiência renal ou hepática."
    },
    "sideEffects": "Náuseas, vômitos, diarreia, dor abdominal e possíveis reações alérgicas na pele.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "s188",
    "name": "Sumatriptana",
    "activeIngredient": "Succinato de Sumatriptana",
    "indications": "Enxaqueca",
    "howToUse": {
      "adults": "A posologia deve ser determinada pelo médico de acordo com a condição clínica.",
      "children": "A segurança e eficácia devem ser avaliadas pelo pediatra.",
      "elderly": "Pode ser necessário iniciar com doses menores devido à sensibilidade aumentada.",
      "adjustments": "Consultar o médico para ajustes em caso de problemas renais ou hepáticos."
    },
    "sideEffects": "Pode causar reações adversas leves. Em caso de sintomas persistentes, procure um médico.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "s189",
    "name": "Sacubitril",
    "activeIngredient": "Sacubitril + Valsartana",
    "indications": "Insuficiência cardíaca",
    "howToUse": {
      "adults": "Geralmente 1 comprimido ao dia, tomado no mesmo horário.",
      "children": "Uso não recomendado, exceto sob estrita orientação de um especialista.",
      "elderly": "Recomenda-se iniciar com a menor dose possível e ajustar conforme a resposta clínica.",
      "adjustments": "Ajustes podem ser necessários dependendo da função renal e hepática do paciente."
    },
    "sideEffects": "Tontura, dor de cabeça, fadiga, hipotensão (pressão baixa) e, em alguns casos, tosse seca ou inchaço nos tornozelos.",
    "contraindications": "Hipotensão grave, choque cardiogênico, gravidez (para alguns anti-hipertensivos) e alergia aos componentes."
  },
  {
    "id": "s190",
    "name": "Saxagliptina",
    "activeIngredient": "Saxagliptina",
    "indications": "Diabetes tipo 2",
    "howToUse": {
      "adults": "Dose individualizada conforme os níveis de glicose ou hormônios. Geralmente 1 a 2 vezes ao dia.",
      "children": "Uso específico para diabetes tipo 1 (insulina) ou sob orientação em casos de obesidade/diabetes tipo 2.",
      "elderly": "Atenção especial ao risco de hipoglicemia. Iniciar com doses menores.",
      "adjustments": "Ajuste rigoroso em pacientes com insuficiência renal (alguns medicamentos são contraindicados)."
    },
    "sideEffects": "Hipoglicemia (tremores, suor frio), desconforto gastrointestinal, náusea e diarreia.",
    "contraindications": "Cetoacidose diabética, insuficiência renal grave (para alguns antidiabéticos) e alergia."
  },
  {
    "id": "t191",
    "name": "Tramadol",
    "activeIngredient": "Cloridrato de Tramadol",
    "indications": "Dor moderada a intensa",
    "howToUse": {
      "adults": "1 comprimido a cada 6 a 8 horas, dependendo da intensidade da dor ou febre.",
      "children": "Dose baseada no peso corporal (ex: 10 a 15 mg/kg por dose).",
      "elderly": "Usar a menor dose eficaz pelo menor tempo possível para evitar efeitos adversos.",
      "adjustments": "Evitar uso prolongado em pacientes com problemas renais ou hepáticos."
    },
    "sideEffects": "Desconforto gástrico, azia, náusea. O uso prolongado pode causar problemas renais ou gástricos.",
    "contraindications": "Úlcera gástrica ativa, sangramento gastrointestinal, insuficiência renal grave e alergia aos componentes."
  },
  {
    "id": "t192",
    "name": "Tadalafila",
    "activeIngredient": "Tadalafila",
    "indications": "Disfunção erétil",
    "howToUse": {
      "adults": "A posologia deve ser determinada pelo médico de acordo com a condição clínica.",
      "children": "A segurança e eficácia devem ser avaliadas pelo pediatra.",
      "elderly": "Pode ser necessário iniciar com doses menores devido à sensibilidade aumentada.",
      "adjustments": "Consultar o médico para ajustes em caso de problemas renais ou hepáticos."
    },
    "sideEffects": "Pode causar reações adversas leves. Em caso de sintomas persistentes, procure um médico.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "t193",
    "name": "Topiramato",
    "activeIngredient": "Topiramato",
    "indications": "Epilepsia, enxaqueca",
    "howToUse": {
      "adults": "A dose deve ser individualizada. Geralmente inicia-se com uma dose baixa que é aumentada gradualmente.",
      "children": "Uso restrito e apenas sob prescrição e acompanhamento de neuropediatra ou psiquiatra infantil.",
      "elderly": "Iniciar com metade da dose habitual devido à maior sensibilidade aos efeitos no sistema nervoso.",
      "adjustments": "Redução de dose recomendada em caso de insuficiência hepática ou renal."
    },
    "sideEffects": "Sonolência, tontura, boca seca, alterações de peso, disfunção sexual e alterações no sono.",
    "contraindications": "Uso concomitante com inibidores da MAO, glaucoma de ângulo fechado e hipersensibilidade."
  },
  {
    "id": "t194",
    "name": "Tamsulosina",
    "activeIngredient": "Cloridrato de Tansulosina",
    "indications": "Hiperplasia prostática",
    "howToUse": {
      "adults": "A posologia deve ser determinada pelo médico de acordo com a condição clínica.",
      "children": "A segurança e eficácia devem ser avaliadas pelo pediatra.",
      "elderly": "Pode ser necessário iniciar com doses menores devido à sensibilidade aumentada.",
      "adjustments": "Consultar o médico para ajustes em caso de problemas renais ou hepáticos."
    },
    "sideEffects": "Pode causar reações adversas leves. Em caso de sintomas persistentes, procure um médico.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "t195",
    "name": "Tirotricina",
    "activeIngredient": "Tirotricina",
    "indications": "Infecções de garganta",
    "howToUse": {
      "adults": "A posologia deve ser determinada pelo médico de acordo com a condição clínica.",
      "children": "A segurança e eficácia devem ser avaliadas pelo pediatra.",
      "elderly": "Pode ser necessário iniciar com doses menores devido à sensibilidade aumentada.",
      "adjustments": "Consultar o médico para ajustes em caso de problemas renais ou hepáticos."
    },
    "sideEffects": "Pode causar reações adversas leves. Em caso de sintomas persistentes, procure um médico.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "t196",
    "name": "Terbinafina",
    "activeIngredient": "Cloridrato de Terbinafina",
    "indications": "Infecções fúngicas",
    "howToUse": {
      "adults": "A dose varia conforme a gravidade da infecção. Geralmente 1 a 2 comprimidos ao dia ou a cada 8-12 horas.",
      "children": "A dose deve ser calculada com base no peso corporal (mg/kg/dia).",
      "elderly": "Mesma dose de adultos, avaliando a função renal.",
      "adjustments": "Pode ser necessário ajuste de dose em pacientes com insuficiência renal ou hepática."
    },
    "sideEffects": "Náuseas, vômitos, diarreia, dor abdominal e possíveis reações alérgicas na pele.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "t197",
    "name": "Tetraciclina",
    "activeIngredient": "Cloridrato de Tetraciclina",
    "indications": "Infecções bacterianas",
    "howToUse": {
      "adults": "A dose varia conforme a gravidade da infecção. Geralmente 1 a 2 comprimidos ao dia ou a cada 8-12 horas.",
      "children": "A dose deve ser calculada com base no peso corporal (mg/kg/dia).",
      "elderly": "Mesma dose de adultos, avaliando a função renal.",
      "adjustments": "Pode ser necessário ajuste de dose em pacientes com insuficiência renal ou hepática."
    },
    "sideEffects": "Náuseas, vômitos, diarreia, dor abdominal e possíveis reações alérgicas na pele.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "t198",
    "name": "Timolol",
    "activeIngredient": "Maleato de Timolol",
    "indications": "Glaucoma",
    "howToUse": {
      "adults": "A posologia deve ser determinada pelo médico de acordo com a condição clínica.",
      "children": "A segurança e eficácia devem ser avaliadas pelo pediatra.",
      "elderly": "Pode ser necessário iniciar com doses menores devido à sensibilidade aumentada.",
      "adjustments": "Consultar o médico para ajustes em caso de problemas renais ou hepáticos."
    },
    "sideEffects": "Pode causar reações adversas leves. Em caso de sintomas persistentes, procure um médico.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "t199",
    "name": "Tizanidina",
    "activeIngredient": "Cloridrato de Tizanidina",
    "indications": "Espasmos musculares",
    "howToUse": {
      "adults": "A posologia deve ser determinada pelo médico de acordo com a condição clínica.",
      "children": "A segurança e eficácia devem ser avaliadas pelo pediatra.",
      "elderly": "Pode ser necessário iniciar com doses menores devido à sensibilidade aumentada.",
      "adjustments": "Consultar o médico para ajustes em caso de problemas renais ou hepáticos."
    },
    "sideEffects": "Pode causar reações adversas leves. Em caso de sintomas persistentes, procure um médico.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "t200",
    "name": "Torsemida",
    "activeIngredient": "Torsemida",
    "indications": "Edema, hipertensão",
    "howToUse": {
      "adults": "Geralmente 1 comprimido ao dia, tomado no mesmo horário.",
      "children": "Uso não recomendado, exceto sob estrita orientação de um especialista.",
      "elderly": "Recomenda-se iniciar com a menor dose possível e ajustar conforme a resposta clínica.",
      "adjustments": "Ajustes podem ser necessários dependendo da função renal e hepática do paciente."
    },
    "sideEffects": "Tontura, dor de cabeça, fadiga, hipotensão (pressão baixa) e, em alguns casos, tosse seca ou inchaço nos tornozelos.",
    "contraindications": "Hipotensão grave, choque cardiogênico, gravidez (para alguns anti-hipertensivos) e alergia aos componentes."
  },
  {
    "id": "u201",
    "name": "Ursacol",
    "activeIngredient": "Ácido Ursodesoxicólico",
    "indications": "Cálculos biliares",
    "howToUse": {
      "adults": "1 comprimido ou cápsula ao dia (em jejum para protetores gástricos) ou conforme os sintomas.",
      "children": "Dose baseada no peso corporal, utilizando preferencialmente formulações líquidas.",
      "elderly": "Mesma dose de adultos, sem necessidade de ajustes na maioria dos casos.",
      "adjustments": "Em caso de insuficiência hepática grave, a dose máxima diária pode ser reduzida."
    },
    "sideEffects": "Dor de cabeça, constipação ou diarreia leve, dor abdominal e gases.",
    "contraindications": "Hipersensibilidade aos componentes da fórmula. Alguns são contraindicados na gravidez."
  },
  {
    "id": "u202",
    "name": "Utrogestan",
    "activeIngredient": "Progesterona",
    "indications": "Reposição hormonal",
    "howToUse": {
      "adults": "1 comprimido ao dia, preferencialmente no mesmo horário, seguindo a cartela.",
      "children": "Apenas após a menarca (primeira menstruação) e sob orientação ginecológica.",
      "elderly": "Uso específico para terapia de reposição hormonal na menopausa, na menor dose eficaz.",
      "adjustments": "Contraindicado em casos de insuficiência hepática grave."
    },
    "sideEffects": "Náuseas, dor nas mamas, alterações de humor, dor de cabeça e leve retenção de líquidos.",
    "contraindications": "Histórico de trombose, câncer de mama ou útero, doença hepática grave e gravidez."
  },
  {
    "id": "u203",
    "name": "Unasyn",
    "activeIngredient": "Ampicilina + Sulbactam",
    "indications": "Infecções bacterianas",
    "howToUse": {
      "adults": "A dose varia conforme a gravidade da infecção. Geralmente 1 a 2 comprimidos ao dia ou a cada 8-12 horas.",
      "children": "A dose deve ser calculada com base no peso corporal (mg/kg/dia).",
      "elderly": "Mesma dose de adultos, avaliando a função renal.",
      "adjustments": "Pode ser necessário ajuste de dose em pacientes com insuficiência renal ou hepática."
    },
    "sideEffects": "Náuseas, vômitos, diarreia, dor abdominal e possíveis reações alérgicas na pele.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "u204",
    "name": "Uroxatral",
    "activeIngredient": "Alfuzosina",
    "indications": "Hiperplasia prostática",
    "howToUse": {
      "adults": "A posologia deve ser determinada pelo médico de acordo com a condição clínica.",
      "children": "A segurança e eficácia devem ser avaliadas pelo pediatra.",
      "elderly": "Pode ser necessário iniciar com doses menores devido à sensibilidade aumentada.",
      "adjustments": "Consultar o médico para ajustes em caso de problemas renais ou hepáticos."
    },
    "sideEffects": "Pode causar reações adversas leves. Em caso de sintomas persistentes, procure um médico.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "u205",
    "name": "Uva Ursi",
    "activeIngredient": "Arctostaphylos uva-ursi",
    "indications": "Infecções urinárias leves",
    "howToUse": {
      "adults": "A posologia deve ser determinada pelo médico de acordo com a condição clínica.",
      "children": "A segurança e eficácia devem ser avaliadas pelo pediatra.",
      "elderly": "Pode ser necessário iniciar com doses menores devido à sensibilidade aumentada.",
      "adjustments": "Consultar o médico para ajustes em caso de problemas renais ou hepáticos."
    },
    "sideEffects": "Pode causar reações adversas leves. Em caso de sintomas persistentes, procure um médico.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "u206",
    "name": "Ureia",
    "activeIngredient": "Ureia",
    "indications": "Hidratação da pele seca",
    "howToUse": {
      "adults": "A posologia deve ser determinada pelo médico de acordo com a condição clínica.",
      "children": "A segurança e eficácia devem ser avaliadas pelo pediatra.",
      "elderly": "Pode ser necessário iniciar com doses menores devido à sensibilidade aumentada.",
      "adjustments": "Consultar o médico para ajustes em caso de problemas renais ou hepáticos."
    },
    "sideEffects": "Pode causar reações adversas leves. Em caso de sintomas persistentes, procure um médico.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "u207",
    "name": "Umifenovir",
    "activeIngredient": "Umifenovir",
    "indications": "Infecções virais",
    "howToUse": {
      "adults": "A dose varia conforme a gravidade da infecção. Geralmente 1 a 2 comprimidos ao dia ou a cada 8-12 horas.",
      "children": "A dose deve ser calculada com base no peso corporal (mg/kg/dia).",
      "elderly": "Mesma dose de adultos, avaliando a função renal.",
      "adjustments": "Pode ser necessário ajuste de dose em pacientes com insuficiência renal ou hepática."
    },
    "sideEffects": "Náuseas, vômitos, diarreia, dor abdominal e possíveis reações alérgicas na pele.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "u208",
    "name": "Umeclidínio",
    "activeIngredient": "Brometo de Umeclidínio",
    "indications": "DPOC",
    "howToUse": {
      "adults": "1 comprimido ao dia (antialérgicos) ou inalações conforme a prescrição médica.",
      "children": "Doses pediátricas específicas por idade e peso. Xaropes são mais indicados.",
      "elderly": "Mesma dose de adultos. Atenção aos efeitos sedativos de alguns antialérgicos.",
      "adjustments": "Sem ajustes específicos na maioria dos casos, exceto insuficiência renal grave para alguns."
    },
    "sideEffects": "Sonolência (em antialérgicos de primeira geração), boca seca, taquicardia leve (broncodilatadores).",
    "contraindications": "Crise de asma aguda (para medicamentos preventivos) e alergia aos componentes."
  },
  {
    "id": "u209",
    "name": "Ustequinumabe",
    "activeIngredient": "Ustequinumabe",
    "indications": "Psoríase, Doença de Crohn",
    "howToUse": {
      "adults": "Dose estritamente calculada pelo médico oncologista ou reumatologista (frequentemente por área corporal ou peso).",
      "children": "Protocolos pediátricos específicos em ambiente hospitalar ou especializado.",
      "elderly": "Ajuste de dose frequente devido à fragilidade e função orgânica reduzida.",
      "adjustments": "Monitoramento constante da função renal, hepática e hemograma para ajustes."
    },
    "sideEffects": "Fadiga intensa, náuseas, queda de cabelo, maior risco de infecções e alterações no sangue.",
    "contraindications": "Infecções ativas graves, gravidez, lactação e hipersensibilidade grave prévia."
  },
  {
    "id": "u210",
    "name": "Upadacitinibe",
    "activeIngredient": "Upadacitinibe",
    "indications": "Artrite reumatoide",
    "howToUse": {
      "adults": "1 comprimido a cada 6 a 8 horas, dependendo da intensidade da dor ou febre.",
      "children": "Dose baseada no peso corporal (ex: 10 a 15 mg/kg por dose).",
      "elderly": "Usar a menor dose eficaz pelo menor tempo possível para evitar efeitos adversos.",
      "adjustments": "Evitar uso prolongado em pacientes com problemas renais ou hepáticos."
    },
    "sideEffects": "Desconforto gástrico, azia, náusea. O uso prolongado pode causar problemas renais ou gástricos.",
    "contraindications": "Úlcera gástrica ativa, sangramento gastrointestinal, insuficiência renal grave e alergia aos componentes."
  },
  {
    "id": "v211",
    "name": "Valsartana",
    "activeIngredient": "Valsartana",
    "indications": "Hipertensão",
    "howToUse": {
      "adults": "Geralmente 1 comprimido ao dia, tomado no mesmo horário.",
      "children": "Uso não recomendado, exceto sob estrita orientação de um especialista.",
      "elderly": "Recomenda-se iniciar com a menor dose possível e ajustar conforme a resposta clínica.",
      "adjustments": "Ajustes podem ser necessários dependendo da função renal e hepática do paciente."
    },
    "sideEffects": "Tontura, dor de cabeça, fadiga, hipotensão (pressão baixa) e, em alguns casos, tosse seca ou inchaço nos tornozelos.",
    "contraindications": "Hipotensão grave, choque cardiogênico, gravidez (para alguns anti-hipertensivos) e alergia aos componentes."
  },
  {
    "id": "v212",
    "name": "Venlafaxina",
    "activeIngredient": "Cloridrato de Venlafaxina",
    "indications": "Depressão, ansiedade",
    "howToUse": {
      "adults": "A dose deve ser individualizada. Geralmente inicia-se com uma dose baixa que é aumentada gradualmente.",
      "children": "Uso restrito e apenas sob prescrição e acompanhamento de neuropediatra ou psiquiatra infantil.",
      "elderly": "Iniciar com metade da dose habitual devido à maior sensibilidade aos efeitos no sistema nervoso.",
      "adjustments": "Redução de dose recomendada em caso de insuficiência hepática ou renal."
    },
    "sideEffects": "Sonolência, tontura, boca seca, alterações de peso, disfunção sexual e alterações no sono.",
    "contraindications": "Uso concomitante com inibidores da MAO, glaucoma de ângulo fechado e hipersensibilidade."
  },
  {
    "id": "v213",
    "name": "Varfarina",
    "activeIngredient": "Varfarina Sódica",
    "indications": "Prevenção de trombose",
    "howToUse": {
      "adults": "Geralmente 1 comprimido ao dia, tomado no mesmo horário.",
      "children": "Uso não recomendado, exceto sob estrita orientação de um especialista.",
      "elderly": "Recomenda-se iniciar com a menor dose possível e ajustar conforme a resposta clínica.",
      "adjustments": "Ajustes podem ser necessários dependendo da função renal e hepática do paciente."
    },
    "sideEffects": "Tontura, dor de cabeça, fadiga, hipotensão (pressão baixa) e, em alguns casos, tosse seca ou inchaço nos tornozelos.",
    "contraindications": "Hipotensão grave, choque cardiogênico, gravidez (para alguns anti-hipertensivos) e alergia aos componentes."
  },
  {
    "id": "v214",
    "name": "Viagra",
    "activeIngredient": "Citrato de Sildenafila",
    "indications": "Disfunção erétil",
    "howToUse": {
      "adults": "A posologia deve ser determinada pelo médico de acordo com a condição clínica.",
      "children": "A segurança e eficácia devem ser avaliadas pelo pediatra.",
      "elderly": "Pode ser necessário iniciar com doses menores devido à sensibilidade aumentada.",
      "adjustments": "Consultar o médico para ajustes em caso de problemas renais ou hepáticos."
    },
    "sideEffects": "Pode causar reações adversas leves. Em caso de sintomas persistentes, procure um médico.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "v215",
    "name": "Valaciclovir",
    "activeIngredient": "Cloridrato de Valaciclovir",
    "indications": "Herpes",
    "howToUse": {
      "adults": "A dose varia conforme a gravidade da infecção. Geralmente 1 a 2 comprimidos ao dia ou a cada 8-12 horas.",
      "children": "A dose deve ser calculada com base no peso corporal (mg/kg/dia).",
      "elderly": "Mesma dose de adultos, avaliando a função renal.",
      "adjustments": "Pode ser necessário ajuste de dose em pacientes com insuficiência renal ou hepática."
    },
    "sideEffects": "Náuseas, vômitos, diarreia, dor abdominal e possíveis reações alérgicas na pele.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "v216",
    "name": "Valproato",
    "activeIngredient": "Valproato de Sódio",
    "indications": "Epilepsia, transtorno bipolar",
    "howToUse": {
      "adults": "A dose deve ser individualizada. Geralmente inicia-se com uma dose baixa que é aumentada gradualmente.",
      "children": "Uso restrito e apenas sob prescrição e acompanhamento de neuropediatra ou psiquiatra infantil.",
      "elderly": "Iniciar com metade da dose habitual devido à maior sensibilidade aos efeitos no sistema nervoso.",
      "adjustments": "Redução de dose recomendada em caso de insuficiência hepática ou renal."
    },
    "sideEffects": "Sonolência, tontura, boca seca, alterações de peso, disfunção sexual e alterações no sono.",
    "contraindications": "Uso concomitante com inibidores da MAO, glaucoma de ângulo fechado e hipersensibilidade."
  },
  {
    "id": "v217",
    "name": "Vildagliptina",
    "activeIngredient": "Vildagliptina",
    "indications": "Diabetes tipo 2",
    "howToUse": {
      "adults": "Dose individualizada conforme os níveis de glicose ou hormônios. Geralmente 1 a 2 vezes ao dia.",
      "children": "Uso específico para diabetes tipo 1 (insulina) ou sob orientação em casos de obesidade/diabetes tipo 2.",
      "elderly": "Atenção especial ao risco de hipoglicemia. Iniciar com doses menores.",
      "adjustments": "Ajuste rigoroso em pacientes com insuficiência renal (alguns medicamentos são contraindicados)."
    },
    "sideEffects": "Hipoglicemia (tremores, suor frio), desconforto gastrointestinal, náusea e diarreia.",
    "contraindications": "Cetoacidose diabética, insuficiência renal grave (para alguns antidiabéticos) e alergia."
  },
  {
    "id": "v218",
    "name": "Vitamina C",
    "activeIngredient": "Ácido Ascórbico",
    "indications": "Suplementação vitamínica",
    "howToUse": {
      "adults": "A posologia deve ser determinada pelo médico de acordo com a condição clínica.",
      "children": "A segurança e eficácia devem ser avaliadas pelo pediatra.",
      "elderly": "Pode ser necessário iniciar com doses menores devido à sensibilidade aumentada.",
      "adjustments": "Consultar o médico para ajustes em caso de problemas renais ou hepáticos."
    },
    "sideEffects": "Pode causar reações adversas leves. Em caso de sintomas persistentes, procure um médico.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "v219",
    "name": "Vitamina D",
    "activeIngredient": "Colecalciferol",
    "indications": "Suplementação vitamínica",
    "howToUse": {
      "adults": "A posologia deve ser determinada pelo médico de acordo com a condição clínica.",
      "children": "A segurança e eficácia devem ser avaliadas pelo pediatra.",
      "elderly": "Pode ser necessário iniciar com doses menores devido à sensibilidade aumentada.",
      "adjustments": "Consultar o médico para ajustes em caso de problemas renais ou hepáticos."
    },
    "sideEffects": "Pode causar reações adversas leves. Em caso de sintomas persistentes, procure um médico.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "v220",
    "name": "Verapamil",
    "activeIngredient": "Cloridrato de Verapamil",
    "indications": "Hipertensão, angina",
    "howToUse": {
      "adults": "Geralmente 1 comprimido ao dia, tomado no mesmo horário.",
      "children": "Uso não recomendado, exceto sob estrita orientação de um especialista.",
      "elderly": "Recomenda-se iniciar com a menor dose possível e ajustar conforme a resposta clínica.",
      "adjustments": "Ajustes podem ser necessários dependendo da função renal e hepática do paciente."
    },
    "sideEffects": "Tontura, dor de cabeça, fadiga, hipotensão (pressão baixa) e, em alguns casos, tosse seca ou inchaço nos tornozelos.",
    "contraindications": "Hipotensão grave, choque cardiogênico, gravidez (para alguns anti-hipertensivos) e alergia aos componentes."
  },
  {
    "id": "w221",
    "name": "Warfarina",
    "activeIngredient": "Varfarina Sódica",
    "indications": "Prevenção de trombose",
    "howToUse": {
      "adults": "Geralmente 1 comprimido ao dia, tomado no mesmo horário.",
      "children": "Uso não recomendado, exceto sob estrita orientação de um especialista.",
      "elderly": "Recomenda-se iniciar com a menor dose possível e ajustar conforme a resposta clínica.",
      "adjustments": "Ajustes podem ser necessários dependendo da função renal e hepática do paciente."
    },
    "sideEffects": "Tontura, dor de cabeça, fadiga, hipotensão (pressão baixa) e, em alguns casos, tosse seca ou inchaço nos tornozelos.",
    "contraindications": "Hipotensão grave, choque cardiogênico, gravidez (para alguns anti-hipertensivos) e alergia aos componentes."
  },
  {
    "id": "w222",
    "name": "Wellbutrin",
    "activeIngredient": "Cloridrato de Bupropiona",
    "indications": "Depressão",
    "howToUse": {
      "adults": "A dose deve ser individualizada. Geralmente inicia-se com uma dose baixa que é aumentada gradualmente.",
      "children": "Uso restrito e apenas sob prescrição e acompanhamento de neuropediatra ou psiquiatra infantil.",
      "elderly": "Iniciar com metade da dose habitual devido à maior sensibilidade aos efeitos no sistema nervoso.",
      "adjustments": "Redução de dose recomendada em caso de insuficiência hepática ou renal."
    },
    "sideEffects": "Sonolência, tontura, boca seca, alterações de peso, disfunção sexual e alterações no sono.",
    "contraindications": "Uso concomitante com inibidores da MAO, glaucoma de ângulo fechado e hipersensibilidade."
  },
  {
    "id": "w223",
    "name": "Wegovy",
    "activeIngredient": "Semaglutida",
    "indications": "Obesidade",
    "howToUse": {
      "adults": "Dose individualizada conforme os níveis de glicose ou hormônios. Geralmente 1 a 2 vezes ao dia.",
      "children": "Uso específico para diabetes tipo 1 (insulina) ou sob orientação em casos de obesidade/diabetes tipo 2.",
      "elderly": "Atenção especial ao risco de hipoglicemia. Iniciar com doses menores.",
      "adjustments": "Ajuste rigoroso em pacientes com insuficiência renal (alguns medicamentos são contraindicados)."
    },
    "sideEffects": "Hipoglicemia (tremores, suor frio), desconforto gastrointestinal, náusea e diarreia.",
    "contraindications": "Cetoacidose diabética, insuficiência renal grave (para alguns antidiabéticos) e alergia."
  },
  {
    "id": "w224",
    "name": "Wakix",
    "activeIngredient": "Pitolisanto",
    "indications": "Narcolepsia",
    "howToUse": {
      "adults": "A dose deve ser individualizada. Geralmente inicia-se com uma dose baixa que é aumentada gradualmente.",
      "children": "Uso restrito e apenas sob prescrição e acompanhamento de neuropediatra ou psiquiatra infantil.",
      "elderly": "Iniciar com metade da dose habitual devido à maior sensibilidade aos efeitos no sistema nervoso.",
      "adjustments": "Redução de dose recomendada em caso de insuficiência hepática ou renal."
    },
    "sideEffects": "Sonolência, tontura, boca seca, alterações de peso, disfunção sexual e alterações no sono.",
    "contraindications": "Uso concomitante com inibidores da MAO, glaucoma de ângulo fechado e hipersensibilidade."
  },
  {
    "id": "w225",
    "name": "WinRho",
    "activeIngredient": "Imunoglobulina Anti-D",
    "indications": "Púrpura trombocitopênica",
    "howToUse": {
      "adults": "A posologia deve ser determinada pelo médico de acordo com a condição clínica.",
      "children": "A segurança e eficácia devem ser avaliadas pelo pediatra.",
      "elderly": "Pode ser necessário iniciar com doses menores devido à sensibilidade aumentada.",
      "adjustments": "Consultar o médico para ajustes em caso de problemas renais ou hepáticos."
    },
    "sideEffects": "Pode causar reações adversas leves. Em caso de sintomas persistentes, procure um médico.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "w226",
    "name": "Wymac",
    "activeIngredient": "Macrogol",
    "indications": "Constipação",
    "howToUse": {
      "adults": "1 comprimido ou cápsula ao dia (em jejum para protetores gástricos) ou conforme os sintomas.",
      "children": "Dose baseada no peso corporal, utilizando preferencialmente formulações líquidas.",
      "elderly": "Mesma dose de adultos, sem necessidade de ajustes na maioria dos casos.",
      "adjustments": "Em caso de insuficiência hepática grave, a dose máxima diária pode ser reduzida."
    },
    "sideEffects": "Dor de cabeça, constipação ou diarreia leve, dor abdominal e gases.",
    "contraindications": "Hipersensibilidade aos componentes da fórmula. Alguns são contraindicados na gravidez."
  },
  {
    "id": "w227",
    "name": "Wasser",
    "activeIngredient": "Água para injeção",
    "indications": "Diluente",
    "howToUse": {
      "adults": "A posologia deve ser determinada pelo médico de acordo com a condição clínica.",
      "children": "A segurança e eficácia devem ser avaliadas pelo pediatra.",
      "elderly": "Pode ser necessário iniciar com doses menores devido à sensibilidade aumentada.",
      "adjustments": "Consultar o médico para ajustes em caso de problemas renais ou hepáticos."
    },
    "sideEffects": "Pode causar reações adversas leves. Em caso de sintomas persistentes, procure um médico.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "w228",
    "name": "Wyeth",
    "activeIngredient": "Polivitamínico",
    "indications": "Suplementação",
    "howToUse": {
      "adults": "A posologia deve ser determinada pelo médico de acordo com a condição clínica.",
      "children": "A segurança e eficácia devem ser avaliadas pelo pediatra.",
      "elderly": "Pode ser necessário iniciar com doses menores devido à sensibilidade aumentada.",
      "adjustments": "Consultar o médico para ajustes em caso de problemas renais ou hepáticos."
    },
    "sideEffects": "Pode causar reações adversas leves. Em caso de sintomas persistentes, procure um médico.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "w229",
    "name": "Wobenzym",
    "activeIngredient": "Enzimas proteolíticas",
    "indications": "Inflamação",
    "howToUse": {
      "adults": "1 comprimido a cada 6 a 8 horas, dependendo da intensidade da dor ou febre.",
      "children": "Dose baseada no peso corporal (ex: 10 a 15 mg/kg por dose).",
      "elderly": "Usar a menor dose eficaz pelo menor tempo possível para evitar efeitos adversos.",
      "adjustments": "Evitar uso prolongado em pacientes com problemas renais ou hepáticos."
    },
    "sideEffects": "Desconforto gástrico, azia, náusea. O uso prolongado pode causar problemas renais ou gástricos.",
    "contraindications": "Úlcera gástrica ativa, sangramento gastrointestinal, insuficiência renal grave e alergia aos componentes."
  },
  {
    "id": "w230",
    "name": "Wixela",
    "activeIngredient": "Fluticasona + Salmeterol",
    "indications": "Asma, DPOC",
    "howToUse": {
      "adults": "1 comprimido ao dia (antialérgicos) ou inalações conforme a prescrição médica.",
      "children": "Doses pediátricas específicas por idade e peso. Xaropes são mais indicados.",
      "elderly": "Mesma dose de adultos. Atenção aos efeitos sedativos de alguns antialérgicos.",
      "adjustments": "Sem ajustes específicos na maioria dos casos, exceto insuficiência renal grave para alguns."
    },
    "sideEffects": "Sonolência (em antialérgicos de primeira geração), boca seca, taquicardia leve (broncodilatadores).",
    "contraindications": "Crise de asma aguda (para medicamentos preventivos) e alergia aos componentes."
  },
  {
    "id": "x231",
    "name": "Xarelto",
    "activeIngredient": "Rivaroxabana",
    "indications": "Prevenção de trombose",
    "howToUse": {
      "adults": "Geralmente 1 comprimido ao dia, tomado no mesmo horário.",
      "children": "Uso não recomendado, exceto sob estrita orientação de um especialista.",
      "elderly": "Recomenda-se iniciar com a menor dose possível e ajustar conforme a resposta clínica.",
      "adjustments": "Ajustes podem ser necessários dependendo da função renal e hepática do paciente."
    },
    "sideEffects": "Tontura, dor de cabeça, fadiga, hipotensão (pressão baixa) e, em alguns casos, tosse seca ou inchaço nos tornozelos.",
    "contraindications": "Hipotensão grave, choque cardiogênico, gravidez (para alguns anti-hipertensivos) e alergia aos componentes."
  },
  {
    "id": "x232",
    "name": "Xigduo",
    "activeIngredient": "Dapagliflozina + Metformina",
    "indications": "Diabetes tipo 2",
    "howToUse": {
      "adults": "Dose individualizada conforme os níveis de glicose ou hormônios. Geralmente 1 a 2 vezes ao dia.",
      "children": "Uso específico para diabetes tipo 1 (insulina) ou sob orientação em casos de obesidade/diabetes tipo 2.",
      "elderly": "Atenção especial ao risco de hipoglicemia. Iniciar com doses menores.",
      "adjustments": "Ajuste rigoroso em pacientes com insuficiência renal (alguns medicamentos são contraindicados)."
    },
    "sideEffects": "Hipoglicemia (tremores, suor frio), desconforto gastrointestinal, náusea e diarreia.",
    "contraindications": "Cetoacidose diabética, insuficiência renal grave (para alguns antidiabéticos) e alergia."
  },
  {
    "id": "x233",
    "name": "Xarope de Guaco",
    "activeIngredient": "Mikania glomerata",
    "indications": "Tosse",
    "howToUse": {
      "adults": "1 comprimido ao dia (antialérgicos) ou inalações conforme a prescrição médica.",
      "children": "Doses pediátricas específicas por idade e peso. Xaropes são mais indicados.",
      "elderly": "Mesma dose de adultos. Atenção aos efeitos sedativos de alguns antialérgicos.",
      "adjustments": "Sem ajustes específicos na maioria dos casos, exceto insuficiência renal grave para alguns."
    },
    "sideEffects": "Sonolência (em antialérgicos de primeira geração), boca seca, taquicardia leve (broncodilatadores).",
    "contraindications": "Crise de asma aguda (para medicamentos preventivos) e alergia aos componentes."
  },
  {
    "id": "x234",
    "name": "Xarope de Hedera",
    "activeIngredient": "Hedera helix",
    "indications": "Tosse",
    "howToUse": {
      "adults": "1 comprimido ao dia (antialérgicos) ou inalações conforme a prescrição médica.",
      "children": "Doses pediátricas específicas por idade e peso. Xaropes são mais indicados.",
      "elderly": "Mesma dose de adultos. Atenção aos efeitos sedativos de alguns antialérgicos.",
      "adjustments": "Sem ajustes específicos na maioria dos casos, exceto insuficiência renal grave para alguns."
    },
    "sideEffects": "Sonolência (em antialérgicos de primeira geração), boca seca, taquicardia leve (broncodilatadores).",
    "contraindications": "Crise de asma aguda (para medicamentos preventivos) e alergia aos componentes."
  },
  {
    "id": "x235",
    "name": "Xalatan",
    "activeIngredient": "Latanoprosta",
    "indications": "Glaucoma",
    "howToUse": {
      "adults": "A posologia deve ser determinada pelo médico de acordo com a condição clínica.",
      "children": "A segurança e eficácia devem ser avaliadas pelo pediatra.",
      "elderly": "Pode ser necessário iniciar com doses menores devido à sensibilidade aumentada.",
      "adjustments": "Consultar o médico para ajustes em caso de problemas renais ou hepáticos."
    },
    "sideEffects": "Pode causar reações adversas leves. Em caso de sintomas persistentes, procure um médico.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "x236",
    "name": "Xeljanz",
    "activeIngredient": "Tofacitinibe",
    "indications": "Artrite reumatoide",
    "howToUse": {
      "adults": "1 comprimido a cada 6 a 8 horas, dependendo da intensidade da dor ou febre.",
      "children": "Dose baseada no peso corporal (ex: 10 a 15 mg/kg por dose).",
      "elderly": "Usar a menor dose eficaz pelo menor tempo possível para evitar efeitos adversos.",
      "adjustments": "Evitar uso prolongado em pacientes com problemas renais ou hepáticos."
    },
    "sideEffects": "Desconforto gástrico, azia, náusea. O uso prolongado pode causar problemas renais ou gástricos.",
    "contraindications": "Úlcera gástrica ativa, sangramento gastrointestinal, insuficiência renal grave e alergia aos componentes."
  },
  {
    "id": "x237",
    "name": "Xifaxan",
    "activeIngredient": "Rifaximina",
    "indications": "Diarreia do viajante, encefalopatia",
    "howToUse": {
      "adults": "1 comprimido ou cápsula ao dia (em jejum para protetores gástricos) ou conforme os sintomas.",
      "children": "Dose baseada no peso corporal, utilizando preferencialmente formulações líquidas.",
      "elderly": "Mesma dose de adultos, sem necessidade de ajustes na maioria dos casos.",
      "adjustments": "Em caso de insuficiência hepática grave, a dose máxima diária pode ser reduzida."
    },
    "sideEffects": "Dor de cabeça, constipação ou diarreia leve, dor abdominal e gases.",
    "contraindications": "Hipersensibilidade aos componentes da fórmula. Alguns são contraindicados na gravidez."
  },
  {
    "id": "x238",
    "name": "Xigris",
    "activeIngredient": "Drotrecogina alfa",
    "indications": "Sepse grave",
    "howToUse": {
      "adults": "A posologia deve ser determinada pelo médico de acordo com a condição clínica.",
      "children": "A segurança e eficácia devem ser avaliadas pelo pediatra.",
      "elderly": "Pode ser necessário iniciar com doses menores devido à sensibilidade aumentada.",
      "adjustments": "Consultar o médico para ajustes em caso de problemas renais ou hepáticos."
    },
    "sideEffects": "Pode causar reações adversas leves. Em caso de sintomas persistentes, procure um médico.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "x239",
    "name": "Xolair",
    "activeIngredient": "Omalizumabe",
    "indications": "Asma alérgica grave",
    "howToUse": {
      "adults": "1 comprimido ao dia (antialérgicos) ou inalações conforme a prescrição médica.",
      "children": "Doses pediátricas específicas por idade e peso. Xaropes são mais indicados.",
      "elderly": "Mesma dose de adultos. Atenção aos efeitos sedativos de alguns antialérgicos.",
      "adjustments": "Sem ajustes específicos na maioria dos casos, exceto insuficiência renal grave para alguns."
    },
    "sideEffects": "Sonolência (em antialérgicos de primeira geração), boca seca, taquicardia leve (broncodilatadores).",
    "contraindications": "Crise de asma aguda (para medicamentos preventivos) e alergia aos componentes."
  },
  {
    "id": "x240",
    "name": "Xtandi",
    "activeIngredient": "Enzalutamida",
    "indications": "Câncer de próstata",
    "howToUse": {
      "adults": "Dose estritamente calculada pelo médico oncologista ou reumatologista (frequentemente por área corporal ou peso).",
      "children": "Protocolos pediátricos específicos em ambiente hospitalar ou especializado.",
      "elderly": "Ajuste de dose frequente devido à fragilidade e função orgânica reduzida.",
      "adjustments": "Monitoramento constante da função renal, hepática e hemograma para ajustes."
    },
    "sideEffects": "Fadiga intensa, náuseas, queda de cabelo, maior risco de infecções e alterações no sangue.",
    "contraindications": "Infecções ativas graves, gravidez, lactação e hipersensibilidade grave prévia."
  },
  {
    "id": "y241",
    "name": "Yasmin",
    "activeIngredient": "Drospirenona + Etinilestradiol",
    "indications": "Anticoncepcional",
    "howToUse": {
      "adults": "1 comprimido ao dia, preferencialmente no mesmo horário, seguindo a cartela.",
      "children": "Apenas após a menarca (primeira menstruação) e sob orientação ginecológica.",
      "elderly": "Uso específico para terapia de reposição hormonal na menopausa, na menor dose eficaz.",
      "adjustments": "Contraindicado em casos de insuficiência hepática grave."
    },
    "sideEffects": "Náuseas, dor nas mamas, alterações de humor, dor de cabeça e leve retenção de líquidos.",
    "contraindications": "Histórico de trombose, câncer de mama ou útero, doença hepática grave e gravidez."
  },
  {
    "id": "y242",
    "name": "Yaz",
    "activeIngredient": "Drospirenona + Etinilestradiol",
    "indications": "Anticoncepcional",
    "howToUse": {
      "adults": "1 comprimido ao dia, preferencialmente no mesmo horário, seguindo a cartela.",
      "children": "Apenas após a menarca (primeira menstruação) e sob orientação ginecológica.",
      "elderly": "Uso específico para terapia de reposição hormonal na menopausa, na menor dose eficaz.",
      "adjustments": "Contraindicado em casos de insuficiência hepática grave."
    },
    "sideEffects": "Náuseas, dor nas mamas, alterações de humor, dor de cabeça e leve retenção de líquidos.",
    "contraindications": "Histórico de trombose, câncer de mama ou útero, doença hepática grave e gravidez."
  },
  {
    "id": "y243",
    "name": "Yervoy",
    "activeIngredient": "Ipilimumabe",
    "indications": "Melanoma",
    "howToUse": {
      "adults": "Dose estritamente calculada pelo médico oncologista ou reumatologista (frequentemente por área corporal ou peso).",
      "children": "Protocolos pediátricos específicos em ambiente hospitalar ou especializado.",
      "elderly": "Ajuste de dose frequente devido à fragilidade e função orgânica reduzida.",
      "adjustments": "Monitoramento constante da função renal, hepática e hemograma para ajustes."
    },
    "sideEffects": "Fadiga intensa, náuseas, queda de cabelo, maior risco de infecções e alterações no sangue.",
    "contraindications": "Infecções ativas graves, gravidez, lactação e hipersensibilidade grave prévia."
  },
  {
    "id": "y244",
    "name": "Yasminelle",
    "activeIngredient": "Drospirenona + Etinilestradiol",
    "indications": "Anticoncepcional",
    "howToUse": {
      "adults": "1 comprimido ao dia, preferencialmente no mesmo horário, seguindo a cartela.",
      "children": "Apenas após a menarca (primeira menstruação) e sob orientação ginecológica.",
      "elderly": "Uso específico para terapia de reposição hormonal na menopausa, na menor dose eficaz.",
      "adjustments": "Contraindicado em casos de insuficiência hepática grave."
    },
    "sideEffects": "Náuseas, dor nas mamas, alterações de humor, dor de cabeça e leve retenção de líquidos.",
    "contraindications": "Histórico de trombose, câncer de mama ou útero, doença hepática grave e gravidez."
  },
  {
    "id": "y245",
    "name": "Yondelis",
    "activeIngredient": "Trabectedina",
    "indications": "Sarcoma",
    "howToUse": {
      "adults": "Dose estritamente calculada pelo médico oncologista ou reumatologista (frequentemente por área corporal ou peso).",
      "children": "Protocolos pediátricos específicos em ambiente hospitalar ou especializado.",
      "elderly": "Ajuste de dose frequente devido à fragilidade e função orgânica reduzida.",
      "adjustments": "Monitoramento constante da função renal, hepática e hemograma para ajustes."
    },
    "sideEffects": "Fadiga intensa, náuseas, queda de cabelo, maior risco de infecções e alterações no sangue.",
    "contraindications": "Infecções ativas graves, gravidez, lactação e hipersensibilidade grave prévia."
  },
  {
    "id": "y246",
    "name": "Yonsa",
    "activeIngredient": "Acetato de Abiraterona",
    "indications": "Câncer de próstata",
    "howToUse": {
      "adults": "Dose estritamente calculada pelo médico oncologista ou reumatologista (frequentemente por área corporal ou peso).",
      "children": "Protocolos pediátricos específicos em ambiente hospitalar ou especializado.",
      "elderly": "Ajuste de dose frequente devido à fragilidade e função orgânica reduzida.",
      "adjustments": "Monitoramento constante da função renal, hepática e hemograma para ajustes."
    },
    "sideEffects": "Fadiga intensa, náuseas, queda de cabelo, maior risco de infecções e alterações no sangue.",
    "contraindications": "Infecções ativas graves, gravidez, lactação e hipersensibilidade grave prévia."
  },
  {
    "id": "y247",
    "name": "Yuflyma",
    "activeIngredient": "Adalimumabe",
    "indications": "Artrite reumatoide",
    "howToUse": {
      "adults": "1 comprimido a cada 6 a 8 horas, dependendo da intensidade da dor ou febre.",
      "children": "Dose baseada no peso corporal (ex: 10 a 15 mg/kg por dose).",
      "elderly": "Usar a menor dose eficaz pelo menor tempo possível para evitar efeitos adversos.",
      "adjustments": "Evitar uso prolongado em pacientes com problemas renais ou hepáticos."
    },
    "sideEffects": "Desconforto gástrico, azia, náusea. O uso prolongado pode causar problemas renais ou gástricos.",
    "contraindications": "Úlcera gástrica ativa, sangramento gastrointestinal, insuficiência renal grave e alergia aos componentes."
  },
  {
    "id": "y248",
    "name": "Yupelri",
    "activeIngredient": "Revefenacina",
    "indications": "DPOC",
    "howToUse": {
      "adults": "1 comprimido ao dia (antialérgicos) ou inalações conforme a prescrição médica.",
      "children": "Doses pediátricas específicas por idade e peso. Xaropes são mais indicados.",
      "elderly": "Mesma dose de adultos. Atenção aos efeitos sedativos de alguns antialérgicos.",
      "adjustments": "Sem ajustes específicos na maioria dos casos, exceto insuficiência renal grave para alguns."
    },
    "sideEffects": "Sonolência (em antialérgicos de primeira geração), boca seca, taquicardia leve (broncodilatadores).",
    "contraindications": "Crise de asma aguda (para medicamentos preventivos) e alergia aos componentes."
  },
  {
    "id": "y249",
    "name": "Yutiq",
    "activeIngredient": "Fluocinolona acetonida",
    "indications": "Uveíte",
    "howToUse": {
      "adults": "A posologia deve ser determinada pelo médico de acordo com a condição clínica.",
      "children": "A segurança e eficácia devem ser avaliadas pelo pediatra.",
      "elderly": "Pode ser necessário iniciar com doses menores devido à sensibilidade aumentada.",
      "adjustments": "Consultar o médico para ajustes em caso de problemas renais ou hepáticos."
    },
    "sideEffects": "Pode causar reações adversas leves. Em caso de sintomas persistentes, procure um médico.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "y250",
    "name": "Yosprala",
    "activeIngredient": "Aspirina + Omeprazol",
    "indications": "Prevenção cardiovascular",
    "howToUse": {
      "adults": "A posologia deve ser determinada pelo médico de acordo com a condição clínica.",
      "children": "A segurança e eficácia devem ser avaliadas pelo pediatra.",
      "elderly": "Pode ser necessário iniciar com doses menores devido à sensibilidade aumentada.",
      "adjustments": "Consultar o médico para ajustes em caso de problemas renais ou hepáticos."
    },
    "sideEffects": "Pode causar reações adversas leves. Em caso de sintomas persistentes, procure um médico.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "z251",
    "name": "Zolpidem",
    "activeIngredient": "Hemitartarato de Zolpidem",
    "indications": "Insônia",
    "howToUse": {
      "adults": "A dose deve ser individualizada. Geralmente inicia-se com uma dose baixa que é aumentada gradualmente.",
      "children": "Uso restrito e apenas sob prescrição e acompanhamento de neuropediatra ou psiquiatra infantil.",
      "elderly": "Iniciar com metade da dose habitual devido à maior sensibilidade aos efeitos no sistema nervoso.",
      "adjustments": "Redução de dose recomendada em caso de insuficiência hepática ou renal."
    },
    "sideEffects": "Sonolência, tontura, boca seca, alterações de peso, disfunção sexual e alterações no sono.",
    "contraindications": "Uso concomitante com inibidores da MAO, glaucoma de ângulo fechado e hipersensibilidade."
  },
  {
    "id": "z252",
    "name": "Zithromax",
    "activeIngredient": "Azitromicina",
    "commercialNames": ["Astro", "Zithromax", "Zitromax"],
    "indications": "Infecções bacterianas",
    "howToUse": {
      "adults": "A dose varia conforme a gravidade da infecção. Geralmente 1 a 2 comprimidos ao dia ou a cada 8-12 horas.",
      "children": "A dose deve ser calculada com base no peso corporal (mg/kg/dia).",
      "elderly": "Mesma dose de adultos, avaliando a função renal.",
      "adjustments": "Pode ser necessário ajuste de dose em pacientes com insuficiência renal ou hepática."
    },
    "sideEffects": "Náuseas, vômitos, diarreia, dor abdominal e possíveis reações alérgicas na pele.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "z253",
    "name": "Zoloft",
    "activeIngredient": "Cloridrato de Sertralina",
    "indications": "Depressão, ansiedade",
    "howToUse": {
      "adults": "A dose deve ser individualizada. Geralmente inicia-se com uma dose baixa que é aumentada gradualmente.",
      "children": "Uso restrito e apenas sob prescrição e acompanhamento de neuropediatra ou psiquiatra infantil.",
      "elderly": "Iniciar com metade da dose habitual devido à maior sensibilidade aos efeitos no sistema nervoso.",
      "adjustments": "Redução de dose recomendada em caso de insuficiência hepática ou renal."
    },
    "sideEffects": "Sonolência, tontura, boca seca, alterações de peso, disfunção sexual e alterações no sono.",
    "contraindications": "Uso concomitante com inibidores da MAO, glaucoma de ângulo fechado e hipersensibilidade."
  },
  {
    "id": "z254",
    "name": "Zyrtec",
    "activeIngredient": "Dicloridrato de Cetirizina",
    "indications": "Alergias",
    "howToUse": {
      "adults": "1 comprimido ao dia (antialérgicos) ou inalações conforme a prescrição médica.",
      "children": "Doses pediátricas específicas por idade e peso. Xaropes são mais indicados.",
      "elderly": "Mesma dose de adultos. Atenção aos efeitos sedativos de alguns antialérgicos.",
      "adjustments": "Sem ajustes específicos na maioria dos casos, exceto insuficiência renal grave para alguns."
    },
    "sideEffects": "Sonolência (em antialérgicos de primeira geração), boca seca, taquicardia leve (broncodilatadores).",
    "contraindications": "Crise de asma aguda (para medicamentos preventivos) e alergia aos componentes."
  },
  {
    "id": "z255",
    "name": "Zyloric",
    "activeIngredient": "Alopurinol",
    "commercialNames": ["Zyloric", "Lopurax"],
    "indications": "Gota",
    "howToUse": {
      "adults": "1 comprimido a cada 6 a 8 horas, dependendo da intensidade da dor ou febre.",
      "children": "Dose baseada no peso corporal (ex: 10 a 15 mg/kg por dose).",
      "elderly": "Usar a menor dose eficaz pelo menor tempo possível para evitar efeitos adversos.",
      "adjustments": "Evitar uso prolongado em pacientes com problemas renais ou hepáticos."
    },
    "sideEffects": "Desconforto gástrico, azia, náusea. O uso prolongado pode causar problemas renais ou gástricos.",
    "contraindications": "Úlcera gástrica ativa, sangramento gastrointestinal, insuficiência renal grave e alergia aos componentes."
  },
  {
    "id": "z256",
    "name": "Zinnat",
    "activeIngredient": "Cefuroxima",
    "indications": "Infecções bacterianas",
    "howToUse": {
      "adults": "A dose varia conforme a gravidade da infecção. Geralmente 1 a 2 comprimidos ao dia ou a cada 8-12 horas.",
      "children": "A dose deve ser calculada com base no peso corporal (mg/kg/dia).",
      "elderly": "Mesma dose de adultos, avaliando a função renal.",
      "adjustments": "Pode ser necessário ajuste de dose em pacientes com insuficiência renal ou hepática."
    },
    "sideEffects": "Náuseas, vômitos, diarreia, dor abdominal e possíveis reações alérgicas na pele.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "z257",
    "name": "Zíper",
    "activeIngredient": "Zinco",
    "indications": "Suplementação",
    "howToUse": {
      "adults": "A posologia deve ser determinada pelo médico de acordo com a condição clínica.",
      "children": "A segurança e eficácia devem ser avaliadas pelo pediatra.",
      "elderly": "Pode ser necessário iniciar com doses menores devido à sensibilidade aumentada.",
      "adjustments": "Consultar o médico para ajustes em caso de problemas renais ou hepáticos."
    },
    "sideEffects": "Pode causar reações adversas leves. Em caso de sintomas persistentes, procure um médico.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "z258",
    "name": "Zostavax",
    "activeIngredient": "Vacina Herpes Zoster",
    "indications": "Prevenção de Herpes Zoster",
    "howToUse": {
      "adults": "A dose varia conforme a gravidade da infecção. Geralmente 1 a 2 comprimidos ao dia ou a cada 8-12 horas.",
      "children": "A dose deve ser calculada com base no peso corporal (mg/kg/dia).",
      "elderly": "Mesma dose de adultos, avaliando a função renal.",
      "adjustments": "Pode ser necessário ajuste de dose em pacientes com insuficiência renal ou hepática."
    },
    "sideEffects": "Náuseas, vômitos, diarreia, dor abdominal e possíveis reações alérgicas na pele.",
    "contraindications": "Hipersensibilidade ao princípio ativo ou a qualquer componente da fórmula."
  },
  {
    "id": "z259",
    "name": "Zytiga",
    "activeIngredient": "Acetato de Abiraterona",
    "indications": "Câncer de próstata",
    "howToUse": {
      "adults": "Dose estritamente calculada pelo médico oncologista ou reumatologista (frequentemente por área corporal ou peso).",
      "children": "Protocolos pediátricos específicos em ambiente hospitalar ou especializado.",
      "elderly": "Ajuste de dose frequente devido à fragilidade e função orgânica reduzida.",
      "adjustments": "Monitoramento constante da função renal, hepática e hemograma para ajustes."
    },
    "sideEffects": "Fadiga intensa, náuseas, queda de cabelo, maior risco de infecções e alterações no sangue.",
    "contraindications": "Infecções ativas graves, gravidez, lactação e hipersensibilidade grave prévia."
  },
  {
    "id": "z260",
    "name": "Zaleplona",
    "activeIngredient": "Zaleplona",
    "indications": "Insônia",
    "howToUse": {
      "adults": "A dose deve ser individualizada. Geralmente inicia-se com uma dose baixa que é aumentada gradualmente.",
      "children": "Uso restrito e apenas sob prescrição e acompanhamento de neuropediatra ou psiquiatra infantil.",
      "elderly": "Iniciar com metade da dose habitual devido à maior sensibilidade aos efeitos no sistema nervoso.",
      "adjustments": "Redução de dose recomendada em caso de insuficiência hepática ou renal."
    },
    "sideEffects": "Sonolência, tontura, boca seca, alterações de peso, disfunção sexual e alterações no sono.",
    "contraindications": "Uso concomitante com inibidores da MAO, glaucoma de ângulo fechado e hipersensibilidade."
  }
];
