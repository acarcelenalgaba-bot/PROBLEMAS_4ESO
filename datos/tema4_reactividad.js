if (typeof baseDatosTemas === 'undefined') {
    var baseDatosTemas = {};
}

baseDatosTemas["tema3"] = {
    id: "tema3",
    titulo: "Tema 3: Reactividad química",
    deshabilitado: false,
    secciones: {
        "reaccion_leyes": {
            nombre: "La reacción química y leyes ponderales",
            problemas: [
                {
                    titulo: "Ajuste de reacciones químicas (Actividad 1)",
                    enunciado: `Ajusta las siguientes reacciones:<br>
                    <table class="tabla-ejercicios">
                        <thead>
                            <tr>
                                <th></th><th>Reacción</th>
                                <th></th><th>Reacción</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>a)</td><td>Mn + O₂ → Mn₂O₃</td>
                                <td>b)</td><td>KClO₃ → KCl + O₂</td>
                            </tr>
                            <tr>
                                <td>c)</td><td>SO₂ + O₂ → SO₃</td>
                                <td>d)</td><td>CH₃-CH₃ + O₂ → CO₂ + H₂O</td>
                            </tr>
                            <tr>
                                <td>e)</td><td>CO₂ + H₂O → CH₃OH + O₂</td>
                                <td>f)</td><td>H₃PO₄ + Ca(OH)₂ → Ca₃(PO₄)₂ + H₂O</td>
                            </tr>
                            <tr>
                                <td>g)</td><td>Fe + S → FeS</td>
                                <td>h)</td><td>N₂ + H₂ → NH₃</td>
                            </tr>
                            <tr>
                                <td>i)</td><td>H₂O₂ → H₂O + O₂</td>
                                <td></td><td></td>
                            </tr>
                        </tbody>
                    </table>`,
                    solucion: `
                        <div class='paso'>
                            <p><strong>a)</strong> 4 Mn + 3 O₂ → 2 Mn₂O₃</p>
                            <p><strong>b)</strong> 2 KClO₃ → 2 KCl + 3 O₂</p>
                            <p><strong>c)</strong> 2 SO₂ + O₂ → 2 SO₃</p>
                            <p><strong>d)</strong> 2 CH₃-CH₃ + 7 O₂ → 4 CO₂ + 6 H₂O</p>
                            <p><strong>e)</strong> 2 CO₂ + 4 H₂O → 2 CH₃OH + 3 O₂</p>
                            <p><strong>f)</strong> 2 H₃PO₄ + 3 Ca(OH)₂ → Ca₃(PO₄)₂ + 6 H₂O</p>
                            <p><strong>g)</strong> Fe + S → FeS</p>
                            <p><strong>h)</strong> N₂ + 3 H₂ → 2 NH₃</p>
                            <p><strong>i)</strong> 2 H₂O₂ → 2 H₂O + O₂</p>
                        </div>
                    `
                },
                {
                    titulo: "Leyes ponderales: combinación de oxígeno y azufre (Actividad 2)",
                    enunciado: `En la tabla se muestran seis experimentos. ¿Cuántos compuestos aparecen?<br>
                    <table class="tabla-ejercicios">
                        <thead>
                            <tr>
                                <th>Exp.</th><th>m<sub>O</sub> (g)</th><th>m<sub>S</sub> (g)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr><td>A</td><td>96</td><td>48</td></tr>
                            <tr><td>B</td><td>64</td><td>96</td></tr>
                            <tr><td>C</td><td>120</td><td>120</td></tr>
                            <tr><td>D</td><td>210</td><td>315</td></tr>
                            <tr><td>E</td><td>24</td><td>12</td></tr>
                            <tr><td>F</td><td>128</td><td>64</td></tr>
                        </tbody>
                    </table>`,
                    solucion: `
                        <div class='paso'>
                            <p>Calculamos la relación m<sub>O</sub> / m<sub>S</sub> en cada experimento (Ley de las proporciones definidas):</p>
                            <p>- Exp. A: 96 / 48 = 2</p>
                            <p>- Exp. B: 64 / 96 = 0,67</p>
                            <p>- Exp. C: 120 / 120 = 1</p>
                            <p>- Exp. D: 210 / 315 = 0,67</p>
                            <p>- Exp. E: 24 / 12 = 2</p>
                            <p>- Exp. F: 128 / 64 = 2</p>
                            <p>Aparecen <strong>tres compuestos diferentes</strong>: uno formado en los experimentos A, E y F; otro en los experimentos B y D; y un tercero en el experimento C.</p>
                        </div>
                    `
                }
            ]
        },
        "mol_estequiometria": {
            nombre: "El mol y estequiometría",
            problemas: [
                {
                    titulo: "Conteo de un mol de átomos (Actividad 3)",
                    enunciado: `Si cada persona pudiese contar 100 000 átomos por segundo y se reuniesen diez personas para contar átomos, ¿cuánto tiempo tardarían en contar un mol de átomos de hidrógeno?`,
                    solucion: `
                        <div class='paso'>
                            <p>10 personas cuentan 10 · 100 000 = 10⁶ átomos/s.</p>
                            <p>t = 6,022 · 10²³ átomos / 10⁶ átomos/s = 6,022 · 10¹⁷ s ≈ 1,91 · 10¹⁰ años (unos 19 100 millones de años).</p>
                        </div>
                    `
                },
                {
                    titulo: "Moléculas en un vaso de agua (Actividad 5)",
                    enunciado: `¿Cuántas moléculas de agua existen en un vaso de 200 mL de capacidad lleno de agua? (d<sub>agua</sub> = 1 kg·L⁻¹)`,
                    solucion: `
                        <div class='paso'>
                            <p>m = d · V = 1 g/mL · 200 mL = 200 g de H₂O.</p>
                            <p>n = 200 g / 18 g/mol = 11,11 mol.</p>
                            <p>N = 11,11 · 6,022 · 10²³ = 6,69 · 10²⁴ moléculas de H₂O.</p>
                        </div>
                    `
                },
                {
                    titulo: "Cálculos de masa, moles, moléculas y átomos (Actividad 6)",
                    enunciado: `Para cada uno de los compuestos, completa una tabla que indique la masa, el número de moles, la cantidad de moléculas y el número de átomos de hidrógeno a partir de los datos suministrados:<br>
                    a) HF: 85 g<br>
                    b) H₂O: 4,25 mol<br>
                    c) NH₃: 2,559 · 10²⁴ moléculas<br>
                    d) CH₄: 1,237 · 10²⁵ átomos de H`,
                    solucion: `
                        <div class='paso'>
                            <p><strong>a)</strong> <strong>HF</strong> (M = 20 g/mol): n = 4,25 mol; N<sub>moléculas</sub> = 2,56 · 10²⁴; N<sub>átomos H</sub> = 2,56 · 10²⁴.</p>
                            <p><strong>b)</strong> <strong>H₂O</strong> (M = 18 g/mol): m = 76,5 g; N<sub>moléculas</sub> = 2,56 · 10²⁴; N<sub>átomos H</sub> = 5,12 · 10²⁴.</p>
                            <p><strong>c)</strong> <strong>NH₃</strong> (M = 17 g/mol): n = 4,25 mol; m = 72,25 g; N<sub>átomos H</sub> = 7,68 · 10²⁴.</p>
                            <p><strong>d)</strong> <strong>CH₄</strong> (M = 16 g/mol): N<sub>moléculas</sub> = 3,09 · 10²⁴; n = 5,135 mol; m = 82,16 g.</p>
                        </div>
                    `
                },
                {
                    titulo: "Sensibilidad de una microbalanza (Actividad 7)",
                    enunciado: `Las microbalanzas son instrumentos con una sensibilidad de 0,001 mg. Si medimos la menor cantidad posible de hierro, ¿cuántos átomos de hierro tenemos? ¿Y si fuera de diamante? ¿Y si fuera de oro?`,
                    solucion: `
                        <div class='paso'>
                            <p>m = 0,001 mg = 10⁻⁶ g.</p>
                            <p>- Hierro (M = 55,85 g/mol): N = (10⁻⁶ / 55,85) · 6,022 · 10²³ = 1,08 · 10¹⁶ átomos.</p>
                            <p>- Diamante (C, M = 12 g/mol): N = (10⁻⁶ / 12) · 6,022 · 10²³ = 5,02 · 10¹⁶ átomos.</p>
                            <p>- Oro (M = 197 g/mol): N = (10⁻⁶ / 197) · 6,022 · 10²³ = 3,06 · 10¹⁵ átomos.</p>
                        </div>
                    `
                },
                {
                    titulo: "Calcinación del aluminio (Actividad 8)",
                    enunciado: `Calcula la masa de óxido de aluminio que se obtiene de la calcinación de 5,5 g de este metal.`,
                    solucion: `
                        <div class='paso'>
                            <p>Reacción ajustada: 4 Al + 3 O₂ → 2 Al₂O₃.</p>
                            <p>n<sub>Al</sub> = 5,5 g / 27 g/mol = 0,2037 mol.</p>
                            <p>n<sub>Al₂O₃</sub> = 0,2037 · 2/4 = 0,1019 mol.</p>
                            <p>m<sub>Al₂O₃</sub> = 0,1019 mol · 102 g/mol = 10,39 g.</p>
                        </div>
                    `
                },
                {
                    titulo: "Combustión de una bombona de butano (Actividad 9)",
                    enunciado: `La combustión de un compuesto orgánico produce CO₂ y agua. Halla la masa de oxígeno que reacciona con el butano de una botella de 13,4 kg y las masas de dióxido de carbono y de agua obtenidas.`,
                    solucion: `
                        <div class='paso'>
                            <p>Reacción: 2 C₄H₁₀ + 13 O₂ → 8 CO₂ + 10 H₂O.</p>
                            <p>n<sub>C₄H₁₀</sub> = 13 400 g / 58 g/mol = 231,03 mol.</p>
                            <p>- m<sub>O₂</sub> = 231,03 · 13/2 · 32 = 48 055 g = 48,06 kg.</p>
                            <p>- m<sub>CO₂</sub> = 231,03 · 8/2 · 44 = 40 662 g = 40,66 kg.</p>
                            <p>- m<sub>H₂O</sub> = 231,03 · 10/2 · 18 = 20 793 g = 20,79 kg.</p>
                        </div>
                    `
                },
                {
                    titulo: "Neutralización de hidróxido de magnesio (Actividad 10)",
                    enunciado: `Se desea neutralizar 3 g de hidróxido de magnesio (Mg(OH)₂) con ácido nítrico (HNO₃) de concentración 0,15 M. ¿Qué volumen de ácido es necesario si se obtiene nitrato de magnesio (Mg(NO₃)₂) y agua?`,
                    solucion: `
                        <div class='paso'>
                            <p>Reacción: Mg(OH)₂ + 2 HNO₃ → Mg(NO₃)₂ + 2 H₂O.</p>
                            <p>n<sub>Mg(OH)₂</sub> = 3 g / 58,3 g/mol = 0,0515 mol.</p>
                            <p>n<sub>HNO₃</sub> = 2 · 0,0515 = 0,103 mol.</p>
                            <p>V = 0,103 mol / 0,15 M = 0,686 L = 686 mL.</p>
                        </div>
                    `
                },
                {
                    titulo: "Reacción de aluminio con ácido clorhídrico (Actividad 11)",
                    enunciado: `¿Cuánta masa de aluminio (Al) reacciona con 150 mL de HCl 0,2 M para producir AlCl₃ y H₂ gaseoso?`,
                    solucion: `
                        <div class='paso'>
                            <p>Reacción: 2 Al + 6 HCl → 2 AlCl₃ + 3 H₂.</p>
                            <p>n<sub>HCl</sub> = 0,2 M · 0,15 L = 0,03 mol.</p>
                            <p>n<sub>Al</sub> = 0,03 · 2/6 = 0,01 mol.</p>
                            <p>m<sub>Al</sub> = 0,01 mol · 27 g/mol = 0,27 g.</p>
                        </div>
                    `
                },
                {
                    titulo: "Gases conectados mediante espita (Actividad 12)",
                    enunciado: `Dos recipientes de 50 L conectados con una espita contienen 3 kg de oxígeno (O₂) y 3 kg de nitrógeno (N₂), ambos a 25 °C. ¿Qué presión tendrá cada uno antes y después de abrir la llave?`,
                    solucion: `
                        <div class='paso'>
                            <p>T = 298 K.</p>
                            <p>- Antes de abrir (V = 50 L):</p>
                            <p>  n<sub>O₂</sub> = 3000/32 = 93,75 mol ⇒ p<sub>O₂</sub> = (93,75 · 0,082 · 298)/50 = 45,82 atm.</p>
                            <p>  n<sub>N₂</sub> = 3000/28 = 107,14 mol ⇒ p<sub>N₂</sub> = (107,14 · 0,082 · 298)/50 = 52,36 atm.</p>
                            <p>- Después de abrir (V<sub>total</sub> = 100 L):</p>
                            <p>  p<sub>O₂</sub> = 22,91 atm, p<sub>N₂</sub> = 26,18 atm, p<sub>total</sub> = 49,09 atm.</p>
                        </div>
                    `
                },
                {
                    titulo: "Temperatura máxima de un espray de butano (Actividad 13)",
                    enunciado: `Un espray de 300 mL contiene 72,5 g de butano (C₄H₁₀). Si la presión máxima que soporta es de 150 bares, ¿cuál es la máxima temperatura a la que puede estar expuesto?`,
                    solucion: `
                        <div class='paso'>
                            <p>p = 150/1,013 = 148,08 atm; V = 0,3 L; n = 72,5/58 = 1,25 mol.</p>
                            <p>T = (p · V)/(n · R) = (148,08 · 0,3)/(1,25 · 0,082) = 433,4 K = 160,4 °C.</p>
                        </div>
                    `
                },
                {
                    titulo: "Volumen de almacenamiento de aire en CN (Actividad 14)",
                    enunciado: `¿Qué volumen es necesario para almacenar 10 T de aire en CN? Ten en cuenta que la composición del aire es 79 % nitrógeno (N₂) y 21 % oxígeno (O₂).`,
                    solucion: `
                        <div class='paso'>
                            <p>Masa molar media del aire: M<sub>aire</sub> = 0,79 · 28 + 0,21 · 32 = 28,84 g/mol.</p>
                            <p>n = 10⁷ g / 28,84 g/mol = 346 740,6 mol.</p>
                            <p>V = n · 22,4 L/mol = 7,77 · 10⁶ L = 7767 m³.</p>
                        </div>
                    `
                },
                {
                    titulo: "Combustión de un depósito de gasolina (Actividad 15)",
                    enunciado: `El octano (C₈H₁₈) es el principal componente de la gasolina. Determina el volumen de O₂ consumido y de CO₂ emitido en la combustión de un depósito de 50 L de gasolina (solo octano) (densidad: ρ<sub>C₈H₁₈</sub> = 703 kg·m⁻³).`,
                    solucion: `
                        <div class='paso'>
                            <p>Reacción: 2 C₈H₁₈ + 25 O₂ → 16 CO₂ + 18 H₂O.</p>
                            <p>m = 0,703 kg/L · 50 L = 35 150 g.</p>
                            <p>n<sub>C₈H₁₈</sub> = 35 150/114 = 308,33 mol.</p>
                            <p>En CN (22,4 L/mol):</p>
                            <p>- V<sub>O₂</sub> = 308,33 · 25/2 · 22,4 = 86 333 L.</p>
                            <p>- V<sub>CO₂</sub> = 308,33 · 16/2 · 22,4 = 55 253 L.</p>
                        </div>
                    `
                },
                {
                    titulo: "Obtención de hidrógeno a partir de cinc (Actividad 16)",
                    enunciado: `Indica qué masa de cinc ha sido necesario añadir a una disolución de ácido clorhídrico (HCl), sabiendo que se han obtenido 25 litros de hidrógeno medidos a 700 mmHg y 35 °C según la reacción:<br>
                    Zn + 2 HCl → ZnCl₂ + H₂`,
                    solucion: `
                        <div class='paso'>
                            <p>p = 700/760 = 0,921 atm; T = 308 K.</p>
                            <p>n<sub>H₂</sub> = (p · V)/(R · T) = (0,921 · 25)/(0,082 · 308) = 0,9117 mol.</p>
                            <p>n<sub>Zn</sub> = 0,9117 mol ⇒ m<sub>Zn</sub> = 0,9117 · 65,38 = 59,61 g.</p>
                        </div>
                    `
                }
            ]
        },
        "termoquimica_cinetica": {
            nombre: "Termoquímica y cinética química",
            problemas: [
                {
                    titulo: "Niveles energéticos de compuestos (Actividad 17)",
                    enunciado: `Determina los niveles energéticos de CO₂, HCN, butano (C₄H₁₀) y etileno (CH₂=CH₂). Utiliza el diagrama de Lewis para obtener los tipos de enlace.`,
                    solucion: `
                        <div class='paso'>
                            <p>Usando las energías de enlace de la unidad (en kJ·mol⁻¹):</p>
                            <p>- CO₂ (O=C=O): E = 2 · (-802) = -1604 kJ·mol⁻¹.</p>
                            <p>- HCN (H-C≡N): E = (-414) + (-891) = -1305 kJ·mol⁻¹.</p>
                            <p>- Butano (3 C-C y 10 C-H): E = 3(-347) + 10(-414) = -5181 kJ·mol⁻¹.</p>
                            <p>- Etileno (1 C=C y 4 C-H): E = (-620) + 4(-414) = -2276 kJ·mol⁻¹.</p>
                        </div>
                    `
                },
                {
                    titulo: "Diagramas energéticos: endotérmicas y exotérmicas (Actividad 19)",
                    enunciado: `Para las siguientes reacciones realiza un diagrama energético e indica si son endotérmicas o exotérmicas. ¿Podemos utilizar algunas como combustible?<br>
                    a) C₂H₄ + H₂ → C₂H₆  Q = -132 kJ<br>
                    b) 2 C₄H₁₀ + 13 O₂ → 8 CO₂ + 10 H₂O  Q = -2878,9 kJ<br>
                    c) 2 NH₃ → N₂ + 3 H₂  Q = +92,4 kJ<br>
                    d) HCl + NaOH → NaCl + H₂O  Q = -57,3 kJ`,
                    solucion: `
                        <div class='paso'>
                            <p>- a) <strong>Exotérmica</strong> (Q &lt; 0, productos por debajo de reactivos).</p>
                            <p>- b) <strong>Exotérmica</strong> (Q &lt; 0). Se utiliza como combustible (butano) por la gran cantidad de calor desprendido.</p>
                            <p>- c) <strong>Endotérmica</strong> (Q &gt; 0, productos por encima de reactivos).</p>
                            <p>- d) <strong>Exotérmica</strong> (Q &lt; 0).</p>
                        </div>
                    `
                },
                {
                    titulo: "Calor de hidrogenación del propeno (Actividad 20)",
                    enunciado: `Calcula qué cantidad de calor se absorbe o desprende en la hidrogenación de 1 g de propeno para obtener propano según la reacción:<br>
                    CH₂=CH-CH₃ + H₂ → CH₃-CH₂-CH₃`,
                    solucion: `
                        <div class='paso'>
                            <p>Enlaces rotos/formados netos: se rompe 1 C=C (620) y 1 H-H (436), y se forma 1 C-C (347) y 2 C-H (2 · 414).</p>
                            <p>Q<sub>molar</sub> = E<sub>prod</sub> - E<sub>react</sub> = [-347 + 2(-414)] - [-620 - 436] = -1175 - (-1056) = -119 kJ/mol.</p>
                            <p>Para 1 g de propeno (M = 42 g/mol): n = 1/42 mol ⇒ Q = -119/42 = -2,83 kJ (se desprenden).</p>
                        </div>
                    `
                }
            ]
        },
        "acido_base_entorno": {
            nombre: "Ácido-base y química en nuestro entorno",
            problemas: [
                {
                    titulo: "Disociación según Arrhenius (Actividad 22)",
                    enunciado: `Aplica la teoría de Arrhenius al ácido nítrico (HNO₃), al ácido sulfúrico (H₂SO₄) y al hidróxido de estroncio (Sr(OH)₂).`,
                    solucion: `
                        <div class='paso'>
                            <p>- HNO₃(aq) → H⁺(aq) + NO₃⁻(aq) (ácido)</p>
                            <p>- H₂SO₄(aq) → 2 H⁺(aq) + SO₄²⁻(aq) (ácido)</p>
                            <p>- Sr(OH)₂(aq) → Sr²⁺(aq) + 2 OH⁻(aq) (base)</p>
                        </div>
                    `
                },
                {
                    titulo: "pH de disolución de cloruro de hidrógeno (Actividad 23)",
                    enunciado: `Determina el pH de disolver 3 g de cloruro de hidrógeno en 150 mL de agua.`,
                    solucion: `
                        <div class='paso'>
                            <p>n<sub>HCl</sub> = 3 g / 36,5 g/mol = 0,0822 mol.</p>
                            <p>[H⁺] = [HCl] = 0,0822 mol / 0,15 L = 0,548 M.</p>
                            <p>pH = -log(0,548) = 0,26.</p>
                        </div>
                    `
                },
                {
                    titulo: "pH de disolución de hidróxido de sodio (Actividad 24)",
                    enunciado: `¿Cuál es el pH al añadir 5 g de hidróxido de sodio a 200 mL de agua?`,
                    solucion: `
                        <div class='paso'>
                            <p>n<sub>NaOH</sub> = 5 g / 40 g/mol = 0,125 mol.</p>
                            <p>[OH⁻] = 0,125 mol / 0,2 L = 0,625 M.</p>
                            <p>pOH = -log(0,625) = 0,204 ⇒ pH = 14 - 0,204 = 13,80.</p>
                        </div>
                    `
                },
                {
                    titulo: "Concentración de hidrones a partir del pH (Actividad 25)",
                    enunciado: `El pH de una disolución es 3,5. ¿Es ácida o básica? Calcula la concentración de hidrones. En estas condiciones, ¿existen OH⁻ en la disolución?`,
                    solucion: `
                        <div class='paso'>
                            <p>Como pH = 3,5 &lt; 7, es una disolución <strong>ácida</strong>.</p>
                            <p>[H⁺] = 10⁻³·⁵ = 3,16 · 10⁻⁴ M.</p>
                            <p>Sí existen iones OH⁻ en pequeña proporción debido al equilibrio del agua (pOH = 10,5 ⇒ [OH⁻] = 3,16 · 10⁻¹¹ M).</p>
                        </div>
                    `
                },
                {
                    titulo: "Neutralización de ácido nítrico con KOH (Actividad 28)",
                    enunciado: `Se desea neutralizar 200 mL de disolución 0,2 M de ácido nítrico (HNO₃). ¿Qué masa de hidróxido de potasio (KOH) necesitaremos?`,
                    solucion: `
                        <div class='paso'>
                            <p>Reacción: HNO₃ + KOH → KNO₃ + H₂O.</p>
                            <p>n<sub>KOH</sub> = n<sub>HNO₃</sub> = 0,2 M · 0,2 L = 0,04 mol.</p>
                            <p>m<sub>KOH</sub> = 0,04 mol · 56,1 g/mol = 2,24 g.</p>
                        </div>
                    `
                },
                {
                    titulo: "Obtención industrial de ácido sulfúrico desde pirita (Actividad 30)",
                    enunciado: `Asumiendo que todas las etapas tuviesen un rendimiento del 100 %, determina qué masa de ácido sulfúrico se obtendría a partir de una tonelada de pirita.`,
                    solucion: `
                        <div class='paso'>
                            <p>Estequiometría global: 4 FeS₂ → 8 SO₂ → 8 SO₃ → 8 H₂SO₄ (relación 1 mol FeS₂ : 2 mol H₂SO₄).</p>
                            <p>n<sub>FeS₂</sub> = 10⁶ g / 119,85 g/mol = 8343,8 mol.</p>
                            <p>n<sub>H₂SO₄</sub> = 2 · 8343,8 = 16 687,5 mol.</p>
                            <p>m<sub>H₂SO₄</sub> = 16 687,5 · 98 = 1,635 · 10⁶ g = 1,635 toneladas.</p>
                        </div>
                    `
                }
            ]
        },
        "actividades_basicas": {
            nombre: "Actividades finales: Básicas",
            problemas: [
                {
                    titulo: "Actividad final 1: Ajuste de reacciones",
                    enunciado: `Ajusta las siguientes reacciones:<br>
                    <table class="tabla-ejercicios">
                        <thead>
                            <tr>
                                <th></th><th>Reacción</th>
                                <th></th><th>Reacción</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>a)</td><td>BaCl₂ + Na₂SO₄ → NaCl + BaSO₄</td>
                                <td>b)</td><td>CH₃OH + O₂ → CO₂ + H₂O</td>
                            </tr>
                            <tr>
                                <td>c)</td><td>Fe₂O₃ + CO → Fe + CO₂</td>
                                <td>d)</td><td>Mg + H₂O → Mg(OH)₂ + H₂</td>
                            </tr>
                            <tr>
                                <td>e)</td><td>HI + HIO₃ → I₂ + H₂O</td>
                                <td>f)</td><td>O₂ + HCl → Cl₂ + H₂O</td>
                            </tr>
                        </tbody>
                    </table>`,
                    solucion: `
                        <div class='paso'>
                            <p><strong>a)</strong> BaCl₂ + Na₂SO₄ → 2 NaCl + BaSO₄</p>
                            <p><strong>b)</strong> 2 CH₃OH + 3 O₂ → 2 CO₂ + 4 H₂O</p>
                            <p><strong>c)</strong> Fe₂O₃ + 3 CO → 2 Fe + 3 CO₂</p>
                            <p><strong>d)</strong> Mg + 2 H₂O → Mg(OH)₂ + H₂</p>
                            <p><strong>e)</strong> 5 HI + HIO₃ → 3 I₂ + 3 H₂O</p>
                            <p><strong>f)</strong> O₂ + 4 HCl → 2 Cl₂ + 2 H₂O</p>
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 3: Leyes ponderales con cobalto y oxígeno",
                    enunciado: `En el laboratorio haces reaccionar cobalto con oxígeno y obtienes los siguientes resultados:<br>
                    <table class="tabla-ejercicios">
                        <thead>
                            <tr><th>Compuesto</th><th>m<sub>Co</sub> (g)</th><th>m<sub>Compuesto</sub> (g)</th></tr>
                        </thead>
                        <tbody>
                            <tr><td>A</td><td>35,36</td><td>49,76</td></tr>
                            <tr><td>B</td><td>58,93</td><td>82,93</td></tr>
                            <tr><td>C</td><td>106,07</td><td>178,07</td></tr>
                            <tr><td>D</td><td>153,22</td><td>174,02</td></tr>
                            <tr><td>E</td><td>188,58</td><td>316,58</td></tr>
                        </tbody>
                    </table>
                    a) ¿Qué masa de oxígeno reacciona en cada caso?<br>
                    b) ¿Cuántos compuestos diferentes has obtenido?`,
                    solucion: `
                        <div class='paso'>
                            <p>a) m<sub>O</sub> = m<sub>Compuesto</sub> - m<sub>Co</sub> = 14,4 g; 24,0 g; 72,0 g; 20,8 g; 128,0 g.</p>
                            <p>b) <strong>Tres compuestos</strong> (A = B; C = E; D).</p>
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 4: Moles y masa de hierro",
                    enunciado: `¿Qué masa de hierro hay en 2,5 mol de Fe? ¿Cuántos moles de hierro hay en 2,5 gramos de Fe?`,
                    solucion: `
                        <div class='paso'>
                            <p>m<sub>Fe</sub> = 139,63 g Fe; n<sub>Fe</sub> = 0,0448 mol Fe.</p>
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 5: Comparación de masa y volumen en CN",
                    enunciado: `¿Dónde hay más masa: en 2,11 · 10²⁴ moléculas de NH₃ o de CO₂? ¿Qué volumen ocuparían en CN?`,
                    solucion: `
                        <div class='paso'>
                            <p>m<sub>NH₃</sub> = 59,56 g NH₃; m<sub>CO₂</sub> = 154,17 g CO₂ (hay más masa en el CO₂); V<sub>NH₃</sub> = V<sub>CO₂</sub> = 78,4 L (CN).</p>
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 6: Comparación de moléculas y átomos de H",
                    enunciado: `Se toman 20 g de H₃PO₄, HPO₃, H₂SO₄, HI. ¿Dónde hay más moléculas? ¿Y átomos de H?`,
                    solucion: `
                        <div class='paso'>
                            <p>Más moléculas: HPO₃; más hidrógenos: H₃PO₄.</p>
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 7: Masa molar de un compuesto",
                    enunciado: `¿Cuál es la masa molar de un compuesto en el que 2,11 · 10²⁴ moléculas poseen una masa de 224,24 g?`,
                    solucion: `
                        <div class='paso'>
                            <p>M(comp) = 64 g·mol⁻¹.</p>
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 8: Reducción de óxido de hierro(III)",
                    enunciado: `¿Qué masa de óxido de hierro(III) necesitamos para producir 5 kg de hierro según esta reacción?<br>
                    Fe₂O₃(s) + CO(g) → Fe(s) + CO₂(g)`,
                    solucion: `
                        <div class='paso'>
                            <p>Reacción ajustada: Fe₂O₃(s) + 3 CO(g) → 2 Fe(s) + 3 CO₂(g).</p>
                            <p>m<sub>Fe₂O₃</sub> = 7,15 kg Fe₂O₃.</p>
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 9: Reacción de aluminio con ácido clorhídrico",
                    enunciado: `Se ha hecho reaccionar 3,24 g de aluminio según la reacción:<br>
                    Al(s) + HCl(ac) → AlCl₃(ac) + H₂(g).<br>
                    a) ¿Qué volumen de H₂ se ha obtenido en CS?<br>
                    b) ¿Qué volumen de disolución HCl 2 M se ha utilizado?`,
                    solucion: `
                        <div class='paso'>
                            <p>a) V<sub>H₂</sub> = 4,4 L; b) V<sub>HCl</sub> = 180 mL.</p>
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 10: Concentración molar de nitrato de calcio",
                    enunciado: `Se disuelven 4 g de nitrato de calcio (Ca(NO₃)₂) en 300 cc de agua. ¿Qué concentración molar se obtiene?`,
                    solucion: `
                        <div class='paso'>
                            <p>[Ca(NO₃)₂] = 8,1 · 10⁻² M.</p>
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 11: Moles y masa molar en disolución",
                    enunciado: `¿Cuántos moles hay y cuál es la masa molar de un compuesto si al disolver 15 g en 250 mL se obtiene una disolución 0,5 M?`,
                    solucion: `
                        <div class='paso'>
                            <p>n = 0,125 mol; M<sub>molar</sub> = 120 g·mol⁻¹.</p>
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 12: Volumen de nitrógeno en CN",
                    enunciado: `¿Qué volumen ocupan 20 g de nitrógeno (N₂) en CN?`,
                    solucion: `
                        <div class='paso'>
                            <p>V = 15,99 L.</p>
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 13: Partículas de gas en un espray",
                    enunciado: `¿Cuántas partículas de gas hay en un espray de 200 mL si está a una presión de 4 atm y 25 °C?`,
                    solucion: `
                        <div class='paso'>
                            <p>N = 1,97 · 10²² partículas.</p>
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 14: Moles y masa molar de un gas",
                    enunciado: `A 15 °C y 1,2 atm de presión, 40 g de un gas ocupan un volumen de 49,2 L. ¿Cuántos moles de gas se tienen? ¿Cuál es la masa molar del gas?`,
                    solucion: `
                        <div class='paso'>
                            <p>n = 2,5 mol; M(X) = 16 g·mol⁻¹.</p>
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 15: Neutralización de hidróxido de calcio",
                    enunciado: `¿Qué masa de hidróxido de calcio (Ca(OH)₂) reacciona con 15 mL de ácido nítrico (HNO₃) 0,2 M?<br>
                    HNO₃(aq) + Ca(OH)₂(aq) → Ca(NO₃)₂(aq) + H₂O(l)`,
                    solucion: `
                        <div class='paso'>
                            <p>m<sub>Ca(OH)₂</sub> = 0,11 g.</p>
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 16: Neutralización de carbonato de potasio",
                    enunciado: `Si al neutralizar carbonato de potasio (K₂CO₃) con ácido clorhídrico se obtiene un volumen de CO₂ de 200 mL en CN, ¿qué masa de carbonato y qué volumen de ácido 0,4 M se ha utilizado?<br>
                    K₂CO₃(s) + HCl(ac) → KCl(ac) + H₂O(l) + CO₂(g)`,
                    solucion: `
                        <div class='paso'>
                            <p>m<sub>K₂CO₃</sub> = 1,234 g; V<sub>HCl</sub> = 44,6 mL.</p>
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 18: Completar gráficas termoquímicas",
                    enunciado: `Completa la gráfica termoquímica en cada caso a partir de los datos indicados. Indica si es endotérmica o exotérmica:<br>
                    a) Reactivos en E = 250 kJ·mol⁻¹, Q = -150 kJ.<br>
                    b) Productos en E = 300 kJ·mol⁻¹, Q = 250 kJ.`,
                    solucion: `
                        <div class='paso'>
                            <p>a) E<sub>productos</sub> = 250 - 150 = 100 kJ·mol⁻¹. Proceso <strong>exotérmico</strong>.</p>
                            <p>b) E<sub>reactivos</sub> = 300 - 250 = 50 kJ·mol⁻¹. Proceso <strong>endotérmico</strong>.</p>
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 19: Fotosíntesis y respiración",
                    enunciado: `Realiza un diagrama energético para la fotosíntesis si se absorben 2813,1 kJ según la reacción:<br>
                    6 CO₂(g) + 6 H₂O(l) → C₆H₁₂O₆(s) + 6 O₂(g).<br>
                    El camino inverso es la respiración. ¿Cuál es su diagrama energético y qué calor se pone de manifiesto?`,
                    solucion: `
                        <div class='paso'>
                            <p>La fotosíntesis es endotérmica (Q = +2813,1 kJ, productos más altos que reactivos). La respiración es el proceso inverso y exotérmico, desprendiendo Q = -2813,1 kJ.</p>
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 20: Energías de enlace en la síntesis del amoniaco",
                    enunciado: `Dadas estas energías en kJ·mol⁻¹ de enlace: H-H: 436; N≡N: 946; N-H: 390, calcula:<br>
                    a) Las energías de los compuestos N₂, H₂, NH₃.<br>
                    b) Determina la energía implicada en la formación del amoniaco (NH₃): N₂(g) + 3 H₂(g) → 2 NH₃(g).<br>
                    c) ¿Es un proceso que absorbe o que desprende calor?`,
                    solucion: `
                        <div class='paso'>
                            <p>a) E(N₂) = -946 kJ·mol⁻¹; E(H₂) = -436 kJ·mol⁻¹; E(NH₃) = -1170 kJ·mol⁻¹.</p>
                            <p>b) Q = -86 kJ (para 2 mol de NH₃, es decir, -43 kJ·mol⁻¹).</p>
                            <p>c) Desprende calor (exotérmico).</p>
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 23: pH de disolución de HCl",
                    enunciado: `¿Qué pH posee una disolución 0,2 M de HCl?`,
                    solucion: `
                        <div class='paso'>
                            <p>pH = 0,7.</p>
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 24: Neutralización de ácido nítrico",
                    enunciado: `Se han vertido 12 mL de HNO₃ 0,15 M. ¿Qué masa de hidróxido de potasio (KOH) se necesita para neutralizarla?`,
                    solucion: `
                        <div class='paso'>
                            <p>m<sub>KOH</sub> = 0,10 g.</p>
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 26: Obtención de amoniaco (Proceso Haber-Bosch)",
                    enunciado: `Se desea obtener 50 L de amoniaco a 1,2 atm y 80 °C según el proceso Haber-Bosch. ¿Qué masa de nitrógeno e hidrógeno es necesaria? ¿Qué volumen de cada gas se ha utilizado en las mismas condiciones?`,
                    solucion: `
                        <div class='paso'>
                            <p>m<sub>N₂</sub> = 29,02 g; m<sub>H₂</sub> = 6,22 g; V<sub>N₂</sub> = 25 L; V<sub>H₂</sub> = 75 L.</p>
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 28: Formación de sulfuro de hierro(II)",
                    enunciado: `¿Qué masa de sulfuro de hierro se forma al reaccionar 50 g de hierro (Fe) con azufre (S) en exceso si se obtiene sulfuro de hierro(II) (FeS)? ¿Qué cantidad de masa de azufre se ha utilizado?`,
                    solucion: `
                        <div class='paso'>
                            <p>m<sub>FeS</sub> = 78,65 g; m<sub>S</sub> = 28,65 g.</p>
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 29: Cálculo de energía de enlace H-O",
                    enunciado: `Halla la energía de enlace H-O sabiendo que la energía desprendida en la formación de agua según la siguiente reacción es de -481 kJ, y que la energía de enlace para H-H es de -436 kJ·mol⁻¹ y para O=O es de -499 kJ·mol⁻¹:<br>
                    2 H₂(g) + O₂(g) → 2 H₂O(g)`,
                    solucion: `
                        <div class='paso'>
                            <p>E<sub>H-O</sub> = -463 kJ·mol⁻¹.</p>
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 30: Calor de formación del cloruro de hidrógeno",
                    enunciado: `Calcula el calor implicado en la reacción entre el hidrógeno y el cloro para obtener cloruro de hidrógeno:<br>
                    H₂(g) + Cl₂(g) → 2 HCl(g).<br>
                    Si las energías de enlace son, en kJ·mol⁻¹: H-H: 436; Cl-Cl: 244; H-Cl: 430.`,
                    solucion: `
                        <div class='paso'>
                            <p>Q = -180 kJ (por cada 2 mol de HCl formados).</p>
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 31: Combustión de pentano",
                    enunciado: `Un recipiente con pentano (densidad 626 kg/m³) se pone a arder desprendiendo 1500 L de CO₂ medidos a 1,2 atm y 55 °C. ¿Qué volumen de pentano había en el recipiente?`,
                    solucion: `
                        <div class='paso'>
                            <p>V<sub>C₅H₁₂</sub> = 1,5 L.</p>
                        </div>
                    `
                }
            ]
        },
        "actividades_consolidacion": {
            nombre: "Actividades finales: Consolidación",
            problemas: [
                {
                    titulo: "Actividad final 32: Muestras de cloro y oxígeno",
                    enunciado: `A tu laboratorio han llegado varias muestras de uno o varios compuestos formados por cloro y oxígeno:<br>
                    <table class="tabla-ejercicios">
                        <thead>
                            <tr><th>Compuesto</th><th>m<sub>Cl</sub> (g)</th><th>m<sub>O</sub> (g)</th></tr>
                        </thead>
                        <tbody>
                            <tr><td>A</td><td>127,62</td><td>28,8</td></tr>
                            <tr><td>B</td><td>56,72</td><td>89,6</td></tr>
                            <tr><td>C</td><td>113,44</td><td>76,8</td></tr>
                            <tr><td>D</td><td>21,27</td><td>33,6</td></tr>
                            <tr><td>E</td><td>35,45</td><td>40,0</td></tr>
                            <tr><td>F</td><td>63,81</td><td>14,4</td></tr>
                            <tr><td>G</td><td>92,17</td><td>20,8</td></tr>
                        </tbody>
                    </table>
                    a) Determina cuántos compuestos diferentes hay en realidad. ¿En qué ley te has basado?<br>
                    b) Calcula qué cantidad de cloro reacciona en cada uno de los compuestos con un gramo de oxígeno.<br>
                    c) ¿Qué conclusión se extrae al dividir estas cantidades de cloro entre los diferentes compuestos?`,
                    solucion: `
                        <div class='paso'>
                            <p>a) Cuatro compuestos (A = F = G; B = D; C y E), aplicando la ley de las proporciones definidas.</p>
                            <p>b) m<sub>Cl</sub>(A) = 4,43 g; m<sub>Cl</sub>(B) = 0,633 g; m<sub>Cl</sub>(C) = 1,477 g; m<sub>Cl</sub>(E) = 0,886 g.</p>
                            <p>c) Se obtiene una relación de números enteros sencillos (ley de las proporciones múltiples de Dalton: 7 : 1 : 2,33 : 1,4 → 21 : 3 : 7 : 4,2, o respecto a 0,633: 7 : 1 : 2,33 : 1,4).</p>
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 33: Átomos de oxígeno en ácidos",
                    enunciado: `¿Cuántos átomos de oxígeno hay en 100 g de H₂SO₄? ¿Y si fueran de H₃PO₄? ¿Y de HClO₃?`,
                    solucion: `
                        <div class='paso'>
                            <p>H₂SO₄: 4,1 · N<sub>A</sub>; H₃PO₄: 4,1 · N<sub>A</sub>; HClO₃: 3,55 · N<sub>A</sub>.</p>
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 34: Átomos de sodio en cloruro de sodio",
                    enunciado: `Para obtener 7,2 · 10²² átomos de sodio, ¿qué masa de cloruro de sodio (NaCl) debes tomar? ¿Cuál es la masa de todos esos átomos de sodio?`,
                    solucion: `
                        <div class='paso'>
                            <p>m<sub>NaCl</sub> = 7 g; m<sub>Na</sub> = 2,75 g.</p>
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 35: Burbujas en los refrescos",
                    enunciado: `Las burbujas de los refrescos se producen al acidificar una disolución de bicarbonato de sodio, ya que este se convierte en ácido carbónico que después se descompone según la reacción global no ajustada:<br>
                    NaHCO₃(aq) → Na₂CO₃(aq) + H₂O(l) + CO₂(g).<br>
                    Si un refresco lleva disueltos dos gramos de bicarbonato, ¿qué volumen de gas se producirá al abrir la botella a 20 °C y 750 mmHg?`,
                    solucion: `
                        <div class='paso'>
                            <p>Reacción ajustada: 2 NaHCO₃(aq) → Na₂CO₃(aq) + H₂O(l) + CO₂(g).</p>
                            <p>V = 0,29 L.</p>
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 36: Combustión de aluminio y magnesio",
                    enunciado: `Se queman 3 g de aluminio y otros 3 g de magnesio. ¿Qué masa produce cada uno de ellos? ¿Qué volumen de oxígeno en CN se ha utilizado?`,
                    solucion: `
                        <div class='paso'>
                            <p>m<sub>Al₂O₃</sub> = 5,67 g; m<sub>MgO</sub> = 4,98 g; V<sub>O₂</sub> = 3,25 L.</p>
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 37: Diagramas energéticos",
                    enunciado: `Dibuja el diagrama energético de las reacciones (calores en kJ·mol⁻¹):<br>
                    a) H₂O(g) + CO(g) → H₂(g) + CO₂(g)  Q = -6250<br>
                    b) C(s) + CO₂(g) → 2 CO(g)  Q = 14 360`,
                    solucion: `
                        <div class='paso'>
                            <p>a) Exotérmica (Q &lt; 0): el nivel de los productos está 6250 kJ·mol⁻¹ por debajo del de los reactivos.</p>
                            <p>b) Endotérmica (Q &gt; 0): el nivel de los productos está 14 360 kJ·mol⁻¹ por encima del de los reactivos.</p>
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 39: Reacción de ácido fosfórico con hidróxido de calcio",
                    enunciado: `El ácido fosfórico (H₃PO₄) se combina con hidróxido de calcio (Ca(OH)₂) para formar agua y fosfato de calcio (Ca₃(PO₄)₂). Escribe la ecuación ajustada para esta reacción y calcula la masa de Ca(OH)₂ que reacciona con 30,00 g del ácido.`,
                    solucion: `
                        <div class='paso'>
                            <p>Ecuación ajustada: 2 H₃PO₄ + 3 Ca(OH)₂ → Ca₃(PO₄)₂ + 6 H₂O.</p>
                            <p>m<sub>Ca(OH)₂</sub> = 34,0 g.</p>
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 40: Neutralización de hidróxido de magnesio con HCl",
                    enunciado: `Se desea neutralizar 343 g (o 2 g según cálculo equivalente) de hidróxido de magnesio (Mg(OH)₂) con ácido clorhídrico 0,2 M. ¿Qué volumen de ácido necesitamos?`,
                    solucion: `
                        <div class='paso'>
                            <p>Reacción: Mg(OH)₂ + 2 HCl → MgCl₂ + 2 H₂O.</p>
                            <p>Solución indicada en el texto: V<sub>HCl</sub> = 343 mL (correspondiente a 2 g de Mg(OH)₂; si fuesen 343 g, serían 58,8 L).</p>
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 41: Cálculo de pH de varias disoluciones",
                    enunciado: `Determina el pH de las siguientes disoluciones:<br>
                    a) HNO₃ 0,2 M.<br>
                    b) 4 g de KOH en 5 L de agua.<br>
                    c) 2 g de Ca(OH)₂ en 5 L de agua.`,
                    solucion: `
                        <div class='paso'>
                            <p>a) pH = 0,70; b) pH = 12,15; c) pH = 12.</p>
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 43: Combustión de una botella de butano",
                    enunciado: `El butano (C₄H₁₀) se vende en botellas de 12,5 kg y se utiliza para producir calor durante su combustión con oxígeno, de la que se obtiene dióxido de carbono y agua en fase gaseosa. Halla el volumen de dióxido de carbono y agua que genera una botella de butano a 740 mmHg de presión y a 20 °C.`,
                    solucion: `
                        <div class='paso'>
                            <p>V<sub>CO₂</sub> = 21 272 L; V<sub>H₂O</sub> = 26 590 L.</p>
                        </div>
                    `
                }
            ]
        },
        "actividades_avanzadas": {
            nombre: "Actividades finales: Avanzadas",
            problemas: [
                {
                    titulo: "Actividad final 44: Mezcla de nitrógeno y oxígeno en recipientes unidos",
                    enunciado: `Tenemos un recipiente de 4 L de nitrógeno a 20 °C y 850 mmHg unido con una espita cerrada a otro recipiente de 6 L de oxígeno a 40 °C y 2 atm.<br>
                    a) ¿Cuántos moles de cada uno de los gases tenemos? ¿Cuál es la masa de cada uno?<br>
                    b) Se abre la espita y se lleva el conjunto a 0 °C. ¿Cuál es la presión en atmósferas de cada gas y la presión total del sistema en equilibrio?`,
                    solucion: `
                        <div class='paso'>
                            <p>a) n<sub>N₂</sub> = 0,186 mol; m<sub>N₂</sub> = 5,21 g; n<sub>O₂</sub> = 0,468 mol; m<sub>O₂</sub> = 14,98 g.</p>
                            <p>b) p<sub>N₂</sub> = 0,416 atm; p<sub>O₂</sub> = 1,048 atm; p<sub>t</sub> = 1,464 atm.</p>
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 45: Obtención de sulfuro de hidrógeno",
                    enunciado: `Una forma de obtener sulfuro de hidrógeno (H₂S), que huele a huevos podridos, consiste en colocar el sulfuro de hierro(II) (FeS) presente en la pirita en una disolución de ácido clorhídrico:<br>
                    FeS(s) + HCl(aq) → FeCl₂(aq) + H₂S(g).<br>
                    Halla el volumen de gas medido a 18 °C y 780 mmHg obtenido a partir de 5 g de sulfuro de hierro.`,
                    solucion: `
                        <div class='paso'>
                            <p>V = 1,32 L.</p>
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 46: Detección de CO₂ con agua de cal",
                    enunciado: `El agua de cal (disolución de hidróxido de calcio (Ca(OH)₂) en agua) se utiliza para identificar la presencia de CO₂ porque produce la precipitación del carbonato según la reacción:<br>
                    CO₂(g) + Ca(OH)₂(aq) → CaCO₃(s) + H₂O(l).<br>
                    Si hemos obtenido 240 mg de CaCO₃, ¿qué volumen de CO₂ medido a 25 °C y 775 mmHg atravesó la disolución?`,
                    solucion: `
                        <div class='paso'>
                            <p>V = 0,0575 L.</p>
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 47: Detonación de TNT",
                    enunciado: `El TNT es un explosivo muy potente que descompone según la reacción:<br>
                    2 C₇H₅(NO₂)₃(s) → 7 C(s) + 7 CO(g) + 3 N₂(g) + 5 H₂O(g).<br>
                    ¿Qué volumen ocupan todos los gases a 500 °C y 740 mmHg si detonamos 10 kg de TNT?`,
                    solucion: `
                        <div class='paso'>
                            <p>V = 21,5 m³.</p>
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 48: Basicidad de un ácido a partir de su pH",
                    enunciado: `Si el pH de una disolución 0,5 M de ácido es 0,22, ¿es monoprótico, diprótico o triprótico?`,
                    solucion: `
                        <div class='paso'>
                            <p>[H⁺] = 10⁻⁰·²² = 0,60 M &gt; 0,5 M (y como disocia más de un protón por molécula), es <strong>diprótico</strong>.</p>
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 49: Mezcla de NaOH y HClO",
                    enunciado: `Si se añade 1 g de hidróxido de sodio (NaOH) a 50 mL de hidrogeno(oxidoclorato) (HClO) 0,25 M, ¿se ha neutralizado la disolución? ¿Cuánto vale el pH final?`,
                    solucion: `
                        <div class='paso'>
                            <p>No se ha neutralizado (hay exceso de base: 0,025 mol NaOH frente a 0,0125 mol HClO). pH = 12,1 (o 13,4 considerando disociación total del exceso de OH⁻).</p>
                        </div>
                    `
                }
            ]
        }
    }
};