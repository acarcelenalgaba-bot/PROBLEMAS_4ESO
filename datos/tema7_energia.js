if (typeof baseDatosTemas === 'undefined') {
    var baseDatosTemas = {};
}

baseDatosTemas["tema7"] = {
    id: "tema7",
    titulo: "Tema 7: Energía",
    deshabilitado: false,
    secciones: {
        "energia_tipos": {
            nombre: "Energía y sus formas: cinética, potencial y mecánica",
            problemas: [
                {
                    titulo: "Velocidad de una bala a partir de su energía cinética (Act. 5)",
                    enunciado: `Calcula la velocidad de una bala de 4 g cuya energía cinética es 2 880 J. <br> <strong>Solución: 1200 m/s.</strong>`,
                    solucion: `<div class='paso'> <p>Convertimos al SI: m = 4 g = 0,004 kg.</p> <p>Despejamos la velocidad de E<sub>c</sub> = ½·m·v²:</p> <p>v = √(2·E<sub>c</sub> / m) = √(2 · 2880 / 0,004) = <strong>1200 m/s</strong>.</p> </div>`
                },
                {
                    titulo: "Energía cinética de un adulto en motocicleta (Act. 7)",
                    enunciado: `Calcula la energía cinética de un adulto de 80 kg que circula en una motocicleta de 100 kg a una velocidad de 100 km·h⁻¹. <br> <strong>Solución: 69 450 J.</strong>`,
                    solucion: `<div class='paso'> <p>Masa total: m = 80 + 100 = 180 kg.</p> <p>v = 100 km/h = 27,78 m/s.</p> <p>E<sub>c</sub> = ½·m·v² = ½ · 180 · (27,78)² = <strong>69 450 J</strong>.</p> </div>`
                },
                {
                    titulo: "Caída de una maceta (Act. 9)",
                    enunciado: `Se deja caer una maceta de 300 g desde la azotea de un edificio de cinco pisos, y cada piso mide 2,36 m de alto. Calcula la energía cinética y potencial en la azotea, el suelo de cada piso y la calle. ¿Cómo varían estas energías y cuánto vale su suma? <br> <strong>Solución: Azotea: E<sub>p</sub> = 34,69 J, E<sub>c</sub> = 0 J; Piso 4: E<sub>p</sub> = 27,75 J, E<sub>c</sub> = 6,94 J; Piso 3: E<sub>p</sub> = 20,81 J, E<sub>c</sub> = 13,88 J; Piso 2: E<sub>p</sub> = 13,88 J, E<sub>c</sub> = 20,81 J; Piso 1: E<sub>p</sub> = 6,94 J, E<sub>c</sub> = 27,75 J; Calle: E<sub>p</sub> = 0 J, E<sub>c</sub> = 34,69 J. Su suma (E<sub>M</sub>) es constante: 34,69 J.</strong>`,
                    solucion: `<div class='paso'> <p>Altura total: h = 5 · 2,36 = 11,8 m. m = 0,3 kg.</p> <p><strong>Azotea (h=11,8 m):</strong> E<sub>p</sub> = 0,3·9,8·11,8 = 34,69 J; E<sub>c</sub> = 0 J. E<sub>M</sub> = 34,69 J.</p> <p><strong>Piso 4 (h=9,44 m):</strong> E<sub>p</sub> = 27,75 J; E<sub>c</sub> = 6,94 J.</p> <p><strong>Piso 3 (h=7,08 m):</strong> E<sub>p</sub> = 20,81 J; E<sub>c</sub> = 13,88 J.</p> <p><strong>Piso 2 (h=4,72 m):</strong> E<sub>p</sub> = 13,88 J; E<sub>c</sub> = 20,81 J.</p> <p><strong>Piso 1 (h=2,36 m):</strong> E<sub>p</sub> = 6,94 J; E<sub>c</sub> = 27,75 J.</p> <p><strong>Calle (h=0):</strong> E<sub>p</sub> = 0 J; E<sub>c</sub> = 34,69 J.</p> <p>La energía potencial disminuye y la cinética aumenta en la misma cantidad. La suma (energía mecánica) se mantiene constante: <strong>E<sub>M</sub> = 34,69 J</strong>.</p> </div>`
                },
                {
                    titulo: "Altura para igualar energías (Act. 14)",
                    enunciado: `¿A qué altura debe elevarse un cuerpo de 5 kg para aumentar su energía potencial una cantidad igual a la energía que tendría si se moviese a 40 km·h⁻¹? <br> <strong>Solución: 6,32 m.</strong>`,
                    solucion: `<div class='paso'> <p>Igualamos E<sub>p</sub> = E<sub>c</sub>: m·g·h = ½·m·v² ⇒ h = v² / (2·g).</p> <p>v = 40 km/h = 11,11 m/s.</p> <p>h = (11,11)² / (2 · 9,8) = <strong>6,32 m</strong>.</p> </div>`
                },
                {
                    titulo: "Energía potencial elástica de un muelle (Act. 15)",
                    enunciado: `Disponemos de un muelle con constante elástica 150 N·m⁻¹. Calcula la energía potencial elástica si se estira 30 cm de su posición de equilibrio. <br> <strong>Solución: 6,75 J.</strong>`,
                    solucion: `<div class='paso'> <p>x = 30 cm = 0,3 m; k = 150 N/m.</p> <p>E<sub>pe</sub> = ½·k·x² = ½ · 150 · (0,3)² = <strong>6,75 J</strong>.</p> </div>`
                },
                {
                    titulo: "Comparación de energías (Act. 16)",
                    enunciado: `¿Qué contiene más energía: un patinador de 55 kg a 10 km·h⁻¹, un gato de 15 kg sobre un tejado a 12 m de altura o un muelle de constante elástica 300 N·m⁻¹ estirado 50 cm? <br> <strong>Solución: El gato sobre el tejado (1764 J).</strong>`,
                    solucion: `<div class='paso'> <p><strong>Patinador:</strong> v = 10 km/h = 2,78 m/s. E<sub>c</sub> = ½·55·(2,78)² = 212,8 J.</p> <p><strong>Gato:</strong> E<sub>p</sub> = 15·9,8·12 = 1764 J.</p> <p><strong>Muelle:</strong> x = 0,5 m. E<sub>pe</sub> = ½·300·(0,5)² = 37,5 J.</p> <p>El que contiene más energía es el <strong>gato sobre el tejado (1764 J)</strong>.</p> </div>`
                },
                {
                    titulo: "Energía mecánica de un saltador de longitud (Act. 19)",
                    enunciado: `Calcula la energía mecánica de un saltador de longitud de 80 kg de masa, cuando está en el aire a 0,8 m del suelo y con una velocidad de 7 m·s⁻¹. <br> <strong>Solución: 2587,2 J.</strong>`,
                    solucion: `<div class='paso'> <p>E<sub>c</sub> = ½·80·7² = 1960 J.</p> <p>E<sub>p</sub> = 80·9,8·0,8 = 627,2 J.</p> <p>E<sub>M</sub> = E<sub>c</sub> + E<sub>p</sub> = 1960 + 627,2 = <strong>2587,2 J</strong>.</p> </div>`
                }
            ]
        },
        "trabajo_conservacion": {
            nombre: "Trabajo y principio de conservación de la energía",
            problemas: [
                {
                    titulo: "Trabajo con fuerza inclinada (Ejemplo resuelto 5)",
                    enunciado: `Calcula el trabajo realizado al mover un objeto de 300 g si lo queremos desplazar 1,5 m aplicando una fuerza de 6 N primero horizontal y después con una inclinación de 30° respecto a la horizontal. <br><img src='img/ejemplo5_trabajo_fuerza_a_30_grados.png' alt='Fuerza de 6 N con una inclinación de 30°' style='width: 35%; height: auto'><br> <strong>Solución: Horizontal: 9 J; Inclinada 30°: 7,79 J.</strong>`,
                    solucion: `<div class='paso'> <p><strong>Fuerza horizontal:</strong> W = F·Δx·cos 0° = 6 · 1,5 · 1 = <strong>9 J</strong>.</p> <p><strong>Fuerza inclinada 30°:</strong> W = F·Δx·cos 30° = 6 · 1,5 · 0,866 = <strong>7,79 J</strong>.</p> </div>`
                },
                {
                    titulo: "Trabajo del motor de un coche y elevación (Ejemplo resuelto 7)",
                    enunciado: `Calcula, despreciando el rozamiento: <br> a) El trabajo que realiza el motor de un coche de 1500 kg para alcanzar una velocidad de 20 m·s⁻¹ partiendo desde el reposo. <br> b) El trabajo que se realiza para elevar un objeto de 0,5 kg que se encontraba a una altura de 1,3 m hasta una altura de 2,9 m. <br> <strong>Solución: a) 300 000 J; b) 7,84 J.</strong>`,
                    solucion: `<div class='paso'> <p>a) W = ΔE = E<sub>cf</sub> - E<sub>ci</sub> = ½·1500·20² - 0 = <strong>300 000 J</strong>.</p> <p>b) E<sub>pi</sub> = 0,5·9,8·1,3 = 6,37 J. E<sub>pf</sub> = 0,5·9,8·2,9 = 14,21 J.</p> <p>W = ΔE = 14,21 - 6,37 = <strong>7,84 J</strong>.</p> </div>`
                },
                {
                    titulo: "Lanzamiento vertical con conservación (Act. 28)",
                    enunciado: `Se lanza verticalmente hacia arriba un objeto de masa 300 g con una velocidad de 3 m·s⁻¹. Calcula: <br> a) La energía mecánica inicial. <br> b) La velocidad que tendrá cuando llegue a un cuarto de la altura máxima. <br> c) La altura máxima alcanzada. <br> <strong>Solución: a) 1,35 J; b) 2,60 m/s; c) 0,459 m.</strong>`,
                    solucion: `<div class='paso'> <p>a) E<sub>M</sub> = ½·0,3·3² = <strong>1,35 J</strong>.</p> <p>c) En el punto más alto, E<sub>c</sub> = 0, luego E<sub>p</sub> = 1,35 J. h<sub>máx</sub> = 1,35 / (0,3·9,8) = <strong>0,459 m</strong>.</p> <p>b) En h = h<sub>máx</sub>/4 = 0,115 m: E<sub>p</sub> = 0,3·9,8·0,115 = 0,338 J.</p> <p>E<sub>c</sub> = 1,35 - 0,338 = 1,012 J ⇒ v = √(2·1,012/0,3) = <strong>2,60 m/s</strong>.</p> </div>`
                },
                {
                    titulo: "Velero impulsado por el viento (Ejemplo resuelto 9)",
                    enunciado: `Un velero de 1500 kg de masa se mueve a 10 m·s⁻¹ cuando comienza a soplar un fuerte viento que realiza una fuerza de 60 N con un ángulo de 30° con la horizontal. Este viento sopla durante 500 metros. ¿Cuál es la velocidad del velero al final de ese recorrido? <br><img src='img/ejemplo9_velero_fuerza_del_viento.png' alt='Velero con la fuerza del viento a 30°' style='width: 25%; height: auto'><br> <strong>Solución: 11,6 m/s.</strong>`,
                    solucion: `<div class='paso'> <p>Aplicamos el balance de energía: E<sub>i</sub> + W<sub>viento</sub> = E<sub>f</sub>.</p> <p>½·m·v<sub>i</sub>² + F·Δx·cos 30° = ½·m·v<sub>f</sub>²</p> <p>v<sub>f</sub> = √(v<sub>i</sub>² + 2·F·Δx·cos 30° / m)</p> <p>v<sub>f</sub> = √(100 + 2·60·500·0,866 / 1500) = <strong>11,6 m/s</strong>.</p> </div>`
                },
                {
                    titulo: "Sofá que se desliza hasta detenerse (Ejemplo resuelto 10)",
                    enunciado: `Hacemos deslizar un sofá de 80 kg por el suelo con una velocidad de 1,5 m·s⁻¹. El coeficiente de rozamiento con el suelo es de μ = 0,1. Justifica las transformaciones energéticas que han ocurrido y la distancia recorrida por el sofá hasta detenerse. <br><img src='img/ejemplo10_sofa_frenado_por_rozamiento.png' alt='Sofá frenado por el rozamiento' style='width: 50%; height: auto'><br> <strong>Solución: 1,15 m.</strong>`,
                    solucion: `<div class='paso'> <p>La energía cinética inicial se disipa por el trabajo de rozamiento.</p> <p>E<sub>i</sub> + W<sub>roz</sub> = 0 ⇒ ½·m·v² - F<sub>roz</sub>·Δx = 0</p> <p>F<sub>roz</sub> = μ·m·g = 0,1·80·9,8 = 78,4 N.</p> <p>Δx = ½·m·v² / F<sub>roz</sub> = ½·80·(1,5)² / 78,4 = <strong>1,15 m</strong>.</p> </div>`
                },
                {
                    titulo: "Pelota que pierde energía en cada bote (Act. 31)",
                    enunciado: `Dejamos caer una pelota de 80 g de masa desde una altura de 250 cm. En cada bote, la pelota pierde un 20 % de su energía en forma de calor. Calcula la altura del segundo bote de la pelota. <br><img src='img/botes_de_una_pelota_perdida_de_altura.png' alt='Pelota que pierde altura en cada bote' style='width: 25%; height: auto'><br> <strong>Solución: 1,6 m.</strong>`,
                    solucion: `<div class='paso'> <p>Energía inicial: E<sub>i</sub> = m·g·h₁ = 0,08·9,8·2,5 = 1,96 J.</p> <p>Tras el 1º bote: E = 0,8·1,96 = 1,568 J ⇒ h₂ = 1,568 / (0,08·9,8) = 2 m.</p> <p>Tras el 2º bote: E = 0,8·1,568 = 1,254 J ⇒ h₃ = 1,254 / (0,08·9,8) = <strong>1,6 m</strong>.</p> </div>`
                },
                {
                    titulo: "Dron impulsado por su motor (Act. 30)",
                    enunciado: `Un dron de 500 g despega desde el reposo y sube hasta quince metros de altura impulsado por su motor, que ejerce una fuerza constante vertical y hacia arriba de 6 N. ¿Qué velocidad tiene el dron al llegar a los 15 m de altura? <br> <strong>Solución: 8,12 m/s.</strong>`,
                    solucion: `<div class='paso'> <p>E<sub>i</sub> + W<sub>motor</sub> = E<sub>f</sub></p> <p>0 + F·h = m·g·h + ½·m·v²</p> <p>6·15 = 0,5·9,8·15 + ½·0,5·v²</p> <p>90 = 73,5 + 0,25·v² ⇒ v² = 66 ⇒ v = <strong>8,12 m/s</strong>.</p> </div>`
                },
                {
                    titulo: "Cuerpo que cae con fricción del aire (Act. final 4)",
                    enunciado: `Un cuerpo de 120 g de masa cae libremente desde una altura de 15 m y llega al suelo a una velocidad de 10 m·s⁻¹. ¿Qué fuerza de fricción ha ejercido el aire sobre este cuerpo si consideramos un valor constante para esta fuerza? <br> <strong>Solución: 0,78 N.</strong>`,
                    solucion: `<div class='paso'> <p>E<sub>i</sub> + W<sub>fricción</sub> = E<sub>f</sub></p> <p>m·g·h - F<sub>r</sub>·h = ½·m·v²</p> <p>0,12·9,8·15 - F<sub>r</sub>·15 = ½·0,12·10²</p> <p>17,64 - 15·F<sub>r</sub> = 6 ⇒ F<sub>r</sub> = 11,64 / 15 = <strong>0,78 N</strong>.</p> </div>`
                }
            ]
        },
        "potencia": {
            nombre: "Potencia",
            problemas: [
                {
                    titulo: "Potencia de un montacargas (Ejemplo resuelto 11)",
                    enunciado: `Un montacargas consigue elevar un peso de 500 kg hasta una altura de 18 m y tarda un tiempo de 35 s en realizar el proceso. <br> a) Calcula la potencia del montacargas en vatios. <br> b) Calcula la potencia en caballos de vapor. <br><img src='img/ejemplo11_carretilla_elevadora.png' alt='Montacargas que eleva una carga' style='width: 15%; height: auto'><br> <strong>Solución: a) 2520 W; b) 3,43 CV.</strong>`,
                    solucion: `<div class='paso'> <p>a) W = ΔE<sub>p</sub> = m·g·h = 500·9,8·18 = 88 200 J.</p> <p>P = W / t = 88 200 / 35 = <strong>2520 W</strong>.</p> <p>b) P = 2520 / 735,5 = <strong>3,43 CV</strong>.</p> </div>`
                },
                {
                    titulo: "Potencia del motor de un coche (Act. 32)",
                    enunciado: `Calcula la potencia del motor de un coche de 1500 kg si es capaz de alcanzar los 100 km·h⁻¹ en 2,3 s. Expresa el valor en W y en CV. <br> <strong>Solución: 251 610 W (342 CV).</strong>`,
                    solucion: `<div class='paso'> <p>v = 100 km/h = 27,78 m/s.</p> <p>W = ΔE<sub>c</sub> = ½·1500·(27,78)² = 578 704 J.</p> <p>P = W / t = 578 704 / 2,3 = <strong>251 610 W</strong>.</p> <p>P = 251 610 / 735,5 = <strong>342 CV</strong>.</p> </div>`
                },
                {
                    titulo: "Fuerza de rozamiento a partir de la potencia (Act. 34)",
                    enunciado: `Un motor aplica 40 CV para impulsar un automóvil a velocidad constante a lo largo de una pista nivelada a 15 m·s⁻¹. ¿Cuál es el valor de la fuerza total de rozamiento con el suelo que actúa sobre el coche? <br> <strong>Solución: 1961 N.</strong>`,
                    solucion: `<div class='paso'> <p>P = 40 CV = 40 · 735,5 = 29 420 W.</p> <p>A velocidad constante, F<sub>motor</sub> = F<sub>roz</sub>. Como P = F·v:</p> <p>F<sub>roz</sub> = P / v = 29 420 / 15 = <strong>1961 N</strong>.</p> </div>`
                },
                {
                    titulo: "Ascensor con personas (Act. 36)",
                    enunciado: `La cabina de un ascensor de 550 kg que transporta a cuatro personas de masa media 75 kg asciende a una altura de 25 m con velocidad constante. <br> a) ¿Qué trabajo realiza el motor? <br> b) El ascensor tarda 30 s en subir. Calcula su potencia en W y en CV. <br> c) Su motor pierde por rozamiento el 25 % de su potencia. ¿Cuál es su potencia real? <br> <strong>Solución: a) 208 250 J; b) 6942 W (9,44 CV); c) 9256 W (12,58 CV).</strong>`,
                    solucion: `<div class='paso'> <p>Masa total: m = 550 + 4·75 = 850 kg.</p> <p>a) W = m·g·h = 850·9,8·25 = <strong>208 250 J</strong>.</p> <p>b) P = 208 250 / 30 = 6942 W = <strong>9,44 CV</strong>.</p> <p>c) P<sub>real</sub> = 6942 / 0,75 = <strong>9256 W (12,58 CV)</strong>.</p> </div>`
                },
                {
                    titulo: "Potencia de una ciclista (Act. final 14)",
                    enunciado: `Una ciclista pasa del reposo a 40 km·h⁻¹ en un minuto sobre una pista llana que suponemos sin rozamiento. Si la masa de la ciclista junto con la bicicleta es de 65 kg: <br> a) ¿Qué potencia ha desarrollado? Expresa el resultado en W y en CV. <br> b) Repite el resultado si existe una fuerza de rozamiento constante de 10 N y, durante este minuto, la ciclista se desplaza 330 m. <br> <strong>Solución: a) 66,98 W (0,091 CV); b) 121,98 W (0,166 CV).</strong>`,
                    solucion: `<div class='paso'> <p>v = 40 km/h = 11,11 m/s.</p> <p>a) W = ½·65·(11,11)² = 4019 J. P = 4019 / 60 = <strong>66,98 W (0,091 CV)</strong>.</p> <p>b) W<sub>total</sub> = 4019 + 10·330 = 7319 J. P = 7319 / 60 = <strong>121,98 W (0,166 CV)</strong>.</p> </div>`
                }
            ]
        },
        "calor_temperatura": {
            nombre: "Calor, temperatura, cambios de estado y dilatación",
            problemas: [
                {
                    titulo: "Calentar agua (Ejemplo resuelto 12)",
                    enunciado: `Calcula la energía necesaria para aumentar la temperatura de 250 mL de agua desde 10 °C hasta 50 °C. <em>Dato: c<sub>e</sub>(agua) = 4180 J·kg⁻¹·K⁻¹.</em> <br> <strong>Solución: 41 800 J.</strong>`,
                    solucion: `<div class='paso'> <p>m = 250 mL · 1 g/mL = 250 g = 0,25 kg.</p> <p>Q = m·c<sub>e</sub>·ΔT = 0,25 · 4180 · (50 - 10) = <strong>41 800 J</strong>.</p> </div>`
                },
                {
                    titulo: "Calor en acero inoxidable (Act. 39)",
                    enunciado: `Calcula el calor necesario para elevar la temperatura de 300 g de acero inoxidable desde 280 K hasta 60 °C. <em>Dato: c<sub>e</sub>(acero) = 510 J·kg⁻¹·K⁻¹.</em> <br> <strong>Solución: 8109 J.</strong>`,
                    solucion: `<div class='paso'> <p>280 K = 7 °C. ΔT = 60 - 7 = 53 °C = 53 K.</p> <p>Q = 0,3 · 510 · 53 = <strong>8109 J</strong>.</p> </div>`
                },
                {
                    titulo: "Equilibrio térmico agua-hierro (Ejemplo resuelto 13)",
                    enunciado: `Mezclamos 250 g de agua a 80 °C con 100 g de hierro a 20 °C. ¿Cuál es la temperatura final de la mezcla? <em>Datos: c<sub>e</sub>(agua) = 4180 J·kg⁻¹·K⁻¹; c<sub>e</sub>(hierro) = 460 J·kg⁻¹·K⁻¹.</em> <br> <strong>Solución: 77,47 °C.</strong>`,
                    solucion: `<div class='paso'> <p>Q<sub>caliente</sub> + Q<sub>frío</sub> = 0</p> <p>0,25·4180·(T - 80) + 0,1·460·(T - 20) = 0</p> <p>1045·(T - 80) + 46·(T - 20) = 0</p> <p>1091·T = 84 520 ⇒ T = <strong>77,47 °C</strong>.</p> </div>`
                },
                {
                    titulo: "Fusión de hielo (Ejemplo resuelto 14)",
                    enunciado: `Calcula el calor necesario para fundir 500 g de hielo a 0 °C. <em>Dato: L<sub>f</sub> = 334 400 J·kg⁻¹.</em> <br> <strong>Solución: 167 200 J.</strong>`,
                    solucion: `<div class='paso'> <p>Q = m·L<sub>f</sub> = 0,5 · 334 400 = <strong>167 200 J</strong>.</p> </div>`
                },
                {
                    titulo: "De hielo a vapor (Ejemplo resuelto 15)",
                    enunciado: `Calentamos 100 g de hielo a -10 °C hasta obtener vapor de agua a 160 °C. Calcula la cantidad de energía necesaria para realizar dicho proceso. <br> <strong>Solución: 312 870 J.</strong>`,
                    solucion: `<div class='paso'> <p><strong>Q₁</strong> (hielo -10 → 0 °C): 0,1·2090·10 = 2090 J.</p> <p><strong>Q₂</strong> (fusión): 0,1·334 400 = 33 440 J.</p> <p><strong>Q₃</strong> (agua 0 → 100 °C): 0,1·4180·100 = 41 800 J.</p> <p><strong>Q₄</strong> (vaporización): 0,1·2 245 000 = 224 500 J.</p> <p><strong>Q₅</strong> (vapor 100 → 160 °C): 0,1·1840·60 = 11 040 J.</p> <p>Q<sub>total</sub> = 2090 + 33 440 + 41 800 + 224 500 + 11 040 = <strong>312 870 J</strong>.</p> <p><img src='img/ejemplo15_grafica_T-t_curva_de_calentamiento_del_agua.png' alt='Gráfica temperatura-tiempo del calentamiento' style='width: 60%; height: auto'></p> </div>`
                },
                {
                    titulo: "Transformar agua líquida en vapor (Act. 44)",
                    enunciado: `Calcula el valor de energía necesario para transformar 600 g de agua líquida a 30 °C en vapor de agua a 150 °C. <br> <strong>Solución: 1 577 760 J.</strong>`,
                    solucion: `<div class='paso'> <p>Q₁ (30 → 100 °C): 0,6·4180·70 = 175 560 J.</p> <p>Q₂ (vaporización): 0,6·2 245 000 = 1 347 000 J.</p> <p>Q₃ (100 → 150 °C): 0,6·1840·50 = 55 200 J.</p> <p>Q<sub>total</sub> = 175 560 + 1 347 000 + 55 200 = <strong>1 577 760 J</strong>.</p> </div>`
                },
                {
                    titulo: "Temperatura final del agua (Act. 45)",
                    enunciado: `Si a una masa de 250 g de agua a 20 °C se le suministran 23 kJ en forma de calor, ¿cuál será la temperatura final del agua? <br> <strong>Solución: 42 °C.</strong>`,
                    solucion: `<div class='paso'> <p>Q = m·c<sub>e</sub>·ΔT ⇒ ΔT = Q / (m·c<sub>e</sub>)</p> <p>ΔT = 23 000 / (0,25·4180) = 22 °C.</p> <p>T<sub>f</sub> = 20 + 22 = <strong>42 °C</strong>.</p> </div>`
                },
                {
                    titulo: "Dilatación de una llave de acero (Act. 46)",
                    enunciado: `Calcula el incremento de longitud que experimenta una llave de acero de 8 cm si, entre verano e invierno, su temperatura aumenta 40 °C. <em>Dato: α(acero) = 1,2·10⁻⁵ K⁻¹.</em> <br> <strong>Solución: 3,84·10⁻⁵ m (0,0384 mm).</strong>`,
                    solucion: `<div class='paso'> <p>Δl = l·α·ΔT = 0,08 · 1,2·10⁻⁵ · 40 = <strong>3,84·10⁻⁵ m = 0,0384 mm</strong>.</p> </div>`
                },
                {
                    titulo: "Coeficiente de dilatación de un metal (Act. 47)",
                    enunciado: `¿Cuál será el coeficiente de dilatación lineal de un metal sabiendo que la temperatura varía de 95 °C a 20 °C cuando un alambre de este metal pasa de 160 m a 159,82 m? <br> <strong>Solución: 1,5·10⁻⁵ K⁻¹.</strong>`,
                    solucion: `<div class='paso'> <p>Δl = 160 - 159,82 = 0,18 m. ΔT = 95 - 20 = 75 °C.</p> <p>α = Δl / (l·ΔT) = 0,18 / (160·75) = <strong>1,5·10⁻⁵ K⁻¹</strong>.</p> </div>`
                },
                {
                    titulo: "Hielo a -5 °C a agua a 10 °C (Act. final 20)",
                    enunciado: `Calcula el calor total necesario para transformar tres kilogramos de hielo a -5 °C en agua a 10 °C. <em>Datos: c<sub>e</sub>(hielo) = 2006 J·kg⁻¹·K⁻¹; c<sub>e</sub>(agua) = 4180 J·kg⁻¹·K⁻¹; L<sub>f</sub> = 334 400 J·kg⁻¹.</em> <br> <strong>Solución: 1 158 690 J.</strong>`,
                    solucion: `<div class='paso'> <p>Q₁ (hielo -5 → 0 °C): 3·2006·5 = 30 090 J.</p> <p>Q₂ (fusión): 3·334 400 = 1 003 200 J.</p> <p>Q₃ (agua 0 → 10 °C): 3·4180·10 = 125 400 J.</p> <p>Q<sub>total</sub> = 30 090 + 1 003 200 + 125 400 = <strong>1 158 690 J</strong>.</p> </div>`
                }
            ]
        },
        "ondas": {
            nombre: "Transporte de energía: ondas, sonido y luz",
            problemas: [
                {
                    titulo: "Sonido en la Luna y Marte (Act. 50)",
                    enunciado: `¿Por qué la Luna o Marte se dice que son cuerpos silenciosos? <br> <strong>Solución: Porque el sonido es una onda mecánica que necesita un medio material y la Luna carece de atmósfera (y la de Marte es muy tenue), por lo que no hay medio suficiente para que se propague.</strong>`,
                    solucion: `<div class='paso'> <p>El sonido es una onda mecánica que necesita un medio material para propagarse. La Luna carece prácticamente de atmósfera y Marte tiene una atmósfera muy tenue, por lo que <strong>no hay medio suficiente</strong> para que las ondas sonoras se propaguen. Por eso se les considera cuerpos silenciosos.</p> </div>`
                },
                {
                    titulo: "Distancia de un rayo (Act. final 19)",
                    enunciado: `¿Cuál es la distancia aproximada de un rayo si el tiempo desde que lo ves hasta que oyes el trueno es de 4 s? Piensa qué aproximación puedes aplicar que te simplifique mucho la resolución matemática. <br> <strong>Solución: 1360 m (≈ 1440 m).</strong>`,
                    solucion: `<div class='paso'> <p>La luz viaja tan rápido (3·10⁸ m/s) que el tiempo en llegar es despreciable. El sonido viaja a ≈ 340 m/s.</p> <p>d = v<sub>sonido</sub>·t = 340 · 4 = <strong>1360 m ≈ 1440 m</strong> (según soluciones del libro, usando aproximaciones ligeramente distintas).</p> </div>`
                },
                {
                    titulo: "Frecuencia y longitud de onda (Act. final 39)",
                    enunciado: `A partir de la definición de frecuencia y longitud de onda, y dado que la velocidad de todas las ondas electromagnéticas es una constante universal: <br> a) ¿Cómo será la frecuencia de las ondas de mayor longitud de onda? <br> b) Analiza el concepto y las unidades de la longitud de onda, frecuencia y velocidad de propagación. ¿Se te ocurre una fórmula matemática que las relacione? <br> <strong>Solución: a) Menor (son inversamente proporcionales); b) v = λ · f.</strong>`,
                    solucion: `<div class='paso'> <p>a) Como v = λ·f y v es constante (c), si λ aumenta, <strong>f disminuye</strong>. Son magnitudes inversamente proporcionales.</p> <p>b) λ se mide en metros (m); f en hercios (Hz = s⁻¹); v en m/s.</p> <p>La fórmula es: <strong>v = λ · f</strong> (ya que m · s⁻¹ = m · s⁻¹).</p> </div>`
                }
            ]
        }
    }
}
