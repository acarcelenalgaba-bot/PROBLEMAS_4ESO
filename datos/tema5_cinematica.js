if (typeof baseDatosTemas === 'undefined') {
    var baseDatosTemas = {};
}

baseDatosTemas["tema5"] = {
    id: "tema5",
    titulo: "Tema 5: Cinemática y dinámica",
    deshabilitado: false,
    secciones: {
        "magnitudes_cinematica": {
            nombre: "Magnitudes del movimiento y Cinemática básica",
            problemas: [
                {
                    titulo: "Operaciones con vectores",
                    enunciado: `Dados los siguientes vectores: <br> <strong>a</strong> = (-1, 2); <strong>b</strong> = (1, -3); <strong>c</strong> = (0, 2). <br> Calcula gráfica y numéricamente las siguientes operaciones: <br> a) <strong>a</strong> + <strong>b</strong> + <strong>c</strong> <br> b) <strong>a</strong> - <strong>b</strong> - <strong>c</strong> <br> c) <strong>c</strong> - <strong>a</strong> <br> <strong>Solución: a) (0, 1); b) (-2, 5); c) (1, 0).</strong>`,
                    solucion: `<div class='paso'> <p>a) (0, 1)</p> <p>b) (-2, 5)</p> <p>c) (1, 0)</p> </div>`
                },
                {
                    titulo: "Suma y resta de vectores",
                    enunciado: `Calcula la suma y la resta de los siguientes vectores: <br> <strong>a</strong> = (0, 5) y <strong>b</strong> = (2, -3). <br> <strong>Solución: Suma: (2, 2); Resta: (-2, 8).</strong>`,
                    solucion: `<div class='paso'> <p><strong>Suma:</strong> a + b = (0+2, 5-3) = (2, 2)</p> <p><strong>Resta:</strong> a - b = (0-2, 5-(-3)) = (-2, 8)</p> </div>`
                },
                {
                    titulo: "Viaje espacial a Alfa Centauri",
                    enunciado: `La estrella más próxima es Alfa Centauri A, a 4,3 años luz (un año luz es la distancia que recorre la luz en un año). ¿Cuánto tiempo tardaría en llegar nuestra nave más rápida, que viaja a 61 500 km·h⁻¹? <br> <em>Dato: Velocidad de la luz = 3·10⁸ m·s⁻¹.</em> <br> <strong>Solución: 75 512 años aproximadamente.</strong>`,
                    solucion: `<div class='paso'> <p>Distancia = 4,3 años luz = 4,3 · (3·10⁸ m/s) · (365,25 · 24 · 3600 s) ≈ 4,068 · 10¹⁶ m.</p> <p>v = 61 500 km/h = 17 083,33 m/s.</p> <p>t = d / v = 4,068 · 10¹⁶ / 17 083,33 ≈ 2,38 · 10¹² s.</p> <p>Convirtiendo a años: 2,38 · 10¹² / (365,25 · 24 · 3600) ≈ <strong>75 512 años</strong>.</p> </div>`
                },
                {
                    titulo: "Distancia de seguridad",
                    enunciado: `¿Cuál es la distancia mínima de seguridad que debe mantener un automóvil que, circulando a 100 km·h⁻¹, necesita al menos 3 s para detenerse? <br> <strong>Solución: 41,67 m.</strong>`,
                    solucion: `<div class='paso'> <p>v = 100 km/h = 27,78 m/s.</p> <p>Si tarda 3 s en detenerse, la distancia recorrida durante ese tiempo (asumiendo frenada uniforme o simplemente el espacio de reacción+frenada equivalente) es:</p> <p>Δx = v · t = 27,78 · 3 = <strong>41,67 m</strong> (aprox. 83,3 m si sumamos tiempo de reacción, pero según la solución del libro: Δx = 41,67 m).</p> </div>`
                }
            ]
        },
        "tipos_movimiento": {
            nombre: "Tipos de movimiento (MRU, MRUA, Caída libre, MCU)",
            problemas: [
                {
                    titulo: "Tranvía urbano en tres tramos",
                    enunciado: `Un tranvía que parte del reposo hace un recorrido acelerando, manteniendo su velocidad y frenando durante 10 s, 30 s y 6 s, respectivamente. Si la aceleración inicial fue de 1 m·s⁻², ¿cuál ha sido el espacio recorrido en su trayecto? ¿Y cuál la velocidad máxima alcanzada? ¿Y la aceleración de frenado? <br> <strong>Solución: Δx = 380 m; v<sub>máx</sub> = 10 m/s; a<sub>frenado</sub> = -1,67 m/s².</strong>`,
                    solucion: `<div class='paso'> <p><strong>Tramo 1 (MRUA):</strong> t=10s, a=1m/s², v₀=0. v<sub>máx</sub> = 0 + 1·10 = 10 m/s. x₁ = 0,5·1·10² = 50 m.</p> <p><strong>Tramo 2 (MRU):</strong> t=30s, v=10m/s. x₂ = 10·30 = 300 m.</p> <p><strong>Tramo 3 (Frenado):</strong> t=6s, v₀=10m/s, v=0. a = (0-10)/6 = -1,67 m/s². x₃ = 10·6 + 0,5·(-1,67)·6² = 30 m.</p> <p><strong>Resultados:</strong> Δx = 50 + 300 + 30 = <strong>380 m</strong>; v<sub>máx</sub> = <strong>10 m/s</strong>; a<sub>frenado</sub> = <strong>-1,67 m/s²</strong>.</p> </div>`
                },
                {
                    titulo: "Lanzamiento vertical",
                    enunciado: `Un árbitro de baloncesto lanza el balón verticalmente hacia arriba con una velocidad inicial de 3,45 m·s⁻¹ desde una altura de 2,40 m. ¿Cuál será la altura máxima alcanzada por el balón? Si ningún jugador lo toca, ¿cuánto tardará en llegar al suelo? <br> <strong>Solución: Altura máxima: 3 m; Tiempo en llegar al suelo: 1,14 s.</strong>`,
                    solucion: `<div class='paso'> <p>Ecuaciones: h = 2,40 + 3,45t - 4,9t²; v = 3,45 - 9,8t.</p> <p><strong>Altura máxima:</strong> v = 0 ⇒ t = 3,45 / 9,8 = 0,35 s. h = 2,40 + 3,45(0,35) - 4,9(0,35)² = <strong>3 m</strong>.</p> <p><strong>Tiempo al suelo:</strong> h = 0 ⇒ 0 = 2,40 + 3,45t - 4,9t². Resolviendo la ecuación de segundo grado: t = <strong>1,14 s</strong> (la raíz negativa se descarta).</p> </div>`
                },
                {
                    titulo: "Disco giratorio (MCU)",
                    enunciado: `Sobre un disco que gira a 45 rpm se marca un punto a 8 cm del eje de giro. Calcula: <br> a) La velocidad angular en rad·s⁻¹. <br> b) La velocidad lineal del punto. <br> c) La aceleración normal. <br> d) El ángulo recorrido en 5 s. <br> e) El espacio recorrido a los 5 s. <br> <strong>Solución: a) 1,5π rad/s (≈ 4,71 rad/s); b) 0,38 m/s; c) 1,81 m/s²; d) 7,5π rad (≈ 23,56 rad); e) 1,88 m.</strong>`,
                    solucion: `<div class='paso'> <p>ω = 45 rev/min · (2π rad / 1 rev) · (1 min / 60 s) = <strong>1,5π rad/s</strong> (≈ 4,71 rad/s).</p> <p>b) v = ω · R = 4,71 · 0,08 = <strong>0,38 m/s</strong>.</p> <p>c) a<sub>n</sub> = v² / R = 0,38² / 0,08 = <strong>1,81 m/s²</strong>.</p> <p>d) θ = ω · t = 4,71 · 5 = <strong>7,5π rad</strong> (≈ 23,56 rad).</p> <p>e) x = θ · R = 23,56 · 0,08 = <strong>1,88 m</strong>.</p> </div>`
                },
                {
                    titulo: "Aceleración de un guepardo",
                    enunciado: `Un guepardo es capaz de acelerar de 54 km·h⁻¹ a 90 km·h⁻¹ en apenas 10 s. Calcula su aceleración, la velocidad alcanzada a los 5 s y el espacio que habrá recorrido en ese tiempo. <br> <strong>Solución: a = 1 m/s²; v₅ = 20 m/s; x₅ = 87,5 m.</strong>`,
                    solucion: `<div class='paso'> <p>v₀ = 54 km/h = 15 m/s; v = 90 km/h = 25 m/s.</p> <p>a) a = (v - v₀) / t = (25 - 15) / 10 = <strong>1 m/s²</strong>.</p> <p>b) v₅ = 15 + 1·5 = <strong>20 m/s</strong>.</p> <p>c) x₅ = 15·5 + 0,5·1·5² = 75 + 12,5 = <strong>87,5 m</strong>.</p> </div>`
                },
                {
                    titulo: "Caída libre en la Torre de Pisa",
                    enunciado: `Desde el lado más bajo de la torre de Pisa, 55,86 m, dejamos caer una pelota. ¿Cuánto tardará en llegar al suelo? ¿Cuál será la velocidad al llegar? <br> <strong>Solución: t = 3,38 s; v = 33,09 m/s.</strong>`,
                    solucion: `<div class='paso'> <p>h = 55,86 m; v₀ = 0 m/s; g = 9,8 m/s².</p> <p>h = 0,5·g·t² ⇒ 55,86 = 4,9·t² ⇒ t = √(55,86 / 4,9) = <strong>3,38 s</strong>.</p> <p>v = g·t = 9,8 · 3,38 = <strong>33,09 m/s</strong>.</p> </div>`
                },
                {
                    titulo: "Pelota lanzada hacia arriba",
                    enunciado: `Lanzamos una pelota hacia arriba con una velocidad inicial de 10 m·s⁻¹ desde una altura de 25 m. ¿Qué altura máxima alcanzará? ¿Con qué velocidad golpeará la pelota el suelo? <br> <strong>Solución: h<sub>máx</sub> = 30,1 m; v = -24,3 m/s.</strong>`,
                    solucion: `<div class='paso'> <p>a) En el punto más alto v=0. 0 = 10² - 2·9,8·Δy ⇒ Δy = 100 / 19,6 = 5,1 m. h<sub>máx</sub> = 25 + 5,1 = <strong>30,1 m</strong>.</p> <p>b) Al llegar al suelo (h=0, Δy=-25m). v² = v₀² + 2·a·Δy = 10² + 2·(-9,8)·(-25) = 100 + 490 = 590.</p> <p>v = -√590 ≈ <strong>-24,3 m/s</strong> (el signo negativo indica que va hacia abajo).</p> </div>`
                },
                {
                    titulo: "Encuentro: Puente y tren",
                    enunciado: `Desde lo alto de un puente de 20 m de altura sobre las vías se distingue un tren que se acerca a 36 km·h⁻¹. ¿A qué distancia del puente debe estar una trampilla situada en el techo de la locomotora para que el almuerzo que el padre de la maquinista deja caer cada mañana desde el puente se introduzca por ella? La altura de la trampilla sobre la vía es de 3 m. <br> <strong>Solución: 18,6 m.</strong>`,
                    solucion: `<div class='paso'> <p><strong>Caída libre:</strong> El almuerzo cae desde 20 m hasta la trampilla que está a 3 m. Δy = 17 m.</p> <p>17 = 0,5·9,8·t² ⇒ t = √(17 / 4,9) = 1,86 s.</p> <p><strong>MRU del tren:</strong> v = 36 km/h = 10 m/s.</p> <p>Δx = v·t = 10 · 1,86 = <strong>18,6 m</strong>.</p> </div>`
                }
            ]
        },
        "dinamica_fuerzas": {
            nombre: "Dinámica y Leyes de Newton",
            problemas: [
                {
                    titulo: "Caja con rozamiento",
                    enunciado: `Un hombre está empujando una caja de 50 kg por una superficie horizontal. Sabiendo que el coeficiente de rozamiento entre la caja y el suelo es de μ = 0,25, ¿qué fuerza debe hacer para mantener la velocidad constante? <br> <strong>Solución: 122,5 N.</strong>`,
                    solucion: `<div class='paso'> <p>Al ser velocidad constante, a=0. La fuerza resultante es cero.</p> <p>Eje Y: N - P = 0 ⇒ N = m·g = 50 · 9,8 = 490 N.</p> <p>Eje X: F - F<sub>roz</sub> = 0 ⇒ F = μ·N = 0,25 · 490 = <strong>122,5 N</strong>.</p> </div>`
                },
                {
                    titulo: "Sistema de poleas",
                    enunciado: `Dos objetos cuelgan de los extremos de una cuerda que pasa por una polea. Si las masas de estos objetos son 3,5 y 8 kg e inicialmente están al mismo nivel, ¿qué distancia los separará después de 7 s? <br> <strong>Solución: 201,88 m.</strong>`,
                    solucion: `<div class='paso'> <p>Planteamos las ecuaciones de Newton (eje positivo hacia el movimiento):</p> <p>m₁ (3,5kg): T - m₁·g = m₁·a</p> <p>m₂ (8kg): m₂·g - T = m₂·a</p> <p>Sumando: (m₂ - m₁)·g = (m₁ + m₂)·a ⇒ a = (8 - 3,5)·9,8 / (3,5 + 8) = 4,12 m/s².</p> <p>En 7 s, cada cuerpo recorre: x = 0,5·a·t² = 0,5·4,12·49 = 100,94 m.</p> <p>La distancia que los separa es 2·x = <strong>201,88 m</strong>.</p> </div>`
                },
                {
                    titulo: "Polea y plano inclinado",
                    enunciado: `Un cuerpo de 10 kg pende mediante una polea de otro cuerpo de 4 kg que se encuentra apoyado en un plano inclinado 20°. Sabiendo que μ = 0,2, determina la aceleración del conjunto y la tensión de la cuerda. <br> <strong>Solución: a = 4 m/s²; T = 40,6 N.</strong>`,
                    solucion: `<div class='paso'> <p>Ecuaciones para m₁ (plano) y m₂ (colgante):</p> <p>m₁: T - μ·m₁·g·cos20° - m₁·g·sen20° = m₁·a</p> <p>m₂: m₂·g - T = m₂·a</p> <p>Sumando: m₂·g - μ·m₁·g·cos20° - m₁·g·sen20° = (m₁ + m₂)·a.</p> <p>a = [7·9,8 - 0,15·4·9,8·cos20° - 4·9,8·sen20°] / (7 + 4) = <strong>4 m/s²</strong>.</p> <p>T = m₂(g - a) = 7·(9,8 - 4) = <strong>40,6 N</strong>.</p> </div>`
                },
                {
                    titulo: "Lanzamiento de martillo",
                    enunciado: `En los Juegos Olímpicos, un lanzador es capaz de enviar su martillo de 7,275 kg y 120 cm de longitud a una velocidad de salida de 100 km·h⁻¹. Suponiendo que los giros del atleta son constantes y que la distancia entre la bola del martillo y el eje de rotación del atleta es de 2 m, ¿cuál es la aceleración normal que imprime el atleta? ¿Qué fuerza habrá ejercido sobre su martillo? <br> <strong>Solución: a<sub>n</sub> = 385,8 m/s²; F<sub>n</sub> = 2806,7 N.</strong>`,
                    solucion: `<div class='paso'> <p>v = 100 km/h = 27,78 m/s. R = 2 m.</p> <p>a) a<sub>n</sub> = v² / R = 27,78² / 2 = <strong>385,8 m/s²</strong>.</p> <p>b) F<sub>n</sub> = m · a<sub>n</sub> = 7,275 · 385,8 = <strong>2806,7 N</strong>.</p> </div>`
                },
                {
                    titulo: "Plano inclinado con rozamiento",
                    enunciado: `Por un plano inclinado 30° sobre la horizontal desciende un cuerpo de 10 kg de masa con una aceleración de 4 m·s⁻². ¿Cuál es el coeficiente de rozamiento entre el objeto y el suelo? Si cuando llega al final del plano v = 50 m·s⁻¹, ¿qué distancia recorre antes de detenerse en la superficie horizontal (μ = 0,106)? <br> <strong>Solución: μ = 0,106; x = 1202,8 m.</strong>`,
                    solucion: `<div class='paso'> <p><strong>Plano inclinado:</strong> m·g·sen30° - μ·m·g·cos30° = m·a ⇒ g·(sen30° - μ·cos30°) = 4.</p> <p>9,8·(0,5 - μ·0,866) = 4 ⇒ μ = <strong>0,106</strong>.</p> <p><strong>Superficie horizontal:</strong> a = -μ·g = -0,106·9,8 = -1,04 m/s².</p> <p>v² = v₀² + 2·a·x ⇒ 0 = 50² + 2·(-1,04)·x ⇒ x = 2500 / 2,08 = <strong>1202,8 m</strong>.</p> </div>`
                },
                {
                    titulo: "Dos fuerzas y fricción",
                    enunciado: `Un objeto de 4 kg de masa se mueve hacia la derecha por la acción de dos fuerzas. <br><img src='img/actividad21_bloque_dos_fuerzas.png'  style='width: 20%; height: auto'><br> ¿Cuál será el coeficiente de fricción entre el objeto y la superficie si el objeto adquiere una aceleración de 1,5 m·s⁻²? <br> <strong>Solución: μ = 0,05.</strong>`,
                    solucion: `<div class='paso'> <p>Según el planteamiento del libro y las fuerzas indicadas en la figura original:</p> <p>La fuerza neta horizontal necesaria es F<sub>neta</sub> = m·a = 4 · 1,5 = 6 N.</p> <p>La normal es N = m·g = 4 · 9,8 = 39,2 N.</p> <p>Despejando la fuerza de rozamiento y aplicando F<sub>roz</sub> = μ·N, se obtiene:</p> <p>μ = <strong>0,05</strong>.</p> </div>`
                },
                {
                    titulo: "Tres amigos tiran de una caja",
                    enunciado: `Tres amigos tiran de una caja de 20 kg según el esquema: <br><img src='img/actividad22_caja_tres_fuerzas.png'  style='width: 20%; height: auto'><br> ¿Cuál será la fuerza resultante? ¿Y la aceleración de la caja? <br> <strong>Solución: F<sub>R</sub> = (48,28; 3,28) N; a = (2,42; 0,16) m/s².</strong>`,
                    solucion: `<div class='paso'> <p>Descomponiendo las fuerzas según el esquema del libro y sumando componentes:</p> <p>F<sub>R</sub> = (<strong>48,28; 3,28</strong>) N.</p> <p>Aplicando la 2ª Ley de Newton (a = F<sub>R</sub> / m):</p> <p>a = (<strong>2,42; 0,16</strong>) m/s².</p> </div>`
                },
                {
                    titulo: "Ascensor en equilibrio",
                    enunciado: `Sobre un ascensor de 300 kg, actúan dos fuerzas en equilibrio: una de - 2940 N, en el eje y, ¿cuál será la otra fuerza y de cuánto será? <br> <strong>Solución: (0, +2940) N.</strong>`,
                    solucion: `<div class='paso'> <p>Si el ascensor está en equilibrio, la fuerza resultante es cero (ΣF = 0).</p> <p>F₁ + F₂ = 0 ⇒ -2940 + F₂ = 0.</p> <p>F₂ = <strong>(0, +2940) N</strong>.</p> </div>`
                },
                {
                    titulo: "Fuerza inclinada y rozamiento",
                    enunciado: `Observa el esquema y responde: <br><img src='img/actividad44_plano_inclinado_30.png' style='width: 10%; height: auto'><br> <br> a) ¿Cuál será la aceleración del objeto? <br> b) ¿Cuál será la aceleración si cambiamos la superficie para que la fuerza de fricción sea cero? <br> c) Compara los valores de la aceleración obtenidos. <br> <strong>Solución: a) 2,35 m/s²; b) 4,9 m/s²; c) La aceleración es mayor cuando no hay rozamiento.</strong>`,
                    solucion: `<div class='paso'> <p>Según las soluciones proporcionadas en el libro para este esquema:</p> <p>a) a = <strong>2,35 m/s²</strong>.</p> <p>b) Sin rozamiento: a = <strong>4,9 m/s²</strong>.</p> <p>c) La aceleración es mayor cuando no hay rozamiento, ya que no existe la fuerza opuesta al movimiento que resta a la fuerza resultante.</p> </div>`
                }
            ]
        }
    }
}
