if (typeof baseDatosTemas === 'undefined') {
    var baseDatosTemas = {};
}

baseDatosTemas["tema6"] = {
    id: "tema6",
    titulo: "Tema 6: Gravitación y presión",
    deshabilitado: false,
    secciones: {
        "gravitacion_orbitas": {
            nombre: "Ley de gravitación universal y movimiento orbital",
            problemas: [
                {
                    titulo: "Distancia Tierra-Sol (Act. 5)",
                    enunciado: `La fuerza de la gravedad que existe entre la Tierra y el Sol es de 3,6·10²² N. ¿Cuál es la distancia que nos separa del Sol?<br> <em>Datos: m<sub>Tierra</sub> = 6·10²⁴ kg; m<sub>Sol</sub> = 2·10³⁰ kg; G = 6,67·10⁻¹¹ N·m²·kg⁻².</em> <br> <strong>Solución: 1,49·10¹¹ m (150 millones de km).</strong>`,
                    solucion: `<div class='paso'> <p>Despejamos la distancia de la ley de gravitación universal:</p> <p>F = G · (m₁ · m₂) / r² ⇒ r² = G · (m₁ · m₂) / F</p> <p>r = √ [ (6,67·10⁻¹¹ · 6·10²⁴ · 2·10³⁰) / 3,6·10²² ]</p> <p>r = √ (2,22·10²²) ≈ <strong>1,49·10¹¹ m</strong> (150 millones de km).</p> </div>`
                },
                {
                    titulo: "Aceleración centrípeta y velocidad orbital de la Luna (Act. 7)",
                    enunciado: `¿Cuál es el valor de la aceleración centrípeta que la fuerza de la gravedad de la Tierra produce en la Luna? Calcula la velocidad orbital de la Luna.<br> <em>Datos: M<sub>Tierra</sub> = 5,97·10²⁴ kg; r<sub>órbita</sub> = 384 000 km; G = 6,67·10⁻¹¹ N·m²·kg⁻².</em> <br><img src='img/ejemplo7_aceleracion_centripeta_Tierra-Luna.png' alt='La Luna en órbita alrededor de la Tierra' style='width: 35%; height: auto'><br> <strong>Solución: a<sub>c</sub> = 0,0027 m/s²; v = 1018 m/s.</strong>`,
                    solucion: `<div class='paso'> <p>La aceleración centrípeta coincide con la aceleración de la gravedad a esa distancia:</p> <p>a<sub>c</sub> = G · M<sub>T</sub> / r² = (6,67·10⁻¹¹ · 5,97·10²⁴) / (3,84·10⁸)² = <strong>0,0027 m/s²</strong>.</p> <p>La velocidad orbital se calcula como:</p> <p>v = √(a<sub>c</sub> · r) = √(0,0027 · 3,84·10⁸) = <strong>1018 m/s</strong>.</p> </div>`
                },
                {
                    titulo: "Cálculo de la masa de la Tierra (Act. 9)",
                    enunciado: `La distancia promedio entre la Luna y la Tierra es de 384 000 km. La Luna tarda 27,32 días en dar una vuelta completa alrededor de la Tierra. Con estos datos, ¿es posible calcular la masa de la Tierra? <br> <strong>Solución: Sí, M = 6,01·10²⁴ kg.</strong>`,
                    solucion: `<div class='paso'> <p>Calculamos la velocidad orbital a partir del periodo (T = 27,32 días = 2 360 448 s):</p> <p>v = 2·π·r / T = (2 · π · 3,84·10⁸) / 2 360 448 = 1022,15 m/s.</p> <p>Igualando fuerza gravitatoria y centrípeta, despejamos la masa de la Tierra:</p> <p>M = v² · r / G = (1022,15)² · 3,84·10⁸ / 6,67·10⁻¹¹ = <strong>6,01·10²⁴ kg</strong>.</p> </div>`
                },
                {
                    titulo: "Satélite artificial y basura espacial (Act. 15)",
                    enunciado: `Un satélite artificial orbita a 450 km de altura sobre la Tierra cuando se detecta un posible impacto con un trozo de basura espacial. Para evitarlo, se decide encender los motores y aumentar la velocidad del satélite en 10 m/s. ¿Cuál es la nueva altura a la que ahora orbita el satélite?<br> <em>Datos: M<sub>Tierra</sub> = 6·10²⁴ kg; R<sub>Tierra</sub> = 6370 km.</em> <br> <strong>Solución: 430 km.</strong>`,
                    solucion: `<div class='paso'> <p>r<sub>inicial</sub> = 6370 + 450 = 6820 km = 6,82·10⁶ m.</p> <p>v<sub>inicial</sub> = √(G·M/r) = √(6,67·10⁻¹¹ · 6·10²⁴ / 6,82·10⁶) = 7667 m/s.</p> <p>v<sub>final</sub> = 7667 + 10 = 7677 m/s.</p> <p>Calculamos el nuevo radio de órbita circular asociado a esa velocidad:</p> <p>r<sub>final</sub> = G·M / v<sub>final</sub>² = (6,67·10⁻¹¹ · 6·10²⁴) / 7677² ≈ 6,80·10⁶ m = 6800 km.</p> <p>h<sub>final</sub> = 6800 - 6370 = <strong>430 km</strong>.</p> </div>`
                },
                {
                    titulo: "Estudio de Venus (Act. 27 - Consolidación)",
                    enunciado: `La aceleración de la gravedad en Venus es de 8,87 m/s² y su radio es de 6 050 km. G = 6,67·10⁻¹¹ N·m²·kg⁻².<br> a) ¿Cuánto tiempo tardaría en llegar al suelo un objeto lanzado desde 10 m de altura con velocidad inicial hacia arriba de 2 m/s?<br> b) ¿Cuál es la masa de Venus?<br> c) ¿Cuál sería la velocidad orbital y el periodo de un satélite a 600 km sobre la superficie? <br> <strong>Solución: a) 1,74 s; b) 4,87·10²⁴ kg; c) v = 6989 m/s y T = 5978 s.</strong>`,
                    solucion: `<div class='paso'> <p>a) y = v₀·t - 0,5·g·t² ⇒ -10 = 2·t - 4,435·t² ⇒ t = <strong>1,74 s</strong>.</p> <p>b) g = G·M/R² ⇒ M = g·R²/G = 8,87·(6,05·10⁶)² / 6,67·10⁻¹¹ = <strong>4,87·10²⁴ kg</strong>.</p> <p>c) r = 6050 + 600 = 6650 km. v = √(G·M/r) = <strong>6989 m/s</strong>. T = 2·π·r/v = <strong>5978 s</strong>.</p> </div>`
                },
                {
                    titulo: "Europa, satélite de Júpiter (Act. 31 - Consolidación)",
                    enunciado: `Europa orbita Júpiter con una velocidad de 13,74 km/s. ¿Qué distancia existe entre la superficie de Júpiter y la de Europa?<br> <em>Datos: R<sub>Júpiter</sub> = 69 900 km; R<sub>Europa</sub> = 1561 km; M<sub>Júpiter</sub> = 1,9·10²⁷ kg.</em> <br> <strong>Solución: 601 539 km (≈ 6·10⁵ km).</strong>`,
                    solucion: `<div class='paso'> <p>Calculamos el radio de la órbita: r = G·M / v² = (6,67·10⁻¹¹ · 1,9·10²⁷) / (13740)² = 6,73·10⁸ m = 673 000 km.</p> <p>La distancia entre superficies es:</p> <p>d = r - R<sub>Júpiter</sub> - R<sub>Europa</sub> = 673 000 - 69 900 - 1561 = <strong>601 539 km ≈ 6·10⁵ km</strong>.</p> </div>`
                },
                {
                    titulo: "Misión Apolo 11 (Act. 38 - Avanzada)",
                    enunciado: `a) La Tierra tiene una masa y un radio 82 y 3,7 veces mayores que los de la Luna. Si g<sub>Tierra</sub> = 9,8 m/s², ¿cuál es su valor en la Luna?<br> b) Collins estuvo 22 horas en órbita a 110 km de altura. ¿Cuántas vueltas dio? (m<sub>Luna</sub> = 7,35·10²² kg; R<sub>Luna</sub> = 1737 km).<br> c) ¿Cuál fue la velocidad inicial de un salto de Armstrong si alcanzó 2,8 m de altura? <br> <strong>Solución: a) 1,63 m/s²; b) 11,1 vueltas; c) 3,02 m/s.</strong>`,
                    solucion: `<div class='paso'> <p>a) g<sub>L</sub> = (3,7² / 82) · g<sub>T</sub> = (13,69 / 82) · 9,8 = <strong>1,63 m/s²</strong>.</p> <p>b) r = 1737 + 110 = 1847 km. v = √(G·M<sub>L</sub>/r) = 1633 m/s. T = 2·π·r/v = 7115 s. Vueltas = (22·3600) / 7115 = <strong>11,1 vueltas</strong>.</p> <p>c) h = v₀² / (2·g<sub>L</sub>) ⇒ v₀ = √(2 · 1,63 · 2,8) = <strong>3,02 m/s</strong>.</p> </div>`
                }
            ]
        },
        "presion_fluidos": {
            nombre: "Presión, hidrostática y principios de Arquímedes y Pascal",
            problemas: [
                {
                    titulo: "Tronco de pirámide de acero (Act. 11)",
                    enunciado: `Un tronco de pirámide de acero (d = 7,85 g/cm³) tiene un volumen de 122 cm³. Se desea apoyarlo sobre un material que se deforma si se ejerce una presión superior a 4 000 Pa. ¿Sobre cuál de sus bases (cuadradas de 4 cm y 6 cm de lado) debe apoyarse para evitar la deformación? <br><img src='img/ejemplo11_tronco_de_piramide.png' alt='Tronco de pirámide con bases de 4 cm y 6 cm' style='width: 20%; height: auto'><br> <strong>Solución: Sobre la base inferior (la de 6 cm de lado), ya que ejerce 2611 Pa.</strong>`,
                    solucion: `<div class='paso'> <p>Masa: m = d·V = 7,85 · 122 = 957,7 g = 0,96 kg. Peso: P = 0,96 · 9,8 = 9,4 N.</p> <p>Base inferior (6 cm): S = 36 cm² = 3,6·10⁻³ m². P = 9,4 / 3,6·10⁻³ = 2611 Pa.</p> <p>Base superior (4 cm): S = 16 cm² = 1,6·10⁻³ m². P = 9,4 / 1,6·10⁻³ = 5875 Pa.</p> <p>Debe apoyarse sobre la <strong>base inferior</strong> (la de 6 cm) para no superar los 4000 Pa.</p> </div>`
                },
                {
                    titulo: "Presión en un embalse (Ejemplo resuelto 12)",
                    enunciado: `Calcula la presión existente en un embalse a una profundidad de 3 m y de 20 m. Usa estos valores para diseñar la pared de la presa del embalse.<br> <em>Dato: d<sub>agua</sub> = 1000 kg/m³.</em> <br> <strong>Solución: P<sub>3m</sub> = 29 400 Pa; P<sub>20m</sub> = 196 000 Pa. La pared debe ser más gruesa en la base.</strong>`,
                    solucion: `<div class='paso'> <p>Aplicando el principio fundamental de la hidrostática (P = d·g·h):</p> <p>P<sub>3m</sub> = 1000 · 9,8 · 3 = <strong>29 400 Pa</strong>.</p> <p>P<sub>20m</sub> = 1000 · 9,8 · 20 = <strong>196 000 Pa</strong>.</p> <p>La pared del embalse debe ser más gruesa en la base, ya que la presión aumenta con la profundidad.</p> <p><img src='img/ejemplo12_presa_presion_y_espesor.png' alt='Presa más gruesa en la base' style='width: 35%; height: auto'></p> </div>`
                },
                {
                    titulo: "Presión sobre un buzo (Act. 25)",
                    enunciado: `¿Cuál será la presión que soporta un buzo a 5 m de profundidad en el mar? ¿Y a 332 m de profundidad (récord de buceo)? Repite los cálculos suponiendo que se sumerge en un lago de agua dulce.<br> <em>Datos: d<sub>agua mar</sub> = 1,02 g/cm³; d<sub>agua dulce</sub> = 1 g/cm³.</em> <br> <strong>Solución: En el mar: 49 980 Pa (5 m) y 3 318 672 Pa (332 m). En el lago: 49 000 Pa (5 m) y 3 253 600 Pa (332 m).</strong>`,
                    solucion: `<div class='paso'> <p><strong>En el mar (d = 1020 kg/m³):</strong></p> <p>P<sub>5m</sub> = 1020 · 9,8 · 5 = <strong>49 980 Pa</strong>.</p> <p>P<sub>332m</sub> = 1020 · 9,8 · 332 = <strong>3 318 672 Pa</strong>.</p> <p><strong>En el lago (d = 1000 kg/m³):</strong></p> <p>P<sub>5m</sub> = 1000 · 9,8 · 5 = <strong>49 000 Pa</strong>.</p> <p>P<sub>332m</sub> = 1000 · 9,8 · 332 = <strong>3 253 600 Pa</strong>.</p> </div>`
                },
                {
                    titulo: "Flotabilidad de un bidón de gasolina (Ejemplo resuelto 13)",
                    enunciado: `Se llena de gasolina un bidón de 5 L y 600 g de masa. ¿Flotará en el mar? ¿Qué porcentaje del volumen quedará sumergido?<br> <em>Datos: d<sub>gasolina</sub> = 0,7 g/cm³; d<sub>agua mar</sub> = 1,03 g/cm³.</em> <br> <strong>Solución: Sí, flotará; quedará sumergido el 79,6 % (≈ 80 %).</strong>`,
                    solucion: `<div class='paso'> <p>Masa total = 600 g + (0,7 g/cm³ · 5000 cm³) = 4100 g.</p> <p>d<sub>bidón</sub> = 4100 g / 5000 cm³ = 0,82 g/cm³. Como 0,82 < 1,03, <strong>el bidón flotará</strong>.</p> <p>El porcentaje sumergido es la relación de densidades:</p> <p>% sumergido = (0,82 / 1,03) · 100 = <strong>79,6 % (aprox. 80 %)</strong>.</p> </div>`
                },
                {
                    titulo: "Peso aparente en el agua (Ejemplo resuelto 15)",
                    enunciado: `Calcula el peso aparente de un cuerpo de 8 kg y 500 mL de volumen al sumergirlo en agua. <br><img src='img/ejemplo15_peso_aparente_dinamometro.png' alt='Cuerpo sumergido colgado de un dinamómetro' style='width: 10%; height: auto'><br> <strong>Solución: 73,5 N.</strong>`,
                    solucion: `<div class='paso'> <p>El peso aparente es la diferencia entre el peso real y el empuje:</p> <p>P<sub>aparente</sub> = P - E = m·g - d<sub>agua</sub>·V·g</p> <p>P<sub>aparente</sub> = 8 · 9,8 - 1 · 0,5 · 9,8 = 78,4 - 4,9 = <strong>73,5 N</strong>.</p> </div>`
                },
                {
                    titulo: "Volumen sumergido de un barco (Act. 21)",
                    enunciado: `¿Qué volumen de un barco de 6 000 t que flota en el mar se encuentra sumergido?<br> <em>Dato: d<sub>agua mar</sub> = 1,03 kg/L.</em> <br> <strong>Solución: 5825 m³.</strong>`,
                    solucion: `<div class='paso'> <p>En equilibrio, el peso del barco es igual al empuje (peso del agua desalojada):</p> <p>m<sub>barco</sub> = d<sub>agua</sub> · V<sub>sumergido</sub></p> <p>V<sub>sum</sub> = 6 000 000 kg / 1,03 kg/L = 5 825 242 L = <strong>5825 m³</strong>.</p> </div>`
                },
                {
                    titulo: "Elevador hidráulico (Ejemplo resuelto 16)",
                    enunciado: `Un elevador hidráulico posee un pistón pequeño de radio 2 cm y uno mayor de radio 20 cm. ¿Qué fuerza debe aplicarse con el líquido para elevar un vehículo de 2 000 kg? <br><img src='img/ejemplo16_elevador_hidraulico_de_coches.png' alt='Elevador hidráulico de coches' style='width: 15%; height: auto'><br> <strong>Solución: 196 N.</strong>`,
                    solucion: `<div class='paso'> <p>Aplicando el principio de Pascal (F₁/A₁ = F₂/A₂):</p> <p>F₂ (peso del coche) = 2000 · 9,8 = 19 600 N.</p> <p>A₁ = π · 2² = 4π cm²; A₂ = π · 20² = 400π cm².</p> <p>F₁ = F₂ · (A₁ / A₂) = 19 600 · (4π / 400π) = <strong>196 N</strong>.</p> </div>`
                },
                {
                    titulo: "Frenos hidráulicos de un coche (Act. 24)",
                    enunciado: `La máxima fuerza que puede ejercerse sobre un pedal de freno es de 100 N. Para detener un coche debe aplicarse una fuerza de 800 N sobre cada rueda. Si el conducto ligado al pedal tiene un radio de 3 cm, ¿qué superficie deben tener los pistones de los frenos de cada rueda? <br> <strong>Solución: 226,2 cm².</strong>`,
                    solucion: `<div class='paso'> <p>Por el principio de Pascal: F₁/A₁ = F₂/A₂ ⇒ A₂ = F₂ · A₁ / F₁</p> <p>A₂ = 800 · (π · 3²) / 100 = 8 · 9π = 72π cm² ≈ <strong>226,2 cm²</strong>.</p> </div>`
                },
                {
                    titulo: "Flotabilidad en el Mar Muerto (Act. 35 - Consolidación)",
                    enunciado: `Si la densidad del agua del Mar Muerto es de 1240 kg/m³ y la de una persona es de 933 kg/m³, ¿qué porcentaje del volumen de una persona es visible por encima del nivel del agua? <br> <strong>Solución: 24,8 % (≈ 25 %).</strong>`,
                    solucion: `<div class='paso'> <p>La fracción sumergida es igual a la relación de densidades:</p> <p>V<sub>sum</sub> / V<sub>total</sub> = d<sub>persona</sub> / d<sub>agua</sub> = 933 / 1240 = 0,752 (75,2 %).</p> <p>El porcentaje visible por encima del agua es:</p> <p>100 % - 75,2 % = <strong>24,8 % (aprox. 25 %)</strong>.</p> </div>`
                },
                {
                    titulo: "Rescate de un buque hundido (Act. 42 - Avanzada)",
                    enunciado: `Se desea rescatar un buque hundido e inundado en el fondo del mar inyectando aire en su interior desde la superficie. ¿Qué volumen de aire debe inyectarse si el buque puede considerarse un gran depósito de 3000 m³ de volumen y su casco tiene un peso de 820 t? Considera despreciable el peso del aire.<br> <em>Dato: d<sub>agua marina</sub> = 1,05 kg/L.</em> <br> <strong>Solución: 781 m³.</strong>`,
                    solucion: `<div class='paso'> <p>Para que el buque empiece a ascender, el empuje debe igualar su peso:</p> <p>E = P ⇒ d<sub>agua</sub> · V<sub>desalojado</sub> · g = m<sub>casco</sub> · g</p> <p>V<sub>aire</sub> = m<sub>casco</sub> / d<sub>agua</sub> = 820 000 kg / 1050 kg/m³ = <strong>781 m³</strong>.</p> </div>`
                }
            ]
        }
    }
}
