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
                                <td>a)</td><td>$\text{Mn} + \text{O}_2 \rightarrow \text{Mn}_2\text{O}_3$</td>
                                <td>b)</td><td>$\text{KClO}_3 \rightarrow \text{KCl} + \text{O}_2$</td>
                            </tr>
                            <tr>
                                <td>c)</td><td>$\text{SO}_2 + \text{O}_2 \rightarrow \text{SO}_3$</td>
                                <td>d)</td><td>$\text{CH}_3-\text{CH}_3 + \text{O}_2 \rightarrow \text{CO}_2 + \text{H}_2\text{O}$</td>
                            </tr>
                            <tr>
                                <td>e)</td><td>$\text{CO}_2 + \text{H}_2\text{O} \rightarrow \text{CH}_3\text{OH} + \text{O}_2$</td>
                                <td>f)</td><td>$\text{H}_3\text{PO}_4 + \text{Ca(OH)}_2 \rightarrow \text{Ca}_3(\text{PO}_4)_2 + \text{H}_2\text{O}$</td>
                            </tr>
                            <tr>
                                <td>g)</td><td>$\text{Fe} + \text{S} \rightarrow \text{FeS}$</td>
                                <td>h)</td><td>$\text{N}_2 + \text{H}_2 \rightarrow \text{NH}_3$</td>
                            </tr>
                            <tr>
                                <td>i)</td><td>$\text{H}_2\text{O}_2 \rightarrow \text{H}_2\text{O} + \text{O}_2$</td>
                                <td></td><td></td>
                            </tr>
                        </tbody>
                    </table>`,
                    solucion: `
                        <div class='paso'>
                            a) $4\,\text{Mn} + 3\,\text{O}_2 \rightarrow 2\,\text{Mn}_2\text{O}_3$<br>
                            b) $2\,\text{KClO}_3 \rightarrow 2\,\text{KCl} + 3\,\text{O}_2$<br>
                            c) $2\,\text{SO}_2 + \text{O}_2 \rightarrow 2\,\text{SO}_3$<br>
                            d) $2\,\text{CH}_3-\text{CH}_3 + 7\,\text{O}_2 \rightarrow 4\,\text{CO}_2 + 6\,\text{H}_2\text{O}$<br>
                            e) $2\,\text{CO}_2 + 4\,\text{H}_2\text{O} \rightarrow 2\,\text{CH}_3\text{OH} + 3\,\text{O}_2$<br>
                            f) $2\,\text{H}_3\text{PO}_4 + 3\,\text{Ca(OH)}_2 \rightarrow \text{Ca}_3(\text{PO}_4)_2 + 6\,\text{H}_2\text{O}$<br>
                            g) $\text{Fe} + \text{S} \rightarrow \text{FeS}$<br>
                            h) $\text{N}_2 + 3\,\text{H}_2 \rightarrow 2\,\text{NH}_3$<br>
                            i) $2\,\text{H}_2\text{O}_2 \rightarrow 2\,\text{H}_2\text{O} + \text{O}_2$
                        </div>
                    `
                },
                {
                    titulo: "Leyes ponderales: combinación de oxígeno y azufre (Actividad 2)",
                    enunciado: `En la tabla se muestran seis experimentos. ¿Cuántos compuestos aparecen?<br>
                    <table class="tabla-ejercicios">
                        <thead>
                            <tr>
                                <th>Exp.</th><th>$m_{\text{O}}$ (g)</th><th>$m_{\text{S}}$ (g)</th>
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
                            Calculamos la relación $m_{\text{O}} / m_{\text{S}}$ en cada experimento (Ley de las proporciones definidas):<br>
                            - Exp. A: $96 / 48 = 2$<br>
                            - Exp. B: $64 / 96 = 0,67$<br>
                            - Exp. C: $120 / 120 = 1$<br>
                            - Exp. D: $210 / 315 = 0,67$<br>
                            - Exp. E: $24 / 12 = 2$<br>
                            - Exp. F: $128 / 64 = 2$<br>
                            Aparecen <strong>tres compuestos diferentes</strong>: uno formado en los experimentos A, E y F; otro en los experimentos B y D; y un tercero en el experimento C.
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
                    enunciado: `Si cada persona pudiese contar $100\,000$ átomos por segundo y se reuniesen diez personas para contar átomos, ¿cuánto tiempo tardarían en contar un mol de átomos de hidrógeno?`,
                    solucion: `
                        <div class='paso'>
                            10 personas cuentan $10 \cdot 100\,000 = 10^6$ átomos/s.<br>
                            $t = \frac{6,022 \cdot 10^{23}\text{ átomos}}{10^6\text{ átomos/s}} = 6,022 \cdot 10^{17}\text{ s} \approx 1,91 \cdot 10^{10}\text{ años}$ (unos 19 100 millones de años).
                        </div>
                    `
                },
                {
                    titulo: "Moléculas en un vaso de agua (Actividad 5)",
                    enunciado: `¿Cuántas moléculas de agua existen en un vaso de $200\text{ mL}$ de capacidad lleno de agua? ($d_{\text{agua}} = 1\text{ kg}\cdot\text{L}^{-1}$)`,
                    solucion: `
                        <div class='paso'>
                            $m = d \cdot V = 1\text{ g/mL} \cdot 200\text{ mL} = 200\text{ g de H}_2\text{O}$.<br>
                            $n = \frac{200\text{ g}}{18\text{ g/mol}} = 11,11\text{ mol}$.<br>
                            $N = 11,11 \cdot 6,022 \cdot 10^{23} = 6,69 \cdot 10^{24}$ moléculas de $\text{H}_2\text{O}$.
                        </div>
                    `
                },
                {
                    titulo: "Cálculos de masa, moles, moléculas y átomos (Actividad 6)",
                    enunciado: `Para cada uno de los compuestos, completa una tabla que indique la masa, el número de moles, la cantidad de moléculas y el número de átomos de hidrógeno a partir de los datos suministrados:<br>
                    a) $\text{HF}$: $85\text{ g}$<br>
                    b) $\text{H}_2\text{O}$: $4,25\text{ mol}$<br>
                    c) $\text{NH}_3$: $2,559 \cdot 10^{24}$ moléculas<br>
                    d) $\text{CH}_4$: $1,237 \cdot 10^{25}$ átomos de $\text{H}$`,
                    solucion: `
                        <div class='paso'>
                            a) <strong>HF</strong> ($M = 20\text{ g/mol}$): $n = 4,25\text{ mol}$; $N_{\text{moléculas}} = 2,56 \cdot 10^{24}$; $N_{\text{átomos H}} = 2,56 \cdot 10^{24}$.<br>
                            b) <strong>$\text{H}_2\text{O}$</strong> ($M = 18\text{ g/mol}$): $m = 76,5\text{ g}$; $N_{\text{moléculas}} = 2,56 \cdot 10^{24}$; $N_{\text{átomos H}} = 5,12 \cdot 10^{24}$.<br>
                            c) <strong>$\text{NH}_3$</strong> ($M = 17\text{ g/mol}$): $n = 4,25\text{ mol}$; $m = 72,25\text{ g}$; $N_{\text{átomos H}} = 7,68 \cdot 10^{24}$.<br>
                            d) <strong>$\text{CH}_4$</strong> ($M = 16\text{ g/mol}$): $N_{\text{moléculas}} = 3,09 \cdot 10^{24}$; $n = 5,135\text{ mol}$; $m = 82,16\text{ g}$.
                        </div>
                    `
                },
                {
                    titulo: "Sensibilidad de una microbalanza (Actividad 7)",
                    enunciado: `Las microbalanzas son instrumentos con una sensibilidad de $0,001\text{ mg}$. Si medimos la menor cantidad posible de hierro, ¿cuántos átomos de hierro tenemos? ¿Y si fuera de diamante? ¿Y si fuera de oro?`,
                    solucion: `
                        <div class='paso'>
                            $m = 0,001\text{ mg} = 10^{-6}\text{ g}$.<br>
                            - Hierro ($M = 55,85\text{ g/mol}$): $N = \frac{10^{-6}}{55,85} \cdot 6,022 \cdot 10^{23} = 1,08 \cdot 10^{16}$ átomos.<br>
                            - Diamante (C, $M = 12\text{ g/mol}$): $N = \frac{10^{-6}}{12} \cdot 6,022 \cdot 10^{23} = 5,02 \cdot 10^{16}$ átomos.<br>
                            - Oro ($M = 197\text{ g/mol}$): $N = \frac{10^{-6}}{197} \cdot 6,022 \cdot 10^{23} = 3,06 \cdot 10^{15}$ átomos.
                        </div>
                    `
                },
                {
                    titulo: "Calcinación del aluminio (Actividad 8)",
                    enunciado: `Calcula la masa de óxido de aluminio que se obtiene de la calcinación de $5,5\text{ g}$ de este metal.`,
                    solucion: `
                        <div class='paso'>
                            Reacción ajustada: $4\,\text{Al} + 3\,\text{O}_2 \rightarrow 2\,\text{Al}_2\text{O}_3$.<br>
                            $n_{\text{Al}} = \frac{5,5\text{ g}}{27\text{ g/mol}} = 0,2037\text{ mol}$.<br>
                            $n_{\text{Al}_2\text{O}_3} = 0,2037 \cdot \frac{2}{4} = 0,1019\text{ mol}$.<br>
                            $m_{\text{Al}_2\text{O}_3} = 0,1019\text{ mol} \cdot 102\text{ g/mol} = 10,39\text{ g}$.
                        </div>
                    `
                },
                {
                    titulo: "Combustión de una bombona de butano (Actividad 9)",
                    enunciado: `La combustión de un compuesto orgánico produce $\text{CO}_2$ y agua. Halla la masa de oxígeno que reacciona con el butano de una botella de $13,4\text{ kg}$ y las masas de dióxido de carbono y de agua obtenidas.`,
                    solucion: `
                        <div class='paso'>
                            Reacción: $2\,\text{C}_4\text{H}_{10} + 13\,\text{O}_2 \rightarrow 8\,\text{CO}_2 + 10\,\text{H}_2\text{O}$.<br>
                            $n_{\text{C}_4\text{H}_{10}} = \frac{13\,400\text{ g}}{58\text{ g/mol}} = 231,03\text{ mol}$.<br>
                            - $m_{\text{O}_2} = 231,03 \cdot \frac{13}{2} \cdot 32 = 48\,055\text{ g} = 48,06\text{ kg}$.<br>
                            - $m_{\text{CO}_2} = 231,03 \cdot \frac{8}{2} \cdot 44 = 40\,662\text{ g} = 40,66\text{ kg}$.<br>
                            - $m_{\text{H}_2\text{O}} = 231,03 \cdot \frac{10}{2} \cdot 18 = 20\,793\text{ g} = 20,79\text{ kg}$.
                        </div>
                    `
                },
                {
                    titulo: "Neutralización de hidróxido de magnesio (Actividad 10)",
                    enunciado: `Se desea neutralizar $3\text{ g}$ de hidróxido de magnesio ($\text{Mg(OH)}_2$) con ácido nítrico ($\text{HNO}_3$) de concentración $0,15\text{ M}$. ¿Qué volumen de ácido es necesario si se obtiene nitrato de magnesio ($\text{Mg(NO}_3)_2$) y agua?`,
                    solucion: `
                        <div class='paso'>
                            Reacción: $\text{Mg(OH)}_2 + 2\,\text{HNO}_3 \rightarrow \text{Mg(NO}_3)_2 + 2\,\text{H}_2\text{O}$.<br>
                            $n_{\text{Mg(OH)}_2} = \frac{3\text{ g}}{58,3\text{ g/mol}} = 0,0515\text{ mol}$.<br>
                            $n_{\text{HNO}_3} = 2 \cdot 0,0515 = 0,103\text{ mol}$.<br>
                            $V = \frac{0,103\text{ mol}}{0,15\text{ M}} = 0,686\text{ L} = 686\text{ mL}$.
                        </div>
                    `
                },
                {
                    titulo: "Reacción de aluminio con ácido clorhídrico (Actividad 11)",
                    enunciado: `¿Cuánta masa de aluminio ($\text{Al}$) reacciona con $150\text{ mL}$ de $\text{HCl}$ $0,2\text{ M}$ para producir $\text{AlCl}_3$ y $\text{H}_2$ gaseoso?`,
                    solucion: `
                        <div class='paso'>
                            Reacción: $2\,\text{Al} + 6\,\text{HCl} \rightarrow 2\,\text{AlCl}_3 + 3\,\text{H}_2$.<br>
                            $n_{\text{HCl}} = 0,2\text{ M} \cdot 0,15\text{ L} = 0,03\text{ mol}$.<br>
                            $n_{\text{Al}} = 0,03 \cdot \frac{2}{6} = 0,01\text{ mol}$.<br>
                            $m_{\text{Al}} = 0,01\text{ mol} \cdot 27\text{ g/mol} = 0,27\text{ g}$.
                        </div>
                    `
                },
                {
                    titulo: "Gases conectados mediante espita (Actividad 12)",
                    enunciado: `Dos recipientes de $50\text{ L}$ conectados con una espita contienen $3\text{ kg}$ de oxígeno ($\text{O}_2$) y $3\text{ kg}$ de nitrógeno ($\text{N}_2$), ambos a $25\,^\circ\text{C}$. ¿Qué presión tendrá cada uno antes y después de abrir la llave?`,
                    solucion: `
                        <div class='paso'>
                            $T = 298\text{ K}$.<br>
                            - Antes de abrir ($V = 50\text{ L}$):<br>
                              $n_{\text{O}_2} = \frac{3000}{32} = 93,75\text{ mol} \Rightarrow p_{\text{O}_2} = \frac{93,75 \cdot 0,082 \cdot 298}{50} = 45,82\text{ atm}$.<br>
                              $n_{\text{N}_2} = \frac{3000}{28} = 107,14\text{ mol} \Rightarrow p_{\text{N}_2} = \frac{107,14 \cdot 0,082 \cdot 298}{50} = 52,36\text{ atm}$.<br>
                            - Después de abrir ($V_{\text{total}} = 100\text{ L}$):<br>
                              $p_{\text{O}_2} = 22,91\text{ atm}$, $p_{\text{N}_2} = 26,18\text{ atm}$, $p_{\text{total}} = 49,09\text{ atm}$.
                        </div>
                    `
                },
                {
                    titulo: "Temperatura máxima de un espray de butano (Actividad 13)",
                    enunciado: `Un espray de $300\text{ mL}$ contiene $72,5\text{ g}$ de butano ($\text{C}_4\text{H}_{10}$). Si la presión máxima que soporta es de $150\text{ bares}$, ¿cuál es la máxima temperatura a la que puede estar expuesto?`,
                    solucion: `
                        <div class='paso'>
                            $p = \frac{150}{1,013} = 148,08\text{ atm}$; $V = 0,3\text{ L}$; $n = \frac{72,5}{58} = 1,25\text{ mol}$.<br>
                            $T = \frac{p \cdot V}{n \cdot R} = \frac{148,08 \cdot 0,3}{1,25 \cdot 0,082} = 433,4\text{ K} = 160,4\,^\circ\text{C}$.
                        </div>
                    `
                },
                {
                    titulo: "Volumen de almacenamiento de aire en CN (Actividad 14)",
                    enunciado: `¿Qué volumen es necesario para almacenar $10\text{ T}$ de aire en CN? Ten en cuenta que la composición del aire es $79\%$ nitrógeno ($\text{N}_2$) y $21\%$ oxígeno ($\text{O}_2$).`,
                    solucion: `
                        <div class='paso'>
                            Masa molar media del aire: $M_{\text{aire}} = 0,79 \cdot 28 + 0,21 \cdot 32 = 28,84\text{ g/mol}$.<br>
                            $n = \frac{10^7\text{ g}}{28,84\text{ g/mol}} = 346\,740,6\text{ mol}$.<br>
                            $V = n \cdot 22,4\text{ L/mol} = 7,77 \cdot 10^6\text{ L} = 7767\text{ m}^3$.
                        </div>
                    `
                },
                {
                    titulo: "Combustión de un depósito de gasolina (Actividad 15)",
                    enunciado: `El octano ($\text{C}_8\text{H}_{18}$) es el principal componente de la gasolina. Determina el volumen de $\text{O}_2$ consumido y de $\text{CO}_2$ emitido en la combustión de un depósito de $50\text{ L}$ de gasolina (solo octano) (densidad: $\rho_{\text{C}_8\text{H}_{18}} = 703\text{ kg}\cdot\text{m}^{-3}$).`,
                    solucion: `
                        <div class='paso'>
                            Reacción: $2\,\text{C}_8\text{H}_{18} + 25\,\text{O}_2 \rightarrow 16\,\text{CO}_2 + 18\,\text{H}_2\text{O}$.<br>
                            $m = 0,703\text{ kg/L} \cdot 50\text{ L} = 35\,150\text{ g}$.<br>
                            $n_{\text{C}_8\text{H}_{18}} = \frac{35\,150}{114} = 308,33\text{ mol}$.<br>
                            En CN ($22,4\text{ L/mol}$):<br>
                            - $V_{\text{O}_2} = 308,33 \cdot \frac{25}{2} \cdot 22,4 = 86\,333\text{ L}$.<br>
                            - $V_{\text{CO}_2} = 308,33 \cdot \frac{16}{2} \cdot 22,4 = 55\,253\text{ L}$.
                        </div>
                    `
                },
                {
                    titulo: "Obtención de hidrógeno a partir de cinc (Actividad 16)",
                    enunciado: `Indica qué masa de cinc ha sido necesario añadir a una disolución de ácido clorhídrico ($\text{HCl}$), sabiendo que se han obtenido $25\text{ litros}$ de hidrógeno medidos a $700\text{ mmHg}$ y $35\,^\circ\text{C}$ según la reacción:<br>
                    $\text{Zn} + 2\,\text{HCl} \rightarrow \text{ZnCl}_2 + \text{H}_2$`,
                    solucion: `
                        <div class='paso'>
                            $p = \frac{700}{760} = 0,921\text{ atm}$; $T = 308\text{ K}$.<br>
                            $n_{\text{H}_2} = \frac{p \cdot V}{R \cdot T} = \frac{0,921 \cdot 25}{0,082 \cdot 308} = 0,9117\text{ mol}$.<br>
                            $n_{\text{Zn}} = 0,9117\text{ mol} \Rightarrow m_{\text{Zn}} = 0,9117 \cdot 65,38 = 59,61\text{ g}$.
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
                    enunciado: `Determina los niveles energéticos de $\text{CO}_2$, $\text{HCN}$, butano ($\text{C}_4\text{H}_{10}$) y etileno ($\text{CH}_2=\text{CH}_2$). Utiliza el diagrama de Lewis para obtener los tipos de enlace.`,
                    solucion: `
                        <div class='paso'>
                            Usando las energías de enlace de la unidad (en $\text{kJ}\cdot\text{mol}^{-1}$):<br>
                            - $\text{CO}_2$ ($\text{O}=\text{C}=\text{O}$): $E = 2 \cdot (-802) = -1604\text{ kJ}\cdot\text{mol}^{-1}$.<br>
                            - $\text{HCN}$ ($\text{H}-\text{C}\equiv\text{N}$): $E = (-414) + (-891) = -1305\text{ kJ}\cdot\text{mol}^{-1}$.<br>
                            - Butano ($3\,\text{C}-\text{C}$ y $10\,\text{C}-\text{H}$): $E = 3(-347) + 10(-414) = -5181\text{ kJ}\cdot\text{mol}^{-1}$.<br>
                            - Etileno ($1\,\text{C}=\text{C}$ y $4\,\text{C}-\text{H}$): $E = (-620) + 4(-414) = -2276\text{ kJ}\cdot\text{mol}^{-1}$.
                        </div>
                    `
                },
                {
                    titulo: "Diagramas energéticos: endotérmicas y exotérmicas (Actividad 19)",
                    enunciado: `Para las siguientes reacciones realiza un diagrama energético e indica si son endotérmicas o exotérmicas. ¿Podemos utilizar algunas como combustible?<br>
                    a) $\text{C}_2\text{H}_4 + \text{H}_2 \rightarrow \text{C}_2\text{H}_6 \quad Q = -132\text{ kJ}$<br>
                    b) $2\,\text{C}_4\text{H}_{10} + 13\,\text{O}_2 \rightarrow 8\,\text{CO}_2 + 10\,\text{H}_2\text{O} \quad Q = -2878,9\text{ kJ}$<br>
                    c) $2\,\text{NH}_3 \rightarrow \text{N}_2 + 3\,\text{H}_2 \quad Q = +92,4\text{ kJ}$<br>
                    d) $\text{HCl} + \text{NaOH} \rightarrow \text{NaCl} + \text{H}_2\text{O} \quad Q = -57,3\text{ kJ}$`,
                    solucion: `
                        <div class='paso'>
                            - a) <strong>Exotérmica</strong> ($Q < 0$, productos por debajo de reactivos).<br>
                            - b) <strong>Exotérmica</strong> ($Q < 0$). Se utiliza como combustible (butano) por la gran cantidad de calor desprendido.<br>
                            - c) <strong>Endotérmica</strong> ($Q > 0$, productos por encima de reactivos).<br>
                            - d) <strong>Exotérmica</strong> ($Q < 0$).
                        </div>
                    `
                },
                {
                    titulo: "Calor de hidrogenación del propeno (Actividad 20)",
                    enunciado: `Calcula qué cantidad de calor se absorbe o desprende en la hidrogenación de $1\text{ g}$ de propeno para obtener propano según la reacción:<br>
                    $\text{CH}_2=\text{CH}-\text{CH}_3 + \text{H}_2 \rightarrow \text{CH}_3-\text{CH}_2-\text{CH}_3$`,
                    solucion: `
                        <div class='paso'>
                            Enlaces rotos/formados netos: se rompe $1\,\text{C}=\text{C}$ ($620$) y $1\,\text{H}-\text{H}$ ($436$), y se forma $1\,\text{C}-\text{C}$ ($347$) y $2\,\text{C}-\text{H}$ ($2 \cdot 414$).<br>
                            $Q_{\text{molar}} = E_{\text{prod}} - E_{\text{react}} = [-347 + 2(-414)] - [-620 - 436] = -1175 - (-1056) = -119\text{ kJ/mol}$.<br>
                            Para $1\text{ g}$ de propeno ($M = 42\text{ g/mol}$): $n = \frac{1}{42}\text{ mol} \Rightarrow Q = -\frac{119}{42} = -2,83\text{ kJ}$ (se desprenden).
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
                    enunciado: `Aplica la teoría de Arrhenius al ácido nítrico ($\text{HNO}_3$), al ácido sulfúrico ($\text{H}_2\text{SO}_4$) y al hidróxido de estroncio ($\text{Sr(OH)}_2$).`,
                    solucion: `
                        <div class='paso'>
                            - $\text{HNO}_3(aq) \rightarrow \text{H}^+(aq) + \text{NO}_3^-(aq)$ (ácido)<br>
                            - $\text{H}_2\text{SO}_4(aq) \rightarrow 2\,\text{H}^+(aq) + \text{SO}_4^{2-}(aq)$ (ácido)<br>
                            - $\text{Sr(OH)}_2(aq) \rightarrow \text{Sr}^{2+}(aq) + 2\,\text{OH}^-(aq)$ (base)
                        </div>
                    `
                },
                {
                    titulo: "pH de disolución de cloruro de hidrógeno (Actividad 23)",
                    enunciado: `Determina el pH de disolver $3\text{ g}$ de cloruro de hidrógeno en $150\text{ mL}$ de agua.`,
                    solucion: `
                        <div class='paso'>
                            $n_{\text{HCl}} = \frac{3\text{ g}}{36,5\text{ g/mol}} = 0,0822\text{ mol}$.<br>
                            $[\text{H}^+] = [\text{HCl}] = \frac{0,0822\text{ mol}}{0,15\text{ L}} = 0,548\text{ M}$.<br>
                            $\text{pH} = -\log(0,548) = 0,26$.
                        </div>
                    `
                },
                {
                    titulo: "pH de disolución de hidróxido de sodio (Actividad 24)",
                    enunciado: `¿Cuál es el pH al añadir $5\text{ g}$ de hidróxido de sodio a $200\text{ mL}$ de agua?`,
                    solucion: `
                        <div class='paso'>
                            $n_{\text{NaOH}} = \frac{5\text{ g}}{40\text{ g/mol}} = 0,125\text{ mol}$.<br>
                            $[\text{OH}^-] = \frac{0,125\text{ mol}}{0,2\text{ L}} = 0,625\text{ M}$.<br>
                            $\text{pOH} = -\log(0,625) = 0,204 \Rightarrow \text{pH} = 14 - 0,204 = 13,80$.
                        </div>
                    `
                },
                {
                    titulo: "Concentración de hidrones a partir del pH (Actividad 25)",
                    enunciado: `El pH de una disolución es $3,5$. ¿Es ácida o básica? Calcula la concentración de hidrones. En estas condiciones, ¿existen $\text{OH}^-$ en la disolución?`,
                    solucion: `
                        <div class='paso'>
                            Como $\text{pH} = 3,5 < 7$, es una disolución <strong>ácida</strong>.<br>
                            $[\text{H}^+] = 10^{-3,5} = 3,16 \cdot 10^{-4}\text{ M}$.<br>
                            Sí existen iones $\text{OH}^-$ en pequeña proporción debido al equilibrio del agua ($\text{pOH} = 10,5 \Rightarrow [\text{OH}^-] = 3,16 \cdot 10^{-11}\text{ M}$).
                        </div>
                    `
                },
                {
                    titulo: "Neutralización de ácido nítrico con KOH (Actividad 28)",
                    enunciado: `Se desea neutralizar $200\text{ mL}$ de disolución $0,2\text{ M}$ de ácido nítrico ($\text{HNO}_3$). ¿Qué masa de hidróxido de potasio ($\text{KOH}$) necesitaremos?`,
                    solucion: `
                        <div class='paso'>
                            Reacción: $\text{HNO}_3 + \text{KOH} \rightarrow \text{KNO}_3 + \text{H}_2\text{O}$.<br>
                            $n_{\text{KOH}} = n_{\text{HNO}_3} = 0,2\text{ M} \cdot 0,2\text{ L} = 0,04\text{ mol}$.<br>
                            $m_{\text{KOH}} = 0,04\text{ mol} \cdot 56,1\text{ g/mol} = 2,24\text{ g}$.
                        </div>
                    `
                },
                {
                    titulo: "Obtención industrial de ácido sulfúrico desde pirita (Actividad 30)",
                    enunciado: `Asumiendo que todas las etapas tuviesen un rendimiento del $100\%$, determina qué masa de ácido sulfúrico se obtendría a partir de una tonelada de pirita.`,
                    solucion: `
                        <div class='paso'>
                            Estequiometría global: $4\,\text{FeS}_2 \rightarrow 8\,\text{SO}_2 \rightarrow 8\,\text{SO}_3 \rightarrow 8\,\text{H}_2\text{SO}_4$ (relación $1\text{ mol FeS}_2 : 2\text{ mol H}_2\text{SO}_4$).<br>
                            $n_{\text{FeS}_2} = \frac{10^6\text{ g}}{119,85\text{ g/mol}} = 8343,8\text{ mol}$.<br>
                            $n_{\text{H}_2\text{SO}_4} = 2 \cdot 8343,8 = 16\,687,5\text{ mol}$.<br>
                            $m_{\text{H}_2\text{SO}_4} = 16\,687,5 \cdot 98 = 1,635 \cdot 10^6\text{ g} = 1,635\text{ toneladas}$.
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
                                <td>a)</td><td>$\text{BaCl}_2 + \text{Na}_2\text{SO}_4 \rightarrow \text{NaCl} + \text{BaSO}_4$</td>
                                <td>b)</td><td>$\text{CH}_3\text{OH} + \text{O}_2 \rightarrow \text{CO}_2 + \text{H}_2\text{O}$</td>
                            </tr>
                            <tr>
                                <td>c)</td><td>$\text{Fe}_2\text{O}_3 + \text{CO} \rightarrow \text{Fe} + \text{CO}_2$</td>
                                <td>d)</td><td>$\text{Mg} + \text{H}_2\text{O} \rightarrow \text{Mg(OH)}_2 + \text{H}_2$</td>
                            </tr>
                            <tr>
                                <td>e)</td><td>$\text{HI} + \text{HIO}_3 \rightarrow \text{I}_2 + \text{H}_2\text{O}$</td>
                                <td>f)</td><td>$\text{O}_2 + \text{HCl} \rightarrow \text{Cl}_2 + \text{H}_2\text{O}$</td>
                            </tr>
                        </tbody>
                    </table>`,
                    solucion: `
                        <div class='paso'>
                            a) $\text{BaCl}_2 + \text{Na}_2\text{SO}_4 \rightarrow 2\,\text{NaCl} + \text{BaSO}_4$<br>
                            b) $2\,\text{CH}_3\text{OH} + 3\,\text{O}_2 \rightarrow 2\,\text{CO}_2 + 4\,\text{H}_2\text{O}$<br>
                            c) $\text{Fe}_2\text{O}_3 + 3\,\text{CO} \rightarrow 2\,\text{Fe} + 3\,\text{CO}_2$<br>
                            d) $\text{Mg} + 2\,\text{H}_2\text{O} \rightarrow \text{Mg(OH)}_2 + \text{H}_2$<br>
                            e) $5\,\text{HI} + \text{HIO}_3 \rightarrow 3\,\text{I}_2 + 3\,\text{H}_2\text{O}$<br>
                            f) $\text{O}_2 + 4\,\text{HCl} \rightarrow 2\,\text{Cl}_2 + 2\,\text{H}_2\text{O}$
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 3: Leyes ponderales con cobalto y oxígeno",
                    enunciado: `En el laboratorio haces reaccionar cobalto con oxígeno y obtienes los siguientes resultados:<br>
                    <table class="tabla-ejercicios">
                        <thead>
                            <tr><th>Compuesto</th><th>$m_{\text{Co}}$ (g)</th><th>$m_{\text{Compuesto}}$ (g)</th></tr>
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
                            a) $m_{\text{O}} = m_{\text{Compuesto}} - m_{\text{Co}} = 14,4\text{ g};\; 24,0\text{ g};\; 72,0\text{ g};\; 20,8\text{ g};\; 128,0\text{ g}$.<br>
                            b) <strong>Tres compuestos</strong> (A = B; C = E; D).
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 4: Moles y masa de hierro",
                    enunciado: `¿Qué masa de hierro hay en $2,5\text{ mol}$ de $\text{Fe}$? ¿Cuántos moles de hierro hay en $2,5\text{ gramos}$ de $\text{Fe}$?`,
                    solucion: `
                        <div class='paso'>
                            $m_{\text{Fe}} = 139,63\text{ g Fe}$; $n_{\text{Fe}} = 0,0448\text{ mol Fe}$.
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 5: Comparación de masa y volumen en CN",
                    enunciado: `¿Dónde hay más masa: en $2,11 \cdot 10^{24}$ moléculas de $\text{NH}_3$ o de $\text{CO}_2$? ¿Qué volumen ocuparían en CN?`,
                    solucion: `
                        <div class='paso'>
                            $m_{\text{NH}_3} = 59,56\text{ g NH}_3$; $m_{\text{CO}_2} = 154,17\text{ g CO}_2$ (hay más masa en el $\text{CO}_2$); $V_{\text{NH}_3} = V_{\text{CO}_2} = 78,4\text{ L}$ (CN).
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 6: Comparación de moléculas y átomos de H",
                    enunciado: `Se toman $20\text{ g}$ de $\text{H}_3\text{PO}_4$, $\text{HPO}_3$, $\text{H}_2\text{SO}_4$, $\text{HI}$. ¿Dónde hay más moléculas? ¿Y átomos de $\text{H}$?`,
                    solucion: `
                        <div class='paso'>
                            Más moléculas: $\text{HPO}_3$; más hidrógenos: $\text{H}_3\text{PO}_4$.
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 7: Masa molar de un compuesto",
                    enunciado: `¿Cuál es la masa molar de un compuesto en el que $2,11 \cdot 10^{24}$ moléculas poseen una masa de $224,24\text{ g}$?`,
                    solucion: `
                        <div class='paso'>
                            $M(\text{comp}) = 64\text{ g}\cdot\text{mol}^{-1}$.
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 8: Reducción de óxido de hierro(III)",
                    enunciado: `¿Qué masa de óxido de hierro(III) necesitamos para producir $5\text{ kg}$ de hierro según esta reacción?<br>
                    $\text{Fe}_2\text{O}_3(s) + \text{CO}(g) \rightarrow \text{Fe}(s) + \text{CO}_2(g)$`,
                    solucion: `
                        <div class='paso'>
                            Reacción ajustada: $\text{Fe}_2\text{O}_3(s) + 3\,\text{CO}(g) \rightarrow 2\,\text{Fe}(s) + 3\,\text{CO}_2(g)$.<br>
                            $m_{\text{Fe}_2\text{O}_3} = 7,15\text{ kg Fe}_2\text{O}_3$.
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 9: Reacción de aluminio con ácido clorhídrico",
                    enunciado: `Se ha hecho reaccionar $3,24\text{ g}$ de aluminio según la reacción:<br>
                    $\text{Al}(s) + \text{HCl}(ac) \rightarrow \text{AlCl}_3(ac) + \text{H}_2(g)$.<br>
                    a) ¿Qué volumen de $\text{H}_2$ se ha obtenido en CS?<br>
                    b) ¿Qué volumen de disolución $\text{HCl}$ $2\text{ M}$ se ha utilizado?`,
                    solucion: `
                        <div class='paso'>
                            a) $V_{\text{H}_2} = 4,4\text{ L}$; b) $V_{\text{HCl}} = 180\text{ mL}$.
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 10: Concentración molar de nitrato de calcio",
                    enunciado: `Se disuelven $4\text{ g}$ de nitrato de calcio ($\text{Ca(NO}_3)_2$) en $300\text{ cc}$ de agua. ¿Qué concentración molar se obtiene?`,
                    solucion: `
                        <div class='paso'>
                            $[\text{Ca(NO}_3)_2] = 8,1 \cdot 10^{-2}\text{ M}$.
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 11: Moles y masa molar en disolución",
                    enunciado: `¿Cuántos moles hay y cuál es la masa molar de un compuesto si al disolver $15\text{ g}$ en $250\text{ mL}$ se obtiene una disolución $0,5\text{ M}$?`,
                    solucion: `
                        <div class='paso'>
                            $n = 0,125\text{ mol}$; $M_{\text{molar}} = 120\text{ g}\cdot\text{mol}^{-1}$.
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 12: Volumen de nitrógeno en CN",
                    enunciado: `¿Qué volumen ocupan $20\text{ g}$ de nitrógeno ($\text{N}_2$) en CN?`,
                    solucion: `
                        <div class='paso'>
                            $V = 15,99\text{ L}$.
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 13: Partículas de gas en un espray",
                    enunciado: `¿Cuántas partículas de gas hay en un espray de $200\text{ mL}$ si está a una presión de $4\text{ atm}$ y $25\,^\circ\text{C}$?`,
                    solucion: `
                        <div class='paso'>
                            $N = 1,97 \cdot 10^{22}$ partículas.
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 14: Moles y masa molar de un gas",
                    enunciado: `A $15\,^\circ\text{C}$ y $1,2\text{ atm}$ de presión, $40\text{ g}$ de un gas ocupan un volumen de $49,2\text{ L}$. ¿Cuántos moles de gas se tienen? ¿Cuál es la masa molar del gas?`,
                    solucion: `
                        <div class='paso'>
                            $n = 2,5\text{ mol}$; $M(\text{X}) = 16\text{ g}\cdot\text{mol}^{-1}$.
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 15: Neutralización de hidróxido de calcio",
                    enunciado: `¿Qué masa de hidróxido de calcio ($\text{Ca(OH)}_2$) reacciona con $15\text{ mL}$ de ácido nítrico ($\text{HNO}_3$) $0,2\text{ M}$?<br>
                    $\text{HNO}_3(aq) + \text{Ca(OH)}_2(aq) \rightarrow \text{Ca(NO}_3)_2(aq) + \text{H}_2\text{O}(l)$`,
                    solucion: `
                        <div class='paso'>
                            $m_{\text{Ca(OH)}_2} = 0,11\text{ g}$.
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 16: Neutralización de carbonato de potasio",
                    enunciado: `Si al neutralizar carbonato de potasio ($\text{K}_2\text{CO}_3$) con ácido clorhídrico se obtiene un volumen de $\text{CO}_2$ de $200\text{ mL}$ en CN, ¿qué masa de carbonato y qué volumen de ácido $0,4\text{ M}$ se ha utilizado?<br>
                    $\text{K}_2\text{CO}_3(s) + \text{HCl}(ac) \rightarrow \text{KCl}(ac) + \text{H}_2\text{O}(l) + \text{CO}_2(g)$`,
                    solucion: `
                        <div class='paso'>
                            $m_{\text{K}_2\text{CO}_3} = 1,234\text{ g}$; $V_{\text{HCl}} = 44,6\text{ mL}$.
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 18: Completar gráficas termoquímicas",
                    enunciado: `Completa la gráfica termoquímica en cada caso a partir de los datos indicados. Indica si es endotérmica o exotérmica:<br>
                    a) Reactivos en $E = 250\text{ kJ}\cdot\text{mol}^{-1}$, $Q = -150\text{ kJ}$.<br>
                    b) Productos en $E = 300\text{ kJ}\cdot\text{mol}^{-1}$, $Q = 250\text{ kJ}$.`,
                    solucion: `
                        <div class='paso'>
                            a) $E_{\text{productos}} = 250 - 150 = 100\text{ kJ}\cdot\text{mol}^{-1}$. Proceso <strong>exotérmico</strong>.<br>
                            b) $E_{\text{reactivos}} = 300 - 250 = 50\text{ kJ}\cdot\text{mol}^{-1}$. Proceso <strong>endotérmico</strong>.
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 19: Fotosíntesis y respiración",
                    enunciado: `Realiza un diagrama energético para la fotosíntesis si se absorben $2813,1\text{ kJ}$ según la reacción:<br>
                    $6\,\text{CO}_2(g) + 6\,\text{H}_2\text{O}(l) \rightarrow \text{C}_6\text{H}_{12}\text{O}_6(s) + 6\,\text{O}_2(g)$<br>
                    El camino inverso es la respiración. ¿Cuál es su diagrama energético y qué calor se pone de manifiesto?`,
                    solucion: `
                        <div class='paso'>
                            La fotosíntesis es endotérmica ($Q = +2813,1\text{ kJ}$, productos más altos que reactivos). La respiración es el proceso inverso y exotérmico, desprendiendo $Q = -2813,1\text{ kJ}$.
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 20: Energías de enlace en la síntesis del amoniaco",
                    enunciado: `Dadas estas energías en $\text{kJ}\cdot\text{mol}^{-1}$ de enlace: $\text{H}-\text{H}: 436$; $\text{N}\equiv\text{N}: 946$; $\text{N}-\text{H}: 390$, calcula:<br>
                    a) Las energías de los compuestos $\text{N}_2$, $\text{H}_2$, $\text{NH}_3$.<br>
                    b) Determina la energía implicada en la formación del amoniaco ($\text{NH}_3$): $\text{N}_2(g) + 3\,\text{H}_2(g) \rightarrow 2\,\text{NH}_3(g)$.<br>
                    c) ¿Es un proceso que absorbe o que desprende calor?`,
                    solucion: `
                        <div class='paso'>
                            a) $E(\text{N}_2) = -946\text{ kJ}\cdot\text{mol}^{-1}$; $E(\text{H}_2) = -436\text{ kJ}\cdot\text{mol}^{-1}$; $E(\text{NH}_3) = -1170\text{ kJ}\cdot\text{mol}^{-1}$.<br>
                            b) $Q = -86\text{ kJ}$ (para $2\text{ mol}$ de $\text{NH}_3$, es decir, $-43\text{ kJ}\cdot\text{mol}^{-1}$).<br>
                            c) Desprende calor (exotérmico).
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 23: pH de disolución de HCl",
                    enunciado: `¿Qué pH posee una disolución $0,2\text{ M}$ de $\text{HCl}$?`,
                    solucion: `
                        <div class='paso'>
                            $\text{pH} = 0,7$.
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 24: Neutralización de ácido nítrico",
                    enunciado: `Se han vertido $12\text{ mL}$ de $\text{HNO}_3$ $0,15\text{ M}$. ¿Qué masa de hidróxido de potasio ($\text{KOH}$) se necesita para neutralizarla?`,
                    solucion: `
                        <div class='paso'>
                            $m_{\text{KOH}} = 0,10\text{ g}$.
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 26: Obtención de amoniaco (Proceso Haber-Bosch)",
                    enunciado: `Se desea obtener $50\text{ L}$ de amoniaco a $1,2\text{ atm}$ y $80\,^\circ\text{C}$ según el proceso Haber-Bosch. ¿Qué masa de nitrógeno e hidrógeno es necesaria? ¿Qué volumen de cada gas se ha utilizado en las mismas condiciones?`,
                    solucion: `
                        <div class='paso'>
                            $m_{\text{N}_2} = 29,02\text{ g}$; $m_{\text{H}_2} = 6,22\text{ g}$; $V_{\text{N}_2} = 25\text{ L}$; $V_{\text{H}_2} = 75\text{ L}$.
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 28: Formación de sulfuro de hierro(II)",
                    enunciado: `¿Qué masa de sulfuro de hierro se forma al reaccionar $50\text{ g}$ de hierro ($\text{Fe}$) con azufre ($\text{S}$) en exceso si se obtiene sulfuro de hierro(II) ($\text{FeS}$)? ¿Qué cantidad de masa de azufre se ha utilizado?`,
                    solucion: `
                        <div class='paso'>
                            $m_{\text{FeS}} = 78,65\text{ g}$; $m_{\text{S}} = 28,65\text{ g}$.
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 29: Cálculo de energía de enlace H-O",
                    enunciado: `Halla la energía de enlace $\text{H}-\text{O}$ sabiendo que la energía desprendida en la formación de agua según la siguiente reacción es de $-481\text{ kJ}$, y que la energía de enlace para $\text{H}-\text{H}$ es de $-436\text{ kJ}\cdot\text{mol}^{-1}$ y para $\text{O}=\text{O}$ es de $-499\text{ kJ}\cdot\text{mol}^{-1}$:<br>
                    $2\,\text{H}_2(g) + \text{O}_2(g) \rightarrow 2\,\text{H}_2\text{O}(g)$`,
                    solucion: `
                        <div class='paso'>
                            $E_{\text{H}-\text{O}} = -463\text{ kJ}\cdot\text{mol}^{-1}$.
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 30: Calor de formación del cloruro de hidrógeno",
                    enunciado: `Calcula el calor implicado en la reacción entre el hidrógeno y el cloro para obtener cloruro de hidrógeno:<br>
                    $\text{H}_2(g) + \text{Cl}_2(g) \rightarrow 2\,\text{HCl}(g)$<br>
                    Si las energías de enlace son, en $\text{kJ}\cdot\text{mol}^{-1}$: $\text{H}-\text{H}: 436$; $\text{Cl}-\text{Cl}: 244$; $\text{H}-\text{Cl}: 430$.`,
                    solucion: `
                        <div class='paso'>
                            $Q = -180\text{ kJ}$ (por cada $2\text{ mol}$ de $\text{HCl}$ formados).
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 31: Combustión de pentano",
                    enunciado: `Un recipiente con pentano (densidad $626\text{ kg/m}^3$) se pone a arder desprendiendo $1500\text{ L}$ de $\text{CO}_2$ medidos a $1,2\text{ atm}$ y $55\,^\circ\text{C}$. ¿Qué volumen de pentano había en el recipiente?`,
                    solucion: `
                        <div class='paso'>
                            $V_{\text{C}_5\text{H}_{12}} = 1,5\text{ L}$.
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
                            <tr><th>Compuesto</th><th>$m_{\text{Cl}}$ (g)</th><th>$m_{\text{O}}$ (g)</th></tr>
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
                            a) Cuatro compuestos ($\text{A}=\text{F}=\text{G}$; $\text{B}=\text{D}$; $\text{C}$ y $\text{E}$), aplicando la ley de las proporciones definidas.<br>
                            b) $m_{\text{Cl}}(\text{A}) = 4,43\text{ g}$; $m_{\text{Cl}}(\text{B}) = 0,633\text{ g}$; $m_{\text{Cl}}(\text{C}) = 1,477\text{ g}$; $m_{\text{Cl}}(\text{E}) = 0,886\text{ g}$.<br>
                            c) Se obtiene una relación de números enteros sencillos (ley de las proporciones múltiples de Dalton: $7 : 1 : 2,33 : 1,4 \rightarrow 21 : 3 : 7 : 4,2$, o respecto a $0,633$: $7 : 1 : 2,33 : 1,4$).
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 33: Átomos de oxígeno en ácidos",
                    enunciado: `¿Cuántos átomos de oxígeno hay en $100\text{ g}$ de $\text{H}_2\text{SO}_4$? ¿Y si fueran de $\text{H}_3\text{PO}_4$? ¿Y de $\text{HClO}_3$?`,
                    solucion: `
                        <div class='paso'>
                            $\text{H}_2\text{SO}_4$: $4,1 \cdot N_A$; $\text{H}_3\text{PO}_4$: $4,1 \cdot N_A$; $\text{HClO}_3$: $3,55 \cdot N_A$.
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 34: Átomos de sodio en cloruro de sodio",
                    enunciado: `Para obtener $7,2 \cdot 10^{22}$ átomos de sodio, ¿qué masa de cloruro de sodio ($\text{NaCl}$) debes tomar? ¿Cuál es la masa de todos esos átomos de sodio?`,
                    solucion: `
                        <div class='paso'>
                            $m_{\text{NaCl}} = 7\text{ g}$; $m_{\text{Na}} = 2,75\text{ g}$.
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 35: Burbujas en los refrescos",
                    enunciado: `Las burbujas de los refrescos se producen al acidificar una disolución de bicarbonato de sodio, ya que este se convierte en ácido carbónico que después se descompone según la reacción global no ajustada:<br>
                    $\text{NaHCO}_3(aq) \rightarrow \text{Na}_2\text{CO}_3(aq) + \text{H}_2\text{O}(l) + \text{CO}_2(g)$<br>
                    Si un refresco lleva disueltos dos gramos de bicarbonato, ¿qué volumen de gas se producirá al abrir la botella a $20\,^\circ\text{C}$ y $750\text{ mmHg}$?`,
                    solucion: `
                        <div class='paso'>
                            Reacción ajustada: $2\,\text{NaHCO}_3(aq) \rightarrow \text{Na}_2\text{CO}_3(aq) + \text{H}_2\text{O}(l) + \text{CO}_2(g)$.<br>
                            $V = 0,29\text{ L}$.
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 36: Combustión de aluminio y magnesio",
                    enunciado: `Se queman $3\text{ g}$ de aluminio y otros $3\text{ g}$ de magnesio. ¿Qué masa produce cada uno de ellos? ¿Qué volumen de oxígeno en CN se ha utilizado?`,
                    solucion: `
                        <div class='paso'>
                            $m_{\text{Al}_2\text{O}_3} = 5,67\text{ g}$; $m_{\text{MgO}} = 4,98\text{ g}$; $V_{\text{O}_2} = 3,25\text{ L}$.
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 37: Diagramas energéticos",
                    enunciado: `Dibuja el diagrama energético de las reacciones (calores en $\text{kJ}\cdot\text{mol}^{-1}$):<br>
                    a) $\text{H}_2\text{O}(g) + \text{CO}(g) \rightarrow \text{H}_2(g) + \text{CO}_2(g) \quad Q = -6250$<br>
                    b) $\text{C}(s) + \text{CO}_2(g) \rightarrow 2\,\text{CO}(g) \quad Q = 14\,360$`,
                    solucion: `
                        <div class='paso'>
                            a) Exotérmica ($Q < 0$): el nivel de los productos está $6250\text{ kJ}\cdot\text{mol}^{-1}$ por debajo del de los reactivos.<br>
                            b) Endotérmica ($Q > 0$): el nivel de los productos está $14\,360\text{ kJ}\cdot\text{mol}^{-1}$ por encima del de los reactivos.
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 39: Reacción de ácido fosfórico con hidróxido de calcio",
                    enunciado: `El ácido fosfórico ($\text{H}_3\text{PO}_4$) se combina con hidróxido de calcio ($\text{Ca(OH)}_2$) para formar agua y fosfato de calcio ($\text{Ca}_3(\text{PO}_4)_2$). Escribe la ecuación ajustada para esta reacción y calcula la masa de $\text{Ca(OH)}_2$ que reacciona con $30,00\text{ g}$ del ácido.`,
                    solucion: `
                        <div class='paso'>
                            Ecuación ajustada: $2\,\text{H}_3\text{PO}_4 + 3\,\text{Ca(OH)}_2 \rightarrow \text{Ca}_3(\text{PO}_4)_2 + 6\,\text{H}_2\text{O}$.<br>
                            $m_{\text{Ca(OH)}_2} = 34,0\text{ g}$.
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 40: Neutralización de hidróxido de magnesio con HCl",
                    enunciado: `Se desea neutralizar $343\text{ g}$ (o $2\text{ g}$ según cálculo equivalente) de hidróxido de magnesio ($\text{Mg(OH)}_2$) con ácido clorhídrico $0,2\text{ M}$. ¿Qué volumen de ácido necesitamos?`,
                    solucion: `
                        <div class='paso'>
                            Reacción: $\text{Mg(OH)}_2 + 2\,\text{HCl} \rightarrow \text{MgCl}_2 + 2\,\text{H}_2\text{O}$.<br>
                            Solución indicada en el texto: $V_{\text{HCl}} = 343\text{ mL}$ (correspondiente a $2\text{ g}$ de $\text{Mg(OH)}_2$; si fuesen $343\text{ g}$, serían $58,8\text{ L}$).
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 41: Cálculo de pH de varias disoluciones",
                    enunciado: `Determina el pH de las siguientes disoluciones:<br>
                    a) $\text{HNO}_3$ $0,2\text{ M}$.<br>
                    b) $4\text{ g}$ de $\text{KOH}$ en $5\text{ L}$ de agua.<br>
                    c) $2\text{ g}$ de $\text{Ca(OH)}_2$ en $5\text{ L}$ de agua.`,
                    solucion: `
                        <div class='paso'>
                            a) $\text{pH} = 0,70$; b) $\text{pH} = 12,15$; c) $\text{pH} = 12$.
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 43: Combustión de una botella de butano",
                    enunciado: `El butano ($\text{C}_4\text{H}_{10}$) se vende en botellas de $12,5\text{ kg}$ y se utiliza para producir calor durante su combustión con oxígeno, de la que se obtiene dióxido de carbono y agua en fase gaseosa. Halla el volumen de dióxido de carbono y agua que genera una botella de butano a $740\text{ mmHg}$ de presión y a $20\,^\circ\text{C}$.`,
                    solucion: `
                        <div class='paso'>
                            $V_{\text{CO}_2} = 21\,272\text{ L}$; $V_{\text{H}_2\text{O}} = 26\,590\text{ L}$.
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
                    enunciado: `Tenemos un recipiente de $4\text{ L}$ de nitrógeno a $20\,^\circ\text{C}$ y $850\text{ mmHg}$ unido con una espita cerrada a otro recipiente de $6\text{ L}$ de oxígeno a $40\,^\circ\text{C}$ y $2\text{ atm}$.<br>
                    a) ¿Cuántos moles de cada uno de los gases tenemos? ¿Cuál es la masa de cada uno?<br>
                    b) Se abre la espita y se lleva el conjunto a $0\,^\circ\text{C}$. ¿Cuál es la presión en atmósferas de cada gas y la presión total del sistema en equilibrio?`,
                    solucion: `
                        <div class='paso'>
                            a) $n_{\text{N}_2} = 0,186\text{ mol}$; $m_{\text{N}_2} = 5,21\text{ g}$; $n_{\text{O}_2} = 0,468\text{ mol}$; $m_{\text{O}_2} = 14,98\text{ g}$.<br>
                            b) $p_{\text{N}_2} = 0,416\text{ atm}$; $p_{\text{O}_2} = 1,048\text{ atm}$; $p_t = 1,464\text{ atm}$.
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 45: Obtención de sulfuro de hidrógeno",
                    enunciado: `Una forma de obtener sulfuro de hidrógeno ($\text{H}_2\text{S}$), que huele a huevos podridos, consiste en colocar el sulfuro de hierro(II) ($\text{FeS}$) presente en la pirita en una disolución de ácido clorhídrico:<br>
                    $\text{FeS}(s) + \text{HCl}(aq) \rightarrow \text{FeCl}_2(aq) + \text{H}_2\text{S}(g)$<br>
                    Halla el volumen de gas medido a $18\,^\circ\text{C}$ y $780\text{ mmHg}$ obtenido a partir de $5\text{ g}$ de sulfuro de hierro.`,
                    solucion: `
                        <div class='paso'>
                            $V = 1,32\text{ L}$.
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 46: Detección de CO2 con agua de cal",
                    enunciado: `El agua de cal (disolución de hidróxido de calcio ($\text{Ca(OH)}_2$) en agua) se utiliza para identificar la presencia de $\text{CO}_2$ porque produce la precipitación del carbonato según la reacción:<br>
                    $\text{CO}_2(g) + \text{Ca(OH)}_2(aq) \rightarrow \text{CaCO}_3(s) + \text{H}_2\text{O}(l)$<br>
                    Si hemos obtenido $240\text{ mg}$ de $\text{CaCO}_3$, ¿qué volumen de $\text{CO}_2$ medido a $25\,^\circ\text{C}$ y $775\text{ mmHg}$ atravesó la disolución?`,
                    solucion: `
                        <div class='paso'>
                            $V = 0,0575\text{ L}$.
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 47: Detonación de TNT",
                    enunciado: `El TNT es un explosivo muy potente que descompone según la reacción:<br>
                    $2\,\text{C}_7\text{H}_5(\text{NO}_2)_3(s) \rightarrow 7\,\text{C}(s) + 7\,\text{CO}(g) + 3\,\text{N}_2(g) + 5\,\text{H}_2\text{O}(g)$<br>
                    ¿Qué volumen ocupan todos los gases a $500\,^\circ\text{C}$ y $740\text{ mmHg}$ si detonamos $10\text{ kg}$ de TNT?`,
                    solucion: `
                        <div class='paso'>
                            $V = 21,5\text{ m}^3$.
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 48: Basicidad de un ácido a partir de su pH",
                    enunciado: `Si el pH de una disolución $0,5\text{ M}$ de ácido es $0,22$, ¿es monoprótico, diprótico o triprótico?`,
                    solucion: `
                        <div class='paso'>
                            $[\text{H}^+] = 10^{-0,22} = 0,60\text{ M} > 0,5\text{ M}$ (y como disocia más de un protón por molécula), es <strong>diprótico</strong>.
                        </div>
                    `
                },
                {
                    titulo: "Actividad final 49: Mezcla de NaOH y HClO",
                    enunciado: `Si se añade $1\text{ g}$ de hidróxido de sodio ($\text{NaOH}$) a $50\text{ mL}$ de hidrogeno(oxidoclorato) ($\text{HClO}$) $0,25\text{ M}$, ¿se ha neutralizado la disolución? ¿Cuánto vale el pH final?`,
                    solucion: `
                        <div class='paso'>
                            No se ha neutralizado (hay exceso de base: $0,025\text{ mol NaOH}$ frente a $0,0125\text{ mol HClO}$). $\text{pH} = 12,1$ (o $13,4$ considerando disociación total del exceso de $\text{OH}^-$).
                        </div>
                    `
                }
            ]
        }
    }
};
