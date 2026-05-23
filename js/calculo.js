infoMaterias.calculo = {

    titulo: "Cálculo Integral: Energía y Magnitud",

    meta: "MATEMÁTICAS APLICADAS // GEOFÍSICA MATEMÁTICA",

    tagline: "Modelado físico de la acumulación y liberación de la energía elástica",

    detalle: `

        <p>
            La cuantificación de la energía liberada en un sismo se calcula mediante la magnitud del momento sísmico, analizando variables como la amplitud máxima (<em>A</em>) y las ondas sismográficas en México para gestionar riesgos sanitarios y de infraestructura.
        </p>

        <p style="
            background:#f4f0e6;
            padding:25px;
            border-left:4px solid var(--primary);
            font-family:monospace;
            font-size:1.4rem;
            text-align:center;
            margin:30px 0 15px 0;
        ">
            <em>log10 E = 4.8 + 1.5M</em>
        </p>

        <div style="
            background: #ffffff; 
            border: 1px solid #e2e8f0;
            border-radius: 6px; 
            padding: 20px; 
            margin: 25px 0 15px 0; 
            font-family: system-ui, -apple-system, sans-serif; 
            color: #334155;
        ">
            <style>
                @keyframes growUp {
                    from { height: 0; }
                    to { height: var(--final-height); }
                }
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(5px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .graph-bar {
                    width: 24px;
                    background: #3182ce;
                    margin: 0 auto;
                    border-radius: 4px 4px 0 0;
                    animation: growUp 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                    height: 0;
                }
                .graph-label {
                    opacity: 0;
                    animation: fadeIn 0.6s ease-out forwards;
                }
                .b-m2 { --final-height: 25px; animation-delay: 0.1s; }
                .b-m4 { --final-height: 55px; animation-delay: 0.3s; }
                .b-m6 { --final-height: 95px; animation-delay: 0.5s; }
                .b-m8 { --final-height: 150px; animation-delay: 0.7s; background: #e53e3e; }
                
                .l-m2 { animation-delay: 0.5s; }
                .l-m4 { animation-delay: 0.7s; }
                .l-m6 { animation-delay: 0.9s; }
                .l-m8 { animation-delay: 1.1s; }

                /* ESTILOS OPTIMIZADOS PARA GIRO EN EL MISMO LUGAR */
                .flip-container {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
                    gap: 25px;
                    margin: 30px 0;
                }
                .flip-card {
                    background-color: transparent;
                    height: 340px;
                    perspective: 1000px;
                    cursor: pointer;
                }
                .flip-card-inner {
                    position: relative;
                    width: 100%;
                    height: 100%;
                    text-align: center;
                    transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
                    transform-style: preserve-3d;
                }
                .flip-card:hover .flip-card-inner,
                .flip-card:focus-within .flip-card-inner {
                    transform: rotateY(180deg);
                }
                .flip-card-front, .flip-card-back {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    -webkit-backface-visibility: hidden;
                    backface-visibility: hidden;
                    border-radius: 12px;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.08);
                    border: 1px solid #e2e8f0;
                    box-sizing: border-box;
                    overflow: hidden;
                }
                .flip-card-front {
                    background-color: #ffffff;
                    color: #1e293b;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;
                    padding: 20px;
                    z-index: 2;
                }
                .flip-card-front::before {
                    content: "";
                    position: absolute;
                    top: 0; left: 0; width: 100%; height: 100%;
                    background-size: cover;
                    background-position: center;
                    opacity: 0.15;
                    z-index: -1;
                }
                
                .card-1::before { background-image: url('https://www.veritas.org.mx/Publicacion/img/Impuesto-Minimo-Global-y-sus-implicaciones-en-Mexico-y-Latinoamerica'); }
                .card-2::before { background-image: url('https://aarp.widen.net/content/nypfe0clwq/jpeg/GettyImages-2223267239.jpg?crop=true&anchor=5,188&q=80&color=ffffffff&u=pwhw75&w=2037&h=1171'); }
                .card-3::before { background-image: url('https://www.gruporecoletas.com/noticias/wp-content/uploads/2019/07/valoracion-dan%CC%83o-corporal-accidente.jpg'); }
                .card-4::before { background-image: url('https://thumbs.dreamstime.com/b/ilustraci%C3%B3n-gr%C3%A1fica-de-onda-sonido-simple-en-l%C3%ADnea-negra-un-sencillo-dibujo-que-representa-una-se%C3%B1al-o-audio-se-puede-utilizar-393118593.jpg'); }
                .card-5::before { background-image: url('https://redhistoria.com/wp-content/uploads/2020/05/socrates.jpg'); }
                .card-6::before { background-image: url('https://i0.wp.com/rapiprofe.com/wp-content/uploads/2024/10/Calculo-integral-1.jpg?resize=1024%2C686&ssl=1'); }

                .flip-card-back {
                    background-color: #ffffff;
                    color: #334155;
                    transform: rotateY(180deg);
                    padding: 25px;
                    text-align: left;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    z-index: 1;
                }
                .flip-number { font-size: 3rem; font-weight: 800; color: #3182ce; opacity: 0.4; margin-bottom: 5px; }
                .flip-title { font-size: 1.4rem; font-weight: 700; color: #1e293b; margin: 0; }
                .flip-hint { margin-top: 15px; font-size: 0.7rem; color: #94a3b8; text-transform: uppercase; letter-spacing: 1px; font-weight: 600; }
                .flip-card-back ul { margin: 0; padding-left: 18px; }
                .flip-card-back li { margin-bottom: 8px; font-size: 0.88rem; line-height: 1.4; }
                .flip-card-back p { font-size: 0.9rem; line-height: 1.5; margin: 0; }

                /* --------------------------------------------------------- */
                /* SISTEMA DE ANIMACIÓN 100% CSS PURO (SIN DEPENDER DE JAVASCRIPT) */
                /* --------------------------------------------------------- */
                @keyframes quake-low {
                    0%, 100% { transform: translate(0, 0); }
                    50% { transform: translate(1px, -1px); }
                }
                @keyframes quake-med {
                    0%, 100% { transform: translate(0, 0) rotate(0deg); }
                    25% { transform: translate(-2px, 3px) rotate(-0.5deg); }
                    75% { transform: translate(3px, -2px) rotate(0.5deg); }
                }
                @keyframes quake-high {
                    0%, 100% { transform: translate(0, 0) rotate(0deg); }
                    20% { transform: translate(-6px, 5px) rotate(-1.5deg); }
                    40% { transform: translate(7px, -6px) rotate(2deg); }
                    60% { transform: translate(-5px, -4px) rotate(-1deg); }
                    80% { transform: translate(6px, 6px) rotate(1.5deg); }
                }
                @keyframes glass-explode-1 { to { transform: translate(-100px, -90px) rotate(-40deg); opacity: 0; } }
                @keyframes glass-explode-2 { to { transform: translate(120px, -100px) rotate(35deg); opacity: 0; } }
                @keyframes glass-explode-3 { to { transform: translate(130px, 40px) rotate(50deg); opacity: 0; } }
                @keyframes glass-explode-4 { to { transform: translate(-110px, 120px) rotate(-30deg); opacity: 0; } }
                @keyframes glass-explode-5 { to { transform: translate(20px, 50px) rotate(70deg); opacity: 0; } }
                @keyframes glass-explode-6 { to { transform: translate(-60px, -40px) rotate(-20deg); opacity: 0; } }

                /* selectores lógicos basados en los botones seleccionados */
                .state-radio, .text-guide { display: none; }

                /* COMPORTAMIENTO POR ESTADOS NATIVOS */
                #m-estable:checked ~ .sim-flex .city-box { border-color: #38bdf8; }
                #m-estable:checked ~ .status-box { border-left-color: #38bdf8; }
                #m-estable:checked ~ .status-box .t-est { display: block; }

                #m-bajo:checked ~ .sim-flex .city-box { border-color: #0ea5e9; animation: quake-low 0.15s infinite linear; }
                #m-bajo:checked ~ .status-box { border-left-color: #0ea5e9; }
                #m-bajo:checked ~ .status-box .t-baj { display: block; }

                #m-medio:checked ~ .sim-flex .city-box { border-color: #eab308; animation: quake-med 0.1s infinite linear; }
                #m-medio:checked ~ .status-box { border-left-color: #eab308; }
                #m-medio:checked ~ .status-box .t-med { display: block; }

                #m-alto:checked ~ .sim-flex .city-box { border-color: #ea580c; animation: quake-high 0.06s infinite linear; }
                #m-alto:checked ~ .status-box { border-left-color: #ea580c; }
                #m-alto:checked ~ .status-box .t-alt { display: block; }

                /* ESTADO CRÍTICO DE COLAPSO: VIDRIO ROTO EN 9.9 */
                #m-critico:checked ~ .sim-flex .city-box { opacity: 0; transform: scale(0.9); pointer-events: none; }
                #m-critico:checked ~ .sim-flex .glass-canvas { display: block; }
                #m-critico:checked ~ .status-box { border-left-color: #ef4444; background: #2d161a; }
                #m-critico:checked ~ .status-box .t-cri { display: block; }

                /* Activación de físicas de fragmentos */
                #m-critico:checked ~ .sim-flex .shard-1 { animation: glass-explode-1 0.7s cubic-bezier(0.1, 0.8, 0.2, 1) forwards; }
                #m-critico:checked ~ .sim-flex .shard-2 { animation: glass-explode-2 0.7s cubic-bezier(0.1, 0.8, 0.2, 1) forwards; }
                #m-critico:checked ~ .sim-flex .shard-3 { animation: glass-explode-3 0.7s cubic-bezier(0.1, 0.8, 0.2, 1) forwards; }
                #m-critico:checked ~ .sim-flex .shard-4 { animation: glass-explode-4 0.7s cubic-bezier(0.1, 0.8, 0.2, 1) forwards; }
                #m-critico:checked ~ .sim-flex .shard-5 { animation: glass-explode-5 0.7s cubic-bezier(0.1, 0.8, 0.2, 1) forwards; }
                #m-critico:checked ~ .sim-flex .shard-6 { animation: glass-explode-6 0.7s cubic-bezier(0.1, 0.8, 0.2, 1) forwards; }

                /* Fragmentos de vidrio por clip path */
                .glass-canvas { position: absolute; top: 0; left: 0; width: 100%; height: 100%; display: none; pointer-events: none; }
                .glass-shard { position: absolute; top: 0; left: 0; width: 100%; height: 100%; background-image: url('https://definicion.de/wp-content/uploads/2010/01/ciudad-1.jpg'); background-size: cover; background-position: center; }
                
                /* Estilos de la botonera selectiva */
                .selector-btn { display: inline-block; padding: 8px 14px; background: #1e293b; border: 1px solid #334155; border-radius: 6px; color: #94a3b8; font-size: 0.85rem; font-weight: 600; cursor: pointer; transition: all 0.2s; text-align: center; }
                .selector-btn:hover { background: #334155; color: #f8fafc; }
                
                #m-estable:checked ~ .sim-flex .btn-est { background: #38bdf8; color: #0f172a; border-color: #38bdf8; box-shadow: 0 0 10px rgba(56,189,248,0.4); }
                #m-bajo:checked ~ .sim-flex .btn-baj { background: #0ea5e9; color: #ffffff; border-color: #0ea5e9; }
                #m-medio:checked ~ .sim-flex .btn-med { background: #eab308; color: #0f172a; border-color: #eab308; }
                #m-alto:checked ~ .sim-flex .btn-alt { background: #ea580c; color: #ffffff; border-color: #ea580c; }
                #m-critico:checked ~ .sim-flex .btn-cri { background: #ef4444; color: #ffffff; border-color: #ef4444; box-shadow: 0 0 15px rgba(239,68,68,0.5); }
            </style>

            <div style="text-align: center; margin-bottom: 25px;">
                <span style="font-size: 0.9rem; letter-spacing: 1px; text-transform: uppercase; color: #64748b; font-weight: 600;">Crecimiento Exponencial de la Energía</span>
            </div>

            <div style="
                display: block; 
                position: relative; 
                height: 160px; 
                border-left: 1.5px solid #cbd5e1; 
                border-bottom: 1.5px solid #cbd5e1;
                margin: 10px 20px 40px 45px;
            ">
                <div style="position: absolute; left: -40px; top: 0; font-size: 0.7rem; color: #94a3b8;">10²² J</div>
                <div style="position: absolute; left: -40px; top: 50px; font-size: 0.7rem; color: #94a3b8;">10¹⁵ J</div>
                <div style="position: absolute; left: -40px; top: 100px; font-size: 0.7rem; color: #94a3b8;">10⁸ J</div>
                <div style="position: absolute; left: -40px; top: 145px; font-size: 0.7rem; color: #94a3b8;">10¹ J</div>

                <div style="display: flex; justify-content: space-around; align-items: flex-end; width: 100%; height: 100%;">
                    <div style="width: 60px; text-align: center; position: relative;">
                        <div class="graph-bar b-m2"></div>
                        <div class="graph-label l-m2" style="position: absolute; bottom: -22px; width: 100%; font-size: 0.75rem; font-weight: 500; color: #64748b;">M 2.0</div>
                    </div>
                    <div style="width: 60px; text-align: center; position: relative;">
                        <div class="graph-bar b-m4"></div>
                        <div class="graph-label l-m4" style="position: absolute; bottom: -22px; width: 100%; font-size: 0.75rem; font-weight: 500; color: #64748b;">M 4.0</div>
                    </div>
                    <div style="width: 60px; text-align: center; position: relative;">
                        <div class="graph-bar b-m6"></div>
                        <div class="graph-label l-m6" style="position: absolute; bottom: -22px; width: 100%; font-size: 0.75rem; font-weight: 500; color: #64748b;">M 6.0</div>
                    </div>
                    <div style="width: 60px; text-align: center; position: relative;">
                        <div class="graph-bar b-m8"></div>
                        <div class="graph-label l-m8" style="position: absolute; bottom: -22px; width: 100%; font-size: 0.75rem; font-weight: bold; color: #e53e3e;">M 8.0</div>
                    </div>
                </div>
            </div>
        </div>

        <div style="overflow: hidden; border: 1px solid #e2e8f0; border-radius: 8px; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05); margin: 25px 0 35px 0;">
            <table style="width: 100%; border-collapse: collapse; font-family: system-ui, sans-serif; font-size: 0.9rem; text-align: left; color: #334155; background-color: #ffffff;">
                <thead>
                    <tr style="background: linear-gradient(to right, #f8fafc, #f1f5f9); border-bottom: 2px solid #e2e8f0;">
                        <th style="padding: 14px 16px; font-weight: 600; color: #475569; font-size: 0.85rem; text-transform: uppercase; width: 25%;">Elemento Visual</th>
                        <th style="padding: 14px 16px; font-weight: 600; color: #475569; font-size: 0.85rem; text-transform: uppercase; width: 40%;">¿Qué significa?</th>
                        <th style="padding: 14px 16px; font-weight: 600; color: #475569; font-size: 0.85rem; text-transform: uppercase; width: 35%;">Función</th>
                    </tr>
                </thead>
                <tbody>
                    <tr style="border-bottom: 1px solid #f1f5f9;">
                        <td style="padding: 14px 16px; font-weight: 600; color: #2b6cb0;">Eje Horizontal (X)</td>
                        <td style="padding: 14px 16px;">Magnitud (<em>M</em>) calculada.</td>
                        <td style="padding: 14px 16px; color: #64748b;">Escala lineal aritmética constante.</td>
                    </tr>
                    <tr style="border-bottom: 1px solid #f1f5f9;">
                        <td style="padding: 14px 16px; font-weight: 600; color: #2b6cb0;">Eje Vertical (Y)</td>
                        <td style="padding: 14px 16px;">Energía liberada (<em>E</em>) en julios (<em>J</em>).</td>
                        <td style="padding: 14px 16px; color: #64748b;">Escala logarítmica base 10 (<em>10^x</em>).</td>
                    </tr>
                    <tr style="transition: background-color 0.2s;" onmouseover="this.style.backgroundColor='#fff5f5'" onmouseout="this.style.backgroundColor='#ffffff'">
                        <td style="padding: 14px 16px; font-weight: 700; color: #e53e3e;">Barra Roja (M8)</td>
                        <td style="padding: 14px 16px;"><strong>Megasismo</strong> crítico.</td>
                        <td style="padding: 14px 16px; color: #c53030; font-weight: 500;">Advierte que un sismo <em>M 8.0</em> libera 1,000 millones de veces más energía que un <em>M 2.0</em>.</td>
                    </tr>
                </tbody>
            </table>
        </div>

        <div class="flip-container">
            <div class="flip-card" tabindex="0">
                <div class="flip-card-inner">
                    <div class="flip-card-front card-1">
                        <div class="flip-number">01</div>
                        <div class="flip-title">Implicaciones en México</div>
                        <div class="flip-hint">Girar tarjeta</div>
                    </div>
                    <div class="flip-card-back" style="border-top: 4px solid #3182ce;">
                        <ul>
                            <li><strong>Ambiental:</strong> Provoca colapsos de laderas y distribución de escombros e industrias contaminantes en el suelo y agua del Valle de México.</li>
                            <li><strong>Sanitario:</strong> Traumatismos masivos, síndrome de aplastamiento y riesgo de brotes por daño a redes de agua potable.</li>
                            <li><strong>Histórico:</strong> La acumulación tectónica constante en el Pacífico somete al país a megasismos recurrentes mayores a magnitud 8.0.</li>
                        </ul>
                    </div>
                </div>
            </div>

            <div class="flip-card" tabindex="0">
                <div class="flip-card-inner">
                    <div class="flip-card-front card-2">
                        <div class="flip-number">02</div>
                        <div class="flip-title">Estimación de Daños</div>
                        <div class="flip-hint">Girar tarjeta</div>
                    </div>
                    <div class="flip-card-back" style="border-top: 4px solid #3182ce;">
                        <ul>
                            <li><strong>Método CSM:</strong> Cruza las curvas de resistencia de los edificios con la demanda elástica del sismo.</li>
                            <li><strong>Matrices Probabilísticas:</strong> Correlacionan datos históricos de degradación estructural según la escala Mercalli.</li>
                            <li><strong>ShakeMaps y RFR:</strong> Algoritmos de IA que mapean la aceleración del suelo para predecir zonas críticas en tiempo real.</li>
                        </ul>
                    </div>
                </div>
            </div>

            <div class="flip-card" tabindex="0">
                <div class="flip-card-inner">
                    <div class="flip-card-front card-3">
                        <div class="flip-number">03</div>
                        <div class="flip-title">Ética y Responsabilidad</div>
                        <div class="flip-hint">Girar tarjeta</div>
                    </div>
                    <div class="flip-card-back" style="border-top: 4px solid #3182ce;">
                        <ul>
                            <li><strong>Planificación:</strong> Exige restringir asentamientos irregulares y priorizar la mitigación en infraestructuras vulnerables.</li>
                            <li><strong>Heurística del Temor:</strong> Basada en Hans Jonas, condiciona las acciones presentes para garantizar la habitabilidad futura.</li>
                        </ul>
                    </div>
                </div>
            </div>

            <div class="flip-card" tabindex="0">
                <div class="flip-card-inner">
                    <div class="flip-card-front card-4">
                        <div class="flip-number">04</div>
                        <div class="flip-title">Propagación de Ondas</div>
                        <div class="flip-hint">Girar tarjeta</div>
                    </div>
                    <div class="flip-card-back" style="border-top: 4px solid #3182ce;">
                        <p>La velocidad de corte (<em>V_s30</em>) determina la respuesta del suelo. Al entrar en cuencas de sedimentos blandos (como CDMX), las ondas desaceleran y su amplitud crece críticamente, detonando la resonancia y colapso estructural.</p>
                    </div>
                </div>
            </div>

            <div class="flip-card" tabindex="0">
                <div class="flip-card-inner">
                    <div class="flip-card-front card-5">
                        <div class="flip-number">05</div>
                        <div class="flip-title">Reflexión Filosófica</div>
                        <div class="flip-hint">Girar tarjeta</div>
                    </div>
                    <div class="flip-card-back" style="border-top: 4px solid #3182ce;">
                        <p>La ingeniería demuestra que los desastres son sociales, no naturales. La ética exige diseñar resiliencia urbana equitativa, enfocada en mitigar la vulnerabilidad de las poblaciones desfavorecidas en lugar de intentar dominar la geodinámica.</p>
                    </div>
                </div>
            </div>

            <div class="flip-card" tabindex="0">
                <div class="flip-card-inner">
                    <div class="flip-card-front card-6">
                        <div class="flip-number">06</div>
                        <div class="flip-title">Relación con el Cálculo</div>
                        <div class="flip-hint">Girar tarjeta</div>
                    </div>
                    <div class="flip-card-back" style="border-top: 4px solid #3182ce;">
                        <p>El cálculo permite medir la fuerza y el impacto mediante derivadas e integrales, analizando la liberación energética, la velocidad de propagación y el riesgo de colapso mecánico en estructuras urbanas.</p>
                    </div>
                </div>
            </div>
        </div>

        <div style="text-align: center; margin: 30px 0;">
            <img src="https://integralatampost.s3.amazonaws.com/uploads/article/picture/22420/2020-06-16_12_102020-06-16_11_4820200617_Los-6-terremotos-mas-importantes-de-toda-la-historia.jpg" alt="Terremotos Históricos Globales" style="max-width: 100%; height: auto; border-radius: 8px; box-shadow: 0 4px 10px rgba(0,0,0,0.1);">
        </div>

        <h3>⚡ Energía Sísmica Acumulada</h3>
        <p>A través del cálculo integral, sumamos la energía elástica liberada en un rango de tiempo. La integral definida de la energía revela escalones abruptos ante eventos extremos:</p>
        
        <p style="text-align: center; font-size: 1.1rem; font-weight: 500; margin: 15px 0;"><em>Integral desde 1990 hasta 2026 de E(t) dt</em></p>

        <div style="display: flex; flex-direction: column; align-items: center; width: 100%; margin: 25px 0;">
            <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 15px; margin-bottom: 20px; font-family: system-ui, sans-serif; width: 100%; max-width: 450px;">
                <div style="text-align: center; margin-bottom: 15px;">
                    <span style="font-size: 0.8rem; letter-spacing: 0.5px; text-transform: uppercase; color: #64748b; font-weight: 600;">Integral de Energía Liberada</span>
                </div>
                <div style="display: block; position: relative; height: 120px; border-left: 1.5px solid #cbd5e1; border-bottom: 1.5px solid #cbd5e1; margin: 10px 10px 30px 45px;">
                    <div style="display: flex; justify-content: space-around; align-items: flex-end; height: 100%; width: 100%;">
                        <div style="width: 70px; text-align: center; position: relative;">
                            <div class="graph-bar" style="--final-height: 20px; background: #3182ce; animation-delay: 0.1s; width: 28px;"></div>
                            <div class="graph-label" style="animation-delay: 0.4s; position: absolute; bottom: -22px; width: 100%; font-size: 0.7rem; color: #64748b;">1990-00</div>
                        </div>
                        <div style="width: 70px; text-align: center; position: relative;">
                            <div class="graph-bar" style="--final-height: 55px; background: #3182ce; animation-delay: 0.3s; width: 28px;"></div>
                            <div class="graph-label" style="animation-delay: 0.6s; position: absolute; bottom: -22px; width: 100%; font-size: 0.7rem; color: #64748b;">2000-10</div>
                        </div>
                        <div style="width: 70px; text-align: center; position: relative;">
                            <div class="graph-bar" style="--final-height: 95px; background: #3182ce; animation-delay: 0.5s; width: 28px;"></div>
                            <div class="graph-label" style="animation-delay: 0.8s; position: absolute; bottom: -22px; width: 100%; font-size: 0.7rem; color: #64748b;">2010-20</div>
                        </div>
                        <div style="width: 70px; text-align: center; position: relative;">
                            <div class="graph-bar" style="--final-height: 110px; background: #e53e3e; animation-delay: 0.7s; width: 28px;"></div>
                            <div class="graph-label" style="animation-delay: 1.0s; position: absolute; bottom: -22px; width: 100%; font-size: 0.7rem; font-weight: bold; color: #e53e3e;">2020-26</div>
                        </div>
                    </div>
                </div>
            </div>

            <div style="overflow: hidden; border: 1px solid #e2e8f0; border-radius: 6px; width: 100%; max-width: 450px;">
                <table style="width: 100%; border-collapse: collapse; font-family: system-ui, sans-serif; font-size: 0.85rem; text-align: left; background-color: #ffffff;">
                    <thead>
                        <tr style="background: #f8fafc; border-bottom: 1px solid #e2e8f0;">
                            <th style="padding: 10px 12px; font-weight: 600; color: #475569;">Periodo</th>
                            <th style="padding: 10px 12px; font-weight: 600; color: #475569;">Interpretación Integral</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td style="padding: 10px 12px;">1990 - 2010</td><td style="padding: 10px 12px;">Liberación basal y constante; crecimiento lineal del área.</td></tr>
                        <tr><td style="padding: 10px 12px; color: #e53e3e; font-weight: bold;">2020 - 2026</td><td style="padding: 10px 12px;">Punto máximo acumulado de la integral, reflejando alta actividad tectónica.</td></tr>
                    </tbody>
                </table>
            </div>
        </div>

        <p><strong>⚡ Energía Sísmica:</strong> <em>E = 10^(1.5M)</em>. Esto explica por qué el impacto de un sismo magnitud 8.0 es exponencialmente superior al de un 7.0.</p>

        <p><strong>📊 Aplicación en México:</strong> El cálculo es vital en el Pacífico y Valle de México para modelar ondas, predecir daños estructurales y diseñar edificios sismo-resistentes en áreas urbanizadas.</p>

        <div style="text-align: center; margin: 25px 0;">
            <img src="https://www.vaticannews.va/content/dam/vaticannews/agenzie/images/afp/2025/10/01/08/1759300899141.jpg/_jcr_content/renditions/cq5dam.thumbnail.cropped.750.422.jpeg" alt="Efectos Urbanos y Prevención Sísmica" style="max-width: 100%; height: auto; border-radius: 8px; box-shadow: 0 4px 10px rgba(0,0,0,0.1);">
        </div>

        <div style="text-align: center; margin: 30px 0 10px 0;">
            <img src="https://matematicasconjuan.com/wp-content/uploads/2026/05/100-problemas-calculo-integral-1024x395.jpg" alt="Modelos de Cálculo Integral" style="max-width: 100%; height: auto; border-radius: 8px; box-shadow: 0 4px 10px rgba(0,0,0,0.1);">
        </div>

        <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 40px 0 20px 0;">
        
        <div style="
            background: #0f172a; 
            border-radius: 12px; 
            padding: 25px; 
            color: #ffffff; 
            font-family: system-ui, -apple-system, sans-serif;
            box-shadow: 0 10px 25px rgba(0,0,0,0.3);
            margin-top: 30px;
        ">
            <h3 style="color: #f8fafc; margin-top: 0; font-size: 1.4rem; text-align: center; border-bottom: 1px solid #334155; padding-bottom: 12px; letter-spacing: 0.5px;">
                🕹️ Simulador de Magnitud Símica Estructural
            </h3>

            <input type="radio" id="m-estable" name="quake-state" class="state-radio" checked>
            <input type="radio" id="m-bajo" name="quake-state" class="state-radio">
            <input type="radio" id="m-medio" name="quake-state" class="state-radio">
            <input type="radio" id="m-alto" name="quake-state" class="state-radio">
            <input type="radio" id="m-critico" name="quake-state" class="state-radio">
            
            <div class="sim-flex" style="
                display: flex; 
                flex-wrap: wrap; 
                gap: 30px; 
                align-items: center; 
                justify-content: center; 
                margin: 25px 0;
            ">
                <div style="perspective: 1000px; position: relative; width: 280px; height: 200px;">
                    
                    <div class="city-box" style="
                        width: 100%; 
                        height: 100%; 
                        border-radius: 10px; 
                        border: 3px solid #38bdf8;
                        background-image: url('https://definicion.de/wp-content/uploads/2010/01/ciudad-1.jpg');
                        background-size: cover;
                        background-position: center;
                        box-shadow: 0 8px 16px rgba(0,0,0,0.5);
                        position: absolute;
                        top: 0; left: 0;
                        transition: opacity 0.15s ease, border-color 0.2s ease, transform 0.05s linear;
                        z-index: 2;
                    "></div>

                    <div class="glass-canvas">
                        <div class="glass-shard shard-1" style="clip-path: polygon(0% 0%, 50% 0%, 35% 40%, 0% 30%);"></div>
                        <div class="glass-shard shard-2" style="clip-path: polygon(50% 0%, 100% 0%, 100% 35%, 65% 45%);"></div>
                        <div class="glass-shard shard-3" style="clip-path: polygon(100% 35%, 100% 100%, 55% 100%);"></div>
                        <div class="glass-shard shard-4" style="clip-path: polygon(55% 100%, 0% 100%, 0% 30%);"></div>
                        <div class="glass-shard shard-5" style="clip-path: polygon(35% 40%, 65% 45%, 55% 100%);"></div>
                        <div class="glass-shard shard-6" style="clip-path: polygon(0% 30%, 35% 40%, 55% 100%);"></div>
                    </div>
                </div>

                <div style="
                    flex: 1; 
                    min-width: 250px; 
                    display: flex; 
                    flex-direction: column; 
                    align-items: center; 
                    gap: 15px;
                ">
                    <span style="font-size: 0.85rem; color: #94a3b8; text-transform: uppercase; letter-spacing: 1px; font-weight: bold;">
                        Selecciona Magnitud Sísmica:
                    </span>
                    
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; width: 100%; max-width: 280px;">
                        <label for="m-estable" class="selector-btn btn-est">M 0.0 (Estable)</label>
                        <label for="m-bajo" class="selector-btn btn-baj">M 3.5 (Ligero)</label>
                        <label for="m-medio" class="selector-btn btn-med">M 5.5 (Medio)</label>
                        <label for="m-alto" class="selector-btn btn-alt">M 7.8 (Fuerte)</label>
                    </div>
                    <label for="m-critico" class="selector-btn btn-cri" style="width: 100%; max-width: 280px; box-sizing: border-box;">💥 M 9.9 (Destrucción Vidrio)</label>
                </div>
            </div>

            <div class="status-box" style="
                background: #1e293b; 
                padding: 14px; 
                border-radius: 6px; 
                text-align: center; 
                font-size: 0.9rem; 
                color: #cbd5e1;
                border-left: 4px solid #38bdf8;
                min-height: 40px;
                display: flex;
                align-items: center;
                justify-content: center;
            ">
                <span class="text-guide t-est" style="display:none;">🟢 <strong>Magnitud 0.0:</strong> Placa tectónica en reposo basal elástico. Sin vibraciones detectadas en el cuadro.</span>
                <span class="text-guide t-baj" style="display:none;">🔵 <strong>Magnitud 3.5:</strong> Sismo Ligero. El cuadro experimenta micro-desplazamientos de baja frecuencia imperceptibles.</span>
                <span class="text-guide t-med" style="display:none;">🟡 <strong>Magnitud 5.5:</strong> Sismo Moderado. Movimiento ondulatorio intermedio. Las ondas de cuerpo agitan el marco con fuerza.</span>
                <span class="text-guide t-alt" style="display:none;">🟠 <strong>Magnitud 7.8:</strong> Sismo Fuerte. Sacudida violenta y destructiva de gran amplitud en el cuadro de la ciudad.</span>
                <span class="text-guide t-cri" style="display:none;">🔴 <strong>CRÍTICO Magnitud 9.9:</strong> ¡Liberación exponencial de energía elástica! El cuadro se rompe y estalla como cristal fragmentado.</span>
            </div>
        </div>

    `
};