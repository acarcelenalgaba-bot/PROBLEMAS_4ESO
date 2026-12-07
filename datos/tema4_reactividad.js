if (typeof baseDatosTemas === 'undefined') {
    var baseDatosTemas = {};
}

baseDatosTemas["tema4"] = {
    id: "tema4",
    titulo: "Tema 4: Reactividad química",
    deshabilitado: false,
    secciones: {
        "reaccion_leyes": {
            nombre: "La reacción química y leyes ponderales",
            problemas: [
                {
                    titulo: "Ajuste de reacciones químicas (I)",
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
                    titulo: "Ajuste de reacciones químicas (II)",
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
                    titulo: "Leyes ponderales: combinación de oxígeno y azufre",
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
                },
                {
                    titulo: "Leyes ponderales con cobalto y oxígeno",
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
                            <p>a) Por la ley de conservación de la masa, m<sub>O</sub> = m<sub>Compuesto</sub> - m<sub>Co</sub>:</p>
                            <p>- Exp. A: 49,76 - 35,36 = 14,4 g (relación m<sub>Co</sub>/m<sub>O</sub> = 2,46)</p>
                            <p>- Exp. B: 82,93 - 58,93 = 24,0 g (relación m<sub>Co</sub>/m<sub>O</sub> = 2,46)</p>
                            <p>- Exp. C: 178,07 - 106,07 = 72,0 g (relación m<sub>Co</sub>/m<sub>O</sub> = 1,47)</p>
                            <p>- Exp. D: 174,02 - 153,22 = 20,8 g (relación m<sub>Co</sub>/m<sub>O</sub> = 7,37)</p>
                            <p>- Exp. E: 316,58 - 188,58 = 128,0 g (relación m<sub>Co</sub>/m<sub>O</sub> = 1,47)</p>
                            <p>b) Se obtienen <strong>tres compuestos diferentes</strong> (A y B son el mismo compuesto; C y E son el mismo; D es un tercero).</p>
                        </div>
                    `
                }
            ]
        },
        "mol_estequiometria": {
            nombre: "El mol y estequiometría",
            problemas: [
                {
                    titulo: "Conteo de un mol de átomos",
                    enunciado: `Si cada persona pudiese contar 100 000 átomos por segundo y se reuniesen diez personas para contar átomos, ¿cuánto tiempo tardarían en contar un mol de átomos de hidrógeno?`,
                    solucion: `
                        <div class='paso'>
                            <p>10 personas cuentan 10 · 100 000 = 10⁶ átomos/s.</p>
                            <p>t = 6,022 · 10²³ átomos / 10⁶ átomos/s = 6,022 · 10¹⁷ s ≈ 1,91 · 10¹⁰ años (unos 19 100 millones de años).</p>
                        </div>
                    `
                },
                {
                    titulo: "Moles y masa de hierro",
                    enunciado: `¿Qué masa de hierro hay en 2,5 mol de Fe? ¿Cuántos moles de hierro hay en 2,5 gramos de Fe?<br>
                    <em>Dato: A<sub>r</sub>(Fe) = 55,85.</em>`,
                    solucion: `
                        <div class='paso'>
                            <p>m<sub>Fe</sub> = 2,5 mol · 55,85 g/mol = 139,63 g Fe.</p>
                            <p>n<sub>Fe</sub> = 2,5 g / 55,85 g/mol = 0,0448 mol Fe.</p>
                        </div>
                    `
                },
                {
                    titulo: "Masa molar de un compuesto",
                    enunciado: `¿Cuál es la masa molar de un compuesto en el que 2,11 · 10²⁴ moléculas poseen una masa de 224,24 g?`,
                    solucion: `
                        <div class='paso'>
                            <p>n = 2,11 · 10²⁴ / 6,022 · 10²³ = 3,504 mol.</p>
                            <p>M(comp) = 224,24 g / 3,504 mol = 64 g·mol⁻¹.</p>
                        </div>
                    `
                },
                {
                    titulo: "Moléculas en un vaso de agua",
                    enunciado: `¿Cuántas moléculas de agua existen en un vaso de 200 mL de capacidad lleno de agua? (d<sub>agua</sub> = 1 kg·L⁻¹)<br>
                    <em>Datos: A<sub>r</sub>(H) = 1; A<sub>r</sub>(O) = 16.</em>`,
                    solucion: `
                        <div class='paso'>
                            <p>m = d · V = 1 g/mL · 200 mL = 200 g de H₂O.</p>
                            <p>n = 200 g / 18 g/mol = 11,11 mol.</p>
                            <p>N = 11,11 · 6,022 · 10²³ = 6,69 · 10²⁴ moléculas de H₂O.</p>
                        </div>
                    `
                },
                {
                    titulo: "Sensibilidad de una microbalanza",
                    enunciado: `Las microbalanzas son instrumentos con una sensibilidad de 0,001 mg. Si medimos la menor cantidad posible de hierro, ¿cuántos átomos de hierro tenemos? ¿Y si fuera de diamante? ¿Y si fuera de oro?<br>
                    <em>Datos: A<sub>r</sub>(Fe) = 55,85; A<sub>r</sub>(C) = 12; A<sub>r</sub>(Au) = 197.</em>`,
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
                    titulo: "Cálculos de masa, moles, moléculas y átomos",
                    enunciado: `Para cada uno de los compuestos, completa una tabla que indique la masa, el número de moles, la cantidad de moléculas y el número de átomos de hidrógeno a partir de los datos suministrados:<br>
                    a) HF: 85 g<br>
                    b) H₂O: 4,25 mol<br>
                    c) NH₃: 2,559 · 10²⁴ moléculas<br>
                    d) CH₄: 1,237 · 10²⁵ átomos de H<br>
                    <em>Datos: A<sub>r</sub>(H) = 1; A<sub>r</sub>(F) = 19; A<sub>r</sub>(O) = 16; A<sub>r</sub>(N) = 14; A<sub>r</sub>(C) = 12.</em>`,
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
                    titulo: "Comparación de moléculas y átomos de H",
                    enunciado: `Se toman 20 g de H₃PO₄, HPO₃, H₂SO₄, HI. ¿Dónde hay más moléculas? ¿Y átomos de H?<br>
                    <em>Datos: A<sub>r</sub>(H) = 1; A<sub>r</sub>(P) = 31; A<sub>r</sub>(O) = 16; A<sub>r</sub>(S) = 32; A<sub>r</sub>(I) = 126,9.</em>`,
                    solucion: `
                        <div class='paso'>
                            <p>Masas molares: M(H₃PO₄) = 98 g/mol; M(HPO₃) = 80 g/mol; M(H₂SO₄) = 98 g/mol; M(HI) = 127,9 g/mol.</p>
                            <p>Más moléculas (mayor número de moles al tener menor masa molar): <strong>HPO₃</strong> (0,25 mol = 1,51 · 10²³ moléculas).</p>
                            <p>Más átomos de hidrógeno: <strong>H₃PO₄</strong> (0,204 mol · 3 = 0,612 mol de H = 3,69 · 10²³ átomos de H).</p>
                        </div>
                    `
                },
                {
                    titulo: "Concentración molar de nitrato de calcio",
                    enunciado: `Se disuelven 4 g de nitrato de calcio (Ca(NO₃)₂) en 300 cc de agua. ¿Qué concentración molar se obtiene?<br>
                    <em>Datos: A<sub>r</sub>(Ca) = 40; A<sub>r</sub>(N) = 14; A<sub>r</sub>(O) = 16.</em>`,
                    solucion: `
                        <div class='paso'>
                            <p>M(Ca(NO₃)₂) = 164 g/mol; n = 4 / 164 = 0,0244 mol; V = 0,3 L.</p>
                            <p>[Ca(NO₃)₂] = 0,0244 / 0,3 = 8,13 · 10⁻² M.</p>
                        </div>
                    `
                },
                {
                    titulo: "Moles y masa molar en disolución",
                    enunciado: `¿Cuántos moles hay y cuál es la masa molar de un compuesto si al disolver 15 g en 250 mL se obtiene una disolución 0,5 M?`,
                    solucion: `
                        <div class='paso'>
                            <p>n = M · V = 0,5 M · 0,25 L = 0,125 mol.</p>
                            <p>M<sub>molar</sub> = 15 g / 0,125 mol = 120 g·mol⁻¹.</p>
                        </div>
                    `
                },
                {
                    titulo: "Volumen de nitrógeno en CN",
                    enunciado: `¿Qué volumen ocupan 20 g de nitrógeno (N₂) en CN?<br>
                    <em>Dato: A<sub>r</sub>(N) = 14.</em>`,
                    solucion: `
                        <div class='paso'>
                            <p>n = 20 g / 28 g/mol = 0,714 mol.</p>
                            <p>V = 0,714 mol · 22,4 L/mol = 15,99 L.</p>
                        </div>
                    `
                },
                {
                    titulo: "Comparación de masa y volumen en CN",
                    enunciado: `¿Dónde hay más masa: en 2,11 · 10²⁴ moléculas de NH₃ o de CO₂? ¿Qué volumen ocuparían en CN?<br>
                    <em>Datos: A<sub>r</sub>(N) = 14; A<sub>r</sub>(H) = 1; A<sub>r</sub>(C) = 12; A<sub>r</sub>(O) = 16.</em>`,
                    solucion: `
                        <div class='paso'>
                            <p>n = 2,11 · 10²⁴ / 6,022 · 10²³ = 3,5 mol.</p>
                            <p>m<sub>NH₃</sub> = 3,5 · 17 = 59,56 g NH₃; m<sub>CO₂</sub> = 3,5 · 44 = 154,17 g CO₂ (hay más masa en el CO₂).</p>
                            <p>V<sub>NH₃</sub> = V<sub>CO₂</sub> = 3,5 · 22,4 = 78,4 L (en CN).</p>
                        </div>
                    `
                },
                {
                    titulo: "Partículas de gas en un espray",
                    enunciado: `¿Cuántas partículas de gas hay en un espray de 200 mL si está a una presión de 4 atm y 25 °C?`,
                    solucion: `
                        <div class='paso'>
                            <p>n = (p · V)/(R · T) = (4 · 0,2)/(0,082 · 298) = 0,0327 mol.</p>
                            <p>N = 0,0327 · 6,022 · 10²³ = 1,97 · 10²² partículas.</p>
                        </div>
                    `
                },
                {
                    titulo: "Moles y masa molar de un gas",
                    enunciado: `A 15 °C y 1,2 atm de presión, 40 g de un gas ocupan un volumen de 49,2 L. ¿Cuántos moles de gas se tienen? ¿Cuál es la masa molar del gas?`,
                    solucion: `
                        <div class='paso'>
                            <p>n = (p · V)/(R · T) = (1,2 · 49,2)/(0,082 · 288) = 2,5 mol.</p>
                            <p>M(X) = 40 g / 2,5 mol = 16 g·mol⁻¹.</p>
                        </div>
                    `
                },
                {
                    titulo: "Temperatura máxima de un espray de butano",
                    enunciado: `Un espray de 300 mL contiene 72,5 g de butano (C₄H₁₀). Si la presión máxima que soporta es de 150 bares, ¿cuál es la máxima temperatura a la que puede estar expuesto?<br>
                    <em>Datos: A<sub>r</sub>(C) = 12; A<sub>r</sub>(H) = 1; 1 atm = 1,013 bar.</em>`,
                    solucion: `
                        <div class='paso'>
                            <p>p = 150/1,013 = 148,08 atm; V = 0,3 L; n = 72,5/58 = 1,25 mol.</p>
                            <p>T = (p · V)/(n · R) = (148,08 · 0,3)/(1,25 · 0,082) = 433,4 K = 160,4 °C.</p>
                        </div>
                    `
                },
                {
                    titulo: "Volumen de almacenamiento de aire en CN",
                    enunciado: `¿Qué volumen es necesario para almacenar 10 T de aire en CN? Ten en cuenta que la composición del aire es 79 % nitrógeno (N₂) y 21 % oxígeno (O₂).<br>
                    <em>Datos: A<sub>r</sub>(N) = 14; A<sub>r</sub>(O) = 16.</em>`,
                    solucion: `
                        <div class='paso'>
                            <p>Masa molar media del aire: M<sub>aire</sub> = 0,79 · 28 + 0,21 · 32 = 28,84 g/mol.</p>
                            <p>n = 10⁷ g / 28,84 g/mol = 346 740,6 mol.</p>
                            <p>V = n · 22,4 L/mol = 7,77 · 10⁶ L = 7767 m³.</p>
                        </div>
                    `
                },
                {
                    titulo: "Gases conectados mediante espita",
                    enunciado: `Dos recipientes de 50 L conectados con una espita contienen 3 kg de oxígeno (O₂) y 3 kg de nitrógeno (N₂), ambos a 25 °C. ¿Qué presión tendrá cada uno antes y después de abrir la llave?<br>
                    <em>Datos: A<sub>r</sub>(O) = 16; A<sub>r</sub>(N) = 14.</em>`,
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
                    titulo: "Formación de sulfuro de hierro(II)",
                    enunciado: `¿Qué masa de sulfuro de hierro se forma al reaccionar 50 g de hierro (Fe) con azufre (S) en exceso si se obtiene sulfuro de hierro(II) (FeS)? ¿Qué cantidad de masa de azufre se ha utilizado?<br>
                    <em>Datos: A<sub>r</sub>(Fe) = 55,85; A<sub>r</sub>(S) = 32.</em>`,
                    solucion: `
                        <div class='paso'>
                            <p>Reacción: Fe + S → FeS.</p>
                            <p>n<sub>Fe</sub> = 50 g / 55,85 g/mol = 0,895 mol ⇒ n<sub>S</sub> = 0,895 mol; n<sub>FeS</sub> = 0,895 mol.</p>
                            <p>m<sub>S</sub> = 0,895 · 32 = 28,65 g; m<sub>FeS</sub> = 50 + 28,65 = 78,65 g.</p>
                        </div>
                    `
                },
                {
                    titulo: "Calcinación del aluminio",
                    enunciado: `Calcula la masa de óxido de aluminio que se obtiene de la calcinación de 5,5 g de este metal.<br>
                    <em>Datos: A<sub>r</sub>(Al) = 27; A<sub>r</sub>(O) = 16.</em>`,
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
                    titulo: "Reducción de óxido de hierro(III)",
                    enunciado: `¿Qué masa de óxido de hierro(III) necesitamos para producir 5 kg de hierro según esta reacción?<br>
                    Fe₂O₃(s) + CO(g) → Fe(s) + CO₂(g)<br>
                    <em>Datos: A<sub>r</sub>(Fe) = 55,85; A<sub>r</sub>(O) = 16.</em>`,
                    solucion: `
                        <div class='paso'>
                            <p>Reacción ajustada: Fe₂O₃(s) + 3 CO(g) → 2 Fe(s) + 3 CO₂(g).</p>
                            <p>n<sub>Fe</sub> = 5000 / 55,85 = 89,53 mol ⇒ n<sub>Fe₂O₃</sub> = 89,53 / 2 = 44,76 mol.</p>
                            <p>m<sub>Fe₂O₃</sub> = 44,76 · 159,7 = 7148 g = 7,15 kg Fe₂O₃.</p>
                        </div>
                    `
                },
                {
                    titulo: "Combustión de una bombona de butano",
                    enunciado: `La combustión de un compuesto orgánico produce CO₂ y agua. Halla la masa de oxígeno que reacciona con el butano (C₄H₁₀) de una botella de 13,4 kg y las masas de dióxido de carbono y de agua obtenidas.<br>
                    <em>Datos: A<sub>r</sub>(C) = 12; A<sub>r</sub>(H) = 1; A<sub>r</sub>(O) = 16.</em>`,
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
                    titulo: "Neutralización de ácido nítrico",
                    enunciado: `Se han vertido 12 mL de HNO₃ 0,15 M. ¿Qué masa de hidróxido de potasio (KOH) se necesita para neutralizarla?<br>
                    <em>Datos: A<sub>r</sub>(K) = 39,1; A<sub>r</sub>(O) = 16; A<sub>r</sub>(H) = 1.</em>`,
                    solucion: `
                        <div class='paso'>
                            <p>Reacción: HNO₃ + KOH → KNO₃ + H₂O.</p>
                            <p>n<sub>HNO₃</sub> = 0,15 M · 0,012 L = 0,0018 mol = n<sub>KOH</sub>.</p>
                            <p>m<sub>KOH</sub> = 0,0018 mol · 56,1 g/mol = 0,10 g.</p>
                        </div>
                    `
                },
                {
                    titulo: "Neutralización de hidróxido de calcio",
                    enunciado: `¿Qué masa de hidróxido de calcio (Ca(OH)₂) reacciona con 15 mL de ácido nítrico (HNO₃) 0,2 M?<br>
                    HNO₃(aq) + Ca(OH)₂(aq) → Ca(NO₃)₂(aq) + H₂O(l)<br>
                    <em>Datos: A<sub>r</sub>(Ca) = 40; A<sub>r</sub>(O) = 16; A<sub>r</sub>(H) = 1.</em>`,
                    solucion: `
                        <div class='paso'>
                            <p>Reacción ajustada: 2 HNO₃ + Ca(OH)₂ → Ca(NO₃)₂ + 2 H₂O.</p>
                            <p>n<sub>HNO₃</sub> = 0,2 M · 0,015 L = 0,003 mol ⇒ n<sub>Ca(OH)₂</sub> = 0,0015 mol.</p>
                            <p>m<sub>Ca(OH)₂</sub> = 0,0015 mol · 74 g/mol = 0,11 g.</p>
                        </div>
                    `
                },
                {
                    titulo: "Neutralización de hidróxido de magnesio",
                    enunciado: `Se desea neutralizar 3 g de hidróxido de magnesio (Mg(OH)₂) con ácido nítrico (HNO₃) de concentración 0,15 M. ¿Qué volumen de ácido es necesario si se obtiene nitrato de magnesio (Mg(NO₃)₂) y agua?<br>
                    <em>Datos: A<sub>r</sub>(Mg) = 24,3; A<sub>r</sub>(O) = 16; A<sub>r</sub>(H) = 1.</em>`,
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
                    titulo: "Reacción de aluminio con ácido clorhídrico (I)",
                    enunciado: `¿Cuánta masa de aluminio (Al) reacciona con 150 mL de HCl 0,2 M para producir AlCl₃ y H₂ gaseoso?<br>
                    <em>Dato: A<sub>r</sub>(Al) = 27.</em>`,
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
                    titulo: "Reacción de aluminio con ácido clorhídrico (II)",
                    enunciado: `Se ha hecho reaccionar 3,24 g de aluminio según la reacción:<br>
                    Al(s) + HCl(ac) → AlCl₃(ac) + H₂(g).<br>
                    a) ¿Qué volumen de H₂ se ha obtenido en CS?<br>
                    b) ¿Qué volumen de disolución HCl 2 M se ha utilizado?<br>
                    <em>Dato: A<sub>r</sub>(Al) = 27.</em>`,
                    solucion: `
                        <div class='paso'>
                            <p>Reacción ajustada: 2 Al(s) + 6 HCl(ac) → 2 AlCl₃(ac) + 3 H₂(g).</p>
                            <p>n<sub>Al</sub> = 3,24 / 27 = 0,12 mol.</p>
                            <p>a) n<sub>H₂</sub> = 0,12 · 3/2 = 0,18 mol. En CS (p = 1 atm, T = 298 K): V<sub>H₂</sub> = (0,18 · 0,082 · 298)/1 = 4,4 L.</p>
                            <p>b) n<sub>HCl</sub> = 0,12 · 6/2 = 0,36 mol ⇒ V<sub>HCl</sub> = 0,36 / 2 = 0,18 L = 180 mL.</p>
                        </div>
                    `
                },
                {
                    titulo: "Neutralización de carbonato de potasio",
                    enunciado: `Si al neutralizar carbonato de potasio (K₂CO₃) con ácido clorhídrico se obtiene un volumen de CO₂ de 200 mL en CN, ¿qué masa de carbonato y qué volumen de ácido 0,4 M se ha utilizado?<br>
                    K₂CO₃(s) + HCl(ac) → KCl(ac) + H₂O(l) + CO₂(g)<br>
                    <em>Datos: A<sub>r</sub>(K) = 39,1; A<sub>r</sub>(C) = 12; A<sub>r</sub>(O) = 16.</em>`,
                    solucion: `
                        <div class='paso'>
                            <p>Reacción ajustada: K₂CO₃(s) + 2 HCl(ac) → 2 KCl(ac) + H₂O(l) + CO₂(g).</p>
                            <p>n<sub>CO₂</sub> = 0,2 L / 22,4 L/mol = 0,00893 mol.</p>
                            <p>m<sub>K₂CO₃</sub> = 0,00893 mol · 138,2 g/mol = 1,234 g.</p>
                            <p>n<sub>HCl</sub> = 2 · 0,00893 = 0,01786 mol ⇒ V<sub>HCl</sub> = 0,01786 / 0,4 = 0,0446 L = 44,6 mL.</p>
                        </div>
                    `
                },
                {
                    titulo: "Obtención de hidrógeno a partir de cinc",
                    enunciado: `Indica qué masa de cinc ha sido necesario añadir a una disolución de ácido clorhídrico (HCl), sabiendo que se han obtenido 25 litros de hidrógeno medidos a 700 mmHg y 35 °C según la reacción:<br>
                    Zn + 2 HCl → ZnCl₂ + H₂<br>
                    <em>Dato: A<sub>r</sub>(Zn) = 65,38.</em>`,
                    solucion: `
                        <div class='paso'>
                            <p>p = 700/760 = 0,921 atm; T = 308 K.</p>
                            <p>n<sub>H₂</sub> = (p · V)/(R · T) = (0,921 · 25)/(0,082 · 308) = 0,9117 mol.</p>
                            <p>n<sub>Zn</sub> = 0,9117 mol ⇒ m<sub>Zn</sub> = 0,9117 · 65,38 = 59,61 g.</p>
                        </div>
                    `
                },
                {
                    titulo: "Obtención de amoniaco (Proceso Haber-Bosch)",
                    enunciado: `Se desea obtener 50 L de amoniaco a 1,2 atm y 80 °C según el proceso Haber-Bosch (N₂ + 3 H₂ → 2 NH₃). ¿Qué masa de nitrógeno e hidrógeno es necesaria? ¿Qué volumen de cada gas se ha utilizado en las mismas condiciones?<br>
                    <em>Datos: A<sub>r</sub>(N) = 14; A<sub>r</sub>(H) = 1.</em>`,
                    solucion: `
                        <div class='paso'>
                            <p>n<sub>NH₃</sub> = (1,2 · 50)/(0,082 · 353) = 2,073 mol.</p>
                            <p>n<sub>N₂</sub> = 1,036 mol ⇒ m<sub>N₂</sub> = 1,036 · 28 = 29,02 g; V<sub>N₂</sub> = 50 / 2 = 25 L.</p>
                            <p>n<sub>H₂</sub> = 3,109 mol ⇒ m<sub>H₂</sub> = 3,109 · 2 = 6,22 g; V<sub>H₂</sub> = 50 · 3/2 = 75 L.</p>
                        </div>
                    `
                },
                {
                    titulo: "Combustión de un depósito de gasolina",
                    enunciado: `El octano (C₈H₁₈) es el principal componente de la gasolina. Determina el volumen de O₂ consumido y de CO₂ emitido en CN en la combustión de un depósito de 50 L de gasolina (solo octano) (densidad: ρ<sub>C₈H₁₈</sub> = 703 kg·m⁻³).<br>
                    <em>Datos: A<sub>r</sub>(C) = 12; A<sub>r</sub>(H) = 1.</em>`,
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
                    titulo: "Combustión de pentano",
                    enunciado: `Un recipiente con pentano (C₅H₁₂, densidad 626 kg/m³) se pone a arder desprendiendo 1500 L de CO₂ medidos a 1,2 atm y 55 °C. ¿Qué volumen de pentano había en el recipiente?<br>
                    <em>Datos: A<sub>r</sub>(C) = 12; A<sub>r</sub>(H) = 1.</em>`,
                    solucion: `
                        <div class='paso'>
                            <p>Reacción: C₅H₁₂ + 8 O₂ → 5 CO₂ + 6 H₂O.</p>
                            <p>n<sub>CO₂</sub> = (1,2 · 1500)/(0,082 · 328) = 66,92 mol.</p>
                            <p>n<sub>C₅H₁₂</sub> = 66,92 / 5 = 13,38 mol ⇒ m<sub>C₅H₁₂</sub> = 13,38 · 72 = 963,7 g.</p>
                            <p>V<sub>C₅H₁₂</sub> = 963,7 g / 626 g/L = 1,54 L (≈ 1,5 L).</p>
                        </div>
                    `
                }
            ]
        },
        "termoquimica_cinetica": {
            nombre: "Termoquímica y cinética química",
            problemas: [
                {
                    titulo: "Completar gráficas termoquímicas",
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
                    titulo: "Diagramas energéticos: endotérmicas y exotérmicas",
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
                    titulo: "Fotosíntesis y respiración",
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
                    titulo: "Niveles energéticos de compuestos",
                    enunciado: `Determina los niveles energéticos de CO₂, HCN, butano (C₄H₁₀) y etileno (CH₂=CH₂). Utiliza el diagrama de Lewis para obtener los tipos de enlace.<br>
                    <em>Datos de energías de enlace (en kJ·mol⁻¹): C=O: 802; H-C: 414; C≡N: 891; C-C: 347; C=C: 620.</em>`,
                    solucion: `
                        <div class='paso'>
                            <p>Usando las energías de enlace facilitadas (en kJ·mol⁻¹):</p>
                            <p>- CO₂ (O=C=O): E = 2 · (-802) = -1604 kJ·mol⁻¹.</p>
                            <p>- HCN (H-C≡N): E = (-414) + (-891) = -1305 kJ·mol⁻¹.</p>
                            <p>- Butano (3 C-C y 10 C-H): E = 3(-347) + 10(-414) = -5181 kJ·mol⁻¹.</p>
                            <p>- Etileno (1 C=C y 4 C-H): E = (-620) + 4(-414) = -2276 kJ·mol⁻¹.</p>
                        </div>
                    `
                }
            ]
        }
    }
};
