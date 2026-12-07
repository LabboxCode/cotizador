import { useState, useMemo } from "react";
 
const STUDIES_RAW = [
{"n": "14 Serotipos para Streptococcus pneumoniae", "p": 6850, "te": null, "ay": 4, "ind": "No requiere indicaci\u00f3n especial", "sin": null, "cat": "Infectologia", "co": null,"co_ort":null,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "17-Hidroxi Progesterona", "p": 400, "te": "3 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "17 Alfa Hidroxi Progesterona", "cat": "Ginecologia", "co": 255.2,"co_ort":271.44,"ch": 904.75, "mo": 718.0, "sw": 447.97, "ts": 423.77},
{"n": "Ac Anti Borrelia burgdorferi (Western Blot)", "p": 6500, "te": null, "ay": 4, "ind": "No requiere indicaci\u00f3n especial", "sin": "Inmuno Blot para Lyme, Inmunoblot para Lyme, Western Blot para Lyme", "cat": null, "co": null,"co_ort":3764.2,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Ac. Anti Borrelia burgdorferi (IgG e IgM enf. Lyme)", "p": 2200, "te": "5 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Borrelia IgG IgM, Enfermedad de Lyme, Lyme", "cat": "Infectologia", "co": 834.04,"co_ort":924.52,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Acido Folico", "p": 600, "te": "2 (dias)", "ay": 8, "ind": "No ingerir multivitaminicos antes de la toma de muestra", "sin": "Vitamina B9, Vit B9", "cat": "Ginecologia,Embarazo,Nutricion,Gastroenterologia,Dermatologia,Endocrinologia", "co": 245.92,"co_ort":428.04,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Acido Lactico", "p": 650, "te": "2 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": null, "cat": "Endocrinologia,Nutricion,Cardiologia", "co": 254.04,"co_ort":null,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Acido Piruvico", "p": 2000, "te": null, "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Piruvato", "cat": "Ginecologia,Embarazo,Nutricion", "co": null,"co_ort":null,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Acido Urico", "p": 100, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Urato", "cat": "Ginecologia,Embarazo,Dermatologia,Nutricion,Endocrinologia", "co": 26.55,"co_ort":34.8,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Acido Urico en Orina", "p": 150, "te": "1 (dias)", "ay": null, "ind": "Recolectar orina de 24 horas en un recipiente limpio, iniciar la recolecci\u00f3n por la ma\u00f1ana eliminando la primera orina de la ma\u00f1ana y terminando al dia siguiente a la misma hora.", "sin": "Urato en Orina", "cat": "Ginecologia,Embarazo,Dermatologia,Nutricion,Endocrinologia", "co": 26.55,"co_ort":47.56,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Acido urico en orina de 24 horas", "p": 200, "te": "1 (dias)", "ay": null, "ind": "Recolectar orina de 24 horas en un recipiente limpio, iniciar la recolecci\u00f3n por la ma\u00f1ana eliminando la primera orina de la ma\u00f1ana y terminando al dia siguiente a la misma hora.", "sin": null, "cat": "Ginecologia,Embarazo,Nutricion", "co": 26.55,"co_ort":49.88,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Acidos Biliares Totales y Fraccionados", "p": 4200, "te": "12 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "\u00c1cidos Biliares Totales en Suero, \u00c1cidos Biliares Totales Sericos, Acidos Biliares", "cat": "Gastroenterologia", "co": 2717.05,"co_ort":2226.04,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Albumina", "p": 100, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Albumina Serica, Albumina en Suero", "cat": "Ginecologia,Embarazo,Dermatologia,Nutricion,Endocrinologia", "co": 42.92,"co_ort":46.4,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Aldolasa", "p": 500, "te": "3 (dias)", "ay": 8, "ind": null, "sin": null, "cat": null, "co": 203.58,"co_ort":168.2,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Aldosterona", "p": 500, "te": "5 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Aldosterona en Suero, Aldosterona Serica", "cat": "Ginecologia", "co": 266.8,"co_ort":603.2,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "AlfaFetoProteina", "p": 700, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "AFP", "cat": "Ginecologia,Endocrinologia", "co": 115.88,"co_ort":215.76,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Aluminio Serico", "p": 900, "te": null, "ay": 8, "ind": "No tomar anti\u00e1cidos que contengan aluminio 3 d\u00edas antes de la prueba.", "sin": "Aluminio en Sangre, Aluminio S\u00e9rico, Al en Sangre", "cat": "Toxicologia,Neurologia,Interna", "co": null,"co_ort":465.16,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Amilasa en sangre", "p": 300, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Amilasa, Amilasa en Suero", "cat": "Gastroenterologia", "co": 68.44,"co_ort":100.92,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Aminoacidos (Cualitativo)", "p": 1500, "te": "16 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Aminoacidos cualitativos", "cat": "Ginecologia,Embarazo,Nutricion", "co": 835.43,"co_ort":662.36,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Amonio en Sangre", "p": 450, "te": "2 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Amonio, Amonio en Suero", "cat": "Toxicologia,Neurologia,Interna", "co": 226.2,"co_ort":207.64,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Androstenediona", "p": 500, "te": "4 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Androstenediona en Suero, Androstenediona Serica", "cat": "Ginecologia,Dermatologia", "co": 276.08,"co_ort":286.52,"ch": 587.95, "mo": 706.9, "sw": 655.0, "ts": 622.1},
{"n": "Angiotensina Enzima Convertidora", "p": 1600, "te": "10 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Angiotensina, ACE", "cat": "Endocrinologia,Nutricion,Cardiologia", "co": 534.51,"co_ort":885.08,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Anti Citoplasma de neutrofilos", "p": 2400, "te": "5 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "ANCA PANEL, C ANCA, PANCA, PR3, MPO", "cat": "Reumatologia", "co": 597.4,"co_ort":899.0,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Anticoagulante Lupico", "p": 900, "te": "3 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Anticoagulante circulatorio l\u00fapico, Anticoagulante L\u00fapico en Plasma", "cat": "Reumatologia", "co": 566.08,"co_ort":494.16,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Anticuerpo Anti Insulina IgG", "p": 800, "te": "2 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": null, "cat": "Endocrinologia", "co": 511.21,"co_ort":424.56,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Anticuerpos Anti Beta 2 Glicoproteina IgA, IgG, IgM", "p": 2500, "te": "6 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Ac. Anti Beta 2 glucoprote\u00edna IgA, IgG, IgM", "cat": "Reumatologia", "co": 1331.68,"co_ort":1296.88,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Anticuerpos Anti Beta 2 Glicoproteina IgG, IgM", "p": 2200, "te": "2 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Ac. Anti Beta 2 glucoprote\u00edna IgA, IgG, IgM", "cat": "Reumatologia", "co": 1063.14,"co_ort":1137.96,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Anticuerpos Anti Cardiolipinas IgA, IgG, IgM", "p": 2000, "te": null, "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Ac. Anti Cardiolipinas IgA IgG IgM", "cat": "Reumatologia", "co": null,"co_ort":1240.04,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Anticuerpos Anti Cardiolipinas IgG, IgM", "p": 800, "te": "6 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Ac. Anti Cardiolipina IgG, IgM", "cat": "Reumatologia", "co": 271.44,"co_ort":574.2,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Anticuerpos Anti Celulas Parietales", "p": 900, "te": "2 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Ac. Anti C\u00e9lulas parietales", "cat": "Gastroenterologia", "co": 549.84,"co_ort":642.64,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Anticuerpos Anti Citomegalovirus IgG", "p": 500, "te": "3 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Ac. Anti Citomegalovirus IgG", "cat": "Infectologia", "co": 268.66,"co_ort":306.24,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Anticuerpos Anti Citomegalovirus IgM", "p": 550, "te": "3 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Ac. Anti Citomegalovirus IgM", "cat": "Infectologia", "co": 175.16,"co_ort":319.0,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Anticuerpos Anti Coccidioides Imitis IgM", "p": 1350, "te": "6 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Ac. Anti Coccidioides immitis IgM", "cat": "Infectologia", "co": 1798.0,"co_ort":1589.2,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Anticuerpos Anti DNA (DNAds)", "p": 700, "te": "5 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Doble Cadena, Anti-DNA IgG, Ac. Anti-DNA IgG", "cat": "Reumatologia", "co": 345.68,"co_ort":428.04,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Anticuerpos Anti Dengue IgG, IgM + NS1", "p": 1200, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Ac. Anti Dengue IgG IgM + NS1,", "cat": "Respiratorio/Viral", "co": 261.0,"co_ort":486.04,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Anticuerpos Anti Endomisio IgA", "p": 1700, "te": "9 (dias)", "ay": 4, "ind": null, "sin": "prueba de celiaquia, celiaca, Perfil celiaca", "cat": null, "co": 928.0,"co_ort":779.52,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Anticuerpos Anti Factor Intrinseco", "p": 1400, "te": "11 (dias)", "ay": 12, "ind": "No requiere indicaci\u00f3n especial", "sin": "Ac. Anti Factor intr\u00ednseco totales", "cat": "Reumatologia", "co": 861.88,"co_ort":741.24,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Anticuerpos Anti Factor Reumatoide (IgA, IgG, IgM)", "p": 1200, "te": "5 (dias)", "ay": 12, "ind": "No requiere indicaci\u00f3n especial", "sin": "Ac. Anti Factor Reumatoide IgG IgA IgM", "cat": "Reumatologia", "co": 896.68,"co_ort":null,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Anticuerpos Anti Fosfolipidos IgG, IgM", "p": 1700, "te": "4 (dias)", "ay": 8, "ind": "Proceso los mi\u00e9rcoles y s\u00e1bado", "sin": null, "cat": null, "co": 621.76,"co_ort":684.4,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Anticuerpos Anti Gliadina IgA / IgG", "p": 800, "te": "5 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Ac. Anti Gliadinas IgA IgG", "cat": "Gastroenterologia", "co": 670.48,"co_ort":808.52,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Anticuerpos Anti Gliadinas IgA IgG", "p": 2000, "te": "5 (dias)", "ay": 4, "ind": null, "sin": "prueba de celiaquia, celiaca, Perfil celiaca", "cat": null, "co": 670.48,"co_ort":847.96,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Anticuerpos Anti Helicobacter Pylori IgA", "p": 900, "te": "5 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Helicobacter Pylori IgA", "cat": "Gastroenterologia", "co": 353.8,"co_ort":349.16,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Anticuerpos Anti Helicobacter Pylori IgG", "p": 900, "te": "3 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Helicobacter Pylori IgG", "cat": "Gastroenterologia", "co": 353.8,"co_ort":385.12,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Anticuerpos Anti Helicobacter Pylori IgM", "p": 1000, "te": "2 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Helicobacter Pylori IgM", "cat": "Gastroenterologia", "co": 353.8,"co_ort":379.32,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Anticuerpos Anti Herpes Tipo 2 IgG", "p": 600, "te": "4 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Ac. Anti Herpes II IgG", "cat": "Ginecologia,Embarazo,Dermatologia,Nutricion,Gastroenterologia,Endocrinologia", "co": 261.0,"co_ort":287.68,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Anticuerpos Anti Herpes Tipo 2 IgM", "p": 600, "te": "4 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Ac. Anti Herpes II IgM", "cat": "Ginecologia,Embarazo,Dermatologia,Nutricion,Gastroenterologia,Endocrinologia", "co": 261.0,"co_ort":287.68,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Anticuerpos Anti Herpes Tipo I IgG", "p": 700, "te": "4 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "IgG Herpes Tipo I", "cat": "Infectologia", "co": 261.0,"co_ort":346.84,"ch": 409.75, "mo": 2816.0, "sw": 818.0, "ts": 2334.9},
{"n": "Anticuerpos Anti Herpes Tipo I IgM", "p": 700, "te": "4 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "IgM Herpes Tipo I", "cat": "Infectologia", "co": 261.0,"co_ort":325.96,"ch": 451.0, "mo": null, "sw": 446.0, "ts": 1943.53},
{"n": "Anticuerpos Anti Hu, Yo, Ri", "p": 9500, "te": null, "ay": 4, "ind": "No requiere indicaci\u00f3n especial", "sin": "Anticuerpos anti neuronales, anti-neuronales", "cat": "Reumatologia", "co": null,"co_ort":5221.16,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Anticuerpos Anti Jo1", "p": 550, "te": "5 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Ac. Anti Jo1", "cat": "Reumatologia", "co": 337.56,"co_ort":324.8,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Anticuerpos Anti LKM-1", "p": 1300, "te": "2 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": null, "cat": null, "co": 454.72,"co_ort":522.0,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Anticuerpos Anti Musculo Liso", "p": 1250, "te": "6 (dias)", "ay": null, "ind": null, "sin": null, "cat": null, "co": 345.68,"co_ort":416.44,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Anticuerpos Anti Nucleares (HEP2)", "p": 600, "te": "5 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Anti - ANA (IgG)", "cat": "Reumatologia", "co": 293.48,"co_ort":411.8,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Anticuerpos Anti Nucleares Inmunofluorescencia (ANA IFI)", "p": 600, "te": "5 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Ac. Anti Nucleares por inmunofluorescencia, ANA IFI", "cat": "Reumatologia", "co": 293.48,"co_ort":331.76,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Anticuerpos Anti Peptido Ciclico de la Citrulina", "p": 1000, "te": "2 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Ac. Anti P\u00e9ptido c\u00edclico citrulinado IgG (CCP), CCP", "cat": "Reumatologia", "co": 430.36,"co_ort":656.56,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Anticuerpos Anti Rubeola IgG", "p": 600, "te": "3 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Ac. Anti Rubeola IgG", "cat": "Infectologia", "co": 215.76,"co_ort":299.28,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Anticuerpos Anti Rubeola IgM", "p": 450, "te": "3 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Ac. Anti Rubeola IgM", "cat": "Infectologia", "co": 227.36,"co_ort":316.68,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Anticuerpos Anti SLA", "p": 8100, "te": null, "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": null, "cat": null, "co": null,"co_ort":3215.52,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Anticuerpos Anti SM (SMITH)", "p": 400, "te": "5 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Ac SMITH, SMITH, Ac. Anti Smith IgG (Sm)", "cat": "Reumatologia", "co": 344.52,"co_ort":336.4,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Anticuerpos Anti SS-A (Anti RO)", "p": 1000, "te": "6 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Ac. Anti RO, Anti RO, Ac. Anti SSA (Ro)", "cat": "Reumatologia", "co": 310.88,"co_ort":638.0,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Anticuerpos Anti SS-B (Anti LA)", "p": 500, "te": "6 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Ac. Anti LA, Anti LA, Ac. Anti SSB (La)", "cat": "Reumatologia", "co": 310.88,"co_ort":348.0,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Anticuerpos Anti Scl 70", "p": 600, "te": "6 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Ac. Anti Scl 70", "cat": "Reumatologia", "co": 310.88,"co_ort":341.04,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Anticuerpos Anti Tiroideos (TPO/TG)", "p": 1300, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Ac. Anti Tiroides TPO,TG", "cat": "Ginecologia,Embarazo,Dermatologia,Nutricion,Endocrinologia", "co": 323.64,"co_ort":483.72,"ch": 1357.4, "mo": 3380.0, "sw": null, "ts": 2505.29},
{"n": "Anticuerpos Anti Toxoplasma IgG", "p": 450, "te": "3 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Ac. Anti Toxoplasma Gondii IgG", "cat": "Infectologia", "co": 189.08,"co_ort":312.04,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Anticuerpos Anti Toxoplasma IgM", "p": 400, "te": "3 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Ac. Anti Toxoplasma Gondii IgM", "cat": "Infectologia", "co": 205.32,"co_ort":300.44,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Anticuerpos Anti Transglutaminasa IgA / IgG", "p": 2200, "te": "7 (dias)", "ay": 8, "ind": "Proceso los martes y viernes", "sin": "Transglutaminasa IgA IgG,  prueba de celiaquia, celiaca, Perfil celiaca", "cat": "Gastroenterologia", "co": 889.72,"co_ort":1256.28,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Anticuerpos Anti Treponema Totales", "p": 600, "te": "1 (dias)", "ay": null, "ind": "No requiere indicaci\u00f3n especial", "sin": "Storch", "cat": null, "co": 184.44,"co_ort":251.72,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Anticuerpos Anti Varicela IgG IgM", "p": 2700, "te": "7 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Ac Anti- Varicela IgG, IgM", "cat": "Infectologia", "co": 560.28,"co_ort":1231.92,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Anticuerpos Anti-Coccidioides imitis IgG", "p": 1350, "te": "6 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Ac. Anti Coccidioides immitis IgG", "cat": "Infectologia", "co": 1798.0,"co_ort":null,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Anticuerpos Antiperoxidasa (TPO)", "p": 1000, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Ac. Anti Microsomales totales, Ac. Anti Peroxidasa", "cat": "Ginecologia,Embarazo,Dermatologia,Nutricion,Endocrinologia", "co": 222.72,"co_ort":337.56,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Anticuerpos anti receptor de TSH", "p": 2600, "te": "8 (dias)", "ay": 4, "ind": "No requiere indicaci\u00f3n especial", "sin": "Anti R-TSH", "cat": "Endocrinologia", "co": 928.0,"co_ort":1380.4,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Antiestreptolisinas", "p": 300, "te": "1 (dias)", "ay": 4, "ind": "No requiere indicaci\u00f3n especial", "sin": "ASTO, ASO, Estreptolisinas", "cat": "Reumatologia", "co": 120.64,"co_ort":105.56,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Antigeno CA 15-3", "p": 900, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "CA 15-3", "cat": "Ginecologia", "co": 168.2,"co_ort":294.64,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Antigeno CA 27-29", "p": 2000, "te": "9 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "CA 27 29", "cat": "Ginecologia", "co": 633.36,"co_ort":858.4,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Antigeno CA 72-4", "p": 1000, "te": "2 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "CA 72-4", "cat": "Ginecologia", "co": 527.8,"co_ort":632.2,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Antigeno CA-125", "p": 600, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "CA 125", "cat": "Ginecologia", "co": 168.2,"co_ort":290.0,"ch": 1416.0, "mo": null, "sw": 1404.0, "ts": null},
{"n": "Antigeno CA19-9", "p": 800, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "CA19-9", "cat": "Ginecologia", "co": 174.0,"co_ort":288.84,"ch": 2642.0, "mo": null, "sw": 1469.0, "ts": null},
{"n": "Antigeno Carcino Embrionario", "p": 600, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "CEA", "cat": "Ginecologia", "co": 145.0,"co_ort":180.96,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Antigeno HE4", "p": 3200, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "HE4, Ag HE4", "cat": "Ginecologia", "co": 1816.12,"co_ort":1817.72,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Antigeno Prostatico Especifico", "p": 600, "te": "1 (dias)", "ay": 8, "ind": "No andar en bicicleta, montar a caballo o examen digital al menos 24 horas antes del estudio,", "sin": "PSA", "cat": "Urologia", "co": 110.2,"co_ort":119.48,"ch": 347.0, "mo": null, "sw": 506.0, "ts": null},
{"n": "Antigeno Prostatico Especifico Total + Libre", "p": 1000, "te": "1 (dias)", "ay": 8, "ind": "No andar en bicicleta, montar a caballo o examen digital al menos 24 horas antes del estudio,", "sin": "Ant\u00edgeno prost\u00e1tico especifico total y libre", "cat": "Urologia", "co": 205.32,"co_ort":433.84,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Antigeno Prostatico Libre", "p": 450, "te": "1 (dias)", "ay": 8, "ind": "No andar en bicicleta, montar a caballo o examen digital al menos 24 horas antes del estudio,", "sin": "FPSA", "cat": "Urologia", "co": 156.6,"co_ort":226.2,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Antigeno de Helicobacter Pylori en Heces", "p": 1900, "te": "1 (dias)", "ay": null, "ind": "Recolectar una muestra de materia fecal del tama\u00f1o de una nuez en un recipiente est\u00e9ril. No muestra liquida", "sin": "Helicobacter pylori en heces", "cat": "Gastroenterologia", "co": 523.07,"co_ort":1325.88,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Antigeno de Histocompatibilidad HLA-B27", "p": 1500, "te": "3 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Detecci\u00f3n Ant\u00edgeno HLA B-27", "cat": "Reumatologia", "co": 846.8,"co_ort":909.44,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Aplicacion Prueba COVID", "p": 350, "te": null, "ay": null, "ind": "No requiere indicaci\u00f3n especial", "sin": null, "cat": "Respiratorio/Viral", "co": null,"co_ort":null,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Apolipoproteina A", "p": 1000, "te": "1 (dias)", "ay": 12, "ind": "Ultimo alimento ingerido libre de grasas", "sin": "Apolipoprote\u00ednas en Suero, Apolipoprote\u00ednas Sericas", "cat": "Endocrinologia,Nutricion,Cardiologia", "co": 221.56,"co_ort":657.72,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Apolipoproteina B", "p": 1000, "te": "1 (dias)", "ay": 12, "ind": "Ultimo alimento ingerido libre de grasas", "sin": "Apolipoprote\u00ednas en Suero, Apolipoprote\u00ednas Sericas", "cat": "Endocrinologia,Nutricion,Cardiologia", "co": 259.84,"co_ort":657.72,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Apolipoproteínas A1 y B", "p": 1000, "te": null, "ay": 12, "ind": "Ultimo alimento ingerido libre de grasas", "sin": "Apolipoprote\u00ednas en Suero, Apolipoprote\u00ednas Sericas", "cat": "Endocrinologia,Nutricion,Cardiologia", "co": null,"co_ort":657.72,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Apolipoprotinas A-1", "p": 500, "te": "1 (dias)", "ay": 12, "ind": "Ultimo alimento ingerido libre de grasas", "sin": "Apolipoprote\u00ednas en Suero, Apolipoprote\u00ednas Sericas", "cat": "Ginecologia,Embarazo,Nutricion", "co": 221.56,"co_ort":509.0,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Azucares reductores", "p": 150, "te": "1 (dias)", "ay": null, "ind": "Recolectar una muestra de materia fecal del tama\u00f1o de una nuez en un recipiente est\u00e9ril.", "sin": null, "cat": null, "co": 52.2,"co_ort":63.8,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Bilirrubinas Totales", "p": 300, "te": "1 (dias)", "ay": null, "ind": null, "sin": null, "cat": null, "co": 56.84,"co_ort":84.68,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Biometria Hematica Completa", "p": 300, "te": "1 (dias)", "ay": 4, "ind": "No requiere indicaci\u00f3n especial", "sin": "BHC, BH, Biometria, bh", "cat": "Ginecologia,Embarazo,Nutricion,Gastroenterologia,Dermatologia,Endocrinologia", "co": 51.15,"co_ort":59.16,"ch": 154.0, "mo": 315.0, "sw": 237.0, "ts": 332.0},
{"n": "Calcio Ionico", "p": 900, "te": "2 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Calcio Ionico Serico", "cat": "Ginecologia,Embarazo,Nutricion,Gastroenterologia,Dermatologia,Endocrinologia", "co": 87.0,"co_ort":76.56,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Calcio Serico", "p": 150, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Calcio en Suero", "cat": "Ginecologia,Embarazo,Nutricion,Gastroenterologia,Dermatologia,Endocrinologia", "co": 44.08,"co_ort":47.56,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Calcio en orina de 24 horas", "p": 250, "te": "1 (dias)", "ay": null, "ind": "Recolectar orina de 24 horas en un recipiente limpio, iniciar la recolecci\u00f3n por la ma\u00f1ana eliminando la primera orina de la ma\u00f1ana y terminando al dia siguiente a la misma hora.", "sin": null, "cat": "Ginecologia,Embarazo,Nutricion", "co": 44.08,"co_ort":55.68,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Calcitonina", "p": 900, "te": "5 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Calcitonina Serica, Calcitonina en Sangre", "cat": "Ginecologia,Embarazo,Nutricion", "co": 331.76,"co_ort":370.04,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Calprotectina fecal", "p": 1200, "te": "2 (dias)", "ay": null, "ind": "Recolectar una muestra de materia fecal del tama\u00f1o de una nuez de diferentes d\u00edas en un recipiente est\u00e9ril.", "sin": "Calpro en heces", "cat": "Gastroenterologia", "co": 741.24,"co_ort":619.44,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Canabinoides", "p": 363, "te": null, "ay": 8, "ind": "Recolectar una muestra de orina en un recipiente est\u00e9ril, necesita ser custodiado por personal de salud.", "sin": "Marihuana en orina", "cat": "Toxicologia", "co": null,"co_ort":184.44,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Carbamazepina (Tegretol)", "p": 300, "te": "3 (dias)", "ay": 8, "ind": "Tomar muestra antes de la siguiente dosis.", "sin": "Tegretol, Carbamazepina", "cat": "Toxicologia", "co": 283.04,"co_ort":300.44,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Cariotipo de Sangre Periferica", "p": 6000, "te": "30 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Cariotipo de sangre periferica", "cat": "Ginecologia", "co": 3962.56,"co_ort":3224.8,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Cariotipo de Sangre Periferica Alta Resolucion", "p": 10000, "te": null, "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Cariotipo en sangre perif\u00e9rica alta resoluci\u00f3n", "cat": "Ginecologia", "co": null,"co_ort":5730.4,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Carnitina Total y Libre", "p": 5100, "te": null, "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": null, "cat": "Ginecologia,Embarazo,Nutricion", "co": null,"co_ort":null,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Chlamydia Trachomatis - Anticuerpos IgG", "p": 900, "te": "2 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Chlamydia Trachomatis IgG", "cat": "Ginecologia,Embarazo,Dermatologia,Nutricion,Gastroenterologia,Endocrinologia", "co": 338.72,"co_ort":null,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Chlamydia Trachomatis - Anticuerpos IgG/IgA/IgM", "p": 2900, "te": null, "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Chlamydia Trachomatis IgG, IgA, IgM", "cat": "Ginecologia,Embarazo,Dermatologia,Nutricion,Gastroenterologia,Endocrinologia", "co": null,"co_ort":1057.92,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Chlamydia Trachomatis - PCR", "p": 1802, "te": "3 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Chlamydia Trachomatis por PCR", "cat": "Ginecologia,Embarazo,Dermatologia,Nutricion,Gastroenterologia,Endocrinologia", "co": 571.59,"co_ort":null,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Cistatina C", "p": 1600, "te": "3 (dias)", "ay": null, "ind": null, "sin": null, "cat": null, "co": 423.4,"co_ort":658.88,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Citrato en orina de 24 horas", "p": 700, "te": "3 (dias)", "ay": null, "ind": "Recolectar orina de 24 horas en un recipiente limpio, iniciar la recolecci\u00f3n por la ma\u00f1ana eliminando la primera orina de la ma\u00f1ana y terminando al dia siguiente a la misma hora.", "sin": "Acido citrico en orina de 24 oras", "cat": "Ginecologia,Embarazo,Nutricion", "co": 283.04,"co_ort":320.16,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Clostridium Difficile Toxinas A y B", "p": 650, "te": "2 (dias)", "ay": null, "ind": "Recolectar una muestra de materia fecal del tama\u00f1o de una nuez en un recipiente est\u00e9ril.", "sin": "Clostridium difficile toxina", "cat": "Gastroenterologia", "co": 844.48,"co_ort":953.52,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Cobre Serico", "p": 600, "te": "5 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Cobre en Suero, Cobre", "cat": "Nutricion", "co": 377.0,"co_ort":488.36,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Cocaina", "p": 363, "te": null, "ay": 8, "ind": "Recolectar una muestra de orina en un recipiente est\u00e9ril, necesita ser custodiado por personal de salud.", "sin": "Cocaina", "cat": "Toxicologia", "co": null,"co_ort":176.32,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Colesterol HDL Alta Densidad", "p": 200, "te": "1 (dias)", "ay": 12, "ind": "No requiere indicaci\u00f3n especial", "sin": "HDL", "cat": "Ginecologia,Embarazo,Nutricion,Gastroenterologia,Dermatologia,Endocrinologia", "co": 34.45,"co_ort":58.0,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Colesterol LDL Baja Densidad", "p": 200, "te": "1 (dias)", "ay": 12, "ind": "No requiere indicaci\u00f3n especial", "sin": "LDL", "cat": "Ginecologia,Embarazo,Nutricion,Gastroenterologia,Dermatologia,Endocrinologia", "co": 61.48,"co_ort":67.28,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Colesterol Total", "p": 150, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Colesterol", "cat": "Ginecologia,Embarazo,Nutricion,Gastroenterologia,Dermatologia,Endocrinologia", "co": 42.92,"co_ort":46.4,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Complemento C3", "p": 600, "te": "2 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "C3", "cat": "Reumatologia", "co": 145.0,"co_ort":249.4,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Complemento C4", "p": 600, "te": "2 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "C4", "cat": "Reumatologia", "co": 145.0,"co_ort":317.84,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Complemento Hemolitico (CH 50)", "p": 350, "te": "4 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Complemento hemol\u00edtico 50%", "cat": "Reumatologia", "co": 283.04,"co_ort":400.2,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Coombs Directo", "p": 250, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Ac. Anti Rh eritrocitarios", "cat": "Ginecologia,Embarazo", "co": 94.87,"co_ort":106.72,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Coombs Indirecto", "p": 600, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Cooind", "cat": "Ginecologia,Embarazo", "co": 118.29,"co_ort":128.76,"ch": 308.0, "mo": 630.0, "sw": 522.0, "ts": 1422.22},
{"n": "Coprocultivo", "p": 700, "te": "4 (dias)", "ay": null, "ind": "Recolectar muestra peque\u00f1a en un frasco seco, evitar el contacto con el inodoro o mezclar con orina", "sin": "Cultivo de heces", "cat": "Gastroenterologia", "co": 255.2,"co_ort":313.2,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Coprologico", "p": 600, "te": "1 (dias)", "ay": null, "ind": "Recolectar una muestra de materia fecal del tama\u00f1o de una nuez en un recipiente est\u00e9ril.", "sin": "Fisico quimico en heces", "cat": "Infectologia", "co": 79.66,"co_ort":93.96,"ch": 180.95, "mo": 563.0, "sw": 274.0, "ts": 607.09},
{"n": "Coproparasitoscopico (CPS) 1 Muestra", "p": 600, "te": "1 (dias)", "ay": null, "ind": "Recolectar muestra peque\u00f1a en un frasco seco, evitar el contacto con el inodoro o mezclar con orina", "sin": "CPSU, Copro unico", "cat": "Gastroenterologia", "co": 37.48,"co_ort":56.84,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Coproparasitoscopico (CPS) 3 Muestras / Serie de 3", "p": 800, "te": "1 (dias)", "ay": null, "ind": "Recolectar una muestra de materia fecal del tama\u00f1o de una nuez de diferentes d\u00edas en un recipiente est\u00e9ril.", "sin": "Coproparasitosc\u00f3pico 3 m, Coproparasitoscopico de 3 muestras", "cat": "Gastroenterologia", "co": 92.8,"co_ort":164.72,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Cortisol en Orina 24 horas", "p": 603, "te": "1 (dias)", "ay": null, "ind": "Recolectar orina de 24 horas en un recipiente limpio, iniciar la recolecci\u00f3n por la ma\u00f1ana eliminando la primera orina de la ma\u00f1ana y terminando al dia siguiente a la misma hora.", "sin": "Cortisol en orina de 24 hrs", "cat": "Endocrinologia", "co": 167.04,"co_ort":136.88,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Cortisol en Sangre", "p": 600, "te": "1 (dias)", "ay": 8, "ind": "Se toma preferentemente antes de las 08:30am", "sin": "Cortisol en Suero", "cat": "Ginecologia,Endocrinologia", "co": 127.6,"co_ort":139.2,"ch": 914.1, "mo": 717.0, "sw": 873.0, "ts": 1393.91},
{"n": "Creatinfosfoquinasa (CPK)", "p": 600, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "CPK", "cat": "Cardiologia", "co": 63.8,"co_ort":120.64,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Creatinfosfoquinasa CK-MB", "p": 450, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Troponina CPKMB, CK Fraccion MB,  Enzimas Cardiacas", "cat": "Cardiologia", "co": 157.76,"co_ort":215.76,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Creatinina", "p": 150, "te": "1 (dias)", "ay": null, "ind": "Recolectar orina de 24 horas en un recipiente limpio, iniciar la recolecci\u00f3n por la ma\u00f1ana eliminando la primera orina de la ma\u00f1ana y terminando al dia siguiente a la misma hora.", "sin": "Creatinina Ureica", "cat": "Ginecologia,Embarazo,Nutricion,Gastroenterologia,Dermatologia,Endocrinologia", "co": 24.82,"co_ort":46.4,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Cuenta de plaquetas", "p": 250, "te": "1 (dias)", "ay": null, "ind": null, "sin": "Estudio Cualitativo de Plaquetas", "cat": null, "co": 56.84,"co_ort":90.48,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Cultivo Faringeo", "p": 600, "te": "4 (dias)", "ay": 4, "ind": "No realizar aseo bucal, no tomar antibi\u00f3ticos 5 d\u00edas antes del estudio", "sin": "Cultivo de exudado far\u00edngeo", "cat": "Infectologia", "co": 255.2,"co_ort":141.52,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Cultivo Vaginal", "p": 500, "te": "5 (dias)", "ay": null, "ind": "Abstinencia sexual 3 d\u00edas. sin ducha vaginal.", "sin": "Cultivo de exudado c\u00e9rvico vaginal", "cat": "Ginecologia,Embarazo", "co": 262.86,"co_ort":203.0,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Cultivo de Expectoracion por Bacterias Aerobias y/o Hongos", "p": 350, "te": "4 (dias)", "ay": 4, "ind": "No realizar aseo bucal, no tomar antibi\u00f3ticos 5 d\u00edas antes del estudio", "sin": "Cultivo de esputo", "cat": "Infectologia", "co": 255.2,"co_ort":197.2,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Cultivo secrecion otica", "p": 450, "te": null, "ay": null, "ind": "No requiere indicaci\u00f3n especial", "sin": null, "cat": "Infectologia", "co": null,"co_ort":288.84,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Curva de Tolerancia a la Glucosa de 2 horas", "p": 1500, "te": "1 (dias)", "ay": 8, "ind": "Importante contar con receta para indicaciones de tiempos y carga de glucosa", "sin": "Curva de tolerancia a la glucosa (2 horas)", "cat": "Ginecologia,Embarazo,Nutricion", "co": 116.0,"co_ort":185.6,"ch": 411.41, "mo": 756.0, "sw": 570.0, "ts": 1284.0},
{"n": "Curva de Tolerancia a la Glucosa de 3 horas", "p": 2000, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Curva de tolerancia a la glucosa (3 horas)", "cat": "Ginecologia,Embarazo,Nutricion", "co": 215.18,"co_ort":204.16,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Dehidroepiandrosterona (DHEA)", "p": 500, "te": "3 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "DHEA", "cat": "Ginecologia,Dermatologia", "co": 271.44,"co_ort":232.0,"ch": 961.41, "mo": 1028.7, "sw": 990.0, "ts": 459.82},
{"n": "Dehidroepiandrosterona Sulfato (SDHEA)", "p": 600, "te": "2 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "SDHEA, sdhea Dehidroepiandro, dehidro", "cat": "Ginecologia,Dermatologia", "co": 179.8,"co_ort":216.92,"ch": 891.0, "mo": 936.8, "sw": 873.0, "ts": 1112.65},
{"n": "Depuracion de Creatinina de 24 horas", "p": 800, "te": "1 (dias)", "ay": 8, "ind": "Recolectar orina de 24 horas.. Para muestra de sangre, ayuno de 8 horas", "sin": "Depuraci\u00f3n de creatinina", "cat": "Urologia", "co": 52.2,"co_ort":69.6,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Deshidroenasa Lactica (DHL)", "p": 250, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "DHL", "cat": "Ginecologia,Embarazo,Dermatologia,Nutricion,Endocrinologia", "co": 45.24,"co_ort":69.6,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Deteccion de Herpes Tipo I y Tipo II por PCR", "p": 2850, "te": "3 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "PCR Detecci\u00f3n de herpes simple tipo I y II", "cat": "Infectologia", "co": 2281.28,"co_ort":2209.8,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Detección de duplicaciones/deleciones por MLPA del oncogén BRCA 1 y 2", "p": 18500, "te": null, "ay": null, "ind": null, "sin": "BRCA", "cat": null, "co": null,"co_ort":11503.72,"ch": 2622.6, "mo": null, "sw": null, "ts": null},
{"n": "Determinacion de Vitamina D (25-hidroxi)", "p": 700, "te": "1 (dias)", "ay": 8, "ind": "Suspender ingesta de alcohol y vitam\u00ednicos 24 hrs antes de la toma.", "sin": "Vitamina D, Niveles de Vitamina D, Vit D25", "cat": "Ginecologia,Embarazo", "co": 182.18,"co_ort":417.6,"ch": 767.8, "mo": 1345.0, "sw": 895.0, "ts": 1712.0},
{"n": "Digoxina", "p": 400, "te": "4 (dias)", "ay": 8, "ind": "Tomar muestra antes de la siguiente dosis.", "sin": "Vidaxil, Valvulan", "cat": "Toxicologia", "co": 248.24,"co_ort":266.8,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Dihidrotestosterona (DHT)", "p": 1400, "te": "3 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Dihidrotestosterona, DHT, 5\u03b1-DHT, 5\u03b1-Dihidrotestosterona", "cat": "Ginecologia", "co": 302.76,"co_ort":372.36,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Dimero D", "p": 1200, "te": "2 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": null, "cat": "Cardiologia", "co": 399.04,"co_ort":425.72,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Electroforesis de Proteinas Sericas", "p": 850, "te": "3 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Electroforesis de Proteinas", "cat": "Ginecologia,Embarazo,Dermatologia,Nutricion,Endocrinologia", "co": 316.68,"co_ort":285.36,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Electrolitos Sericos (Sodio Potasio y Cloro)", "p": 500, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Electrolitos Sericos 3", "cat": "Gastroenterologia", "co": 75.4,"co_ort":111.36,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Electrolitos Sericos 6", "p": 700, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": null, "cat": null, "co": 103.36,"co_ort":292.32,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Electrolitos Urinarios al Azar", "p": 400, "te": "1 (dias)", "ay": null, "ind": "Recolectar una muestra de orina en un recipiente est\u00e9ril", "sin": "Electrolitos Urinarios 3", "cat": "Urologia", "co": null,"co_ort":135.72,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Espermocultivo", "p": 600, "te": "4 (dias)", "ay": null, "ind": "Muestra de semen en recipiente est\u00e9ril con previo aseo.", "sin": "Cultivo de Esperma", "cat": "Urologia", "co": 298.7,"co_ort":235.48,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Estradiol", "p": 450, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": null, "cat": "Endocrinologia", "co": 104.4,"co_ort":163.56,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Estrogenos", "p": 350, "te": "2 (dias)", "ay": 4, "ind": "No requiere indicaci\u00f3n especial", "sin": null, "cat": "Ginecologia", "co": 177.48,"co_ort":161.24,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Estrona", "p": 850, "te": null, "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "E1, Estrona en Suero, Estrona Serica", "cat": "Ginecologia,Embarazo,Dermatologia,Nutricion,Endocrinologia", "co": null,"co_ort":283.04,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Examen General de Orina", "p": 200, "te": "1 (dias)", "ay": null, "ind": "Primera orina de la ma\u00f1ana, desechar el primer chorro y recolectar en un recipiente est\u00e9ril.", "sin": "EGO, General de orina, Uroanalisis", "cat": "Ginecologia,Embarazo,Gastroenterologia", "co": 36.54,"co_ort":41.76,"ch": 101.74, "mo": 195.0, "sw": 142.0, "ts": 150.0},
{"n": "Exámen Prenupcial (VDRL - Gpo Sanguineo y Factor RH)", "p": 600, "te": null, "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Prenupciales", "cat": "Ginecologia,Embarazo", "co": 102.32,"co_ort":105.56,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Factor Reumatoide", "p": 300, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "FR", "cat": "Reumatologia", "co": 84.68,"co_ort":103.24,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Factor V Mutacion Leiden", "p": 2900, "te": "3 (dias)", "ay": null, "ind": "No requiere indicaci\u00f3n especial", "sin": "Mutacion factor V de leiden", "cat": "Hematologia", "co": 1359.11,"co_ort":1381.56,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Fenobarbital", "p": 600, "te": null, "ay": 8, "ind": "Tomar muestra antes de la siguiente dosis.", "sin": null, "cat": "Toxicologia", "co": null,"co_ort":242.44,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Ferritina", "p": 600, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Ferritina Serica", "cat": "Ginecologia,Nutricion,Endocrinologia", "co": 179.8,"co_ort":267.96,"ch": 327.25, "mo": 855.0, "sw": 797.0, "ts": 1964.68},
{"n": "Fibrinogeno", "p": 350, "te": "2 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "FB, Fib", "cat": "Endocrinologia", "co": 111.59,"co_ort":185.6,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Filtrado Glomerular", "p": 200, "te": "1 (dias)", "ay": 8, "ind": "Indicar edad, peso, estatura y sexo del paciente", "sin": "TEFG", "cat": "Ginecologia,Embarazo,Nutricion,Gastroenterologia,Dermatologia,Endocrinologia", "co": 99.76,"co_ort":145.0,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Fosforo Serico", "p": 150, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Fosforo en Suero, Fosforo en Sangre", "cat": "Ginecologia,Embarazo,Dermatologia,Nutricion,Endocrinologia", "co": 24.82,"co_ort":52.2,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Fraccion Beta Cuantitativa (HGC/HCG)", "p": 700, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Hormona gonadotropina cori\u00f3nica humana fracci\u00f3n beta, HGC Beta", "cat": "Ginecologia,Embarazo", "co": 183.28,"co_ort":208.8,"ch": 770.0, "mo": 820.0, "sw": 940.0, "ts": 1380.62},
{"n": "Frotis De Sangre Periferica", "p": 700, "te": "1 (dias)", "ay": 4, "ind": "No requiere indicaci\u00f3n especial", "sin": "FSP, Tincion de Sangre", "cat": "Ginecologia,Embarazo,Cirugia", "co": 119.48,"co_ort":453.56,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Fructosamina", "p": 1600, "te": "2 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Fructosamina Serica, Fructosamina en Suero", "cat": "Nutricion", "co": 333.27,"co_ort":642.64,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "GGT - Gamaglutamil Transpeptidasa", "p": 150, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Gammaglutamil Transferasa, GGT", "cat": "Ginecologia,Embarazo,Nutricion,Gastroenterologia,Dermatologia,Endocrinologia", "co": 52.2,"co_ort":59.16,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Gen MTHFR", "p": 4000, "te": "3 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "PCR Mutaci\u00f3n 677 C T en el gen de la MTHFR\n, PCR Gen MTHFR, MTHFR", "cat": "Ginecologia", "co": 1524.24,"co_ort":1339.8,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Globulina", "p": 150, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": null, "cat": "Ginecologia,Embarazo,Dermatologia,Nutricion,Gastroenterologia,Endocrinologia", "co": 52.2,"co_ort":null,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Globulina Fijadora de Hormona Sexual (SHBG)", "p": 1200, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Globulina Fijadora de Hormona Sexual, SHBG", "cat": "Endocrinologia", "co": 430.36,"co_ort":573.04,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Glucosa Postprandial", "p": 200, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Glucosa posprandial", "cat": "Ginecologia,Embarazo,Nutricion,Gastroenterologia,Dermatologia,Endocrinologia", "co": 46.72,"co_ort":47.56,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Glucosa en Sangre", "p": 150, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Glucosa", "cat": "Ginecologia,Nutricion", "co": 22.03,"co_ort":41.76,"ch": 57.76, "mo": 110.0, "sw": 119.0, "ts": 231.26},
{"n": "Grupo Sanguineo y Factor RH", "p": 150, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Gpo y RH, Grupo Sangu\u00edneo y RH", "cat": "Ginecologia,Embarazo", "co": 56.84,"co_ort":46.4,"ch": 115.0, "mo": 220.0, "sw": 170.0, "ts": 696.14},
{"n": "HEPATITIS B Y C MARCADORES", "p": 2500, "te": null, "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Hepatitis B y C marcadores", "cat": "Ginecologia,Embarazo,Cirugia", "co": null,"co_ort":1409.4,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "HLA DQ2 DQ8 (Genotipificacion)", "p": 5900, "te": "17 (dias)", "ay": null, "ind": null, "sin": null, "cat": null, "co": 5193.55,"co_ort":null,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "HOMA", "p": 450, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Resistencia a la insulina por \u00edndice HOMA, Indice Homa", "cat": "Ginecologia,Dermatologia,Endocrinologia", "co": 162.4,"co_ort":214.6,"ch": 398.75, "mo": 415.0, "sw": 474.0, "ts": 1188.0},
{"n": "Helicobacter pylori, prueba de aliento", "p": 4800, "te": "3 (dias)", "ay": 6, "ind": "No consumir antibi\u00f3ticos ni bismuto (p.ej. Pepto-Bismol\u00ae) al menos durante un mes previo a la prueba. \u2022 No consumir medicamentos inhibidores de la bomba de protones como Lanzoprazol, Omeprazol, Esomeprazol, Pantoprazol al menos 7 d\u00edas antes de la prueba. \u2022 No consumir medicamentos bloqueadores H2 como Ranitidina, Tagamet, Zantac, Pepcid, entre otros, al menos 24 hrs previo a la prueba.", "sin": "Ureasa, carbono 14", "cat": "Gastroenterologia", "co": 1204.89,"co_ort":1671.56,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Hemoglobina Glicosilada A1C", "p": 350, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "HbA1c, Hemoglobina glucosilada", "cat": "Ginecologia,Nutricion,Gastroenterologia,Endocrinologia", "co": 113.69,"co_ort":142.68,"ch": 233.21, "mo": 390.0, "sw": 444.0, "ts": 635.47},
{"n": "Hepatitis A - IgG", "p": 800, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Anticuerpos Hepatitis A IgG", "cat": "Ginecologia,Embarazo,Cirugia", "co": 366.42,"co_ort":338.72,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Hepatitis B - Anticuerpos Anti Ag E Hepatitis B", "p": 600, "te": null, "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Ag E Hepatitis B", "cat": "Ginecologia,Embarazo,Cirugia", "co": null,"co_ort":298.12,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Hepatitis B - Anticuerpos Anti Ag S Hepatitis B", "p": 600, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Ag S Hepatitis B", "cat": "Ginecologia,Embarazo,Cirugia", "co": 295.8,"co_ort":353.8,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Hepatitis B - Antigeno de superficie de Virus", "p": 600, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Ant\u00edgeno de Superficie de la Hepatitis B", "cat": "Ginecologia,Embarazo,Cirugia", "co": 335.24,"co_ort":345.68,"ch": 1363.0, "mo": null, "sw": null, "ts": null},
{"n": "Hepatitis C - Cualitativa del Virus", "p": 500, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Anticuerpos Hepatitis C", "cat": "Ginecologia,Embarazo,Cirugia", "co": 199.52,"co_ort":321.32,"ch": null, "mo": null, "sw": 589.0, "ts": null},
{"n": "Hierro Serico", "p": 300, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Hierro", "cat": "Ginecologia,Embarazo,Nutricion,Gastroenterologia,Dermatologia,Endocrinologia", "co": 56.84,"co_ort":104.4,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Histoplasma IgG IgM", "p": 1350, "te": "9 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Ac. Anti Histoplasma Capsulatum IgM", "cat": "Infectologia", "co": 867.68,"co_ort":872.32,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Homocisteina", "p": 900, "te": "2 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Endocrinolog\u00eda", "cat": "Endocrinologia", "co": 467.48,"co_ort":419.92,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Hormona Adrenocorticotrofica (ACTH)", "p": 600, "te": "4 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "ACTH, Hormona Adrenocorticotr\u00f3fica, Adrenocorticotr\u00f3fica en Plasma", "cat": "Endocrinologia", "co": 377.0,"co_ort":325.96,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Hormona Antimulleriana", "p": 2700, "te": "2 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Hormona anti muleriana AMH/MIS", "cat": "Ginecologia,Embarazo,Dermatologia,Nutricion,Endocrinologia", "co": 2198.66,"co_ort":1431.44,"ch": 3027.75, "mo": 3395.0, "sw": 3182.0, "ts": 4390.52},
{"n": "Hormona Foliculo Estimulante (FSH)", "p": 350, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "FSH", "cat": "Endocrinologia", "co": 98.05,"co_ort":127.6,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Hormona Luteinizante (LH)", "p": 450, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "HL, LH", "cat": "Endocrinologia", "co": 98.05,"co_ort":122.96,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Hormona Paratohormona (PTH)", "p": 850, "te": "2 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "PTH, Paratohormona", "cat": "Endocrinologia", "co": 296.96,"co_ort":470.96,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Hormona del Crecimiento (HGH)", "p": 300, "te": "2 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Human growth hormone, Hormona del Crecimiento, HGH", "cat": "Endocrinologia", "co": 419.22,"co_ort":310.88,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "INMUNOGLOBULINA A", "p": 600, "te": "1 (dias)", "ay": 4, "ind": null, "sin": "IgA Total, prueba de celiaquia, celiaca, Perfil celiaca", "cat": null, "co": 133.4,"co_ort":212.28,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "INMUNOGLOBULINA G", "p": 2500, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Inmunoglobulina G", "cat": "Infectologia", "co": 179.8,"co_ort":null,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "INR (Indice Inter Normalizacion)", "p": 300, "te": null, "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "INR", "cat": "Endocrinologia,Nutricion,Cardiologia", "co": null,"co_ort":null,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "IgF BP-3", "p": 1200, "te": "5 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "IgF BP3", "cat": "Endocrinologia", "co": 547.52,"co_ort":860.72,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Indice de Saturacion de Transferrina %", "p": 200, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "% de Saturaci\u00f3n de Transferrina", "cat": "Endocrinologia", "co": 121.82,"co_ort":null,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Inmunoglobulina IgE (IgE Serica)", "p": 350, "te": "2 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Inmunoglobulina E", "cat": "Infectologia", "co": 165.88,"co_ort":null,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Inmunoglobulina IgG", "p": 600, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Inmunoglobulina G", "cat": "Infectologia", "co": 179.8,"co_ort":185.6,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Inmunoglobulinas A Subclase IgA", "p": 2000, "te": null, "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "IgA Subclase", "cat": "Infectologia", "co": null,"co_ort":997.6,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Insulina Serica", "p": 450, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Insulina, Insulina en Suero", "cat": "Ginecologia,Nutricion,Endocrinologia", "co": 117.91,"co_ort":161.24,"ch": 279.94, "mo": 275.0, "sw": 351.0, "ts": 831.34},
{"n": "Insulina basal y posprandial", "p": 700, "te": "1 (dias)", "ay": 8, "ind": "Importante contar con receta para indicaciones de tiempos y carga de glucosa", "sin": "Insulina basal y post-prandial", "cat": "Ginecologia,Nutricion,Endocrinologia", "co": 295.39,"co_ort":259.84,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Interleucina 6", "p": 4200, "te": "2 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "IL6", "cat": "Reumatologia", "co": 637.88,"co_ort":1132.16,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "KOH", "p": 350, "te": "2 (dias)", "ay": null, "ind": "Sin tratamientos, sin lavarse manos, pies, piel, cabellos, que sean partes afectadas, sin antimicoticos de aplicaci\u00f3n local", "sin": "B\u00fasqueda de estructuras f\u00fangicas", "cat": "Infectologia", "co": 45.24,"co_ort":62.64,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Leptina", "p": 1000, "te": "5 (dias)", "ay": null, "ind": null, "sin": null, "cat": null, "co": 437.32,"co_ort":392.08,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Levetiracetam (KEPPRA)", "p": 3300, "te": "9 (dias)", "ay": 8, "ind": "Realizar la toma 1 hora antes de la siguiente dosis", "sin": "Levetiracetam, Keppra, Prospecto Keppra", "cat": "Neurologia", "co": 1259.76,"co_ort":2229.52,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Lipasa en Sangre", "p": 250, "te": "2 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Lipasa, Lipasa S\u00e9rica, Lipasa en Suero", "cat": "Gastroenterologia", "co": 153.12,"co_ort":163.56,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Lipoproteina A", "p": 1700, "te": "5 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": null, "cat": null, "co": 497.64,"co_ort":660.04,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Litio", "p": 700, "te": "2 (dias)", "ay": 8, "ind": "Indicar fecha y hora de \u00faltima dosis", "sin": null, "cat": null, "co": 203.58,"co_ort":264.48,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Magnesio Serico", "p": 200, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Magnesio, Mg", "cat": "Ginecologia,Embarazo,Nutricion,Gastroenterologia,Dermatologia,Endocrinologia", "co": 52.2,"co_ort":125.28,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Mercurio en Sangre", "p": 1000, "te": "16 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Mercurio, Hg en Sangre", "cat": "Toxicologia,Neurologia,Interna", "co": 497.64,"co_ort":450.08,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Metanfetaminas", "p": 450, "te": null, "ay": null, "ind": "Recolectar una muestra de orina en un recipiente est\u00e9ril, necesita ser custodiado por personal de salud.", "sin": "Metanfetaminas en Orina", "cat": "Ginecologia,Embarazo,Nutricion,Gastroenterologia,Dermatologia,Endocrinologia", "co": null,"co_ort":138.04,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Microalbumina en orinal ocasional", "p": 400, "te": "1 (dias)", "ay": null, "ind": "No requiere indicaci\u00f3n especial", "sin": "Albumina en orina, albuminuria", "cat": "Ginecologia,Urologia", "co": 199.52,"co_ort":206.48,"ch": 266.75, "mo": 594.0, "sw": 281.0, "ts": 918.75},
{"n": "Mioglobina", "p": 1300, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Mioglobina en Sangre, Mioglobina S\u00e9rica, Mioglobina en Suero", "cat": "Cardiologia", "co": 346.84,"co_ort":519.68,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Mutacion G20210A Factor II", "p": 5600, "te": "3 (dias)", "ay": null, "ind": "No requiere indicaci\u00f3n especial", "sin": "Gen de protombina", "cat": "Hematologia", "co": 1359.11,"co_ort":2723.68,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Nitrogeno de la Urea", "p": 150, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Nitr\u00f3geno Ureico Serico, BUN", "cat": "Ginecologia,Embarazo,Nutricion,Gastroenterologia,Dermatologia,Endocrinologia", "co": 24.82,"co_ort":46.4,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Opiaceos", "p": 363, "te": null, "ay": null, "ind": "Recolectar una muestra de orina en un recipiente est\u00e9ril, necesita ser custodiado por personal de salud.", "sin": null, "cat": "Toxicologia", "co": null,"co_ort":62.64,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Osmolaridad Serica", "p": 250, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Osmolaridad en Suero", "cat": "Ginecologia,Embarazo,Nutricion,Gastroenterologia,Dermatologia,Endocrinologia", "co": 54.1,"co_ort":55.68,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Osmolaridad Urinaria", "p": 250, "te": "1 (dias)", "ay": null, "ind": "Recolectar una muestra de orina en un recipiente est\u00e9ril", "sin": "Osmolaridad en Orina", "cat": "Ginecologia,Embarazo,Nutricion,Gastroenterologia,Dermatologia,Endocrinologia", "co": 120.64,"co_ort":127.6,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Oxalato en orina de 24 horas", "p": 1700, "te": "3 (dias)", "ay": null, "ind": "Recolectar orina de 24 horas.", "sin": "Acido oxalico en orina de 24 horas", "cat": "Ginecologia,Embarazo,Nutricion", "co": 611.32,"co_ort":827.08,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "PCR COVID19", "p": 2000, "te": "2 (dias)", "ay": null, "ind": "Importante 30 minutos antes no realizar aseo bucal, no ingerir alimentos, liquidos, mascar chicles, fumar o algun tipo de spray bucal o cremas labiales", "sin": "PCR SARS-CoV-2, COVID 19 PCR", "cat": "Respiratorio/Viral", "co": 800.4,"co_ort":1020.8,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "PCR GeneXpert® Mycobacterium tuberculosis/Resistencia a Rifampicina", "p": 9500, "te": "1 (dias)", "ay": null, "ind": "La muestra no requiere ayuno, es una muestra de saliva v\u00eda expectoraci\u00f3n, y se requiere un volumen de 5 ML de saliva para recolectar. Te comparto adem\u00e1s indicaciones adicionales:   1. El estudio est\u00e1 indicado para pacientes que no hayan recibido tratamiento antituberculosis o que hayan recibido menos de 3 d\u00edas de tratamiento en los \u00faltimos 6 meses. 2. Los pacientes deben toser profundamente para expectorar el esputo directamente en el contenedor. 3. Enjuagar la boca con agua (no cepillar) previo a la toma.", "sin": "GeneXpert MTB/RIF", "cat": "Respiratorio/Viral", "co": 4524.0,"co_ort":4760.64,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "PCR Influenza Estacionaria A & B", "p": 2100, "te": "2 (dias)", "ay": null, "ind": "Importante 30 minutos antes no realizar aseo bucal, no ingerir alimentos, liquidos, mascar chicles, fumar o algun tipo de spray bucal o cremas labiales", "sin": "PCR detecci\u00f3n de Influenza (A/B)", "cat": "Infectologia", "co": 1552.18,"co_ort":1503.36,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "PCR Panel Respiratorio Completo (viral y bacteriano)", "p": 6500, "te": null, "ay": null, "ind": null, "sin": null, "cat": null, "co": null,"co_ort":3312.96,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "PCR Panel viral respiratorio (16 virus)", "p": 6000, "te": "2 (dias)", "ay": null, "ind": null, "sin": null, "cat": null, "co": 3820.76,"co_ort":3884.84,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "PCR Virus de Papiloma Humano en Orina", "p": 2000, "te": null, "ay": null, "ind": "Recolectar una muestra de orina en un recipiente est\u00e9ril, abstinencia sexual de 2 d\u00edas.", "sin": "PCR Virus del Papiloma Humano alto riesgo, VPH-RT", "cat": "Ginecologia,Urologia", "co": null,"co_ort":1161.16,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Panel Respiratorio 16 Virus PCR", "p": 6000, "te": "2 (dias)", "ay": null, "ind": "Importante 30 minutos antes no realizar aseo bucal, no ingerir alimentos, liquidos, mascar chicles, fumar o algun tipo de spray bucal o cremas labiales", "sin": "PCR Panel viral respiratorio (16 virus)", "cat": "Respiratorio/Viral", "co": 3820.76,"co_ort":3700.4,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Panel Respiratorio Molecular 1 - PCR", "p": 13000, "te": null, "ay": null, "ind": "Importante 30 minutos antes no realizar aseo bucal, no ingerir alimentos, liquidos, mascar chicles, fumar o algun tipo de spray bucal o cremas labiales", "sin": "FilmArray Panel Respiratorio", "cat": "Respiratorio/Viral", "co": null,"co_ort":8505.12,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Panel Viral Respitario - Triple Viral (COVID19 / Virus Sincitial / Antigeno de Influenza A y B)", "p": 2600, "te": null, "ay": null, "ind": "No requiere indicaci\u00f3n especial", "sin": "Panel Viral Respiratorio Triple Viral", "cat": "Respiratorio/Viral", "co": null,"co_ort":null,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Panel de Hepatitis Aguda", "p": 1300, "te": "3 (dias)", "ay": 4, "ind": "No requiere indicaci\u00f3n especial", "sin": null, "cat": null, "co": 532.44,"co_ort":null,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Parathormona Intacta", "p": 1000, "te": "2 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Parathormona, PTH rP", "cat": "Endocrinologia", "co": 296.96,"co_ort":470.96,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Peptido C", "p": 700, "te": "2 (dias)", "ay": 4, "ind": "No requiere indicaci\u00f3n especial", "sin": null, "cat": "Ginecologia,Embarazo,Nutricion", "co": 274.07,"co_ort":313.2,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Perfil Antidoping 5 Elementos", "p": 800, "te": "1 (dias)", "ay": null, "ind": "Recolectar una muestra de orina en un recipiente est\u00e9ril, necesita ser custodiado por personal de salud.", "sin": "Anti-doping V", "cat": "Toxicologia", "co": 263.32,"co_ort":489.52,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Perfil Bioquimico 18 Elementos", "p": 600, "te": null, "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "PB18, QS18, Qu\u00edmica Sangu\u00ednea 18", "cat": "Ginecologia,Embarazo,Nutricion,Gastroenterologia,Dermatologia,Endocrinologia", "co": 230.84,"co_ort":395.56,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Perfil Bioquimico 24 Elementos", "p": 900, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "PB24, Perfil Bioquimico 24, QS 24", "cat": "Ginecologia,Embarazo,Nutricion,Gastroenterologia,Dermatologia,Endocrinologia", "co": 242.44,"co_ort":345.68,"ch": 706.0, "mo": 1035.0, "sw": 921.0, "ts": 787.0},
{"n": "Perfil Bioquimico 32 Elementos", "p": 1200, "te": null, "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "QS32, Quimica sanguinea 32", "cat": null, "co": null,"co_ort":506.92,"ch": 715.55, "mo": null, "sw": null, "ts": null},
{"n": "Perfil Bioquimico 35 Elementos", "p": 1300, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "PB35, QS35, Qu\u00edmica Sangu\u00ednea 35", "cat": "Ginecologia,Embarazo,Nutricion,Gastroenterologia,Dermatologia,Endocrinologia", "co": 491.84,"co_ort":502.28,"ch": 1131.0, "mo": null, "sw": 969.0, "ts": null},
{"n": "Perfil Bioquimico 44 Elementos", "p": 1600, "te": null, "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "PB44, QS44, Qu\u00edmica Sangu\u00ednea 44", "cat": "Ginecologia,Embarazo,Nutricion,Gastroenterologia,Dermatologia,Endocrinologia", "co": null,"co_ort":607.84,"ch": 734.25, "mo": null, "sw": null, "ts": 2247.2},
{"n": "Perfil Cardiaco 1", "p": 2100, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": null, "cat": null, "co": 1009.5,"co_ort":null,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Perfil Coprológico", "p": 550, "te": "1 (dias)", "ay": null, "ind": "No requiere indicaci\u00f3n especial", "sin": null, "cat": "Gastroenterologia", "co": 79.66,"co_ort":null,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Perfil Core IgG, IgM", "p": 1100, "te": null, "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": null, "cat": "Ginecologia,Embarazo,Dermatologia,Nutricion,Gastroenterologia,Endocrinologia", "co": null,"co_ort":null,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Perfil ENA (Anti RNP / Anti Smith / Anti SS-A (Anti Ro) / Anti SS-B (Anti La))", "p": 1650, "te": null, "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Ac. Anti ENA IgG", "cat": "Reumatologia", "co": null,"co_ort":1266.72,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Perfil Ginecologico II", "p": 1750, "te": null, "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": null, "cat": "Ginecologia,Embarazo,Dermatologia,Nutricion,Endocrinologia", "co": null,"co_ort":538.24,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Perfil Hepatico", "p": 800, "te": "1 (dias)", "ay": 8, "ind": null, "sin": null, "cat": "Ginecologia,Dermatologia,Endocrinologia", "co": 255.2,"co_ort":251.72,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Perfil Hormonal Femenino Completo", "p": 1100, "te": "1 (dias)", "ay": 4, "ind": "No requiere indicaci\u00f3n especial", "sin": "PHF, Hormonal Femenino", "cat": "Ginecologia,Embarazo,Dermatologia,Endocrinologia", "co": 400.2,"co_ort":428.04,"ch": 2706.0, "mo": 1995.0, "sw": 2335.0, "ts": 3985.81},
{"n": "Perfil Hormonal Masculino Completo", "p": 1400, "te": "1 (dias)", "ay": 4, "ind": "No requiere indicaci\u00f3n especial", "sin": null, "cat": "Urologia", "co": 400.2,"co_ort":880.44,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Perfil Inmunoglobulinas IgA/IgE/IgG/IgM", "p": 900, "te": null, "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Perfil de Inmunoglobulinas", "cat": "Infectologia", "co": null,"co_ort":557.96,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Perfil Prostatico (PSA, AP Libre, Fraccion Prostatica, Fosfatasa Acida Total)", "p": 1000, "te": null, "ay": 8, "ind": "No andar en bicicleta, montar a caballo o examen digital al menos 24 horas antes del estudio,", "sin": "Perfil Prostatico", "cat": "Urologia", "co": null,"co_ort":541.72,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Perfil Subpoblacion de Linfocitos CD19/CD8/CD4/CD3", "p": 4950, "te": "2 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "linfocitos T B y NK subpoblacion", "cat": null, "co": 1493.5,"co_ort":2847.8,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Perfil Tiroideo con Anti Tiroideos", "p": 1800, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": null, "cat": "Ginecologia,Embarazo,Dermatologia,Nutricion,Endocrinologia", "co": 604.36,"co_ort":481.4,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Perfil Tiroideo con TSH", "p": 800, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Perfil Tiroideo", "cat": "Ginecologia,Embarazo,Dermatologia,Nutricion,Endocrinologia", "co": 280.72,"co_ort":379.32,"ch": 605.0, "mo": 1025.0, "sw": 759.0, "ts": 1040.0},
{"n": "Perfil Torch IgG / IgM", "p": 4000, "te": "4 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Perfil Torch IgG, IgM, Storch", "cat": "Infectologia", "co": 1432.6,"co_ort":1722.6,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Perfil Trombofilia 1", "p": 3950, "te": null, "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": null, "cat": null, "co": null,"co_ort":1571.8,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Perfil de Hierro", "p": 1000, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Perfil de Hierro III", "cat": "Endocrinologia", "co": 418.76,"co_ort":481.4,"ch": 2248.95, "mo": 1415.0, "sw": 1163.0, "ts": 3054.65},
{"n": "Perfil de Insulina 4 Tomas (0-30-60-120 min)", "p": 1500, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Curva de insulina 4 tomas", "cat": "Ginecologia,Nutricion,Endocrinologia", "co": 359.6,"co_ort":629.88,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Perfil de Insulina 5 Tomas (0-30-60-120-180 min)", "p": 2500, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Curva de insulina 5 tomas", "cat": "Ginecologia,Nutricion,Endocrinologia", "co": 405.77,"co_ort":null,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Perfil de Insulina de 3 Tomas (0-60-120 min)", "p": 1300, "te": "1 (dias)", "ay": 8, "ind": "Importante contar con receta para indicaciones de tiempos y carga de glucosa", "sin": "Curva de insulina 3 tomas", "cat": "Ginecologia,Nutricion,Endocrinologia", "co": 359.6,"co_ort":472.0,"ch": 417.45, "mo": 675.0, "sw": 1492.0, "ts": 2191.16},
{"n": "Perfil de Lipidos", "p": 800, "te": "1 (dias)", "ay": 12, "ind": "No requiere indicaci\u00f3n especial", "sin": "Perfil de L\u00edpidos completos", "cat": "Ginecologia,Dermatologia,Nutricion,Endocrinologia", "co": 254.52,"co_ort":541.72,"ch": 360.25, "mo": 945.0, "sw": 713.0, "ts": 1155.41},
{"n": "Perfil de transmision sexual (ITS) por PCR", "p": 4900, "te": null, "ay": null, "ind": "No orinar al menos 2 hrs antes de la toma; de preferencia enviar la primera micci\u00f3n de la ma\u00f1ana", "sin": "Perfil sexual, Perfil infeccioso ITS, STI", "cat": "Ginecologia,Urologia", "co": 2476.89,"co_ort":2630.88,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Plomo en sangre", "p": 800, "te": "7 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Plomo, Plomo en Suero", "cat": "Toxicologia", "co": 498.8,"co_ort":451.24,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Potasio en Orina de 4 horas", "p": 200, "te": "1 (dias)", "ay": null, "ind": "Recolectar una muestra de orina en un recipiente est\u00e9ril", "sin": "Potasio Urinario", "cat": "Ginecologia,Embarazo,Nutricion,Gastroenterologia,Dermatologia,Endocrinologia", "co": 38.12,"co_ort":40.6,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Prealbumina", "p": 800, "te": "3 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "PAB", "cat": "Cardiologia", "co": 508.08,"co_ort":555.64,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Pro BNP", "p": 2500, "te": "7 (dias)", "ay": 4, "ind": "No requiere indicaci\u00f3n especial", "sin": "NT-pro BNP", "cat": "Cardiologia", "co": 723.84,"co_ort":1358.36,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Procalcitonina", "p": 1100, "te": "2 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Proca, Procalcitonina", "cat": "Ginecologia,Embarazo,Nutricion,Gastroenterologia,Dermatologia,Endocrinologia", "co": 426.88,"co_ort":781.84,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Progesterona", "p": 500, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": null, "cat": "Ginecologia,Embarazo", "co": 104.4,"co_ort":127.6,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Prolactina", "p": 600, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Prolactina Serica", "cat": "Ginecologia,Endocrinologia", "co": 104.4,"co_ort":147.32,"ch": 483.45, "mo": 520.0, "sw": 702.0, "ts": 1027.37},
{"n": "Prolactina Basal", "p": 450, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": null, "cat": "Ginecologia,Embarazo", "co": 104.4,"co_ort":135.72,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Prolactina Post", "p": 450, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": null, "cat": "Ginecologia,Embarazo", "co": 104.4,"co_ort":132.24,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Proteina C Reactiva", "p": 250, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "PCR", "cat": "Ginecologia,Gastroenterologia,Endocrinologia", "co": 144.56,"co_ort":149.64,"ch": 176.0, "mo": 356.0, "sw": 370.0, "ts": null},
{"n": "Proteina C Reactiva Ultra Sensibilidad", "p": 700, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "PCR Ultra sensible", "cat": "Ginecologia,Gastroenterologia,Endocrinologia", "co": 120.64,"co_ort":314.36,"ch": 554.96, "mo": 1197.0, "sw": 370.0, "ts": 1517.71},
{"n": "Proteinas Totales en Orina de 24 Hrs", "p": 450, "te": "1 (dias)", "ay": null, "ind": "Recolectar orina de 24 horas en un recipiente limpio, iniciar la recolecci\u00f3n por la ma\u00f1ana eliminando la primera orina de la ma\u00f1ana y terminando al dia siguiente a la misma hora.", "sin": "Prote\u00ednas Totales Urinarias", "cat": "Ginecologia,Embarazo,Nutricion,Gastroenterologia,Dermatologia,Endocrinologia", "co": 52.2,"co_ort":58.0,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Proteinas Totales sericas", "p": 150, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Prote\u00ednas totales s\u00e9ricas, Prote\u00ednas Totales en Suero", "cat": "Ginecologia,Embarazo,Dermatologia,Nutricion,Endocrinologia", "co": 52.2,"co_ort":45.24,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Prueba O'Sullivan", "p": 900, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Curva de Tolerancia a la glucosa 1 Hora", "cat": "Ginecologia,Embarazo,Dermatologia,Nutricion,Gastroenterologia,Endocrinologia", "co": 88.53,"co_ort":92.8,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Prueba PCR Saliva COVID 19", "p": 450, "te": "2 (dias)", "ay": 0, "ind": "Importante 30 minutos antes no realizar aseo bucal, no ingerir alimentos, liquidos, mascar chicles, fumar o algun tipo de spray bucal o cremas labiales", "sin": "PCR COVID en saliva", "cat": "Respiratorio/Viral", "co": 800.4,"co_ort":350.32,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Prueba Rapida Antigeno Estreptococo Beta Hemolitico Grupo A", "p": 750, "te": null, "ay": null, "ind": "No requiere indicaci\u00f3n especial", "sin": "Prueba Rapida Estreptococo Beta Hemolitico Grupo A, Antigeno Estreptococo Beta Hemolitico Grupo A, Estreptococo Beta Hemolitico Grupo A", "cat": "Respiratorio/Viral", "co": null,"co_ort":null,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Prueba Rapida Para Influenza A & B (Estacional)", "p": 800, "te": "1 (dias)", "ay": null, "ind": "No requiere indicaci\u00f3n especial", "sin": "Prueba Rapida Influenza, INFA Prueba rapida, Antigeno Influenza A y B", "cat": "Infectologia", "co": 504.6,"co_ort":533.6,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Prueba Rapida de Anticuerpos COVID19 IgG/IgM", "p": 650, "te": null, "ay": null, "ind": "No requiere indicaci\u00f3n especial", "sin": "Anticuerpos COVID 19, Prueba r\u00e1pida de anticuerpos COVID 19", "cat": "Respiratorio/Viral", "co": null,"co_ort":null,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Prueba Rapida de Antigeno COVID19", "p": 900, "te": "1 (dias)", "ay": null, "ind": "No requiere indicaci\u00f3n especial", "sin": "Prueba rapida de COVID 19, Antigeno para COVID 19, Antigeno Covid", "cat": "Respiratorio/Viral", "co": 179.22,"co_ort":519.68,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Prueba Rapida de Antigeno del Virus Sincitial Respiratorio", "p": 900, "te": "1 (dias)", "ay": null, "ind": "No requiere indicaci\u00f3n especial", "sin": "Antigeno del Virus Sincitial, Prueba Rapida Virus Sincitial", "cat": "Infectologia", "co": 358.44,"co_ort":863.04,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Prueba de Anticuerpos Espícula-1 / Nucleocápside (Post Vacuna)", "p": 850, "te": null, "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Ac. Anti Nucleosoma", "cat": "Respiratorio/Viral", "co": null,"co_ort":864.2,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Prueba de Embarazo", "p": 400, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Prueba inmunol\u00f3gica de embarazo, PIE", "cat": "Ginecologia,Embarazo", "co": 127.6,"co_ort":56.84,"ch": 235.96, "mo": 253.0, "sw": 511.0, "ts": 878.33},
{"n": "Péptido Natriurético B (BNP)", "p": 1100, "te": "2 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "BNP", "cat": "Cardiologia", "co": 715.72,"co_ort":631.04,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Quantiferon TB Gold Plus", "p": 4300, "te": "10 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Quantiferon", "cat": "Infectologia", "co": 2389.6,"co_ort":1532.36,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Quantose RI", "p": 3700, "te": "21 (dias)", "ay": 8, "ind": "Se requiere peso y talla de paciente", "sin": null, "cat": null, "co": 1765.52,"co_ort":1787.56,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Quimica Sanguinea 12 Elementos", "p": 850, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "QS12, PB12, Perfil Bioqu\u00edmico 12", "cat": "Ginecologia,Embarazo,Nutricion,Gastroenterologia,Dermatologia,Endocrinologia", "co": 157.76,"co_ort":277.24,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Quimica Sanguinea 3 elementos", "p": 350, "te": null, "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "QS3", "cat": "Ginecologia,Embarazo,Gastroenterologia", "co": null,"co_ort":89.32,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Quimica Sanguinea 5 Elementos", "p": 400, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "QS5, Quimica sanguinea 5", "cat": "Ginecologia,Embarazo,Nutricion,Gastroenterologia,Dermatologia,Endocrinologia", "co": 104.4,"co_ort":143.84,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Quimica Sanguinea 50 elementos", "p": 2400, "te": null, "ay": 12, "ind": "No requiere indicaci\u00f3n especial", "sin": null, "cat": "Ginecologia,Nutricion,Endocrinologia", "co": null,"co_ort":912.0,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Quimica Sanguinea 6 Elementos (Con Colesterol)", "p": 400, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "QS6, Quimica sanguinea 6", "cat": "Ginecologia,Embarazo,Nutricion,Gastroenterologia,Dermatologia,Endocrinologia", "co": 114.84,"co_ort":112.52,"ch": 321.75, "mo": 510.0, "sw": 384.0, "ts": 604.77},
{"n": "Quimica sanguinea 38 elementos", "p": 1700, "te": null, "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "PB28, QS38, Perfil Bioqu\u00edmico 38", "cat": "Ginecologia,Embarazo,Nutricion,Gastroenterologia,Dermatologia,Endocrinologia", "co": null,"co_ort":582.32,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Rast de Alergenos Alimenticios 36", "p": 4000, "te": "4 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Rast de alergenos 36 alimentos, Perfil de alergias 36 alimentos", "cat": "Nutricion", "co": 4974.89,"co_ort":null,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Rast de Alergenos Inhalatorios 36", "p": 3700, "te": "4 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Rast de alergenos 36 inhalatorio, Perfil de alergias inhalatorio 36", "cat": "Nutricion", "co": 3822.78,"co_ort":null,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Reacciones Febriles", "p": 350, "te": "1 (dias)", "ay": 4, "ind": "No requiere indicaci\u00f3n especial", "sin": "Rx feb", "cat": "Infectologia", "co": 89.02,"co_ort":117.16,"ch": 198.0, "mo": 297.0, "sw": 284.0, "ts": 407.08},
{"n": "Reticulocitos", "p": 200, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Recuento de reticulocitos, conteo de reticulocitos", "cat": "Ginecologia,Embarazo,Cirugia", "co": 52.2,"co_ort":48.72,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Sangre Oculta en Heces", "p": 250, "te": "1 (dias)", "ay": null, "ind": "Recolectar una muestra de materia fecal del tama\u00f1o de una nuez en un recipiente est\u00e9ril.", "sin": "Guayaco", "cat": "Gastroenterologia", "co": 95.58,"co_ort":99.76,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Sangre Oculta en Heces (FIT)", "p": 500, "te": "1 (dias)", "ay": null, "ind": "Recolectar una muestra de materia fecal del tama\u00f1o de una nuez en un recipiente est\u00e9ril. No recolectar en los siguientes casos: Tiene hemorroides, sangre en orina, esta en su periodo o lo tuvo en sus ultimos 3 dias o lo esta esperando o si tiene cortes en las manos que estan sangrando.", "sin": "FIT", "cat": "Gastroenterologia", "co": 95.58,"co_ort":null,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Sarampion IgG", "p": 1000, "te": "3 (dias)", "ay": null, "ind": null, "sin": null, "cat": null, "co": 310.88,"co_ort":360.76,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Serotonina en suero", "p": 1050, "te": "5 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Serotonina, Serotonina S\u00e9rica", "cat": "Endocrinologia", "co": 466.32,"co_ort":756.32,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Skin Care", "p": 2950, "te": null, "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": null, "cat": null, "co": null,"co_ort":null,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Sodio Serico", "p": 200, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Sodio, Sodio en Sangre, Sodio en Suero, Na Serico", "cat": "Ginecologia,Embarazo,Nutricion,Gastroenterologia,Dermatologia,Endocrinologia", "co": 37.12,"co_ort":48.72,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Sodio en Orina al Azar", "p": 150, "te": "1 (dias)", "ay": null, "ind": "Recolectar una muestra de orina en un recipiente est\u00e9ril", "sin": "Sodio Urinario, Sodio en orina, Na Urinario", "cat": "Ginecologia,Urologia", "co": 40.6,"co_ort":null,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Somatomedina C (IGF-I)", "p": 700, "te": "7 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "IGF-I, Somatomedina C", "cat": "Endocrinologia", "co": 407.16,"co_ort":401.36,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Subclases IgG", "p": 3000, "te": "3 (dias)", "ay": 4, "ind": "No requiere indicaci\u00f3n especial", "sin": null, "cat": "Infectologia", "co": 1583.4,"co_ort":1603.12,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "T3 Captacion", "p": 2000, "te": null, "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Piruvato", "cat": "Ginecologia,Embarazo,Dermatologia,Nutricion,Endocrinologia", "co": null,"co_ort":null,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "T3 Libre", "p": 250, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Triyodotironina libre, FT3, T3 libre, Free T3", "cat": "Endocrinologia", "co": 92.8,"co_ort":110.2,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "T3 Reversa", "p": 2200, "te": "10 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Triyodotironina reversa", "cat": "Endocrinologia", "co": 907.12,"co_ort":1441.88,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "T4 Libre", "p": 300, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "T4 free", "cat": "Endocrinologia", "co": 98.6,"co_ort":155.44,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "T4 Total", "p": 300, "te": "1 (dias)", "ay": 4, "ind": "No requiere indicaci\u00f3n especial", "sin": null, "cat": null, "co": 98.6,"co_ort":129.92,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "TRANSFERRINA", "p": 400, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": null, "cat": "Ginecologia,Embarazo,Nutricion,Gastroenterologia,Dermatologia,Endocrinologia", "co": 138.04,"co_ort":154.28,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "TSH (Hormona Estimulante Tiroides)", "p": 300, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "TSH", "cat": "Ginecologia", "co": 91.64,"co_ort":128.76,"ch": 423.49, "mo": 568.0, "sw": 512.0, "ts": 751.32},
{"n": "Tacrolimus (Prograf)", "p": 2000, "te": "2 (dias)", "ay": 8, "ind": "Indicar la hora de la \u00faltima toma del farmaco.", "sin": null, "cat": null, "co": 760.96,"co_ort":838.68,"ch": null, "mo": null, "sw": null, "ts": 3098.49},
{"n": "Testosterona Biodisponible", "p": 900, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Testosterona Biodisponoble", "cat": "Urologia", "co": 430.36,"co_ort":470.96,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Testosterona Libre", "p": 450, "te": "3 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": null, "cat": "Ginecologia,Dermatologia,Endocrinologia", "co": 232.0,"co_ort":301.6,"ch": 1282.0, "mo": null, "sw": 930.0, "ts": null},
{"n": "Testosterona Libre y Total Femenino", "p": 1000, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Testosterona Libre y Total", "cat": "Urologia", "co": 342.2,"co_ort":328.28,"ch": 1520.75, "mo": 1315.0, "sw": null, "ts": 2317.55},
{"n": "Testosterona Libre y Total Masculino", "p": 1000, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Testosterona Libre y Total", "cat": "Urologia", "co": 342.2,"co_ort":328.28,"ch": 1520.75, "mo": 1315.0, "sw": null, "ts": 2317.55},
{"n": "Testosterona Total", "p": 600, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": null, "cat": "Ginecologia,Dermatologia,Endocrinologia", "co": 110.2,"co_ort":161.24,"ch": 1201.0, "mo": null, "sw": 688.0, "ts": null},
{"n": "Tiempo de Coagulacion", "p": 150, "te": null, "ay": 8, "ind": "https://calendly.com/labbox/30min", "sin": "TC, tc", "cat": "Hematologia", "co": null,"co_ort":null,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Tiempo de Protombina (TP)", "p": 250, "te": "1 (dias)", "ay": 4, "ind": "No requiere indicaci\u00f3n especial", "sin": "TP, tp", "cat": "Ginecologia", "co": 95.58,"co_ort":91.64,"ch": 140.26, "mo": 325.0, "sw": 265.0, "ts": 306.85},
{"n": "Tiempo de Sangrado y Coagulación", "p": 300, "te": null, "ay": null, "ind": "No requiere indicaci\u00f3n especial", "sin": "TS y TC, tiempos de sangrado y tiempo de coagulacion", "cat": "Hematologia", "co": null,"co_ort":null,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Tiempo de Trombina (TT)", "p": 250, "te": null, "ay": 4, "ind": "No requiere indicaci\u00f3n especial", "sin": "TT, tt", "cat": "Ginecologia,Embarazo,Cirugia", "co": null,"co_ort":88.16,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Tiempo de Tromboplastina Parcial (TTP)", "p": 350, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "INR", "cat": "Cardiologia", "co": 89.32,"co_ort":97.44,"ch": 140.26, "mo": 325.0, "sw": 195.0, "ts": 659.1},
{"n": "Tiroglobulina", "p": 600, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Tiroglobulina S\u00e9rica, Tiroglobulina en Suero", "cat": "Endocrinologia", "co": 214.6,"co_ort":251.72,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Trigliceridos", "p": 150, "te": "1 (dias)", "ay": 14, "ind": "No requiere indicaci\u00f3n especial", "sin": "tgl", "cat": "Ginecologia,Embarazo,Nutricion,Gastroenterologia,Dermatologia,Endocrinologia", "co": 37.12,"co_ort":64.96,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Troponina I Ultrasensible", "p": 900, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": null, "cat": "Cardiologia", "co": 564.92,"co_ort":562.6,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Troponina T", "p": 1200, "te": "5 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": null, "cat": "Cardiologia", "co": 589.28,"co_ort":1345.6,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Urea Serica", "p": 150, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Urea en suero", "cat": "Gastroenterologia", "co": 24.82,"co_ort":35.96,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Urocultivo", "p": 450, "te": "3 (dias)", "ay": null, "ind": "Recolectar el 2do chorro de orina matutina con previo aseo en recipiente est\u00e9ril.", "sin": "Cultivo de orina", "cat": "Ginecologia,Embarazo", "co": 238.96,"co_ort":179.8,"ch": 229.9, "mo": 585.0, "sw": 339.44, "ts": 520.0},
{"n": "VDRL", "p": 200, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": null, "cat": "Ginecologia,Embarazo", "co": 56.84,"co_ort":69.6,"ch": 147.4, "mo": 255.0, "sw": 208.0, "ts": 303.38},
{"n": "VIH 1 Cuantitativa por PCR", "p": 5200, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "HIV I por PCR, HIV 1 Por PCR, HIV cuantitativo", "cat": "Infectologia", "co": 2206.8,"co_ort":2272.44,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "VIH 1 y 2 Cualitativo (Anticuerpos)", "p": 500, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Ac. HIV 1 y 2, Anticuerpos de HIV 1 y 2, HIV 1 y 2 cualitativo", "cat": "Ginecologia,Embarazo", "co": 327.07,"co_ort":192.56,"ch": 592.9, "mo": 795.0, "sw": 730.0, "ts": 1280.79},
{"n": "Velocidad de Sedimentacion Globular (VSG)", "p": 200, "te": "1 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "VSG", "cat": "Ginecologia", "co": 37.36,"co_ort":64.96,"ch": 104.49, "mo": 120.0, "sw": 170.0, "ts": 298.81},
{"n": "Vitamina A (Retinol)", "p": 1500, "te": "20 (dias)", "ay": 8, "ind": "No ingerir multivitaminicos antes de la toma de muestra", "sin": "Vit. A, Retinol, Vitamina A", "cat": "Ginecologia,Embarazo,Nutricion", "co": 1048.81,"co_ort":1953.44,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Vitamina B1", "p": 1300, "te": "18 (dias)", "ay": 8, "ind": "No ingerir multivitaminicos antes de la toma de muestra", "sin": "Vit B1, Tiamina", "cat": "Ginecologia,Embarazo,Dermatologia,Nutricion,Endocrinologia", "co": 1048.64,"co_ort":2309.56,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Vitamina B12", "p": 1000, "te": "1 (dias)", "ay": 8, "ind": "No ingerir multivitaminicos antes de la toma de muestra", "sin": "Vit B12, Vitamina B-12", "cat": "Gastroenterologia", "co": 198.36,"co_ort":387.44,"ch": 1053.25, "mo": 1295.0, "sw": 1158.0, "ts": 963.18},
{"n": "Vitamina B6", "p": 2800, "te": "18 (dias)", "ay": 8, "ind": "No ingerir multivitaminicos antes de la toma de muestra", "sin": "Vit B6, Piridoxina", "cat": "Ginecologia,Embarazo,Dermatologia,Nutricion,Endocrinologia", "co": 1484.8,"co_ort":1944.16,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Vitamina C (Ácido ascórbico)", "p": 2600, "te": "17 (dias)", "ay": 8, "ind": "No ingerir multivitaminicos antes de la toma de muestra", "sin": "Vit. C, Acido Asc\u00f3rbico", "cat": "Ginecologia,Embarazo,Nutricion,Gastroenterologia,Dermatologia,Endocrinologia", "co": 1048.64,"co_ort":1849.04,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Vitamina D 25 Hidroxicalciferol (Total-D2-D3)", "p": 1700, "te": "1 (dias)", "ay": 8, "ind": "No ingerir multivitaminicos antes de la toma de muestra", "sin": "Vit D25,  25-OH-D, 25-hidroxi vitamina D", "cat": "Ginecologia,Dermatologia,Nutricion,Endocrinologia", "co": 182.18,"co_ort":1012.68,"ch": null, "mo": 1290.0, "sw": 1215.0, "ts": 917.17},
{"n": "Vitamina E (Alfa tocoferol)", "p": 1300, "te": "11 (dias)", "ay": 8, "ind": "No ingerir multivitaminicos antes de la toma de muestra", "sin": "Vit. E, Alfa Tocoferol, Tocoferol", "cat": "Ginecologia,Embarazo,Nutricion,Gastroenterologia,Dermatologia,Endocrinologia", "co": 547.52,"co_ort":857.24,"ch": null, "mo": null, "sw": null, "ts": null},
{"n": "Zinc En Sangre", "p": 900, "te": "6 (dias)", "ay": 8, "ind": "No requiere indicaci\u00f3n especial", "sin": "Zinc", "cat": "Toxicologia", "co": 482.56,"co_ort":473.28,"ch": null, "mo": null, "sw": null, "ts": null}
];

const STUDIES = []; const seen = new Set();
for (const s of STUDIES_RAW) { if (!seen.has(s.n)) { seen.add(s.n); STUDIES.push(s); } }

function parseTe(te) { if (!te || te === "NA") return null; const m = te.match(/(\d+)/); return m ? parseInt(m[1]) : null; }
function roundTo50(v) { return Math.round(v / 50) * 50; }
function fmt(n) { return "$" + Number(n).toLocaleString("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }

const C = { purple: "#280C4C", purpleLight: "#7535CA", orange: "#FC7A1D", teal: "#00EBD5", orangeDark: "#954003" };
const font = "'Montserrat', sans-serif";

const KEY_MAP = {
  BH: "Biometria Hematica Completa", QS24: "Perfil Bioquimico 24 Elementos",
  TIR: "Perfil Tiroideo con TSH", VITD: "Determinacion de Vitamina D (25-hidroxi)",
  HOMA: "HOMA", EGO: "Examen General de Orina",
  PHF: "Perfil Hormonal Femenino Completo", HBA1C: "Hemoglobina Glicosilada A1C",
  CORT: "Cortisol en Sangre"
};
const PACKAGES = [
  { id:"N2", nombre:"Check-up Tiroideo + Metabólico", core:["BH","QS24","TIR","HOMA","VITD"], pub:2700, doc:2500, lista:3150, costoOrthin:1317.76, gratis:["Examen General de Orina"] },
  { id:"N1", nombre:"Check-up Tiroideo Completo", core:["BH","QS24","TIR","VITD"], pub:2300, doc:2150, lista:2700, costoOrthin:1103.16, gratis:["Examen General de Orina"] },
  { id:"N5", nombre:"Perfil Ginecológico", core:["PHF","TIR","VITD"], pub:2250, doc:2100, lista:2600, costoOrthin:1115.92, gratis:["Cortisol en Sangre"] },
  { id:"N3", nombre:"Perfil Metabólico Completo", core:["BH","QS24","TIR"], pub:1700, doc:1600, lista:2000, costoOrthin:685.56, gratis:["Examen General de Orina"] },
  { id:"N4", nombre:"Control de Diabetes", core:["BH","QS24","HBA1C"], pub:1300, doc:1200, lista:1550, costoOrthin:448.92, gratis:["Examen General de Orina"] },
  { id:"N6", nombre:"Check-up Básico", core:["BH","QS24","EGO"], pub:1200, doc:1100, lista:1400, costoOrthin:306.24, gratis:[] }
];

function detectPackages(selected, isSocio) {
  const names = selected.map(s => s.n);
  const consumed = new Set();
  const matched = [];
  for (const pkg of PACKAGES) {
    const coreNames = pkg.core.map(k => KEY_MAP[k]);
    if (coreNames.every(n => names.includes(n) && !consumed.has(n))) {
      coreNames.forEach(n => consumed.add(n));
      pkg.gratis.forEach(n => consumed.add(n));
      matched.push({ ...pkg, price: isSocio ? pkg.doc : pkg.pub });
    }
  }
  const individual = selected.filter(s => !consumed.has(s.n));
  const indSubtotal = individual.reduce((a, s) => a + s.p, 0);
  const indFinal = isSocio ? roundTo50(indSubtotal * 0.85) : indSubtotal;
  const pkgTotal = matched.reduce((a, p) => a + p.price, 0);
  const totalFinal = pkgTotal + indFinal;
  const notices = [];
  const hasStudy = n => names.includes(n);
  if (hasStudy("Perfil Bioquimico 24 Elementos") && !hasStudy("Examen General de Orina")) notices.push("Incluimos Examen General de Orina sin costo adicional.");
  if (hasStudy("Perfil Bioquimico 24 Elementos") && !hasStudy("Biometria Hematica Completa")) notices.push("Incluimos Biometría Hemática sin costo adicional.");
  if (hasStudy("Perfil Hormonal Femenino Completo") && hasStudy("Perfil Tiroideo con TSH") && !hasStudy("Cortisol en Sangre")) notices.push("Incluimos Cortisol en Sangre sin costo adicional.");
  let upsell = null;
  if (hasStudy("Biometria Hematica Completa") && hasStudy("Perfil Tiroideo con TSH") && hasStudy("Determinacion de Vitamina D (25-hidroxi)") && !hasStudy("Perfil Bioquimico 24 Elementos")) {
    const currentSum = selected.filter(s => ["Biometria Hematica Completa","Perfil Tiroideo con TSH","Determinacion de Vitamina D (25-hidroxi)"].includes(s.n)).reduce((a,s)=>a+s.p,0);
    upsell = `Por $${2300 - currentSum} más incluyes QS24 + EGO. Check-up Tiroideo Completo en $2,300 en lugar de $${currentSum}.`;
  }
  return { matched, individual, indSubtotal, indFinal, pkgTotal, totalFinal, notices, upsell, consumed };
}

function calcOrthinCost(selected) {
  const names = selected.map(s => s.n);
  const consumed = new Set();
  let totalCost = 0;
  if (names.includes("Perfil Bioquimico 24 Elementos")) {
    totalCost += 306.24;
    ["Perfil Bioquimico 24 Elementos","Biometria Hematica Completa","Examen General de Orina"].forEach(n => consumed.add(n));
  }
  if (names.includes("Perfil Hormonal Femenino Completo") && names.includes("Perfil Tiroideo con TSH") && !consumed.has("Perfil Tiroideo con TSH")) {
    totalCost += 698.32;
    ["Perfil Hormonal Femenino Completo","Perfil Tiroideo con TSH","Cortisol en Sangre"].forEach(n => consumed.add(n));
  }
  for (const s of selected) { if (!consumed.has(s.n)) totalCost += (s.co_ort || s.co || 0); }
  return totalCost;
}

function calcTotalPGMCost(selected, pgmOpt) {
  let total = 0;
  // Matrix-optimized studies
  if (pgmOpt.matrixEntry) {
    total += pgmOpt.matrixEntry.p;
  } else {
    // Category studies without matrix match → use individual PGM cost
    pgmOpt.catStudies.forEach(name => {
      const s = selected.find(x => x.n === name);
      if (s) total += (s.co || 0);
    });
  }
  // Individual (non-category) studies
  pgmOpt.individualStudies.forEach(s => { total += (s.co || 0); });
  return total;
}

// ── PGM OPTIMIZATION ──
// Study name → optimization category (only studies that participate in matrix combos)
const PGM_CAT_MAP = {
  "Perfil Bioquimico 24 Elementos": "PB24",
  "Perfil Hepatico": "PFH",
  "Perfil de Lipidos": "LIP",
  "Electrolitos Sericos (Sodio Potasio y Cloro)": "ELEC",
  "Indice de Saturacion de Transferrina %": "FE",
  "Proteina C Reactiva": "PCR",
  "Insulina Serica": "INS",
  "HOMA": "INS",
  "TSH (Hormona Estimulante Tiroides)": "TSH",
  "Quimica Sanguinea 6 Elementos (Con Colesterol)": "QS",
  "Quimica Sanguinea 5 Elementos": "QS",
};
// Matrix: combo key → {c: optimal PGM claves, p: cost con IVA, s: separado cost}
const PGM_MATRIX = {"PB24":{"c":["PBIQ"],"p":242.44},"PB24+PFH":{"c":["PB27","PLIPC"],"p":268.2,"s":497.64},"PB24+LIP":{"c":["PB27","PLIPR"],"p":457.92,"s":525.25},"PB24+FE":{"c":["PBIQ","HRCS"],"p":364.26},"PB24+PCR":{"c":["PBIQ","PCRE"],"p":387.0},"PB24+INS":{"c":["PBIQ","INSU"],"p":360.35},"PB24+TSH":{"c":["PBIQ","PTIRS"],"p":334.08},"QS+PFH":{"c":["PB27","PLIPC"],"p":268.2,"s":370.04},"QS+LIP":{"c":["PLIPR","QSA4"],"p":371.83,"s":397.65},"QS+ELEC":{"c":["QSA6","ENAK"],"p":190.24},"QS+FE":{"c":["QSA6","HRCS"],"p":236.66},"QS+PCR":{"c":["QSA6","PCRE"],"p":259.4},"QS+INS":{"c":["QSA6","INSU"],"p":232.75},"QS+TSH":{"c":["QSA6","PTIRS"],"p":206.48},"PFH+LIP":{"c":["PB27","PLIPR"],"p":457.92,"s":538.01},"PFH+ELEC":{"c":["PB27","PLIPC"],"p":268.2,"s":330.6},"PFH+FE":{"c":["PFH","HRCS"],"p":377.02},"PFH+PCR":{"c":["PFH","PCRE"],"p":399.76},"PFH+INS":{"c":["PFH","INSU"],"p":373.11},"PFH+TSH":{"c":["PFH","PTIRS"],"p":346.84},"LIP+ELEC":{"c":["PLIPR","ENAK"],"p":358.21},"LIP+FE":{"c":["PLIPR","HRCS"],"p":404.63},"LIP+PCR":{"c":["PLIPR","PCRE"],"p":427.37},"LIP+INS":{"c":["PLIPR","INSU"],"p":400.72},"LIP+TSH":{"c":["PLIPR","PTIRS"],"p":374.45},"ELEC+FE":{"c":["ENAK","HRCS"],"p":197.22},"ELEC+PCR":{"c":["ENAK","PCRE"],"p":219.96},"ELEC+INS":{"c":["ENAK","INSU"],"p":193.31},"ELEC+TSH":{"c":["ENAK","PTIRS"],"p":167.04},"FE+PCR":{"c":["HRCS","PCRE"],"p":266.38},"FE+INS":{"c":["HRCS","INSU"],"p":239.74},"FE+TSH":{"c":["HRCS","PTIRS"],"p":213.46},"PCR+INS":{"c":["PCRE","INSU"],"p":262.47},"PCR+TSH":{"c":["PCRE","PTIRS"],"p":236.2},"INS+TSH":{"c":["INSU","PTIRS"],"p":209.55},"PB24+PFH+LIP":{"c":["PB27","PLIPR"],"p":457.92,"s":780.45},"PB24+PFH+FE":{"c":["HRCS","PB27","PLIPC"],"p":390.02,"s":619.46},"PB24+PFH+PCR":{"c":["PCRE","PB27","PLIPC"],"p":412.76,"s":642.2},"PB24+PFH+INS":{"c":["INSU","PB27","PLIPC"],"p":386.11,"s":615.55},"PB24+PFH+TSH":{"c":["PTIRS","PB27","PLIPC"],"p":359.84,"s":589.28},"PB24+LIP+FE":{"c":["HRCS","PB27","PLIPR"],"p":579.74,"s":647.07},"PB24+LIP+PCR":{"c":["PB35"],"p":491.84,"s":669.81},"PB24+LIP+INS":{"c":["INSU","PB27","PLIPR"],"p":575.83,"s":643.16},"PB24+LIP+TSH":{"c":["PB35"],"p":491.84,"s":616.89},"PB24+FE+PCR":{"c":["PBIQ","HRCS","PCRE"],"p":508.82},"PB24+FE+INS":{"c":["PBIQ","HRCS","INSU"],"p":482.18},"PB24+FE+TSH":{"c":["PBIQ","HRCS","PTIRS"],"p":455.9},"PB24+PCR+INS":{"c":["PBIQ","PCRE","INSU"],"p":504.91},"PB24+PCR+TSH":{"c":["PBIQ","PCRE","PTIRS"],"p":478.64},"PB24+INS+TSH":{"c":["PBIQ","INSU","PTIRS"],"p":451.99},"QS+PFH+LIP":{"c":["PB27","PLIPR"],"p":457.92,"s":652.85},"QS+PFH+ELEC":{"c":["PB27","PLIPC"],"p":268.2,"s":445.44},"QS+PFH+FE":{"c":["HRCS","PB27","PLIPC"],"p":390.02,"s":491.86},"QS+PFH+PCR":{"c":["PCRE","PB27","PLIPC"],"p":412.76,"s":514.6},"QS+PFH+INS":{"c":["INSU","PB27","PLIPC"],"p":386.11,"s":487.95},"QS+PFH+TSH":{"c":["PTIRS","PB27","PLIPC"],"p":359.84,"s":461.68},"QS+LIP+ELEC":{"c":["PLIPR","QSA4","ENAK"],"p":447.23,"s":473.05},"QS+LIP+FE":{"c":["PLIPR","QSA4","HRCS"],"p":493.65,"s":519.47},"QS+LIP+PCR":{"c":["PB35"],"p":491.84,"s":542.21},"QS+LIP+INS":{"c":["PLIPR","QSA4","INSU"],"p":489.74,"s":515.56},"QS+LIP+TSH":{"c":["PLIPR","QSA4","PTIRS"],"p":463.47,"s":489.29},"QS+ELEC+FE":{"c":["QSA6","ENAK","HRCS"],"p":312.06},"QS+ELEC+PCR":{"c":["QSA6","ENAK","PCRE"],"p":334.8},"QS+ELEC+INS":{"c":["QSA6","ENAK","INSU"],"p":308.15},"QS+ELEC+TSH":{"c":["QSA6","ENAK","PTIRS"],"p":281.88},"QS+FE+PCR":{"c":["QSA6","HRCS","PCRE"],"p":381.22},"QS+FE+INS":{"c":["QSA6","HRCS","INSU"],"p":354.58},"QS+FE+TSH":{"c":["QSA6","HRCS","PTIRS"],"p":328.3},"QS+PCR+INS":{"c":["QSA6","PCRE","INSU"],"p":377.31},"QS+PCR+TSH":{"c":["QSA6","PCRE","PTIRS"],"p":351.04},"QS+INS+TSH":{"c":["QSA6","INSU","PTIRS"],"p":324.39},"PFH+LIP+ELEC":{"c":["PB27","PLIPR"],"p":457.92,"s":613.41},"PFH+LIP+FE":{"c":["HRCS","PB27","PLIPR"],"p":579.74,"s":659.83},"PFH+LIP+PCR":{"c":["PB35"],"p":491.84,"s":682.57},"PFH+LIP+INS":{"c":["INSU","PB27","PLIPR"],"p":575.83,"s":655.92},"PFH+LIP+TSH":{"c":["PB35"],"p":491.84,"s":629.65},"PFH+ELEC+FE":{"c":["HRCS","PB27","PLIPC"],"p":390.02,"s":452.42},"PFH+ELEC+PCR":{"c":["PCRE","PB27","PLIPC"],"p":412.76,"s":475.16},"PFH+ELEC+INS":{"c":["INSU","PB27","PLIPC"],"p":386.11,"s":448.51},"PFH+ELEC+TSH":{"c":["PTIRS","PB27","PLIPC"],"p":359.84,"s":422.24},"PFH+FE+PCR":{"c":["PFH","HRCS","PCRE"],"p":521.58},"PFH+FE+INS":{"c":["PFH","HRCS","INSU"],"p":494.94},"PFH+FE+TSH":{"c":["PFH","HRCS","PTIRS"],"p":468.66},"PFH+PCR+INS":{"c":["PFH","PCRE","INSU"],"p":517.67},"PFH+PCR+TSH":{"c":["PFH","PCRE","PTIRS"],"p":491.4},"PFH+INS+TSH":{"c":["PFH","INSU","PTIRS"],"p":464.75},"PB24+PFH+LIP+PCR":{"c":["PB35"],"p":491.84,"s":925.01},"PB24+PFH+LIP+TSH":{"c":["PB35"],"p":491.84,"s":872.09},"PB24+PFH+LIP+FE":{"c":["HRCS","PB27","PLIPR"],"p":579.74,"s":902.27},"PB24+PFH+LIP+INS":{"c":["INSU","PB27","PLIPR"],"p":575.83,"s":898.36},"PB24+PFH+FE+PCR":{"c":["HRCS","PCRE","PB27","PLIPC"],"p":534.58,"s":764.02},"PB24+PFH+FE+INS":{"c":["HRCS","INSU","PB27","PLIPC"],"p":507.94,"s":737.38},"PB24+PFH+FE+TSH":{"c":["HRCS","PTIRS","PB27","PLIPC"],"p":481.66,"s":711.1},"PB24+PFH+PCR+INS":{"c":["PCRE","INSU","PB27","PLIPC"],"p":530.67,"s":760.11},"PB24+PFH+PCR+TSH":{"c":["PB35"],"p":491.84,"s":733.84},"PB24+PFH+INS+TSH":{"c":["INSU","PTIRS","PB27","PLIPC"],"p":477.75,"s":707.19},"QS+PFH+LIP+PCR":{"c":["PB35"],"p":491.84,"s":797.41},"QS+PFH+LIP+TSH":{"c":["PB35"],"p":491.84,"s":744.49},"QS+PFH+LIP+FE":{"c":["HRCS","PB27","PLIPR"],"p":579.74,"s":774.67},"QS+PFH+LIP+INS":{"c":["INSU","PB27","PLIPR"],"p":575.83,"s":770.76},"QS+PFH+ELEC+FE":{"c":["HRCS","PB27","PLIPC"],"p":390.02,"s":567.26},"QS+PFH+ELEC+PCR":{"c":["PCRE","PB27","PLIPC"],"p":412.76,"s":590.0},"QS+PFH+ELEC+INS":{"c":["INSU","PB27","PLIPC"],"p":386.11,"s":563.35},"QS+PFH+ELEC+TSH":{"c":["PTIRS","PB27","PLIPC"],"p":359.84,"s":537.08},"QS+PFH+FE+PCR":{"c":["HRCS","PCRE","PB27","PLIPC"],"p":534.58,"s":636.42},"QS+PFH+FE+INS":{"c":["HRCS","INSU","PB27","PLIPC"],"p":507.94,"s":609.78},"QS+PFH+FE+TSH":{"c":["HRCS","PTIRS","PB27","PLIPC"],"p":481.66,"s":583.5},"QS+PFH+PCR+INS":{"c":["PCRE","INSU","PB27","PLIPC"],"p":530.67,"s":632.51},"QS+PFH+PCR+TSH":{"c":["PB35"],"p":491.84,"s":606.24},"QS+PFH+INS+TSH":{"c":["INSU","PTIRS","PB27","PLIPC"],"p":477.75,"s":579.59}};
// Category sort order for building the matrix key
const CAT_ORDER = ["PB24","QS","PFH","LIP","ELEC","FE","PCR","INS","TSH"];

function calcPGMOptimal(selected) {
  // 1. Identify categories from selected studies
  const cats = new Set();
  const catStudies = new Set(); // study names that mapped to a category
  selected.forEach(s => {
    const cat = PGM_CAT_MAP[s.n];
    if (cat) { cats.add(cat); catStudies.add(s.n); }
  });
  // If both QS and PB24 are selected, PB24 takes priority (it's the larger profile)
  if (cats.has("PB24") && cats.has("QS")) cats.delete("QS");

  // 2. Build sorted key and look up matrix
  const catArray = CAT_ORDER.filter(c => cats.has(c));
  const key = catArray.join("+");
  const matrixEntry = key ? PGM_MATRIX[key] : null;

  // 3. For studies NOT in a category, they use their individual PGM code
  const individualStudies = selected.filter(s => !catStudies.has(s.n));

  return {
    categories: catArray,
    key,
    matrixEntry, // {c: claves, p: cost, s: separado cost} or null
    individualStudies,
    catStudies: Array.from(catStudies),
  };
}

// ── MONDAY.COM ──
const DIARIO_BOARDS = {
  2026: { id: 18391336187, pgmCol: "board_relation_mm8br91r" },
  2027: { id: 18428784235, pgmCol: "board_relation_mm8bcatw" },
};
const MONDAY_BOARD_ESTUDIOS = 6714927670;
const ALL_DIARIO_BOARDS = [
  { year: 2022, id: 2467548914 }, { year: 2023, id: 1587343035 },
  { year: 2024, id: 5691055183 }, { year: 2025, id: 8104979141 },
  { year: 2026, id: 18391336187 }, { year: 2027, id: 18428784235 }
];
const SEARCH_COLS = ["date","estado_1","cost","fecha","texto","status","dup__of_reason","estado_17","ubicaci_n","correo"];

async function mondayApi(token, query) {
  const res = await fetch("https://api.monday.com/v2", {
    method: "POST",
    headers: { "Content-Type": "application/json", "Authorization": token, "API-Version": "2024-10" },
    body: JSON.stringify({ query })
  });
  const data = await res.json();
  if (data.errors) throw new Error(data.errors[0].message);
  if (data.error_message) throw new Error(data.error_message);
  return data.data;
}

function toMondayPhones(input) {
  const d = String(input).replace(/\D/g, "");
  const ten = d.length >= 10 ? d.slice(-10) : d;
  return { with1: "521" + ten, without1: "52" + ten, ten };
}

function normName(s) {
  return String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/\s+/g," ").trim();
}

async function searchPatient(token, phoneInput) {
  const ph = toMondayPhones(phoneInput);
  const allRecords = [];
  const promises = ALL_DIARIO_BOARDS.map(async (b) => {
    try {
      const colIds = '["' + SEARCH_COLS.join('","') + '"]';
      const q = `query { boards(ids: [${b.id}]) { items_page(limit: 100, query_params: { rules: [{ column_id: "dup__of_telefono62", compare_value: ["${ph.ten}"], operator: contains_text }] }) { items { name column_values(ids: ${colIds}) { id text value } } } } }`;
      const data = await mondayApi(token, q);
      const items = data.boards[0].items_page.items;
      items.forEach(it => {
        const cv = {};
        it.column_values.forEach(c => { cv[c.id] = { text: c.text, value: c.value }; });
        const dateStr = String(cv.date?.text || "").slice(0, 10);
        allRecords.push({
          nombre: it.name, year: b.year, fecha_cita: dateStr,
          estatus: cv.estado_1?.text || "",
          monto: parseFloat(String(cv.cost?.text || "0").replace(/[^0-9.]/g,"")) || 0,
          f_nacimiento: cv.fecha?.text || cv.fecha?.value?.replace(/["{} ]/g,"").match(/date:(\d{4}-\d{2}-\d{2})/)?.[1] || null,
          notas: cv.texto?.text || null,
          zona: cv.status?.text || null,
          media: cv.dup__of_reason?.text || null,
          razon: cv.estado_17?.text || null,
          ubicacion_raw: cv.ubicaci_n?.value || null,
          ubicacion_text: cv.ubicaci_n?.text || null,
          correo: cv.correo?.text || null,
        });
      });
    } catch (e) { console.log("Error board " + b.year, e); }
  });
  await Promise.all(promises);

  if (!allRecords.length) return null;

  // Group by normalized name
  const groups = {};
  allRecords.forEach(r => {
    const k = normName(r.nombre);
    if (!groups[k]) groups[k] = { nombre: r.nombre, records: [] };
    groups[k].records.push(r);
  });

  // Find patient with most Done visits
  let bestKey = null, bestDone = -1;
  Object.keys(groups).forEach(k => {
    const doneCount = groups[k].records.filter(r => r.estatus === "Done").length;
    if (doneCount > bestDone) { bestDone = doneCount; bestKey = k; }
  });

  const hasDone = bestDone > 0;
  const patientName = groups[bestKey].nombre;
  const allSorted = allRecords.filter(r => r.fecha_cita).sort((a, b) => a.fecha_cita < b.fecha_cita ? 1 : -1);
  const patientSorted = groups[bestKey].records.filter(r => r.fecha_cita).sort((a, b) => a.fecha_cita < b.fecha_cita ? 1 : -1);

  // Scan ALL records (most recent first) for each field — not just the latest
  const findVal = (records, field) => {
    for (const r of records) {
      const v = r[field];
      if (v && v !== "null" && v !== "{}" && String(v).trim()) return v;
    }
    return null;
  };

  return {
    nombre: patientName,
    visitas: bestDone,
    hasDone,
    f_nacimiento: findVal(patientSorted, 'f_nacimiento'),
    notas: findVal(patientSorted, 'notas'),
    zona: findVal(allSorted, 'zona'),
    media: findVal(allSorted, 'media'),
    razon: findVal(allSorted, 'razon'),
    ubicacion_raw: findVal(allSorted, 'ubicacion_raw'),
    ubicacion_text: findVal(allSorted, 'ubicacion_text'),
    correo: findVal(allSorted, 'correo'),
    totalRecords: allRecords.length
  };
}

export default function App() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState([]);
  const [isSocio, setIsSocio] = useState(false);
  const [showQuote, setShowQuote] = useState(false);
  const [showInd, setShowInd] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [isMobile, setIsMobile] = useState(typeof window !== "undefined" && window.innerWidth < 768);
  const [showMonday, setShowMonday] = useState(false);
  const [mToken, setMToken] = useState(() => { try { return localStorage.getItem("lbx_mt") || ""; } catch { return ""; } });
  const [mGroups, setMGroups] = useState([]);
  const [mGroupId, setMGroupId] = useState("");
  const [mName, setMName] = useState("");
  const [mPhone, setMPhone] = useState("");
  const [mLoading, setMLoading] = useState(false);
  const [mResult, setMResult] = useState(null);
  const [mPatient, setMPatient] = useState(null);
  const [mSearching, setMSearching] = useState(false);
  const [mBoardYear, setMBoardYear] = useState(new Date().getMonth() === 11 ? new Date().getFullYear() + 1 : new Date().getFullYear()); // Dec→next year

  useState(() => {
    if (typeof window === "undefined") return;
    const handler = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  });

  const filtered = useMemo(() => {
    const q = search.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    if (!q) return STUDIES;
    return STUDIES.filter(s => {
      const n = (s.n || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      const sy = (s.sin || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      return n.includes(q) || sy.includes(q);
    });
  }, [search]);

  const add = (s) => { if (!selected.find(x => x.n === s.n)) setSelected([...selected, s]); };
  const rem = (n) => setSelected(selected.filter(s => s.n !== n));

  const pkgResult = useMemo(() => detectPackages(selected, isSocio), [selected, isSocio]);
  const orthinCost = useMemo(() => calcOrthinCost(selected), [selected]);
  const pgmOpt = useMemo(() => calcPGMOptimal(selected), [selected]);
  const pgmTotalCost = useMemo(() => calcTotalPGMCost(selected, pgmOpt), [selected, pgmOpt]);
  const pgmSepCost = useMemo(() => selected.reduce((s, x) => s + (x.co || 0), 0), [selected]);
  const { matched: pkgs, individual: indStudies, indSubtotal, indFinal, pkgTotal, totalFinal, notices, upsell, consumed } = pkgResult;
  const rawSubtotal = selected.reduce((s, x) => s + x.p, 0);
  const compTotal = selected.reduce((s, x) => {
    const pp = [x.ch, x.mo, x.sw, x.ts].filter(p => p && p > 0);
    return pp.length === 0 ? s : s + pp.reduce((a, b) => a + b, 0) / pp.length;
  }, 0);
  const hasComp = selected.some(s => [s.ch, s.mo, s.sw, s.ts].some(p => p && p > 0));
  const margin = totalFinal > 0 ? ((totalFinal - orthinCost) / totalFinal * 100) : 0;
  const profit = totalFinal - orthinCost;
  const specInd = useMemo(() => selected.filter(s => s.ind && !s.ind.includes("No requiere") && s.ind.trim()), [selected]);
  const maxAy = useMemo(() => { const a = selected.map(s => s.ay).filter(a => a > 0); return a.length ? Math.max(...a) : 0; }, [selected]);

  const activeBoard = DIARIO_BOARDS[mBoardYear] || DIARIO_BOARDS[2027];
  const activeBoardId = activeBoard.id;
  const activePgmCol = activeBoard.pgmCol;

  const loadGroups = async (boardId) => {
    const d = await mondayApi(mToken, `query { boards(ids: [${boardId}]) { groups { id title } } }`);
    setMGroups(d.boards[0].groups);
    if (d.boards[0].groups.length) setMGroupId(d.boards[0].groups[0].id);
  };

  const openMonday = async () => {
    setShowMonday(true); setMResult(null); setMPatient(null);
    if (mToken) {
      try { await loadGroups(activeBoardId); } catch { setMResult({ error: "Token inválido" }); }
    }
  };

  const saveToken = async () => {
    try { localStorage.setItem("lbx_mt", mToken); } catch {}
    try { await loadGroups(activeBoardId); setMResult(null); } catch { setMResult({ error: "Token inválido" }); }
  };

  const changeYear = async (yr) => {
    setMBoardYear(yr); setMGroupId(""); setMGroups([]);
    if (mToken) { try { await loadGroups(DIARIO_BOARDS[yr].id); } catch {} }
  };

  const doSearch = async () => {
    if (!mPhone || mPhone.replace(/\D/g,"").length < 10) return;
    setMSearching(true); setMPatient(null);
    try {
      const result = await searchPatient(mToken, mPhone);
      if (result) {
        setMPatient(result);
        setMName(result.nombre);
      } else {
        setMPatient({ notFound: true });
      }
    } catch (e) { console.log("Search error", e); }
    setMSearching(false);
  };

  const sendToMonday = async () => {
    if (!mName.trim() || !mGroupId) return;
    setMLoading(true);
    try {
      // Fetch all items from Estudios board WITH PGM codes
      const sd = await mondayApi(mToken, `query { boards(ids: [${MONDAY_BOARD_ESTUDIOS}]) { items_page(limit: 500) { cursor items { id name column_values(ids: ["text_mm8brxjs"]) { id text } } } } }`);
      let allItems = sd.boards[0].items_page.items;
      let cursor = sd.boards[0].items_page.cursor;
      while (cursor) {
        const nd = await mondayApi(mToken, `query { next_items_page(limit: 500, cursor: "${cursor}") { cursor items { id name column_values(ids: ["text_mm8brxjs"]) { id text } } } }`);
        allItems = [...allItems, ...nd.next_items_page.items];
        cursor = nd.next_items_page.cursor;
      }
      // Build name→ID and pgmCode→ID maps
      const nameMap = {};
      const pgmCodeMap = {};
      allItems.forEach(i => {
        const id = parseInt(i.id);
        nameMap[i.name.toLowerCase().trim()] = id;
        const pgmCode = (i.column_values?.find(c => c.id === "text_mm8brxjs")?.text || "").trim();
        if (pgmCode) {
          // Single-code items get priority; multi-code items fill gaps
          const codes = pgmCode.split(",").map(c => c.trim()).filter(Boolean);
          if (codes.length === 1) {
            pgmCodeMap[codes[0]] = id; // Single code → always map
          } else {
            codes.forEach(c => { if (!pgmCodeMap[c]) pgmCodeMap[c] = id; }); // Multi-code → only if no standalone exists
          }
        }
      });
      const studyNames = selected.map(s => s.n);
      const studyIds = selected.map(s => nameMap[s.n.toLowerCase().trim()]).filter(Boolean);

      // Build PGM item IDs from optimization
      const pgmItemIds = [];
      if (pgmOpt.matrixEntry) {
        // Add optimized PGM claves
        pgmOpt.matrixEntry.c.forEach(code => {
          const id = pgmCodeMap[code];
          if (id && !pgmItemIds.includes(id)) pgmItemIds.push(id);
        });
      } else {
        // No matrix optimization — add each study's direct PGM code
        pgmOpt.catStudies.forEach(name => {
          const id = nameMap[name.toLowerCase().trim()];
          if (id && !pgmItemIds.includes(id)) pgmItemIds.push(id);
        });
      }
      // Add individual (non-category) studies to PGM column too
      pgmOpt.individualStudies.forEach(s => {
        const id = nameMap[s.n.toLowerCase().trim()];
        if (id && !pgmItemIds.includes(id)) pgmItemIds.push(id);
      });
      console.log("[Cotizador] PGM claves:", pgmOpt.matrixEntry?.c, "PGM item IDs:", pgmItemIds);

      // Normalize phone to 521 + 10 digits
      const rawDigits = mPhone.replace(/\D/g,"");
      let normalizedPhone = rawDigits;
      if (rawDigits.length === 10) normalizedPhone = "521" + rawDigits;
      else if (rawDigits.length === 12 && rawDigits.startsWith("52")) normalizedPhone = "521" + rawDigits.slice(2);
      else if (rawDigits.length === 13 && rawDigits.startsWith("521")) normalizedPhone = rawDigits;

      // Build column values
      const boardId = activeBoardId;
      const colObj = {
        dropdown0__1: { labels: studyNames },
        conectar_tableros__1: { item_ids: studyIds },
        [activePgmCol]: { item_ids: pgmItemIds },
        cost: totalFinal.toString(),
        date: { date: new Date().toISOString().split("T")[0] },
        dup__of_telefono62: { phone: normalizedPhone, countryShortName: "MX" },
        estado_15: { label: (mPatient && mPatient.hasDone) ? "Recurrent" : "New" }
      };

      // Add patient data if found
      if (mPatient && !mPatient.notFound) {
        if (mPatient.f_nacimiento) colObj.fecha = { date: mPatient.f_nacimiento.slice(0,10) };
        if (mPatient.notas) colObj.texto = mPatient.notas;
        if (mPatient.zona) colObj.status = { label: mPatient.zona };
        if (mPatient.media) colObj.dup__of_reason = { label: mPatient.media };
        if (mPatient.razon) colObj.estado_17 = { label: mPatient.razon };
        if (mPatient.correo) colObj.correo = { email: mPatient.correo, text: mPatient.correo };
        let locSet = false;
        if (mPatient.ubicacion_raw) {
          try { const loc = JSON.parse(mPatient.ubicacion_raw); if (loc.lat) { colObj.ubicaci_n = loc; locSet = true; } } catch {}
        }
        if (!locSet && mPatient.ubicacion_text) {
          colObj.ubicaci_n = { address: mPatient.ubicacion_text };
        }
      }
      console.log("[Cotizador] column_values:", JSON.stringify(colObj));

      const cv = JSON.stringify(colObj).replace(/"/g, '\\"');
      const result = await mondayApi(mToken, `mutation { create_item(board_id: ${boardId}, group_id: "${mGroupId}", item_name: "${mName.replace(/"/g, '\\"')}", column_values: "${cv}", create_labels_if_missing: true) { id } }`);
      const itemId = result.create_item.id;
      setMResult({ success: true, url: `https://deltalabbox.monday.com/boards/${boardId}/pulses/${itemId}` });
    } catch (e) {
      setMResult({ error: e.message || "Error al crear elemento" });
    }
    setMLoading(false);
  };

  const TotalsSection = ({ fs = 1 }) => (
    <>
      {pkgs.length > 0 && pkgs.map(p => (
        <div key={p.id} style={{ background: "#f0faf3", borderRadius: 6, padding: "6px 8px", marginBottom: 4, border: "1px solid #d5f0dd" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11*fs }}>
            <span style={{ fontWeight: 700, color: "#1b7a3a" }}>📦 {p.nombre}</span>
            <span style={{ fontWeight: 700, color: "#1b7a3a" }}>{fmt(p.price)}</span>
          </div>
          <div style={{ fontSize: 9*fs, color: "#666", marginTop: 2 }}>{p.core.map(k => KEY_MAP[k]).join(" + ")}</div>
        </div>
      ))}
      {indStudies.length > 0 && isSocio && pkgs.length > 0 && (
        <div style={{ fontSize: 10*fs, color: "#888", marginBottom: 2 }}>Estudios individuales: {fmt(indSubtotal)} → {fmt(indFinal)}</div>
      )}
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 16*fs, fontWeight: 800, color: C.purple, marginTop: 4 }}>
        <span>Total:</span><span>{fmt(totalFinal)}</span>
      </div>
      {hasComp && compTotal > totalFinal && (
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 10*fs, color: "#666", marginTop: 4, background: "#f8f8f8", borderRadius: 6, padding: "4px 8px" }}>
          <span>Competencia: <span style={{ textDecoration: "line-through" }}>{fmt(compTotal)}</span></span>
          <span style={{ fontWeight: 700, color: "#1b7a3a" }}>Ahorro: {fmt(compTotal - totalFinal)}</span>
        </div>
      )}
    </>
  );

  return (
    <div style={{ fontFamily: font, background: "#f7f5fa", minHeight: "100vh" }}>
      <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      <div style={{ background: `linear-gradient(135deg, ${C.purple} 0%, ${C.purpleLight} 100%)`, padding: isMobile ? "10px 16px" : "14px 24px", display: "flex", alignItems: "center", gap: 8, position: "sticky", top: 0, zIndex: 50 }}>
        <span style={{ fontSize: isMobile ? 20 : 24, fontWeight: 800, color: "#fff", letterSpacing: -0.5 }}>lab</span>
        <span style={{ fontSize: isMobile ? 20 : 24, fontWeight: 800, color: C.orange, letterSpacing: -0.5, marginLeft: -6 }}>box</span>
        {!isMobile && <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 12, fontWeight: 500, marginLeft: 4 }}>Cotizador Interno</span>}
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 8 }}>
          <label style={{ color: "#fff", fontSize: isMobile ? 10 : 12, display: "flex", alignItems: "center", gap: 6, cursor: "pointer", fontWeight: 500 }}>
            <div onClick={() => setIsSocio(!isSocio)} style={{ width: 36, height: 20, borderRadius: 10, background: isSocio ? C.orange : "rgba(255,255,255,0.2)", position: "relative", transition: "all 0.2s", cursor: "pointer" }}>
              <div style={{ width: 14, height: 14, borderRadius: 7, background: "#fff", position: "absolute", top: 3, left: isSocio ? 19 : 3, transition: "left 0.2s", boxShadow: "0 1px 3px rgba(0,0,0,0.2)" }} />
            </div>
            {isMobile ? "Socio -15%" : "Médico Socio (-15%)"}
          </label>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", maxWidth: 1400, margin: "0 auto", minHeight: isMobile ? "auto" : "calc(100vh - 50px)" }}>
        <div style={{ flex: 1, padding: isMobile ? "10px 12px" : "14px 18px", overflowY: isMobile ? "visible" : "auto", maxHeight: isMobile ? "none" : "calc(100vh - 50px)", paddingBottom: isMobile && selected.length ? 80 : 14 }}>
          <input type="text" placeholder="Buscar estudios por nombre o sinónimo..." value={search} onChange={e => setSearch(e.target.value)} style={{ width: "100%", padding: isMobile ? "10px 12px" : "10px 14px", border: "2px solid #e0dce6", borderRadius: 8, fontSize: 14, background: "#fff", outline: "none", boxSizing: "border-box", fontFamily: font }} onFocus={e => e.target.style.borderColor = C.purpleLight} onBlur={e => e.target.style.borderColor = "#e0dce6"} />
          <div style={{ fontSize: 10, color: "#aaa", marginTop: 6, marginBottom: 4 }}>{filtered.length} estudios</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            {filtered.map(s => {
              const sel = selected.some(x => x.n === s.n);
              const days = parseTe(s.te);
              return (
                <div key={s.n} onClick={() => !sel && add(s)} style={{ padding: isMobile ? "10px 12px" : "8px 10px", background: sel ? "#f3eef9" : "#fff", borderRadius: 8, border: sel ? `2px solid ${C.purpleLight}` : "1px solid #eee", cursor: sel ? "default" : "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", opacity: sel ? 0.4 : 1, transition: "all 0.12s" }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: isMobile ? 13 : 12, fontWeight: 600, color: C.purple }}>{s.n}</div>
                    <div style={{ fontSize: isMobile ? 10 : 9, color: "#aaa", marginTop: 2 }}>
                      {s.ay > 0 && <span style={{ background: "#fff3e0", color: C.orangeDark, padding: "1px 5px", borderRadius: 4, marginRight: 4, fontSize: 9, fontWeight: 700 }}>Ayuno {s.ay}h</span>}
                      {days !== null && <span>{days} día{days !== 1 ? "s" : ""}</span>}
                    </div>
                  </div>
                  <div style={{ fontSize: isMobile ? 14 : 13, fontWeight: 700, color: C.purple, whiteSpace: "nowrap", marginLeft: 8 }}>{fmt(s.p)}</div>
                </div>
              );
            })}
          </div>
        </div>

        {isMobile ? (
          <>
            {selected.length > 0 && !showCart && (
              <div onClick={() => setShowCart(true)} style={{ position: "fixed", bottom: 16, left: 16, right: 16, background: `linear-gradient(135deg, ${C.purple}, ${C.purpleLight})`, borderRadius: 14, padding: "12px 18px", display: "flex", justifyContent: "space-between", alignItems: "center", zIndex: 40, boxShadow: "0 6px 24px rgba(40,12,76,0.35)", cursor: "pointer" }}>
                <div>
                  <div style={{ color: "#fff", fontSize: 13, fontWeight: 700 }}>{selected.length} estudio{selected.length > 1 ? "s" : ""}</div>
                  {pkgs.length > 0 && <div style={{ color: C.teal, fontSize: 10, marginTop: 1 }}>📦 {pkgs.map(p => p.nombre).join(" + ")}</div>}
                </div>
                <div style={{ color: "#fff", fontSize: 18, fontWeight: 800 }}>{fmt(totalFinal)}</div>
              </div>
            )}
            {showCart && (
              <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", zIndex: 100, display: "flex", alignItems: "flex-end" }} onClick={() => setShowCart(false)}>
                <div onClick={e => e.stopPropagation()} style={{ background: "#fff", borderRadius: "20px 20px 0 0", width: "100%", maxHeight: "85vh", overflowY: "auto", boxShadow: "0 -4px 20px rgba(0,0,0,0.15)" }}>
                  <div style={{ padding: "16px 18px 8px", borderBottom: "1px solid #eee", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ fontSize: 14, fontWeight: 700, color: C.purple }}>Estudios ({selected.length})</div>
                    <button onClick={() => setShowCart(false)} style={{ background: "none", border: "none", fontSize: 20, color: "#aaa", cursor: "pointer" }}>✕</button>
                  </div>
                  <div style={{ padding: "8px 18px" }}>
                    {selected.map(s => (
                      <div key={s.n} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: "1px solid #f5f3f8" }}>
                        <div style={{ flex: 1 }}><div style={{ fontSize: 12, color: consumed.has(s.n) ? "#1b7a3a" : "#444" }}>{s.n} {consumed.has(s.n) && <span style={{ fontSize: 9, fontWeight: 600 }}>📦</span>}</div></div>
                        <div style={{ fontSize: 12, fontWeight: 700, color: C.purple, whiteSpace: "nowrap" }}>{fmt(s.p)}</div>
                        <button onClick={() => rem(s.n)} style={{ marginLeft: 8, background: "#fee", border: "none", borderRadius: "50%", width: 24, height: 24, color: "#c62828", cursor: "pointer", fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center" }}>×</button>
                      </div>
                    ))}
                  </div>
                  <div style={{ padding: "12px 18px", borderTop: `2px solid ${C.purple}` }}>
                    {notices.map((n, i) => <div key={i} style={{ fontSize: 10, color: "#1b7a3a", fontWeight: 600, marginBottom: 3 }}>✓ {n}</div>)}
                    <TotalsSection fs={1.1} />
                    {maxAy > 0 && <div style={{ marginTop: 4, fontSize: 11, color: C.orangeDark, fontWeight: 600 }}>⏰ Ayuno: {maxAy} horas</div>}
                    <button onClick={() => { setShowCart(false); setShowQuote(true); }} style={{ width: "100%", padding: "12px", background: `linear-gradient(135deg, ${C.orangeDark}, ${C.orange})`, color: "#fff", border: "none", borderRadius: 10, fontSize: 14, fontWeight: 700, cursor: "pointer", marginTop: 10, fontFamily: font }}>Ver Cotización para Paciente</button>
                  </div>
                  <div style={{ padding: "8px 18px 14px", background: "#faf8fc", borderTop: "1px dashed #e0dce6" }}>
                    <div style={{ fontSize: 9, fontWeight: 700, color: "#bbb", textTransform: "uppercase", letterSpacing: 1, marginBottom: 4 }}>Análisis Interno</div>
                    {upsell && <div style={{ fontSize: 10, color: C.orange, fontWeight: 600, marginBottom: 4, background: "#fff8f0", padding: "4px 6px", borderRadius: 4 }}>💡 {upsell}</div>}
                    <div style={{ display: "flex", gap: 6 }}>
                      {[{ l: "Costo Orthin", v: fmt(orthinCost), c: "#c62828" }, { l: "Ganancia", v: fmt(profit), c: profit >= 0 ? "#1b7a3a" : "#c62828" }, { l: "Margen", v: margin.toFixed(1) + "%", c: margin >= 40 ? "#1b7a3a" : margin >= 25 ? "#e65100" : "#c62828" }].map(({ l, v, c }) => (
                        <div key={l} style={{ flex: 1, background: "#fff", borderRadius: 5, padding: "5px 6px", textAlign: "center", border: "1px solid #eee" }}>
                          <div style={{ fontSize: 8, color: "#999" }}>{l}</div>
                          <div style={{ fontSize: 12, fontWeight: 700, color: c }}>{v}</div>
                        </div>
                      ))}
                    </div>
                    <button onClick={() => { setShowCart(false); openMonday(); }} style={{ width: "100%", padding: "8px", background: "#fff", color: C.purple, border: `1px solid ${C.purpleLight}`, borderRadius: 6, fontSize: 11, fontWeight: 600, cursor: "pointer", marginTop: 6, fontFamily: font }}>📋 Enviar a Monday.com</button>
                  </div>
                </div>
              </div>
            )}
          </>
        ) : (
          <div style={{ width: 380, background: "#fff", borderLeft: "1px solid #e8e4ee", display: "flex", flexDirection: "column", maxHeight: "calc(100vh - 50px)", overflowY: "auto" }}>
            <div style={{ padding: "12px 16px", borderBottom: "1px solid #eee", background: "#faf8fc" }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: C.purple }}>Estudios Seleccionados ({selected.length})</div>
            </div>
            {!selected.length ? <div style={{ padding: 32, textAlign: "center", color: "#ccc", fontSize: 12 }}>Selecciona estudios de la lista</div> : (
              <>
                <div style={{ padding: "4px 16px", flex: 1 }}>
                  {selected.map(s => (
                    <div key={s.n} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 0", borderBottom: "1px solid #f5f3f8" }}>
                      <div style={{ flex: 1 }}><div style={{ fontSize: 11, color: consumed.has(s.n) ? "#1b7a3a" : "#444", paddingRight: 4 }}>{s.n} {consumed.has(s.n) && <span style={{ fontSize: 8, fontWeight: 600 }}>📦</span>}</div></div>
                      <div style={{ fontSize: 11, fontWeight: 700, color: C.purple, whiteSpace: "nowrap" }}>{fmt(s.p)}</div>
                      <button onClick={() => rem(s.n)} style={{ marginLeft: 4, background: "none", border: "none", color: "#ccc", cursor: "pointer", fontSize: 14, lineHeight: 1 }}>×</button>
                    </div>
                  ))}
                </div>
                {notices.length > 0 && (
                  <div style={{ padding: "6px 16px", background: "#f0faf3" }}>
                    {notices.map((n, i) => <div key={i} style={{ fontSize: 10, color: "#1b7a3a", fontWeight: 600, marginBottom: 2 }}>✓ {n}</div>)}
                  </div>
                )}
                <div style={{ padding: "12px 16px", borderTop: `2px solid ${C.purple}` }}>
                  <TotalsSection />
                  {maxAy > 0 && <div style={{ marginTop: 4, fontSize: 10, color: C.orangeDark, fontWeight: 600 }}>⏰ Ayuno: {maxAy} horas</div>}
                  <button onClick={() => setShowQuote(true)} style={{ width: "100%", padding: "10px", background: `linear-gradient(135deg, ${C.orangeDark}, ${C.orange})`, color: "#fff", border: "none", borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: "pointer", marginTop: 12, fontFamily: font }}>Ver Cotización para Paciente</button>
                </div>
                <div style={{ padding: "8px 16px", background: "#faf8fc", borderTop: "1px dashed #e0dce6" }}>
                  <div style={{ fontSize: 9, fontWeight: 700, color: "#bbb", textTransform: "uppercase", letterSpacing: 1, marginBottom: 4 }}>Análisis Interno</div>
                  {upsell && <div style={{ fontSize: 10, color: C.orange, fontWeight: 600, marginBottom: 6, background: "#fff8f0", padding: "6px 8px", borderRadius: 4, border: "1px solid #ffe0c0" }}>💡 Upsell: {upsell}</div>}
                  {/* Summary cards: PGM vs Orthin vs Margen */}
                  <div style={{ display: "flex", gap: 4, marginBottom: 6 }}>
                    {[
                      { l: "Costo PGM", v: fmt(pgmTotalCost), c: "#1565c0", sub: pgmTotalCost < pgmSepCost ? `Opt -$${(pgmSepCost-pgmTotalCost).toFixed(0)}` : null },
                      { l: "Costo Orthin", v: fmt(orthinCost), c: "#c62828" },
                      { l: "Ganancia", v: fmt(totalFinal - pgmTotalCost), c: (totalFinal - pgmTotalCost) >= 0 ? "#1b7a3a" : "#c62828" },
                      { l: "Margen PGM", v: (totalFinal > 0 ? ((totalFinal - pgmTotalCost) / totalFinal * 100) : 0).toFixed(1) + "%", c: (totalFinal > 0 ? ((totalFinal - pgmTotalCost) / totalFinal * 100) : 0) >= 40 ? "#1b7a3a" : ((totalFinal > 0 ? ((totalFinal - pgmTotalCost) / totalFinal * 100) : 0) >= 25 ? "#e65100" : "#c62828") }
                    ].map(({ l, v, c, sub }) => (
                      <div key={l} style={{ flex: 1, background: "#fff", borderRadius: 5, padding: "4px 4px", textAlign: "center", border: "1px solid #eee" }}>
                        <div style={{ fontSize: 7, color: "#999" }}>{l}</div>
                        <div style={{ fontSize: 11, fontWeight: 700, color: c }}>{v}</div>
                        {sub && <div style={{ fontSize: 7, color: "#1b7a3a", fontWeight: 600 }}>{sub}</div>}
                      </div>
                    ))}
                  </div>
                  {/* PGM Optimization detail */}
                  {pgmOpt.matrixEntry && (
                    <div style={{ background: "#e3f2fd", borderRadius: 6, padding: "5px 8px", marginBottom: 4, border: "1px solid #90caf9" }}>
                      <div style={{ fontSize: 9, fontWeight: 700, color: "#1565c0" }}>🔬 Claves PGM optimizadas: {pgmOpt.matrixEntry.c.join(" + ")} = ${pgmOpt.matrixEntry.p.toFixed(2)}</div>
                      {pgmOpt.matrixEntry.s && pgmOpt.matrixEntry.s > pgmOpt.matrixEntry.p && (
                        <div style={{ fontSize: 8, color: "#1b7a3a" }}>Ahorro vs separado: ${(pgmOpt.matrixEntry.s - pgmOpt.matrixEntry.p).toFixed(2)} ({pgmOpt.catStudies.join(" + ")})</div>
                      )}
                    </div>
                  )}
                  {/* Study-by-study comparison table */}
                  <div style={{ marginTop: 4, fontSize: 8 }}>
                    <div style={{ display: "flex", padding: "2px 0", borderBottom: "1px solid #ddd", fontWeight: 700, color: "#888" }}>
                      <span style={{ flex: 1 }}>Estudio</span>
                      <span style={{ width: 55, textAlign: "right" }}>PGM</span>
                      <span style={{ width: 55, textAlign: "right" }}>Orthin</span>
                      <span style={{ width: 35, textAlign: "right" }}>Mejor</span>
                    </div>
                    {selected.map(s => {
                      const pgm = s.co || 0;
                      const ort = s.co_ort || 0;
                      const best = pgm > 0 && ort > 0 ? (pgm <= ort ? "PGM" : "ORT") : (pgm > 0 ? "PGM" : (ort > 0 ? "ORT" : "-"));
                      const isCat = pgmOpt.catStudies.includes(s.n);
                      return (
                        <div key={s.n} style={{ display: "flex", padding: "2px 0", borderBottom: "1px solid #f0f0f0", color: isCat ? "#1565c0" : "#999" }}>
                          <span style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{isCat ? "🔬 " : ""}{s.n}</span>
                          <span style={{ width: 55, textAlign: "right", fontWeight: 600, color: best === "PGM" ? "#1565c0" : "#999" }}>{pgm > 0 ? `$${pgm.toFixed(0)}` : "-"}</span>
                          <span style={{ width: 55, textAlign: "right", fontWeight: 600, color: best === "ORT" ? "#c62828" : "#999" }}>{ort > 0 ? `$${ort.toFixed(0)}` : "-"}</span>
                          <span style={{ width: 35, textAlign: "right", fontWeight: 700, fontSize: 7, color: best === "PGM" ? "#1565c0" : (best === "ORT" ? "#e65100" : "#ccc") }}>{best}</span>
                        </div>
                      );
                    })}
                    <div style={{ display: "flex", padding: "3px 0", fontWeight: 700, color: "#444", borderTop: "1px solid #bbb", marginTop: 2 }}>
                      <span style={{ flex: 1 }}>TOTAL</span>
                      <span style={{ width: 55, textAlign: "right", color: "#1565c0" }}>${pgmTotalCost.toFixed(0)}</span>
                      <span style={{ width: 55, textAlign: "right", color: "#c62828" }}>${orthinCost.toFixed(0)}</span>
                      <span style={{ width: 35, textAlign: "right", fontSize: 7, color: pgmTotalCost <= orthinCost ? "#1565c0" : "#e65100" }}>{pgmTotalCost <= orthinCost ? "PGM" : "ORT"}</span>
                    </div>
                  </div>
                  <button onClick={openMonday} style={{ width: "100%", padding: "8px", background: "#fff", color: C.purple, border: `1px solid ${C.purpleLight}`, borderRadius: 6, fontSize: 11, fontWeight: 600, cursor: "pointer", marginTop: 8, fontFamily: font }}>📋 Enviar a Monday.com</button>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      {/* QUOTE MODAL */}
      {showQuote && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: isMobile ? "flex-end" : "center", justifyContent: "center", zIndex: 1000 }} onClick={() => { setShowQuote(false); setShowInd(false); }}>
          <div onClick={e => e.stopPropagation()} style={{ background: "#fff", borderRadius: isMobile ? "20px 20px 0 0" : 16, width: isMobile ? "100%" : 440, maxHeight: isMobile ? "95vh" : "92vh", overflowY: "auto", boxShadow: "0 24px 60px rgba(40,12,76,0.3)" }}>
            <div style={{ background: `linear-gradient(135deg, ${C.purple} 0%, ${C.purpleLight} 100%)`, padding: "18px 24px 14px", borderRadius: isMobile ? "20px 20px 0 0" : "16px 16px 0 0" }}>
              <div><span style={{ fontSize: 26, fontWeight: 800, color: "#fff" }}>lab</span><span style={{ fontSize: 26, fontWeight: 800, color: C.orange }}>box</span></div>
              <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 10, fontWeight: 500, marginTop: 1 }}>Estudios de Laboratorio · 100% a Domicilio</div>
            </div>
            <div style={{ padding: "12px 24px 8px" }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: C.purple, marginBottom: 8 }}>Resumen de Estudios</div>
              {selected.map(s => {
                const days = parseTe(s.te);
                return (
                  <div key={s.n} style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "4px 0", borderBottom: "1px solid #f3f1f6" }}>
                    <div style={{ flex: 1 }}>
                      <span style={{ fontSize: 11, color: "#444" }}>{s.n}</span>
                      {days !== null && <div style={{ fontSize: 9, color: "#999", marginTop: 1 }}>📦 {days <= 1 ? "Mismo día" : `${days} días hábiles`}</div>}
                    </div>
                    <span style={{ fontSize: 11, fontWeight: 700, color: C.purple, whiteSpace: "nowrap", marginLeft: 8 }}>{fmt(s.p)}</span>
                  </div>
                );
              })}
              <div style={{ background: "#f7f5fa", borderRadius: 8, padding: "8px 12px", marginTop: 10, display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontSize: 11, color: "#666", fontWeight: 500 }}>Subtotal:</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: C.purple }}>{fmt(rawSubtotal)}</span>
              </div>
              {isSocio && (
                <div style={{ display: "flex", justifyContent: "space-between", padding: "3px 12px", color: "#0B8A2E", fontSize: 10, fontWeight: 700 }}>
                  <span>Descuento médico socio:</span><span>-{fmt(rawSubtotal - totalFinal)}</span>
                </div>
              )}
              {hasComp && compTotal > totalFinal && (
                <div style={{ background: "#FFF9C4", borderRadius: 10, padding: "10px 14px", marginTop: 8, border: "1px solid #F9E547" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 11, color: "#333", fontWeight: 500 }}>En otros laboratorios pagarías:</span>
                    <span style={{ fontSize: 13, color: "#666", fontWeight: 600 }}>{fmt(compTotal)}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 4 }}>
                    <span style={{ fontSize: 13, fontWeight: 800, color: "#0B8A2E" }}>Tu ahorro con Labbox:</span>
                    <span style={{ fontSize: 17, fontWeight: 800, color: "#0B8A2E" }}>{fmt(compTotal - totalFinal)}</span>
                  </div>
                </div>
              )}
              <div style={{ background: C.purple, borderRadius: 10, padding: "12px 14px", marginTop: 8 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ color: "rgba(255,255,255,0.8)", fontSize: 14, fontWeight: 800, textTransform: "uppercase", letterSpacing: 1 }}>Total a Pagar:</span>
                  <span style={{ color: "#fff", fontSize: 22, fontWeight: 800 }}>{fmt(totalFinal)}</span>
                </div>
                {totalFinal >= 3000 && (
                  <div style={{ textAlign: "center", marginTop: 8 }}>
                    <span style={{ background: "rgba(238,231,250,0.25)", borderRadius: 14, padding: "4px 16px", fontSize: 11, fontWeight: 600, color: "#e0d4f5" }}>💳 MSI disponibles</span>
                  </div>
                )}
              </div>
              <div style={{ display: "flex", gap: 6, marginTop: 10, flexWrap: "wrap" }}>
                {maxAy > 0 && <div style={{ background: "#fff3e0", borderRadius: 6, padding: "4px 10px", fontSize: 10, fontWeight: 600, color: C.orangeDark }}>⏰ Ayuno: {maxAy} hrs</div>}
                <div style={{ background: "#e8f5e9", borderRadius: 6, padding: "4px 10px", fontSize: 10, fontWeight: 600, color: "#2e7d32" }}>🏠 Domicilio incluido</div>
              </div>
              {specInd.length > 0 && (
                <div style={{ marginTop: 10, borderTop: "1px solid #f0eef4" }}>
                  <div onClick={() => setShowInd(!showInd)} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0 4px", cursor: "pointer" }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: C.purple }}>📋 Indicaciones y preparación ({specInd.length})</span>
                    <span style={{ fontSize: 16, color: C.purpleLight, transition: "transform 0.2s", transform: showInd ? "rotate(180deg)" : "rotate(0)" }}>▾</span>
                  </div>
                  {showInd && (
                    <div style={{ background: "#faf8fc", borderRadius: 8, padding: "10px 12px", marginBottom: 4 }}>
                      {specInd.map(s => (
                        <div key={s.n} style={{ fontSize: 11, color: "#555", marginBottom: 6, lineHeight: 1.4 }}>
                          <strong style={{ color: C.purple }}>{s.n}:</strong> {s.ind}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
              <div style={{ marginTop: 6, textAlign: "center", fontSize: 9, color: "#ccc", padding: "4px 0" }}>www.labbox.com.mx</div>
            </div>
            <button onClick={() => { setShowQuote(false); setShowInd(false); }} style={{ position: "sticky", bottom: 0, width: "100%", padding: "10px", background: "#f5f3f8", color: "#999", border: "none", borderRadius: isMobile ? 0 : "0 0 16px 16px", fontSize: 11, fontWeight: 600, cursor: "pointer", fontFamily: font }}>Cerrar</button>
          </div>
        </div>
      )}

      {/* MONDAY MODAL */}
      {showMonday && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: isMobile ? "flex-end" : "center", justifyContent: "center", zIndex: 1100 }} onClick={() => setShowMonday(false)}>
          <div onClick={e => e.stopPropagation()} style={{ background: "#fff", borderRadius: isMobile ? "20px 20px 0 0" : 16, width: isMobile ? "100%" : 420, maxHeight: isMobile ? "85vh" : "80vh", overflowY: "auto", boxShadow: "0 24px 60px rgba(40,12,76,0.3)", padding: 24 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: C.purple }}>📋 Enviar a Monday.com</div>
              <button onClick={() => setShowMonday(false)} style={{ background: "none", border: "none", fontSize: 20, color: "#aaa", cursor: "pointer" }}>✕</button>
            </div>

            {(!mToken || mGroups.length === 0) && !mResult?.success && (
              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 11, color: "#666", marginBottom: 6 }}>API Token de Monday.com</div>
                <div style={{ fontSize: 9, color: "#999", marginBottom: 6 }}>monday.com → Avatar → Developers → My access tokens</div>
                <input type="password" value={mToken} onChange={e => setMToken(e.target.value)} placeholder="Pega tu token aquí..." style={{ width: "100%", padding: "10px", border: "1px solid #ddd", borderRadius: 6, fontSize: 12, fontFamily: font, boxSizing: "border-box" }} />
                <button onClick={saveToken} disabled={!mToken} style={{ width: "100%", padding: "10px", background: mToken ? C.purple : "#ddd", color: "#fff", border: "none", borderRadius: 6, fontSize: 12, fontWeight: 600, cursor: mToken ? "pointer" : "default", marginTop: 8, fontFamily: font }}>Conectar</button>
              </div>
            )}

            {mGroups.length > 0 && !mResult?.success && (
              <div>
                <div style={{ marginBottom: 12 }}>
                  <div style={{ fontSize: 11, color: "#666", marginBottom: 4 }}>WhatsApp del paciente</div>
                  <div style={{ display: "flex", gap: 6 }}>
                    <input type="tel" value={mPhone} onChange={e => setMPhone(e.target.value)} placeholder="81 1234 5678" style={{ flex: 1, padding: "10px", border: "1px solid #ddd", borderRadius: 6, fontSize: 13, fontFamily: font, boxSizing: "border-box" }} />
                    <button onClick={doSearch} disabled={mSearching || !mPhone} style={{ padding: "10px 14px", background: mSearching ? "#ccc" : C.purpleLight, color: "#fff", border: "none", borderRadius: 6, fontSize: 11, fontWeight: 600, cursor: "pointer", fontFamily: font, whiteSpace: "nowrap" }}>{mSearching ? "..." : "🔍 Buscar"}</button>
                  </div>
                </div>

                {mPatient && !mPatient.notFound && (
                  <div style={{ background: "#f0faf3", borderRadius: 8, padding: "8px 10px", marginBottom: 12, border: "1px solid #d5f0dd" }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: "#1b7a3a" }}>✓ Paciente encontrado — {mPatient.visitas} visita{mPatient.visitas !== 1 ? "s" : ""} Done ({mPatient.totalRecords} registro{mPatient.totalRecords !== 1 ? "s" : ""} total)</div>
                    <div style={{ fontSize: 9, color: "#666", marginTop: 3 }}>
                      {mPatient.zona && <span style={{ marginRight: 8 }}>📍 {mPatient.zona}</span>}
                      {mPatient.media && <span style={{ marginRight: 8 }}>📢 {mPatient.media}</span>}
                      {mPatient.razon && <span>🏥 {mPatient.razon}</span>}
                    </div>
                    {mPatient.f_nacimiento && <div style={{ fontSize: 9, color: "#666", marginTop: 2 }}>🎂 {mPatient.f_nacimiento}</div>}
                    {mPatient.correo && <div style={{ fontSize: 9, color: "#666", marginTop: 2 }}>✉️ {mPatient.correo}</div>}
                    {(mPatient.ubicacion_text || mPatient.ubicacion_raw) && <div style={{ fontSize: 9, color: "#666", marginTop: 2 }}>📍 {(mPatient.ubicacion_text || "ubicación guardada").slice(0, 60)}...</div>}
                    {mPatient.notas && <div style={{ fontSize: 9, color: "#888", marginTop: 2 }}>📝 {mPatient.notas.slice(0, 80)}{mPatient.notas.length > 80 ? "..." : ""}</div>}
                    <div style={{ fontSize: 9, color: C.purpleLight, marginTop: 2, fontWeight: 600 }}>{mPatient.hasDone ? "🔁 Recurrente" : "🆕 Nuevo"}</div>
                    {/* Debug: show what will be sent */}
                    <div style={{ fontSize: 8, color: "#bbb", marginTop: 4, borderTop: "1px dashed #d5f0dd", paddingTop: 3 }}>
                      Datos: {[mPatient.f_nacimiento && "nacimiento", mPatient.zona && "zona", mPatient.correo && "correo", mPatient.media && "media", mPatient.razon && "razón", (mPatient.ubicacion_raw || mPatient.ubicacion_text) && "ubicación"].filter(Boolean).join(", ") || "ninguno"}
                    </div>
                  </div>
                )}

                {mPatient && mPatient.notFound && (
                  <div style={{ background: "#fff8e1", borderRadius: 8, padding: "8px 10px", marginBottom: 12, border: "1px solid #ffe082", fontSize: 11, color: "#f57f17" }}>🆕 Paciente nuevo — no se encontró historial</div>
                )}

                <div style={{ marginBottom: 12 }}>
                  <div style={{ fontSize: 11, color: "#666", marginBottom: 4 }}>Nombre del paciente</div>
                  <input type="text" value={mName} onChange={e => setMName(e.target.value)} placeholder="Nombre del paciente..." style={{ width: "100%", padding: "10px", border: "1px solid #ddd", borderRadius: 6, fontSize: 13, fontFamily: font, boxSizing: "border-box" }} />
                </div>
                <div style={{ marginBottom: 12 }}>
                  <div style={{ fontSize: 11, color: "#666", marginBottom: 4 }}>Año / Grupo (mes)</div>
                  <div style={{ display: "flex", gap: 6 }}>
                    <select value={mBoardYear} onChange={e => changeYear(parseInt(e.target.value))} style={{ width: 90, padding: "10px", border: "1px solid #ddd", borderRadius: 6, fontSize: 13, fontFamily: font, boxSizing: "border-box", background: "#fff" }}>
                      {Object.keys(DIARIO_BOARDS).map(y => <option key={y} value={y}>{y}</option>)}
                    </select>
                    <select value={mGroupId} onChange={e => setMGroupId(e.target.value)} style={{ flex: 1, padding: "10px", border: "1px solid #ddd", borderRadius: 6, fontSize: 13, fontFamily: font, boxSizing: "border-box", background: "#fff" }}>
                      {mGroups.map(g => <option key={g.id} value={g.id}>{g.title}</option>)}
                    </select>
                  </div>
                </div>
                <div style={{ fontSize: 10, color: "#888", marginBottom: 12, background: "#faf8fc", padding: "8px", borderRadius: 6 }}>
                  <div><strong>{selected.length} estudios</strong> · Total: {fmt(totalFinal)}</div>
                  <div style={{ marginTop: 4, color: "#bbb", fontSize: 9 }}>{selected.map(s => s.n).join(", ")}</div>
                </div>
                <button onClick={sendToMonday} disabled={mLoading || !mName.trim()} style={{ width: "100%", padding: "12px", background: mLoading || !mName.trim() ? "#ccc" : "#0B8A2E", color: "#fff", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: mLoading ? "wait" : "pointer", fontFamily: font }}>
                  {mLoading ? "Creando..." : "Crear en Monday.com"}
                </button>
              </div>
            )}

            {mResult?.success && (
              <div style={{ textAlign: "center", padding: "16px 0" }}>
                <div style={{ fontSize: 40, marginBottom: 8 }}>✅</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#0B8A2E", marginBottom: 8 }}>Elemento creado</div>
                <a href={mResult.url} target="_blank" rel="noopener noreferrer" style={{ fontSize: 12, color: C.purpleLight, fontWeight: 600 }}>Abrir en Monday.com →</a>
                <button onClick={() => setShowMonday(false)} style={{ width: "100%", padding: "10px", background: C.purple, color: "#fff", border: "none", borderRadius: 6, fontSize: 12, fontWeight: 600, cursor: "pointer", marginTop: 12, fontFamily: font }}>Cerrar</button>
              </div>
            )}

            {mResult?.error && (
              <div style={{ background: "#fef0f0", padding: "10px", borderRadius: 6, marginTop: 8, fontSize: 11, color: "#c62828" }}>⚠️ {mResult.error}</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
