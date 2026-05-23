infoMaterias.salud = {
    titulo: "Salud y Sociedad: El Impacto Humano",
    meta: "SALUD PÚBLICA // ANÁLISIS DE RESCATE",
    tagline: "Las consecuencias biológicas e inmediatas vinculadas al colapso de infraestructura civil",
    detalle: `
        <div class="salud-container">
            <p>
                Los terremotos provocan una crisis sanitaria inmediata que se agudiza por la interrupción de servicios básicos (agua, saneamiento, energía), generando un incremento significativo en lesiones físicas y enfermedades infecciones o crónicas. Esta problemática está profundamente ligada a la degradación ecológica y la vulnerabilidad social.
            </p>

            <style>
                /* Selectores encapsulados bajo .salud-container para proteger la app global */
                .salud-container {
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    color: #222222;
                }

                .salud-container .timeline-section, 
                .salud-container .quiz-section, 
                .salud-container .flipcards-section {
                    background-color: #f8f9fa;
                    color: #222222;
                    padding: 25px;
                    border-radius: 12px;
                    margin: 20px 0;
                    box-sizing: border-box;
                    border: 1px solid #dddddd;
                }

                .salud-container .timeline-title, 
                .salud-container .quiz-title, 
                .salud-container .flipcards-title {
                    text-align: center;
                    color: #d9534f;
                    margin-bottom: 5px;
                    text-transform: uppercase;
                    font-size: 1.4rem;
                    letter-spacing: 1px;
                    font-weight: bold;
                }

                .salud-container .timeline-subtitle, 
                .salud-container .quiz-subtitle, 
                .salud-container .flipcards-subtitle {
                    text-align: center;
                    color: #666666;
                    margin-bottom: 25px;
                    font-size: 0.9rem;
                }

                /* --- LÓGICA DE LA LÍNEA TEMPORAL --- */
                .salud-container .tab-control { display: none; }
                
                .salud-container .timeline-nav {
                    display: flex;
                    justify-content: center;
                    gap: 12px;
                    margin-bottom: 40px;
                    flex-wrap: wrap;
                }

                .salud-container .nav-btn {
                    background-color: #ffffff;
                    color: #666666;
                    border: 2px solid #dddddd;
                    padding: 10px 20px;
                    border-radius: 25px;
                    cursor: pointer;
                    font-weight: bold;
                    transition: all 0.3s ease;
                    font-size: 0.85rem;
                    user-select: none;
                    text-transform: uppercase;
                }

                .salud-container .nav-btn:hover { 
                    color: #d9534f;
                    border-color: #d9534f;
                    transform: translateY(-2px); 
                }

                .salud-container .timeline-container { position: relative; width: 100%; }

                .salud-container .phase-content {
                    display: none;
                    flex-direction: column;
                    gap: 30px;
                    position: relative;
                    animation: saludFadeIn 0.5s ease forwards;
                }

                .salud-container .phase-content::before {
                    content: ''; position: absolute; left: 50%; transform: translateX(-50%);
                    top: 0; bottom: 0; width: 2px; background: #dddddd;
                }

                .salud-container #tab-horas:checked ~ .timeline-nav [for="tab-horas"],
                .salud-container #tab-dias:checked ~ .timeline-nav [for="tab-dias"],
                .salud-container #tab-semanas:checked ~ .timeline-nav [for="tab-semanas"] { 
                    background-color: #d9534f; 
                    border-color: #d9534f; 
                    color: #fff; 
                }

                .salud-container #tab-horas:checked ~ .timeline-container #horas { display: flex; }
                .salud-container #tab-dias:checked ~ .timeline-container #dias { display: flex; }
                .salud-container #tab-semanas:checked ~ .timeline-container #semanas { display: flex; }

                .salud-container .timeline-card {
                    background-color: #ffffff; 
                    border-radius: 12px;
                    width: 45%; 
                    padding: 20px; 
                    box-sizing: border-box; 
                    position: relative;
                    border: 2px solid #dddddd;
                    box-shadow: 0 4px 10px rgba(0,0,0,0.05);
                    transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
                }

                .salud-container .timeline-card:hover {
                    transform: translateY(-4px);
                    border-color: #d9534f;
                    box-shadow: 0 6px 15px rgba(217, 83, 79, 0.2);
                }

                .salud-container .timeline-card.left { align-self: flex-start; }
                .salud-container .timeline-card.right { align-self: flex-end; }

                .salud-container .timeline-card::after {
                    content: ''; position: absolute; top: 24px; width: 12px; height: 12px;
                    border-radius: 50%; background-color: #ffffff; z-index: 2;
                    border: 2px solid #dddddd;
                    transition: all 0.3s ease;
                }

                .salud-container .timeline-card.left::after { right: -2.9rem; }
                .salud-container .timeline-card.right::after { left: -2.9rem; }

                .salud-container .timeline-card:hover::after { 
                    border-color: #d9534f; 
                    background-color: #d9534f; 
                }

                .salud-container .card-header { display: flex; align-items: center; gap: 10px; margin-bottom: 15px; }
                .salud-container .card-header h4 { margin: 0; font-size: 1.15rem; color: #d9534f; letter-spacing: 0.5px; font-weight: bold; }
                .salud-container .card-img { width: 100%; height: 150px; object-fit: cover; border-radius: 8px; margin-bottom: 15px; border: 1px solid #dddddd; }
                .salud-container .card-desc { font-size: 0.88rem; line-height: 1.5; color: #222222; margin: 0; }

                /* Estilo modificado para centrar las imágenes del texto inferior */
                .salud-container .inline-section-img {
                    width: 100%;
                    max-width: 600px;
                    height: auto;
                    max-height: 250px;
                    object-fit: cover;
                    border-radius: 8px;
                    margin: 20px auto; 
                    box-shadow: 0 4px 10px rgba(0,0,0,0.1);
                    display: block; 
                    border: 1px solid #dddddd;
                }

                /* --- TARJETAS GIRATORIAS (FLIPCARDS) --- */
                .salud-container .flipcards-container {
                    display: flex;
                    justify-content: center;
                    gap: 25px;
                    flex-wrap: wrap;
                    margin-top: 20px;
                }

                .salud-container .flipcard {
                    background-color: transparent;
                    width: 280px;
                    height: 350px;
                    perspective: 1000px;
                    cursor: pointer;
                }

                .salud-container .flipcard-inner {
                    position: relative;
                    width: 100%;
                    height: 100%;
                    text-align: center;
                    transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
                    transform-style: preserve-3d;
                }

                .salud-container .flipcard:hover .flipcard-inner {
                    transform: rotateY(180deg);
                }

                .salud-container .flipcard-front, .salud-container .flipcard-back {
                    position: absolute;
                    width: 100%;
                    height: 100%;
                    -webkit-backface-visibility: hidden;
                    backface-visibility: hidden;
                    border-radius: 12px;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.08);
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;
                    padding: 15px;
                    box-sizing: border-box;
                }

                .salud-container .flipcard-front {
                    background-color: #ffffff;
                    border: 2px solid #dddddd;
                }

                .salud-container .flipcard-front img {
                    width: 85%;
                    height: 160px;
                    object-fit: contain;
                    margin-bottom: 15px;
                }

                .salud-container .flipcard-front h4 {
                    margin: 10px 0 0 0;
                    color: #222222;
                    font-size: 1.1rem;
                    text-transform: uppercase;
                    font-weight: bold;
                }
                
                .salud-container .flipcard-hint {
                    font-size: 0.75rem;
                    color: #d9534f;
                    margin-top: auto;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                    font-weight: bold;
                }

                .salud-container .flipcard-back {
                    background-color: #ffffff;
                    border: 2px solid #d9534f;
                    transform: rotateY(180deg);
                    justify-content: flex-start;
                    text-align: left;
                    padding-top: 25px;
                }

                .salud-container .flipcard-back h4 {
                    color: #d9534f;
                    margin: 0 0 15px 0;
                    font-size: 1.1rem;
                    border-bottom: 2px solid #d9534f;
                    padding-bottom: 5px;
                    width: 100%;
                    text-transform: uppercase;
                    font-weight: bold;
                }

                .salud-container .flipcard-back p {
                    font-size: 0.85rem;
                    line-height: 1.5;
                    color: #222222;
                    margin: 0 0 10px 0;
                }
                
                .salud-container .flipcard-back ul {
                    margin: 0;
                    padding-left: 15px;
                    font-size: 0.8rem;
                    color: #666666;
                }
                
                .salud-container .flipcard-back li {
                    margin-bottom: 5px;
                }

                /* --- TRIVIA (QUIZ) --- */
                .salud-container .quiz-container {
                    display: flex;
                    flex-direction: column;
                    gap: 20px;
                    max-width: 600px;
                    margin: 0 auto;
                }

                .salud-container .quiz-card {
                    background-color: #ffffff;
                    padding: 20px;
                    border-radius: 12px;
                    border: 2px solid #dddddd;
                    box-shadow: 0 4px 10px rgba(0,0,0,0.05);
                }

                .salud-container .quiz-question {
                    font-size: 1.1rem;
                    font-weight: bold;
                    color: #222222;
                    margin-top: 0;
                    margin-bottom: 15px;
                }

                .salud-container .quiz-options {
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                }

                .salud-container .quiz-option-wrapper {
                    display: flex;
                    flex-direction: column;
                }

                .salud-container .quiz-option {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    background-color: #fdfdfd;
                    padding: 12px 15px;
                    border-radius: 6px;
                    cursor: pointer;
                    border: 2px solid #dddddd;
                    transition: all 0.3s ease;
                    position: relative;
                    color: #222222;
                }

                .salud-container .quiz-option:hover {
                    background-color: #f5f5f5;
                    border-color: #d9534f;
                }

                .salud-container .quiz-option input {
                    margin: 0;
                    cursor: pointer;
                    opacity: 0;
                    position: absolute;
                }

                .salud-container .quiz-option::before {
                    content: ''; width: 16px; height: 16px; border-radius: 50%;
                    border: 2px solid #aaa; background: transparent; transition: all 0.3s ease;
                    display: inline-block; flex-shrink: 0;
                }

                .salud-container .quiz-card .correct-input:checked + .quiz-option {
                    background-color: rgba(92, 184, 92, 0.1); border-color: #5cb85c; color: #276327; font-weight: 500;
                }
                .salud-container .quiz-card .correct-input:checked + .quiz-option::before {
                    border-color: #5cb85c; background-color: #5cb85c; box-shadow: inset 0 0 0 3px #fff;
                }

                .salud-container .quiz-card .wrong-input:checked + .quiz-option {
                    background-color: rgba(217, 83, 79, 0.1); border-color: #ff4d4d; color: #8a2522;
                }
                .salud-container .quiz-card .wrong-input:checked + .quiz-option::before {
                    border-color: #ff4d4d; background-color: #ff4d4d; content: '✕'; color: #fff; font-size: 11px; line-height: 16px; text-align: center; font-weight: bold;
                }

                .salud-container .feedback {
                    display: none; margin-top: 5px; padding: 12px 15px; border-radius: 6px; font-size: 0.9rem; font-weight: 500; border-left: 4px solid transparent; animation: saludSlideDown 0.4s ease forwards;
                }

                .salud-container .feedback.correct { background-color: #eaf6ea; border-color: #5cb85c; color: #2b542c; }
                .salud-container .feedback.wrong { background-color: #fdf2f2; border-color: #ff4d4d; color: #8a2522; }

                .salud-container input:checked ~ .feedback { display: block !important; }

                @keyframes saludSlideDown {
                    from { opacity: 0; transform: translateY(-10px); }
                    to { opacity: 1; transform: translateY(0); }
                }

                @keyframes saludFadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }

                @media (max-width: 600px) {
                    .salud-container .phase-content::before { left: 15px; }
                    .salud-container .timeline-card { width: calc(100% - 35px); align-self: flex-end !important; }
                    .salud-container .timeline-card::after { left: -24px !important; right: auto !important; }
                    .salud-container .flipcards-container { flex-direction: column; align-items: center; }
                }
            </style>

            <div class="timeline-section">
                <h3 class="timeline-title">Evolución del Impacto Sanitario</h3>
                <p class="timeline-subtitle">Haz clic en los botones para alternar entre las fases críticas post-sismo.</p>

                <input type="radio" id="tab-horas" name="timeline-tabs" class="tab-control" checked>
                <input type="radio" id="tab-dias" name="timeline-tabs" class="tab-control">
                <input type="radio" id="tab-semanas" name="timeline-tabs" class="tab-control">

                <div class="timeline-nav">
                    <label for="tab-horas" class="nav-btn">💥 PRIMERAS HORAS</label>
                    <label for="tab-dias" class="nav-btn">🚱 DÍAS DESPUÉS</label>
                    <label for="tab-semanas" class="nav-btn">🦟 SEMANAS DESPUÉS</label>
                </div>

                <div class="timeline-container">
                    <div id="horas" class="phase-content">
                        <div class="timeline-card left">
                            <div class="card-header"><span>💥</span><h4>Traumatismos Graves</h4></div>
                            <img class="card-img" src="https://www.ceupe.com/images/easyblog_articles/1445/b2ap3_amp_formato-blog.jpg" alt="Traumatismos">
                            <p class="card-desc">Laceraciones severas, fracturas óseas y heridas extensas causadas directamente por el colapso inmediato de las estructuras de la ciudad.</p>
                        </div>
                        <div class="timeline-card right">
                            <div class="card-header"><span>💨</span><h4>Asfixia por Polvo</h4></div>
                            <img class="card-img" src="https://img.lpderecho.pe/wp-content/uploads/2022/01/Ahogamiento.png" alt="Asfixia por polvo">
                            <p class="card-desc">Desatada por el desprendimiento de estructuras y la inhalación masiva de escombros y partículas en suspensión, provocando distrés respiratorio agudo.</p>
                        </div>
                    </div>

                    <div id="dias" class="phase-content">
                        <div class="timeline-card left">
                            <div class="card-header"><span>🚱</span><h4>Falta de Agua Potable</h4></div>
                            <img class="card-img" src="https://media.es.wired.com/photos/65bbd2c233a5bdd5700b1e92/master/w_2560%2Cc_limit/agua%2520escasez%2520M%25C3%25A9xico%25201336407934.jpg" alt="Falta de agua">
                            <p class="card-desc">La ruptura de tuberías corta el suministro limpio. El consumo obligatorio de agua contaminada desata brotes de enfermedades gastrointestinales como cólera y tifoidea.</p>
                        </div>
                        <div class="timeline-card right">
                            <div class="card-header"><span>🏚️</span><h4>Hacinamiento Crítico</h4></div>
                            <img class="card-img" src="https://www.ub.edu/psicologia_ambiental/sites/default/files/Unidad%203/Tema6/36622/01.jpg" alt="Hacinamiento Crítico">
                            <p class="card-desc">La pérdida de viviendas obliga a la población a agruparse densamente en refugios o espacios públicos temporales, acelerando los contagios de persona a persona.</p>
                        </div>
                    </div>

                    <div id="semanas" class="phase-content">
                        <div class="timeline-card left">
                            <div class="card-header"><span>🦟</span><h4>Dengue y Zika</h4></div>
                            <img class="card-img" src="https://medlineplus.gov/images/Dengue_share.jpg" alt="Dengue y Zika">
                            <p class="card-desc">El taponamiento de drenajes y ríos genera la acumulación de aguas estancadas, convirtiéndose en el ecosistema ideal para la proliferación de mosquitos vectores.</p>
                        </div>
                        <div class="timeline-card right">
                            <div class="card-header"><span>🤒</span><h4>Brotes Respiratorios</h4></div>
                            <img class="card-img" src="https://www.synlab-sd.com/wp-content/uploads/2021/03/1024x462-1-2.png" alt="Brotes respiratorios">
                            <p class="card-desc">La exposición continua a las inclemencias climáticas, la intemperie y la polución suspendida residual detona casos graves de neumonía y crisis asmáticas.</p>
                        </div>
                    </div>
                </div>
            </div>

            <div class="quiz-section">
                <h3 class="quiz-title">📋 Diagnóstico de Emergencia</h3>
                <p class="quiz-subtitle">Relaciona cada escenario con su diagnóstico o consecuencia médica correcta.</p>

                <div class="quiz-container">
                    <div class="quiz-card">
                        <p class="quiz-question">¿Qué provoca el Síndrome de Aplastamiento prolongado en las extremidades?</p>
                        <div class="quiz-options">
                            <div class="quiz-option-wrapper">
                                <input type="radio" name="q1" id="q1a" class="wrong-input">
                                <label for="q1a" class="quiz-option"> Insolación y deshidratación severa</label>
                                <div class="feedback wrong">❌ Incorrecto. Aunque graves, no definen el síndrome de aplastamiento.</div>
                            </div>
                            <div class="quiz-option-wrapper">
                                <input type="radio" name="q1" id="q1b" class="correct-input">
                                <label for="q1b" class="quiz-option"> Insuficiencia renal aguda</label>
                                <div class="feedback correct">🎉 Correcto: la presión extrema destruye músculo y libera toxinas peligrosas al torrente sanguíneo, saturando los riñones.</div>
                            </div>
                            <div class="quiz-option-wrapper">
                                <input type="radio" name="q1" id="q1c" class="wrong-input">
                                <label for="q1c" class="quiz-option"> Hipotermia por exposición</label>
                                <div class="feedback wrong">❌ Incorrecto. La hipotermia es un riesgo ambiental, no la causa directa del síndrome.</div>
                            </div>
                        </div>
                    </div>

                    <div class="quiz-card">
                        <p class="quiz-question">¿Cuál es la principal consecuencia médica de la ruptura de alcantarillado y el consumo de agua no potable?</p>
                        <div class="quiz-options">
                            <div class="quiz-option-wrapper">
                                <input type="radio" name="q2" id="q2a" class="wrong-input">
                                <label for="q2a" class="quiz-option"> Traumatismos por derrumbe</label>
                                <div class="feedback wrong">❌ Incorrecto. Eso ocurre en las primeras horas debido al colapso físico.</div>
                            </div>
                            <div class="quiz-option-wrapper">
                                <input type="radio" name="q2" id="q2b" class="wrong-input">
                                <label for="q2b" class="quiz-option"> Síndrome de distrés respiratorio</label>
                                <div class="feedback wrong">❌ Incorrecto. Esto se asocia más a la inhalación de polvo o enfermedades infecciosas respiratorias.</div>
                            </div>
                            <div class="quiz-option-wrapper">
                                <input type="radio" name="q2" id="q2c" class="correct-input">
                                <label for="q2c" class="quiz-option"> Brotes de cólera y hepatitis E</label>
                                <div class="feedback correct">🎉 Correcto: El agua contaminada fecalmente es la vía directa de transmisión de estas patologías gastrointestinales severas.</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="flipcards-section">
                <h3 class="flipcards-title">🔍 Archivo Histórico y Planes de Respuesta</h3>
                <p class="flipcards-subtitle">Pasa el cursor o presiona las tarjetas para revelar el análisis de gestión de riesgos.</p>
                
                <div class="flipcards-container">
                    <div class="flipcard">
                        <div class="flipcard-inner">
                            <div class="flipcard-front">
                                <img src="https://fnls.mayfirst.org/IMG/logo/sismos-1985-y-2017-pinterest.png?1758328695" alt="Sismos 1985 y 2017">
                                <h4>Lecciones de México</h4>
                                <div class="flipcard-hint">🔄 Voltear tarjeta</div>
                            </div>
                            <div class="flipcard-back">
                                <h4>Sismos 1985 y 2017</h4>
                                <p><strong>Evidencia histórica:</strong> Demostraron cómo la urbanización desmedida en antiguos suelos lacustres y las fallas constructivas elevan drásticamente la tasa de letalidad.</p>
                                <p><strong>Impacto de Salud:</strong> El colapso hospitalario de 1985 marcó un antes y un después, forzando la creación de la protección civil estructurada y protocolos sísmicos nacionales.</p>
                            </div>
                        </div>
                    </div>

                    <div class="flipcard">
                        <div class="flipcard-inner">
                            <div class="flipcard-front">
                                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/LOGO_DEL_PLAN_DN-III-E.svg/960px-LOGO_DEL_PLAN_DN-III-E.svg.png" alt="Plan DN-III-E">
                                <h4>Respuesta Institucional</h4>
                                <div class="flipcard-hint">🔄 Voltear tarjeta</div>
                            </div>
                            <div class="flipcard-back">
                                <h4>Plan DN-III-E y Marina</h4>
                                <p><strong>Fuerza operativa:</strong> Modelos de auxilio militar que despliegan de forma prioritaria:</p>
                                <ul>
                                    <li>Hospitales de campaña de rápida instalación.</li>
                                    <li>Células de búsqueda y rescate en estructuras.</li>
                                    <li>Puentes epidemiológicos y distribución de agua limpia/víveres.</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <hr style="border: 0; border-top: 1px solid #dddddd; margin: 30px 0;" />

            <h3>El Círculo Vicioso de la Degradación Ecológica</h3>
            <p>
                La desestabilización del suelo destruye las redes de drenaje y agua limpia. Al no contar con servicios básicos, la población se ve forzada a sobreexplotar el entorno (tala para cocinar, desecho de residuos en la vía pública o ríos), generando un ambiente de escombros y aguas sucias que propicia enfermedades inmediatas.
            </p>
            <img class="inline-section-img" src="https://www.foodunfolded.com/media/images/_herosmall/Desertification_Banner.webp" alt="Degradación Ecológica">

            <h3>Lecciones Históricas y Gestión de Riesgos adicionales</h3>
            <ul>
                <li>
                    <strong>Haití (2010):</strong> Un claro ejemplo mundial de cómo la falta de servicios básicos tras un sismo introdujo epidemias letales de cólera en una población que no lo padecía de forma endémica.
                    <img class="inline-section-img" src="https://www.esan.edu.pe/images/blog/20221031/TF0Ndq.png" alt="Impacto en Haití">
                </li>
            </ul>

            <h3>Modelos de Respuesta Institucional y Evaluación</h3>
            <p>
                Mediante el programa "Hospital Seguro" (OPS/OMS) se certifica la resistencia de las clínicas, y a través de Sistemas de Información Geográfica (SIG) se cruzan datos con el INEGI para predecir riesgos en zonas críticas como la CDMX, Oaxaca, Guerrero y Chiapas, estimando que el 30% de la población nacional vive bajo una alta peligrosidad sísmica.
            </p>
            <img class="inline-section-img" src="https://i0.wp.com/contralinea.com.mx/wp-content/uploads/2017/12/sismos-685.jpg?fit=685%2C388&ssl=1" alt="Evaluación de Riesgo y Hospital Seguro">

            <p><em>Referencias institucionales: Secretaría de Salud, CENAPRED, OPS/OMS.</em></p>
        </div>
    `
};