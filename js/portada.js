// ==========================================
// PORTADA PRINCIPAL
// ==========================================

const portada = {

    titulo: "CRONOS SÍSMICO",

    meta: "Edición Especial: Geociencias & Humanidades // Año 2026",

    tagline: "Comprendiendo el impacto desde todas las perspectivas académicas",

    detalle: `

        <div class="editorial-section">

            <div class="hero-principal-container" style="
                background: linear-gradient(135deg, #111111 0%, #2c3e50 100%);
                color: #fdfbf7;
                padding: 60px 40px;
                border-radius: 8px;
                margin-bottom: 40px;
                text-align: center;
                box-shadow: 0 10px 25px rgba(0,0,0,0.3);
                border-bottom: 4px solid var(--primary);
                position: relative;
                overflow: hidden;
            ">
                <div style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; opacity: 0.05; background-image: linear-gradient(45deg, #fff 25%, transparent 25%), linear-gradient(-45deg, #fff 25%, transparent 25%); background-size: 60px 60px; pointer-events: none;"></div>

                <h1 style="
                    font-family: 'Playfair Display', serif;
                    font-size: 4.5rem;
                    font-weight: 900;
                    margin: 0 0 15px 0;
                    letter-spacing: -1px;
                    line-height: 1.1;
                    color: #ffffff;
                    text-shadow: 2px 4px 10px rgba(0,0,0,0.5);
                ">
                    México Sobre la Falla
                </h1>

                <p style="
                    font-size: 1.25rem;
                    font-family: 'Inter', sans-serif;
                    max-width: 650px;
                    margin: 0 auto 35px auto;
                    color: #d8d1c5;
                    line-height: 1.6;
                    animation: pulseSubtitulo 3s infinite ease-in-out;
                ">
                    <style>
                        @keyframes pulseSubtitulo {
                            0% { opacity: 0.85; transform: scale(1); }
                            50% { opacity: 1; transform: scale(1.02); color: #fff; }
                            100% { opacity: 0.85; transform: scale(1); }
                        }
                    </style>
                    Una nación moldeada por la fuerza tectónica. Descubre la historia, la ciencia y la resiliencia humana ante los grandes sismos.
                </p>

                <div style="display: flex; gap: 20px; justify-content: center; flex-wrap: wrap;">
                    <button onclick="mostrarSeccion('mapa'); navegarAMapa('Brecha de Guerrero');" style="
                        background: var(--primary);
                        color: white;
                        border: none;
                        padding: 15px 30px;
                        font-family: 'Inter', sans-serif;
                        font-size: 1rem;
                        font-weight: bold;
                        cursor: pointer;
                        border-radius: 4px;
                        box-shadow: 0 4px 15px rgba(158, 42, 43, 0.4);
                        transition: all 0.3s ease;
                    " onmouseover="this.style.background='#b83b3c'; this.style.transform='translateY(-2px)';" onmouseout="this.style.background='var(--primary)'; this.style.transform='translateY(0)';">
                        🔍 Explorar Riesgos
                    </button>

                    <button onclick="document.getElementById('seccion-linea-tiempo').scrollIntoView({behavior: 'smooth'});" style="
                        background: transparent;
                        color: #ffffff;
                        border: 2px solid #ffffff;
                        padding: 13px 28px;
                        font-family: 'Inter', sans-serif;
                        font-size: 1rem;
                        font-weight: bold;
                        cursor: pointer;
                        border-radius: 4px;
                        transition: all 0.3s ease;
                        backdrop-filter: blur(5px);
                    " onmouseover="this.style.background='#ffffff'; this.style.color='#111111'; this.style.transform='translateY(-2px)';" onmouseout="this.style.background='transparent'; this.style.color='#ffffff'; this.style.transform='translateY(0)';">
                        📊 Ver Megasismos Históricos
                    </button>
                </div>
            </div>

            <div class="vision-container">

                <div class="vision-extensa">

                    <div class="idioma-bloque" style="margin-bottom: 40px;">
                        <h2 style="
                            color: var(--primary);
                            font-family: 'Playfair Display', serif;
                            margin-top: 0;
                        ">
                            Introducción: El Eco de la Tierra
                        </h2>

                        <p class="capitular">
                            Los terremotos representan uno de los desafíos más imponentes 
                            y complejos de la naturaleza. Más allá de ser meros fenómenos geológicos 
                            medidos en estaciones sismológicas, los sismos son eventos que reconfiguran 
                            geografías, transforman sociedades y alteran el curso de la historia humana.
                        </p>

                        <p>
                            El estudio integral de la dinámica tectónica exige un enfoque multidisciplinario, 
                            donde la precisión quantitative de las geociencias converja con la sensibilidad 
                            analítica de las humanidades. A través de esta edición especial, exploramos el 
                            fenómeno sísmico no solo desde la mecánica de las fallas y las ondas de choque, 
                            sino también a través del lente de la memoria colectiva, la arquitectura 
                            resiliente y el impacto socioeconómico en nuestras comunidades. Comprender el 
                            pasado y el presente de estos movimientos telúricos es nuestra mejor herramienta 
                            para construir un futuro más seguro y preparado.
                        </p>
                    </div>

                    <div class="idioma-bloque" style="margin-bottom: 40px; padding-top: 20px; border-top: 1px dashed var(--border-color);">
                        <h2 style="
                            color: #555;
                            font-family: 'Playfair Display', serif;
                            margin-top: 0;
                            font-style: italic;
                        ">
                            Introduction: The Earth's Echo
                        </h2>

                        <p style="color: #444; font-style: italic;">
                            Earthquakes represent one of nature's most imposing and complex challenges. 
                            Far from being mere geological phenomena measured at seismological stations, 
                            seismic events reshape geographies, transform societies, and alter the course 
                            of human history.
                        </p>

                        <p style="color: #444; font-style: italic;">
                            A comprehensive study of tectonic dynamics demands a multidisciplinary approach, 
                            where the quantitative precision of geosciences converges with the analytical 
                            sensitivity of the humanities. Throughout this special edition, we explore the 
                            seismic phenomenon not only through the mechanics of faults and shockwaves, 
                            but also through the lens of collective memory, resilient architecture, and 
                            the socioeconomic impact on our communities. Understanding the past and present 
                            of these telluric movements is our greatest tool for building a safer, more prepared future.
                        </p>
                    </div>

                    <div class="magnitud-container" style="margin: 25px 0; padding: 15px; border: 1px solid #ddd; border-radius: 8px; background: #fdfdfd;">
                        <label for="slider-magnitud" style="font-weight: bold; display: block; margin-bottom: 10px;">
                            Simulador de Magnitud: <span id="valor-magnitud" style="color: #e74c3c; font-size: 1.2rem;">5</span> Mw
                        </label>
                        <input 
                            type="range" 
                            id="slider-magnitud" 
                            min="1" 
                            max="9" 
                            value="5" 
                            style="width: 100%; cursor: pointer;" 
                            oninput="actualizarMagnitud(this.value)"
                        >
                        <p id="efecto-destruccion" style="font-style: italic; margin-top: 10px; color: #555;">
                            Efecto: Movimiento moderado. Se siente en interiores.
                        </p>
                    </div>

                    <div class="simulador-avanzado-container" style="margin: 30px 0; padding: 20px; border: 2px solid var(--dark); border-radius: 8px; background: #f5f2eb; position: relative;">
                        <h3 style="font-family: 'Playfair Display', serif; margin-top: 0; color: var(--dark); display: flex; align-items: center; gap: 8px;">
                            <span>⚠️</span> Laboratorio de Simulación Estructural
                        </h3>
                        
                        <div id="alerta-visual" style="padding: 10px; margin-bottom: 15px; text-align: center; font-weight: bold; font-size: 0.9rem; border-radius: 4px; background: #ffeaa7; color: #d63031; border: 1px solid #fdcb6e; transition: all 0.3s ease;">
                            ESTADO: Monitoreo Pasivo Estacional
                        </div>

                        <button id="btn-iniciar-sismo" onclick="dispararTerremotoCompleto()" style="width: 100%; background: var(--primary); color: white; border: none; padding: 14px; font-family: 'Inter', sans-serif; font-size: 1rem; font-weight: bold; cursor: pointer; border-radius: 4px; transition: background 0.2s; text-transform: uppercase; letter-spacing: 1px; box-shadow: 0 4px 6px rgba(0,0,0,0.15);">
                            💥 Iniciar Terremoto
                        </button>

                        <div class="edificios-escenario" style="display: flex; justify-content: space-around; align-items: flex-end; height: 180px; margin-top: 25px; border-bottom: 4px solid #7f8c8d; padding-bottom: 0; background: linear-gradient(to top, #eec, #fff); border-radius: 4px; overflow: hidden; position: relative;">
                            
                            <div id="edificio-debil" style="width: 60px; height: 140px; background: #e74c3c; border: 2px solid #c0392b; position: relative; display: flex; flex-direction: column; justify-content: space-between; padding: 5px; box-sizing: border-box; transition: transform 0.1s ease, opacity 0.5s ease; transform-origin: bottom center;">
                                <div style="text-align: center; color: white; font-size: 0.6rem; font-weight: bold; background: rgba(0,0,0,0.4); margin-bottom: 4px;">Frágil</div>
                                <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 4px; flex-grow: 1;">
                                    <div style="background: #fff; opacity: 0.8; height: 12px;"></div><div style="background: #fff; opacity: 0.8; height: 12px;"></div>
                                    <div style="background: #fff; opacity: 0.8; height: 12px;"></div><div style="background: #fff; opacity: 0.8; height: 12px;"></div>
                                    <div style="background: #fff; opacity: 0.8; height: 12px;"></div><div style="background: #fff; opacity: 0.8; height: 12px;"></div>
                                    <div style="background: #fff; opacity: 0.8; height: 12px;"></div><div style="background: #fff; opacity: 0.8; height: 12px;"></div>
                                </div>
                            </div>

                            <div id="edificio-resistente" style="width: 60px; height: 140px; background: #2ecc71; border: 2px solid #27ae60; position: relative; display: flex; flex-direction: column; justify-content: space-between; padding: 5px; box-sizing: border-box; transition: transform 0.1s ease; transform-origin: bottom center;">
                                <div style="text-align: center; color: white; font-size: 0.6rem; font-weight: bold; background: rgba(0,0,0,0.4); margin-bottom: 4px;">Resiliente</div>
                                <div style="position: absolute; width: 100%; height: 100%; top:0; left:0; border-left: 2px dashed rgba(251,251,251,0.4); border-right: 2px dashed rgba(251,251,251,0.4); box-sizing: border-box; pointer-events: none;"></div>
                                <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 4px; flex-grow: 1; z-index: 1;">
                                    <div style="background: #fff; opacity: 0.9; height: 12px;"></div><div style="background: #fff; opacity: 0.9; height: 12px;"></div>
                                    <div style="background: #fff; opacity: 0.9; height: 12px;"></div><div style="background: #fff; opacity: 0.9; height: 12px;"></div>
                                    <div style="background: #fff; opacity: 0.9; height: 12px;"></div><div style="background: #fff; opacity: 0.9; height: 12px;"></div>
                                    <div style="background: #fff; opacity: 0.9; height: 12px;"></div><div style="background: #fff; opacity: 0.9; height: 12px;"></div>
                                </div>
                            </div>

                        </div>
                        <div style="display: flex; justify-content: space-between; margin-top: 5px; font-size: 0.75rem; color: #555;">
                            <span>Adobe / Mampostería simple</span>
                            <span>Ingeniería Sismorresistente</span>
                        </div>
                    </div>

                    <div id="seccion-linea-tiempo" style="margin: 40px 0; padding: 20px; border: 1px solid #ddd; border-radius: 8px; background: #fff;">
                        <h3 style="font-family: 'Playfair Display', serif; margin-top: 0; color: var(--primary); border-bottom: 2px solid #eee; padding-bottom: 10px;">
                            🌊 Cronología: Megasismos Históricos del Pacífico
                        </h3>
                        <p style="font-size: 0.85rem; color: #666; margin-bottom: 25px;">
                            Haz clic sobre cualquier tarjeta del sismo para activar su onda expansiva y cargar su magnitud en el laboratorio de pruebas.
                        </p>

                        <div class="timeline-eje" style="position: relative; display: flex; flex-direction: column; gap: 25px; padding-left: 20px; border-left: 3px solid var(--primary);">
                            
                            <div class="timeline-item" onclick="dispararSismoHistoricoCard(8.1, '1985', this)" style="
                                background: #fafafa; border: 1px solid #e0e0e0; padding: 15px; border-radius: 6px; cursor: pointer; position: relative; transition: all 0.2s ease-in-out;
                            " onmouseover="this.style.background='#fdf3f3'; this.style.borderColor='var(--primary)';" onmouseout="this.style.background='#fafafa'; this.style.borderColor='#e0e0e0';">
                                <div style="position: absolute; width: 13px; height: 13px; background: var(--primary); border-radius: 50%; left: -29px; top: 20px; border: 3px solid white; box-shadow: 0 0 0 2px var(--primary);"></div>
                                
                                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
                                    <span style="font-size: 1.2rem; font-weight: bold; color: var(--dark);">1985 — Terremoto de México</span>
                                    <span style="background: #e74c3c; color: white; padding: 2px 8px; font-size: 0.8rem; font-weight: bold; border-radius: 12px;">8.1 Mw</span>
                                </div>
                                
                                <div style="display: flex; gap: 15px; align-items: flex-start; flex-wrap: wrap;">
                                    <img src="https://cdn-3.expansion.mx/dims4/default/bb8d407/2147483647/resize/1280x/quality/90/?url=https%3A%2F%2Fcdn-3.expansion.mx%2F4c%2F4c46358ea6898cb660d89ebdc42ff15b%2Flente-urbano-terremoto-1985.jpg" 
                                         alt="Registro Histórico 1985 CDMX" 
                                         style="width: 140px; height: 90px; object-fit: cover; border-radius: 4px; border: 1px solid #ddd; background: #eee;"
                                    >
                                    <p style="font-size: 0.85rem; margin: 0; color: #555; flex: 1; min-width: 200px;">
                                        Epicentro frente a las costas de Michoacán en el Océano Pacífico. El evento histórico que reconfiguró por completo la cultura de la protección civil en el país y demostró los peligros del efecto de sitio en la Cuenca de México.
                                    </p>
                                </div>
                            </div>

                            <div class="timeline-item" onclick="dispararSismoHistoricoCard(7.1, '2017', this)" style="
                                background: #fafafa; border: 1px solid #e0e0e0; padding: 15px; border-radius: 6px; cursor: pointer; position: relative; transition: all 0.2s ease-in-out;
                            " onmouseover="this.style.background='#fdf3f3'; this.style.borderColor='var(--primary)';" onmouseout="this.style.background='#fafafa'; this.style.borderColor='#e0e0e0';">
                                <div style="position: absolute; width: 13px; height: 13px; background: var(--primary); border-radius: 50%; left: -29px; top: 20px; border: 3px solid white; box-shadow: 0 0 0 2px var(--primary);"></div>
                                
                                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
                                    <span style="font-size: 1.2rem; font-weight: bold; color: var(--dark);">2017 — Sismo de Puebla-Morelos</span>
                                    <span style="background: #f1c40f; color: #2c3e50; padding: 2px 8px; font-size: 0.8rem; font-weight: bold; border-radius: 12px;">7.1 Mw</span>
                                </div>
                                
                                <div style="display: flex; gap: 15px; align-items: flex-start; flex-wrap: wrap;">
                                    <img src="https://www.mexicodesconocido.com.mx/wp-content/uploads/2023/09/1_terremoto_morelos_AgenciaBrasil.jpg" 
                                         alt="Registro Histórico Sismo 2017" 
                                         style="width: 140px; height: 90px; object-fit: cover; border-radius: 4px; border: 1px solid #ddd; background: #eee;"
                                    >
                                    <p style="font-size: 0.85rem; margin: 0; color: #555; flex: 1; min-width: 200px;">
                                        Sismo intraplaca ocurrido en los límites de Puebla y Morelos. Su cercanía a la capital provocó severas sacudidas de alta frecuencia afectando de manera fulminante estructuras de mediana altura y mampostería no confinada.
                                    </p>
                                </div>
                            </div>

                        </div>
                    </div>

                    <div id="modulo-calculo-energia" style="margin: 40px 0; padding: 25px; border: 1px solid #c8d6e5; border-radius: 8px; background: #f8f9fa; box-shadow: inset 0 1px 3px rgba(0,0,0,0.05);">
                        <h3 style="font-family: 'Playfair Display', serif; margin-top: 0; color: #2c3e50; display: flex; align-items: center; gap: 8px;">
                            📊 Modelado Matemático: Magnitud vs Energía
                        </h3>
                        <p style="font-size: 0.88rem; color: #576574; line-height: 1.5; margin-bottom: 15px;">
                            La escala sismológica de magnitud de momento es logarítmica. Esto significa que la energía sísmica liberada en el foco crece exponencialmente respecto a las ondas mecánicas destructivas, rigiéndose de forma matemática por la ecuación diferencial simplificada:
                        </p>
                        
                        <div style="background: white; border: 1px solid #e2e8f0; padding: 15px; border-radius: 6px; text-align: center; font-size: 1.3rem; font-family: 'Courier New', Courier, monospace; font-weight: bold; color: var(--primary); margin-bottom: 20px; box-shadow: 0 2px 4px rgba(0,0,0,0.02);">
                            $$E = 10^{1.5M}$$
                        </div>

                        <div style="display: flex; gap: 15px; align-items: center; flex-wrap: wrap; background: white; padding: 15px; border-radius: 6px; border: 1px solid #e2e8f0;">
                            <div style="flex: 1; min-width: 160px;">
                                <label for="input-magnitud-calculo" style="font-size: 0.85rem; font-weight: bold; color: #341f97; display: block; margin-bottom: 5px;">
                                    Ingresa Magnitud ($M$):
                                </label>
                                <input 
                                    type="number" 
                                    id="input-magnitud-calculo" 
                                    value="7.1" 
                                    step="0.1" 
                                    min="1.0" 
                                    max="10.0" 
                                    style="width: 100%; padding: 10px; border: 1px solid #ccc; border-radius: 4px; font-family: 'Inter', sans-serif; font-size: 1rem;"
                                >
                            </div>
                            <div style="flex: 1.5; min-width: 200px; padding-top: 20px;">
                                <button onclick="calcularEnergiaSismica()" style="width: 100%; background: #341f97; color: white; border: none; padding: 12px; font-family: 'Inter', sans-serif; font-size: 0.95rem; font-weight: bold; cursor: pointer; border-radius: 4px; transition: background 0.2s; box-shadow: 0 3px 6px rgba(52, 31, 151, 0.2);">
                                    ⚡ Calcula la energía de un terremoto
                                </button>
                            </div>
                        </div>

                        <div id="resultado-energia-panel" style="margin-top: 15px; padding: 15px; background: #eeeffa; border-left: 4px solid #341f97; border-radius: 0 4px 4px 0; display: none;">
                            <div style="font-size: 0.85rem; font-weight: bold; color: #341f97; margin-bottom: 5px;">ANÁLISIS DE ENERGÍA LIBERADA:</div>
                            <p style="margin: 0; font-family: 'Inter', sans-serif; font-size: 1.05rem; color: #2c3e50;">
                                Magnitud de Prueba: <strong id="res-magnitud" style="color: var(--primary);">0</strong> Mw<br>
                                Factor de Energía Relativa ($E$): <span id="res-energia-cientifica" style="font-family:'Courier New'; font-weight:bold;">0</span> unidades estructurales.
                            </p>
                            <p id="res-equivalencia" style="margin: 8px 0 0 0; font-size: 0.85rem; color: #576574; font-style: italic; border-top: 1px dashed #cbd5e1; padding-top: 8px;">
                                Equivalencia física estimada...
                            </p>
                        </div>
                    </div>

                    <p style="margin-top: 30px; font-family: 'Inter', sans-serif; color: #333;">
                        Selecciona cualquiera de las materias en la barra de navegación izquierda...
                    </p>

                    <div class="publicidad-conamat-container" style="margin: 20px 0; padding-top: 5px;">
                        <a href="https://www.conamat.com/" target="_blank" rel="noopener noreferrer" style="display: inline-block; text-decoration: none; transition: transform 0.3s ease; outline: none;" onmouseover="this.style.transform='scale(1.02)';" onmouseout="this.style.transform='scale(1)';">
                            <img 
                                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_eMKc7SBQ1Au7giVcf1vzZ2YLovRokb4uFw&s" 
                                alt="Banner Oficial CONAMAT - Colegio Nacional de Matemáticas" 
                                style="max-width: 100%; height: auto; border-radius: 6px; box-shadow: 0 4px 12px rgba(0,0,0,0.12); border: 1px solid #e0e0e0; display: block;"
                            >
                        </a>
                    </div>

                </div>

                <div class="magazine-gallery-column" style="display: flex; flex-direction: column; gap: 20px; max-width: 320px;">

                    <div class="magazine-image-wrapper" style="background: white; padding: 10px; border: 1px solid var(--border-color); text-align: center;">
                        <img id="imagen-sismo-1" src="https://static.wikia.nocookie.net/clash-royale-esp/images/5/5d/Terremoto.png/revision/latest?cb=20201015145817&path-prefix=es" alt="Gema Sismo" class="vision-image" onclick="temblarPantalla()" style="width: 100%; height: auto; cursor: pointer; transition: filter 0.3s ease, transform 0.1s ease;">
                        <span class="image-caption" style="font-size: 0.75rem; color: #666; font-style: italic; display: block; margin-top: 5px;">Iconografía del sismo.</span>
                    </div>

                    <div class="magazine-image-wrapper" style="background: white; padding: 10px; border: 1px solid var(--border-color); text-align: center;">
                        <img id="imagen-sismo-2" src="https://www.informador.mx/__export/1631028910375/sites/elinformador/img/2021/09/07/rs472905_2913096-dig-2017-09-11-22-00-0228_ntx_crop1631028909491.jpg_914869537.jpg" alt="Efectos Terremoto" class="vision-image" onclick="temblarPantalla()" style="width: 100%; height: auto; cursor: pointer; transition: filter 0.3s ease, transform 0.1s ease; border-radius: 2px;">
                        <span class="image-caption" style="font-size: 0.75rem; color: #666; font-style: italic; display: block; margin-top: 5px;">Impacto estructural urbano.</span>
                    </div>

                    <div class="magazine-image-wrapper" style="background: white; padding: 10px; border: 1px solid var(--border-color); text-align: center;">
                        <img id="imagen-sismo-3" src="https://images.adsttc.com/media/images/55f6/d282/adbc/0153/7200/0057/newsletter/ap-photo.jpg?1442239102" alt="Daño Estructural AP" class="vision-image" onclick="temblarPantalla()" style="width: 100%; height: auto; cursor: pointer; transition: filter 0.3s ease, transform 0.1s ease; border-radius: 2px;">
                        <span class="image-caption" style="font-size: 0.75rem; color: #666; font-style: italic; display: block; margin-top: 5px;">Vulnerabilidad en ingeniería civil.</span>
                    </div>

                    <div class="magazine-image-wrapper" style="background: white; padding: 10px; border: 1px solid var(--border-color); text-align: center;">
                        <img id="imagen-sismo-4" src="https://fotografias.lasexta.com/clipping/cmsimages01/2023/02/08/D989D6B2-EAFC-4955-8ABD-600EA4D62B37/hombre-sentado-junto-casa-destruida-kahramanmaras-terremoto-turquia_69.jpg?crop=8447,4751,x0,y222&width=1280&height=720&optimize=low&format=webply" alt="Kahramanmaras Terremoto" class="vision-image" onclick="temblarPantalla()" style="width: 100%; height: auto; cursor: pointer; transition: filter 0.3s ease, transform 0.1s ease; border-radius: 2px;">
                        <span class="image-caption" style="font-size: 0.75rem; color: #666; font-style: italic; display: block; margin-top: 5px;">Perspectiva humanitaria.</span>
                    </div>

                    <span class="image-caption" style="text-align: center; font-weight: bold; color: var(--primary); margin-bottom: 10px;">
                        Haz click arriba para simular sismos.
                    </span>

                    <div class="huracanes-cards-container" style="display: flex; flex-direction: column; gap: 15px; margin-top: 10px;">
                        <h4 style="font-family: 'Playfair Display', serif; margin: 0; color: #2c3e50; text-align: center; border-bottom: 1px solid #ccc; padding-bottom: 8px;">
                            🌀 Dinámicas Atmosféricas
                        </h4>

                        <style>
                            .flip-card {
                                background-color: transparent;
                                width: 100%;
                                height: 140px;
                                perspective: 1000px;
                                font-family: 'Inter', sans-serif;
                            }
                            .flip-card-inner {
                                position: relative;
                                width: 100%;
                                height: 100%;
                                text-align: center;
                                transition: transform 0.6s;
                                transform-style: preserve-3d;
                                box-shadow: 0 4px 8px rgba(0,0,0,0.1);
                                border-radius: 6px;
                            }
                            .flip-card:hover .flip-card-inner {
                                transform: rotateY(180deg);
                            }
                            .flip-card-front, .flip-card-back {
                                position: absolute;
                                width: 100%;
                                height: 100%;
                                -webkit-backface-visibility: hidden;
                                backface-visibility: hidden;
                                border-radius: 6px;
                                display: flex;
                                flex-direction: column;
                                justify-content: center;
                                align-items: center;
                                padding: 12px;
                                box-sizing: border-box;
                            }
                            .flip-card-front {
                                background: linear-gradient(135deg, #2980b9, #6dd5fa);
                                color: white;
                                border: 1px solid #2573a7;
                            }
                            .flip-card-back {
                                background-color: #2c3e50;
                                color: #f5f2eb;
                                transform: rotateY(180deg);
                                border: 1px solid #1a252f;
                            }
                        </style>

                        <div class="flip-card">
                            <div class="flip-card-inner">
                                <div class="flip-card-front">
                                    <span style="font-size: 1.8rem;">🌊</span>
                                    <h5 style="margin: 5px 0 0 0; font-size: 1rem; font-weight: bold;">Marea de Tormenta</h5>
                                    <span style="font-size: 0.7rem; opacity: 0.8;">Pasa el cursor para ver info</span>
                                </div>
                                <div class="flip-card-back">
                                    <p style="margin: 0; font-size: 0.8rem; line-height: 1.4; text-align: justify;">
                                        Es el aumento anormal del agua provocado por los vientos de un huracán. Al impactar la costa del Pacífico, este empuje hidrodinámico genera inundaciones destructivas más severas que la lluvia misma.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div class="flip-card">
                            <div class="flip-card-inner">
                                <div class="flip-card-front">
                                    <span style="font-size: 1.8rem;">🌡️</span>
                                    <h5 style="margin: 5px 0 0 0; font-size: 1rem; font-weight: bold;">Combustible Térmico</h5>
                                    <span style="font-size: 0.7rem; opacity: 0.8;">Pasa el cursor para ver info</span>
                                </div>
                                <div class="flip-card-back">
                                    <p style="margin: 0; font-size: 0.8rem; line-height: 1.4; text-align: justify;">
                                        Los huracanes requieren que la superficie oceánica supere los 26.5°C. El agua caliente actúa como un reactor térmico, evaporando humedad masiva que alimenta el ojo del ciclón aumentando su categoría.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div class="flip-card">
                            <div class="flip-card-inner">
                                <div class="flip-card-front">
                                    <span style="font-size: 1.8rem;">🌀</span>
                                    <h5 style="margin: 5px 0 0 0; font-size: 1rem; font-weight: bold;">Efecto Coriolis</h5>
                                    <span style="font-size: 0.7rem; opacity: 0.8;">Pasa el cursor para ver info</span>
                                </div>
                                <div class="flip-card-back">
                                    <p style="margin: 0; font-size: 0.8rem; line-height: 1.4; text-align: justify;">
                                        Debido a la rotación de la Tierra, los vientos se desvían girando en sentido antihorario en el hemisferio norte. Esto da forma al espiral del huracán y organiza su destructiva pared del ojo.
                                    </p>
                                </div>
                            </div>
                        </div>

                    </div>

                    <div class="fade-cards-gallery" style="display: flex; flex-direction: column; gap: 20px; margin-top: 25px;">
                        <h4 style="font-family: 'Playfair Display', serif; margin: 0; color: #2c3e50; text-align: center; border-bottom: 1px solid #ccc; padding-bottom: 8px;">
                            📸 Archivos de Campo
                        </h4>
                        
                        <style>
                            .fade-card-item {
                                position: relative;
                                width: 100%;
                                height: 160px;
                                background-color: #111111;
                                border-radius: 6px;
                                overflow: hidden;
                                box-shadow: 0 4px 10px rgba(0,0,0,0.15);
                                border: 1px solid #ddd;
                            }
                            .fade-card-img {
                                width: 100%;
                                height: 100%;
                                object-fit: cover;
                                position: absolute;
                                top: 0;
                                left: 0;
                                z-index: 2;
                                transition: opacity 0.5s ease, transform 0.5s ease;
                            }
                            .fade-card-item:hover .fade-card-img {
                                opacity: 0.08;
                                transform: scale(1.05);
                            }
                            .fade-card-text {
                                position: absolute;
                                top: 0;
                                left: 0;
                                width: 100%;
                                height: 100%;
                                z-index: 1;
                                padding: 15px;
                                box-sizing: border-box;
                                display: flex;
                                flex-direction: column;
                                justify-content: center;
                                color: #f5f2eb;
                                font-family: 'Inter', sans-serif;
                                background: linear-gradient(135deg, #1e272e 0%, #0f1418 100%);
                            }
                            .fade-card-text h5 {
                                margin: 0 0 6px 0;
                                font-size: 0.95rem;
                                color: #ffdd59;
                                font-weight: bold;
                                font-family: 'Playfair Display', serif;
                            }
                            .fade-card-text p {
                                margin: 0;
                                font-size: 0.78rem;
                                line-height: 1.35;
                                text-align: justify;
                                color: #dcdde1;
                            }
                        </style>

                        <div class="fade-card-item">
                            <img class="fade-card-img" src="https://www.noticiany.com/wp-content/uploads/2017/09/13382065-scaled.jpg" alt="Colapso de estructuras sismo">
                            <div class="fade-card-text">
                                <h5>Falla por Cortante Extremo</h5>
                                <p>Muestra el colapso fulminante de los niveles inferiores en un edificio multifamiliar. Este fenómeno se asocia al diseño de 'piso blando', donde la rigidez de la planta baja es insuficiente para resistir las fuerzas horizontales.</p>
                            </div>
                        </div>

                        <div class="fade-card-item">
                            <img class="fade-card-img" src="https://www.gob.mx/cms/uploads/article/main_image/96730/IMG-20200610-WA0030.jpg" alt="Monitoreo sismológico CENAPRED">
                            <div class="fade-card-text">
                                <h5>Monitoreo Estacional Activo</h5>
                                <p>Técnicos e ingenieros analizan la lectura analógica y digital de sismógrafos de banda ancha. El rastreo de ondas P y S permite calcular epicentros y emitir alertas tempranas de manera automatizada a las urbes.</p>
                            </div>
                        </div>

                        <div class="fade-card-item">
                            <img class="fade-card-img" src="https://mexico.quadratin.com.mx/www/wp-content/uploads/2017/09/mexico.sismo_.jpg" alt="Labores de rescate brigadas">
                            <div class="fade-card-text">
                                <h5>Cultura de Brigada y Rescate</h5>
                                <p>Registro histórico del despliegue ciudadano y gubernamental tras un megasismo. La remoción controlada de escombros bajo protocolos estrictos de silencio demuestra los esquemas organizativos de la sociedad civil.</p>
                            </div>
                        </div>

                        <div class="fade-card-item">
                            <img class="fade-card-img" src="https://cdn.laotraopinion.com.mx/wp-content/uploads/2023/12/sismo-publa-cdmx.jpg" alt="Evacuación masiva en avenidas">
                            <div class="fade-card-text">
                                <h5>Protocolos de Evacuación Urbana</h5>
                                <p>Concentración masiva en las avenidas principales tras activarse el sistema de alerta sísmica SASMEX. La dispersión hacia zonas de menor riesgo mitiga exponencialmente las tasas de accidentes por pánico colateral.</p>
                            </div>
                        </div>

                    </div>

                </div>

            </div>

        </div>

    `
};

// ==========================================
// BASE GENERAL
// ==========================================

const infoMaterias = {

    portada

};

// ==========================================
// NAVIGATION
// ==========================================

function mostrarSeccion(idSeccion) {

    document.querySelectorAll('.magazine-pane')
        .forEach(pane => {
            pane.classList.remove('active');
        });

    document.querySelectorAll('.nav-btn')
        .forEach(btn => {
            btn.classList.remove('active');
        });

    document
        .getElementById(`btn-${idSeccion}`)
        ?.classList.add('active');

    if (idSeccion === 'mapa') {

        document
            .getElementById('pane-mapa')
            .classList.add('active');

        return;
    }

    const datos = infoMaterias[idSeccion];

    if (!datos) return;

    if (idSeccion === 'portada') {

        const panePortada =
            document.getElementById('pane-portada');

        panePortada.innerHTML = `

            <header class="magazine-header">

                <div class="header-meta">
                    ${datos.meta}
                </div>

                <h1>${datos.titulo}</h1>

                <p class="header-tagline">
                    ${datos.tagline}
                </p>

            </header>

            ${datos.detalle}

        `;

        panePortada.classList.add('active');
        
        const slider = document.getElementById('slider-magnitud');
        if (slider) actualizarMagnitud(slider.value);

    } else {

        document
            .getElementById('materia-label')
            .innerText = datos.meta;

        document
            .getElementById('materia-titulo')
            .innerText = datos.titulo;

        document
            .getElementById('materia-detalle')
            .innerHTML = `

                <p class="header-tagline"
                   style="
                        font-family:'Playfair Display', serif;
                        font-style:italic;
                        font-size:1.3rem;
                        color:#555;
                        margin-bottom:30px;
                   ">

                    "${datos.tagline}"

                </p>

                ${datos.detalle}

            `;

        document
            .getElementById('pane-materia')
            .classList.add('active');
    }

    if (window.MathJax) {
        MathJax.typeset();
    }
}

// ==========================================
// EFFECTS, AUDIO & SIMULATION LOGIC
// ==========================================

const nivelesDestruccion = {
    1: "Microterremoto. Imperceptible excepto por instrumentación.",
    2: "Menor. Apenas perceptible por algunas personas en reposo.",
    3: "Menor. Sentido en interiores, similar al paso de un camión ligero.",
    4: "Ligero. Objetos colgantes oscilan. Ventanas vibran perceptiblemente.",
    5: "Moderado. Los objetos caen, se generan grietas delgadas en el yeso.",
    6: "Fuerte. Daños en edificios mal construidos. Pánico leve en la población.",
    7: "Mayor. Daños severos en estructuras; colapso de muros debilitados.",
    8: "Gran sismo. Destrucción de puentes, vías ferroviarias torcidas y colapso masivo.",
    9: "Catastrófico. Destrucción total. Modificación severa del relieve terrestre."
};

function actualizarMagnitud(valor) {
    const magnitud = parseFloat(valor);
    
    if(document.getElementById('valor-magnitud')) {
        document.getElementById('valor-magnitud').innerText = magnitud;
        document.getElementById('efecto-destruccion').innerText = `Efecto: ${nivelesDestruccion[Math.floor(magnitud)] || 'Daño variable'}`;
    }

    const panelAlerta = document.getElementById('alerta-visual');
    if (panelAlerta) {
        if (magnitud <= 3) {
            panelAlerta.style.background = "#2ecc71";
            panelAlerta.style.color = "white";
            panelAlerta.innerText = `ESTADO: Magnitud ${magnitud} Mw - Condición Estable / No de Riesgo`;
        } else if (magnitud <= 6) {
            panelAlerta.style.background = "#f1c40f";
            panelAlerta.style.color = "#2c3e50";
            panelAlerta.innerText = `ALERTA: Magnitud ${magnitud} Mw - Movimiento Moderado detectado`;
        } else {
            panelAlerta.style.background = "#e74c3c";
            panelAlerta.style.color = "white";
            panelAlerta.innerText = `⚠️ EVACUACIÓN: Magnitud ${magnitud} Mw - Peligro de Colapso Inminente`;
        }
    }

    const edifDebil = document.getElementById('edificio-debil');
    const edifResistente = document.getElementById('edificio-resistente');

    if (edifDebil && edifResistente) {
        edifDebil.style.opacity = "1";
        edifDebil.style.transform = "rotate(0deg) translateY(0px)";
        edifResistente.style.transform = "rotate(0deg)";

        if (magnitud >= 6) {
            const rotacionCaida = 45 + (magnitud * 4);
            const desplazamientoBajo = (magnitud - 5) * 6;
            setTimeout(() => {
                edifDebil.style.transform = `rotate(${rotacionCaida}deg) translateY(${desplazamientoBajo}px)`;
                edifDebil.style.opacity = `${1.1 - (magnitud / 10)}`;
            }, 500);
        }
    }

    const factorRojo = (magnitud - 1) * 30;
    const factorSepia = (magnitud - 1) * 10;
    const filtroEfecto = `hue-rotate(-${factorRojo}deg) saturate(${100 + factorRojo}%) sepia(${factorSepia}%)`;

    for (let i = 1; i <= 4; i++) {
        const img = document.getElementById(`imagen-sismo-${i}`);
        if (img) {
            img.style.filter = filtroEfecto;
        }
    }

    const intensidadShake = (magnitud * 2) + 'px';
    document.documentElement.style.setProperty('--shake-intensity', intensidadShake);
}

function reproducirSonidoSismo(duracion, magnitud) {
    try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;
        
        const ctx = new AudioContext();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(12 + (magnitud * 3), ctx.currentTime); 
        
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(60 + (magnitud * 10), ctx.currentTime);
        
        gain.gain.setValueAtTime(magnitud / 9, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + (duracion / 1000));
        
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        
        osc.start();
        osc.stop(ctx.currentTime + (duracion / 1000));
    } catch(e) {
        console.log("AudioContext bloqueado.");
    }
}

function dispararTerremotoCompleto() {
    const slider = document.getElementById('slider-magnitud');
    const valorMagnitud = slider ? parseFloat(slider.value) : 5;
    
    const duracionSismo = 1000 + (valorMagnitud * 800);
    
    reproducirSonidoSismo(duracionSismo, valorMagnitud);
    
    const edifDebil = document.getElementById('edificio-debil');
    const edifResistente = document.getElementById('edificio-resistente');
    
    let intervaloOscilacion = setInterval(() => {
        let oscilacionAleatoria = (Math.random() - 0.5) * (valorMagnitud * 2.5);
        let oscilacionEstricta = (Math.random() - 0.5) * (valorMagnitud * 0.7);
        
        if(edifResistente) edifResistente.style.transform = `rotate(${oscilacionEstricta}deg)`;
        
        if(edifDebil && valorMagnitud < 6) {
            edifDebil.style.transform = `rotate(${oscilacionAleatoria}deg)`;
        }
    }, 70);

    ejecutarVibracionDinamica(valorMagnitud);

    setTimeout(() => {
        clearInterval(intervaloOscilacion);
        actualizarMagnitud(valorMagnitud);
    }, duracionSismo);
}

function dispararSismoHistoricoCard(magnitud, anio, elementoDom) {
    const slider = document.getElementById('slider-magnitud');
    if (slider) slider.value = magnitud;
    
    actualizarMagnitud(magnitud);

    elementoDom.style.transform = 'scale(0.98)';
    elementoDom.style.borderColor = '#e74c3c';
    elementoDom.style.boxShadow = '0 0 20px rgba(231, 76, 60, 0.5)';
    
    setTimeout(() => {
        elementoDom.style.transform = 'scale(1)';
        elementoDom.style.boxShadow = 'none';
    }, 300);

    dispararTerremotoCompleto();
}

function calcularEnergiaSismica() {
    const inputMag = document.getElementById('input-magnitud-calculo');
    const panelResultado = document.getElementById('resultado-energia-panel');
    
    if(!inputMag || !panelResultado) return;
    
    const M = parseFloat(inputMag.value);
    if(isNaN(M) || M < 1 || M > 10) {
        alert("Por favor introduce una magnitud válida entre 1.0 y 10.0 Mw");
        return;
    }

    const exponente = 1.5 * M;
    const energiaRelativa = Math.pow(10, exponente);
    
    let energiaFormateada = energiaRelativa.toExponential(4);
    
    document.getElementById('res-magnitud').innerText = M.toFixed(1);
    document.getElementById('res-energia-cientifica').innerText = energiaFormateada;
    
    let contexto = "";
    if (M < 5) {
        contexto = "Equivale aproximadamente a la detonación controlada de canteras industriales.";
    } else if (M < 7) {
        contexto = "Equivale a la energía destructiva de un arma termonuclear promedio de rango medio.";
    } else if (M < 8) {
        contexto = "Energía colosal capaz de abastecer el consumo eléctrico de una metrópolis entera por meses.";
    } else {
        contexto = "Energía planetaria extrema: Desplazamiento violento de fallas continentales y deformación geológica masiva.";
    }
    
    document.getElementById('res-equivalencia').innerHTML = `<strong>Análisis de Impacto:</strong> ${contexto}`;
    panelResultado.style.display = "block";
    
    const slider = document.getElementById('slider-magnitud');
    if(slider) {
        slider.value = M;
        actualizarMagnitud(M);
    }
}

function ejecutarVibracionDinamica(magnitud) {
    document.body.classList.remove('body-shake-active');
    void document.body.offsetWidth; 
    document.body.classList.add('body-shake-active');

    const duracion = 1000 + (magnitud * 800); 

    setTimeout(() => {
        document.body.classList.remove('body-shake-active');
    }, duracion);
}

function temblarPantalla() {
    dispararTerremotoCompleto();
}

// ==========================================
// MAPS
// ==========================================

function navegarAMapa(ubicacion) {

    const mapIframe =
        document.getElementById('google-maps-visor');

    const query =
        encodeURIComponent(ubicacion);

    const nuevaUrl =
        `https://maps.google.com/maps?q=${query}&t=&z=10&ie=UTF8&iwloc=&output=embed`;

    mapIframe.style.opacity = '0';

    setTimeout(() => {

        mapIframe.src = nuevaUrl;

        mapIframe.style.opacity = '1';

    }, 200);
}

// ==========================================
// INIT
// ==========================================

document.addEventListener('DOMContentLoaded', () => {

    navegarAMapa('Ciudad de México');

    mostrarSeccion('portada');

});