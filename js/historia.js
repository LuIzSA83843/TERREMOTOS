infoMaterias.historia = {
    titulo: "Historia Universal: Paralelismos Sísmicos",
    meta: "HISTORIOGRAFÍA // EVOLUCIÓN SOCIAL",
    tagline: "Eventos cataclísmicos que forjaron el desarrollo urbano del mundo moderno",
    detalle: `
        <style>
            @import url('https://fonts.googleapis.com/css2?family=Courier+Prime:ital,wght@0,400;0,700;1,400;1,700&display=swap');

            :root {
                --primary-hist: #4a90e2;
                --secondary-hist: #f5a623;
                --success-hist: #2ca58d;
                --card-bg-hist: #ffffff;
                --text-light-hist: #222222;
                --wrong-red-hist: #ff4d4d;
                --main-red-brand: #b31d1d;
            }

            /* --- REFACTORIZACIÓN COMPLETA DE TODOS LOS CUADROS A BLANCO Y ROJO --- */
            .timeline-section-hist, .quiz-section-hist, .flipcards-section-hist, .slider-section-hist {
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                background-color: #ffffff;
                color: #222222;
                padding: 25px 20px;
                border-radius: 12px;
                margin: 20px 0;
                box-sizing: border-box;
                border: 1px solid #e0e0e0;
                box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
            }

            /* Títulos de cada sección en Rojo */
            .title-hist {
                text-align: center;
                color: var(--main-red-brand) !important;
                margin-bottom: 5px;
                text-transform: uppercase;
                font-size: 1.4rem;
                font-weight: 700;
            }

            /* Subtítulos en gris oscuro legible */
            .subtitle-hist {
                text-align: center;
                color: #555555;
                margin-bottom: 25px;
                font-size: 0.9rem;
            }

            /* --- SLIDER INTERACTIVO ANTES Y DESPUÉS --- */
            .comparison-slider-wrapper {
                position: relative;
                width: 100%;
                max-width: 700px;
                height: 380px;
                margin: 0 auto 15px auto;
                overflow: hidden;
                border-radius: 10px;
                box-shadow: 0 6px 20px rgba(0,0,0,0.15);
                background-color: #f5f5f5;
            }

            .comparison-slide {
                position: absolute;
                top: 0; left: 0; width: 100%; height: 100%;
                display: flex;
                opacity: 0;
                z-index: 1;
                animation: rotateSlides 15s infinite linear;
            }

            .comparison-slide:nth-child(3) { animation-delay: 0s; }
            .comparison-slide:nth-child(4) { animation-delay: 5s; }
            .comparison-slide:nth-child(5) { animation-delay: 10s; }

            .side-before, .side-after {
                width: 50%;
                height: 100%;
                position: relative;
                overflow: hidden;
            }

            .side-before img, .side-after img {
                width: 200%;
                height: 100%;
                object-fit: cover;
                position: absolute;
                top: 0;
            }

            .side-before img { left: 0; }
            .side-after img { right: 0; left: auto; }

            .label-status {
                position: absolute;
                top: 15px;
                padding: 6px 12px;
                font-size: 0.75rem;
                font-weight: bold;
                text-transform: uppercase;
                letter-spacing: 1px;
                border-radius: 4px;
                z-index: 5;
                box-shadow: 0 2px 8px rgba(0,0,0,0.15);
            }
            .label-status.before { left: 15px; background: rgba(92, 184, 92, 0.9); color: #fff; }
            .label-status.after { right: 15px; background: rgba(217, 83, 79, 0.9); color: #fff; }

            .location-tag {
                position: absolute;
                bottom: 0; left: 0; right: 0;
                background: linear-gradient(transparent, rgba(0,0,0,0.75));
                padding: 25px 15px 15px 15px;
                text-align: center;
                font-weight: bold;
                font-size: 1.1rem;
                color: #fff;
                z-index: 4;
                text-shadow: 1px 1px 4px rgba(0,0,0,0.5);
            }

            .center-divider {
                position: absolute;
                left: 50%; top: 0; bottom: 0; width: 4px;
                background: #fff;
                transform: translateX(-50%);
                z-index: 6;
                box-shadow: 0 0 10px rgba(0,0,0,0.2);
            }

            @keyframes rotateSlides {
                0%, 28% { opacity: 1; z-index: 3; }
                33.33%, 95% { opacity: 0; z-index: 1; }
                100% { opacity: 1; z-index: 3; }
            }

            /* --- RE-ESTRUCTURACIÓN DE LA CUADRÍCULA PARA ALINEACIÓN --- */
            .mini-cards-grid-hist {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
                gap: 20px;
                margin: 25px 0 10px 0;
            }

            .mini-cards-column-hist {
                display: flex;
                flex-direction: column;
                gap: 15px;
            }

            .mini-flipcard-hist {
                background-color: transparent;
                height: 180px;
                cursor: pointer;
                perspective: 1200px;
            }

            .mini-flipcard-inner-hist {
                position: relative;
                width: 100%;
                height: 100%;
                text-align: center;
                transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
                transform-style: preserve-3d;
                transform-origin: center center;
            }

            .mini-flipcard-hist:hover .mini-flipcard-inner-hist {
                transform: rotateY(180deg);
            }

            .mini-flipcard-front-hist, .mini-flipcard-back-hist {
                position: absolute;
                top: 0; left: 0;
                width: 100%; height: 100%;
                -webkit-backface-visibility: hidden;
                backface-visibility: hidden;
                border-radius: 8px;
                box-shadow: 0 3px 10px rgba(0,0,0,0.08);
                display: flex;
                flex-direction: column;
                justify-content: center;
                align-items: center;
                box-sizing: border-box;
                overflow: hidden;
            }

            .mini-flipcard-front-hist {
                background-color: #ffffff;
                border: 1px solid #e0e0e0;
                border-left: 4px solid var(--main-red-brand);
                padding: 12px;
            }

            .mini-flipcard-front-hist img.bg-image {
                position: absolute;
                top: 0; left: 0; width: 100%; height: 100%;
                object-fit: cover;
                opacity: 0.15;
                z-index: 1;
            }

            .mini-flipcard-front-hist .front-content {
                position: relative;
                z-index: 2;
            }

            .mini-flipcard-front-hist h4 {
                margin: 0;
                color: #222;
                font-size: 1.3rem;
                letter-spacing: 0.5px;
                font-weight: 800;
                text-transform: uppercase;
            }
            
            .mini-flipcard-front-hist span {
                font-size: 0.95rem;
                color: var(--main-red-brand);
                margin-top: 6px;
                font-weight: bold;
                text-transform: uppercase;
                letter-spacing: 1px;
            }

            .mini-flipcard-back-hist {
                background-color: #fff8f8;
                border: 1px solid var(--main-red-brand);
                transform: rotateY(180deg);
                padding: 15px;
                justify-content: center;
            }

            .mini-flipcard-back-hist p {
                margin: 0;
                font-size: 0.9rem;
                line-height: 1.4;
                color: #333;
                text-align: center;
            }

            .mini-flipcard-back-hist .arrow-indicator {
                color: var(--main-red-brand);
                font-weight: bold;
            }

            /* --- IMÁGENES INLINE --- */
            .inline-document-image {
                width: 100%;
                max-width: 650px;
                height: auto;
                max-height: 320px;
                object-fit: cover;
                border-radius: 8px;
                margin: 15px auto;
                display: block;
                box-shadow: 0 4px 12px rgba(0,0,0,0.1);
                border: 1px solid #ddd;
            }

            /* --- LÓGICA DE LA LÍNEA TEMPORAL --- */
            .tab-control-hist { display: none; }
            
            .timeline-nav-hist {
                display: flex;
                justify-content: center;
                gap: 10px;
                margin-bottom: 30px;
                flex-wrap: wrap;
            }

            .nav-btn-hist {
                background-color: #f5f5f5;
                color: #444;
                border: 2px solid #ddd;
                padding: 10px 18px;
                border-radius: 25px;
                cursor: pointer;
                font-weight: bold;
                transition: all 0.3s ease;
                font-size: 0.85rem;
                user-select: none;
            }

            .nav-btn-hist:hover { border-color: var(--main-red-brand); transform: translateY(-2px); }

            .timeline-container-hist { position: relative; width: 100%; }

            .phase-content-hist {
                display: none;
                flex-direction: column;
                gap: 20px;
                position: relative;
                animation: fadeInHist 0.4s ease forwards;
            }

            .phase-content-hist::before {
                content: ''; position: absolute; left: 50%; transform: translateX(-50%);
                top: 0; bottom: 0; width: 4px; background: #cbd5e1; border-radius: 2px;
            }

            #tab-siglo20:checked ~ .timeline-nav-hist [for="tab-siglo20"] { background-color: var(--primary-hist); border-color: var(--primary-hist); color: #fff; }
            #tab-siglo21:checked ~ .timeline-nav-hist [for="tab-siglo21"] { background-color: #475569; border-color: #475569; color: #fff; }

            #tab-siglo20:checked ~ .timeline-container-hist #siglo20 { display: flex; }
            #tab-siglo21:checked ~ .timeline-container-hist #siglo21 { display: flex; }

            .timeline-card-hist {
                background-color: #ffffff; 
                border: 2px solid var(--main-red-brand);
                border-radius: 10px;
                width: 46%; padding: 18px; box-sizing: border-box; position: relative;
                box-shadow: 0 4px 15px rgba(179,29,29,0.06);
            }

            .timeline-card-hist.left { align-self: flex-start; }
            .timeline-card-hist.right { align-self: flex-end; }

            .timeline-card-hist::after {
                content: ''; position: absolute; top: 20px; width: 14px; height: 14px;
                border-radius: 50%; background-color: #fff; z-index: 2;
            }

            .timeline-card-hist.left::after { right: -34px; }
            .timeline-card-hist.right::after { left: -34px; }

            #siglo20 .timeline-card-hist::after { border: 4px solid var(--primary-hist); }
            #siglo21 .timeline-card-hist::after { border: 4px solid #475569; }

            .card-header-hist { display: flex; align-items: center; gap: 8px; margin-bottom: 10px; }
            .card-header-hist h4 { margin: 0; font-size: 1.1rem; color: var(--main-red-brand); font-weight: 700; }
            .card-desc-hist { font-size: 0.9rem; line-height: 1.5; color: #333333; margin: 0; }

            /* --- TARJETAS GIRATORIAS GRANDES --- */
            .flipcards-container-hist {
                display: flex;
                justify-content: center;
                gap: 25px;
                flex-wrap: wrap;
                margin-top: 20px;
            }

            .flipcard-hist {
                background-color: transparent;
                width: 280px;
                height: 360px;
                perspective: 1000px;
                cursor: pointer;
            }

            .flipcard-inner-hist {
                position: relative;
                width: 100%;
                height: 100%;
                text-align: center;
                transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
                transform-style: preserve-3d;
                transform-origin: center center;
            }

            .flipcard-hist:hover .flipcard-inner-hist {
                transform: rotateY(180deg);
            }

            .flipcard-front-hist, .flipcard-back-hist {
                position: absolute;
                top: 0; left: 0;
                width: 100%; height: 100%;
                -webkit-backface-visibility: hidden;
                backface-visibility: hidden;
                border-radius: 12px;
                box-shadow: 0 4px 15px rgba(0,0,0,0.06);
                display: flex;
                flex-direction: column;
                justify-content: center;
                align-items: center;
                padding: 15px;
                box-sizing: border-box;
            }

            .flipcard-front-hist { background-color: #ffffff; border: 2px solid #e0e0e0; border-top: 4px solid var(--main-red-brand); }
            .flipcard-front-hist .icon-box { font-size: 3.5rem; margin-bottom: 15px; }
            .flipcard-front-hist h4 { margin: 10px 0 0 0; color: #222; font-size: 1.1rem; text-transform: uppercase; }
            .flipcard-hint-hist { font-size: 0.75rem; color: var(--main-red-brand); margin-top: auto; text-transform: uppercase; letter-spacing: 1px; font-weight: bold; }

            .flipcard-back-hist {
                background-color: #fffcfc; border: 2px solid var(--main-red-brand);
                transform: rotateY(180deg); justify-content: flex-start; text-align: left; padding-top: 25px;
            }

            .flipcard-back-hist h4 { color: var(--main-red-brand); margin: 0 0 15px 0; font-size: 1.1rem; border-bottom: 1px solid #e0e0e0; padding-bottom: 5px; width: 100%; text-transform: uppercase; }
            .flipcard-back-hist p { font-size: 0.88rem; line-height: 1.4; color: #444; margin: 0 0 8px 0; }

            /* --- TRIVIA CONTROLADA CON INPUTS --- */
            .quiz-container-hist { display: flex; flex-direction: column; gap: 20px; max-width: 600px; margin: 0 auto; }
            .quiz-card-hist { background-color: #ffffff; padding: 20px; border-radius: 10px; border: 1px solid #e8e8e8; box-shadow: 0 4px 12px rgba(0,0,0,0.04); }
            .quiz-question-hist { font-size: 1.1rem; font-weight: bold; color: #222; margin-top: 0; margin-bottom: 15px; }
            
            .quiz-options-hist { display: flex; flex-direction: column; gap: 10px; }
            
            .quiz-option-wrapper {
                position: relative;
            }

            .quiz-option-input {
                position: absolute;
                top: 0; left: 0; width: 100%; height: 100%;
                opacity: 0;
                margin: 0;
                cursor: pointer;
                z-index: 3;
            }

            .quiz-option-hist { 
                display: flex; 
                align-items: center; 
                gap: 10px; 
                background-color: #fcfcfc; 
                padding: 12px 15px; 
                border-radius: 6px; 
                border: 2px solid #e0e0e0; 
                transition: all 0.3s ease; 
                color: #333; 
                position: relative;
                z-index: 1;
            }
            
            .quiz-option-input:hover + .quiz-option-hist { 
                background-color: #fff8f8; 
                border-color: var(--main-red-brand); 
            }

            .quiz-option-hist::before { 
                content: ''; 
                width: 16px; 
                height: 16px; 
                border-radius: 50%; 
                border: 2px solid #aaa; 
                background: transparent; 
                transition: all 0.3s ease; 
                display: inline-block; 
                flex-shrink: 0; 
            }

            .feedback-hist { 
                display: none; 
                margin-top: 5px; 
                padding: 12px 15px; 
                border-radius: 6px; 
                font-size: 0.9rem; 
                font-weight: 500; 
                border-left: 4px solid transparent; 
            }

            .quiz-option-input.correct-ans:checked + .quiz-option-hist { 
                background-color: rgba(44, 165, 141, 0.1); 
                border-color: var(--success-hist); 
                color: #1e5247; 
                font-weight: bold; 
            }
            .quiz-option-input.correct-ans:checked + .quiz-option-hist::before { 
                border-color: var(--success-hist); 
                background-color: var(--success-hist); 
                box-shadow: inset 0 0 0 3px #fff; 
            }
            .quiz-option-input.correct-ans:checked ~ .feedback-hist.correct { 
                display: block; 
                background-color: #e8f7f4; 
                border-color: var(--success-hist); 
                color: #1e5247;
            }

            .quiz-option-input.wrong-ans:checked + .quiz-option-hist { 
                background-color: rgba(217, 83, 79, 0.1); 
                border-color: var(--main-red-brand); 
                color: var(--main-red-brand); 
                font-weight: bold; 
            }
            .quiz-option-input.wrong-ans:checked + .quiz-option-hist::before { 
                border-color: var(--main-red-brand); 
                background-color: var(--main-red-brand); 
                content: '✕'; 
                color: #fff; 
                font-size: 11px; 
                line-height: 16px; 
                text-align: center; 
                font-weight: bold; 
            }
            .quiz-option-input.wrong-ans:checked ~ .feedback-hist.wrong { 
                display: block; 
                background-color: #fdf2f2; 
                border-color: var(--main-red-brand); 
                color: #851c1c;
            }

            /* --- ARCHIVO SECRETO --- */
            .secret-archive-body {
                background-color: #2b221a;
                padding: 30px 15px;
                font-family: 'Courier Prime', monospace;
                color: #222;
                border-radius: 12px;
                margin-top: 40px;
            }

            .paper-page {
                background: #e6dfd1;
                background-image: radial-gradient(rgba(0,0,0,0.05) 15%, transparent 15%), radial-gradient(rgba(0,0,0,0.05) 15%, transparent 15%);
                background-size: 4px 4px;
                max-width: 750px;
                margin: 0 auto 30px auto;
                padding: 50px 40px;
                position: relative;
                box-shadow: 5px 5px 25px rgba(0,0,0,0.4), inset 0 0 40px rgba(139,119,93,0.3);
                border: 1px solid #c2b69d;
                border-radius: 2px;
                overflow: hidden;
            }

            .paper-page::before {
                content: ''; position: absolute; top: 0; left: 0; right: 0; bottom: 0;
                background: linear-gradient(135deg, rgba(140,107,74,0.15) 0%, transparent 50%, rgba(140,107,74,0.15) 100%);
                pointer-events: none;
            }

            .archive-header { border-bottom: 3px double #333; padding-bottom: 15px; margin-bottom: 30px; text-align: center; }
            
            .confidential-tag {
                border: 3px solid #7a1f1f; color: #7a1f1f; display: inline-block;
                padding: 5px 15px; font-weight: bold; font-size: 1.2rem;
                text-transform: uppercase; letter-spacing: 2px; margin-bottom: 15px; transform: rotate(-2deg);
            }

            .meta-table { width: 100%; margin-bottom: 30px; font-size: 0.9rem; border-collapse: collapse; }
            .meta-table td { padding: 4px 0; vertical-align: top; }
            .meta-label { font-weight: bold; text-transform: uppercase; width: 140px; }

            .censored { background-color: #222; color: #222; padding: 0 3px; user-select: none; }

            .telegram-box { border: 1px solid #555; padding: 15px; background: rgba(255,255,255,0.3); margin: 20px 0; }
            .telegram-title { font-size: 0.8rem; font-weight: bold; border-bottom: 1px dashed #555; padding-bottom: 5px; margin-bottom: 10px; letter-spacing: 1px; }

            .archive-p { font-size: 0.95rem; line-height: 1.5; margin-bottom: 20px; text-align: justify; color: #222 !important; }
            .signature-area { margin-top: 50px; float: right; text-align: center; font-size: 0.85rem; border-top: 1px solid #333; padding-top: 5px; width: 200px; }

            .red-stamp-container { display: flex; justify-content: center; margin-top: 40px; clear: both; }
            .red-stamp {
                border: 4px double #9c2424; color: #9c2424; font-family: 'Courier Prime', monospace;
                font-weight: bold; padding: 10px 20px; text-transform: uppercase; font-size: 1.4rem;
                letter-spacing: 3px; display: inline-block; transform: rotate(-5deg); opacity: 0.85;
                background: rgba(230, 223, 209, 0.6); box-shadow: 0 0 4px rgba(156,36,36,0.2); text-align: center;
            }
            .red-stamp span { font-size: 0.7rem; display: block; letter-spacing: 1px; margin-top: 5px; border-top: 1px solid #9c2424; padding-top: 2px; }

            .clearfix::after { content: ""; clear: both; display: table; }

            @media (max-width: 600px) {
                .phase-content-hist::before { left: 15px; }
                .timeline-card-hist { width: calc(100% - 35px); align-self: flex-end !important; }
                .timeline-card-hist::after { left: -24px !important; right: auto !important; }
                .flipcards-container-hist { flex-direction: column; align-items: center; }
                .comparison-slider-wrapper { height: 260px; }
            }
        </style>

        <div class="slider-section-hist">
            <h3 class="title-hist">📸 Registro Gráfico de Devastación</h3>
            <p class="subtitle-hist">Las imágenes alternan automáticamente cada 5 segundos contrastando las ciudades intactas vs los efectos de los cataclismos.</p>
            
            <div class="comparison-slider-wrapper">
                <div class="center-divider"></div>
                <div class="label-status before">Antes</div>
                <div class="label-status after">Después</div>

                <div class="comparison-slide">
                    <div class="side-before">
                        <img src="https://i.pinimg.com/736x/39/3c/de/393cde5d9db1176b9f0b943ee80ae4de.jpg" alt="Valdivia antes">
                    </div>
                    <div class="side-after">
                        <img src="https://www.clarin.com/2020/05/21/BxQsudx8C_1200x0__1.jpg" alt="Valdivia después">
                    </div>
                    <div class="location-tag">Terremoto de Valdivia</div>
                </div>

                <div class="comparison-slide">
                    <div class="side-before">
                        <img src="https://static.camp-fire.jp/uploads/project_activity/image/866/4f4af4fd-2780-42ac-88ce-60320a96e1e9.png?auto=format&fit=max&ref=projects_activities_project_activity" alt="Tohoku antes">
                    </div>
                    <div class="side-after">
                        <img src="https://i.ytimg.com/vi/8e0CXufCrBM/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AH-CYAC0AWKAgwIABABGFIgWyhlMA8=&rs=AOn4CLCm_lQkJpsBFw297CbxE1B47gSFHQ" alt="Tohoku después">
                    </div>
                    <div class="location-tag">Terremoto y Tsunami de Tohoku</div>
                </div>

                <div class="comparison-slide">
                    <div class="side-before">
                        <img src="https://www.informador.mx/export/sites/elinformador/img/2022/09/19/rs1180595_1934693-fot-a0135-044.jpg_289239321.jpg" alt="CDMX 1985 antes">
                    </div>
                    <div class="side-after">
                        <img src="https://images.squarespace-cdn.com/content/v1/5893a07b59cc68f6efd2b9a7/1487109434249-M3EU76BMTVOEFSHEEGIV/image-asset.jpeg" alt="CDMX 1985 después">
                    </div>
                    <div class="location-tag">Ciudad de México (1985)</div>
                </div>
            </div>

            <h4 style="text-align: center; margin-top: 25px; color: var(--main-red-brand); font-size: 1.1rem; text-transform: uppercase; font-weight: bold;">¿Qué cambió después del terremoto?</h4>
            
            <div class="mini-cards-grid-hist">
                
                <div class="mini-cards-column-hist">
                    <div class="mini-flipcard-hist">
                        <div class="mini-flipcard-inner-hist">
                            <div class="mini-flipcard-front-hist">
                                <img class="bg-image" src="https://ca-times.brightspotcdn.com/dims4/default/8b2663f/2147483647/strip/true/crop/3000x1961+0+0/resize/1200x784!/quality/75/?url=https%3A%2F%2Fcalifornia-times-brightspot.s3.amazonaws.com%2Fd5%2Ff9%2Fa3fa99e0444d911ed1406876a233%2Fe118893f358a471a89b5b30e3c926b19.jpg" alt="Fondo México 1985">
                                <div class="front-content">
                                    <h4>México</h4>
                                    <span>1985</span>
                                </div>
                            </div>
                            <div class="mini-flipcard-back-hist">
                                <p><span class="arrow-indicator">➡</span> Surgieron movimientos ciudadanos</p>
                            </div>
                        </div>
                    </div>

                    <div class="mini-flipcard-hist">
                        <div class="mini-flipcard-inner-hist">
                            <div class="mini-flipcard-front-hist">
                                <img class="bg-image" src="https://imagenes.elpais.com/resizer/v2/PVQCZTDHARMZTPPNFALX66G734.jpg?auth=986d5cb6be4bd577ad577f2889ff89f7cf37e7476a88ed722dcc4e91943b13d5&width=414" alt="Fondo Chile 2010">
                                <div class="front-content">
                                    <h4>Chile</h4>
                                    <span>2010</span>
                                </div>
                            </div>
                            <div class="mini-flipcard-back-hist">
                                <p><span class="arrow-indicator">➡</span> Nuevos estándares estructurales</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="mini-cards-column-hist">
                    <div class="mini-flipcard-hist">
                        <div class="mini-flipcard-inner-hist">
                            <div class="mini-flipcard-front-hist">
                                <img class="bg-image" src="https://static.nationalgeographicla.com/files/styles/image_3200/public/nationalgeographic1465546.jpg?w=1900&h=1267" alt="Fondo Japón 2011">
                                <div class="front-content">
                                    <h4>Japón</h4>
                                    <span>2011</span>
                                </div>
                            </div>
                            <div class="mini-flipcard-back-hist">
                                <p><span class="arrow-indicator">➡</span> Reforma energética tras Fukushima</p>
                            </div>
                        </div>
                    </div>

                    <div class="mini-flipcard-hist">
                        <div class="mini-flipcard-inner-hist">
                            <div class="mini-flipcard-front-hist">
                                <img class="bg-image" src="https://imagenes.elpais.com/resizer/v2/4QJIN3N35VFMNDREULDA5RKR7M.jpg?auth=ec53f12632ae6e680d7fd26dbef0f5c57045ff0291b6918178a2957caf5cd4ac&width=1200" alt="Fondo Turquía 2023">
                                <div class="front-content">
                                    <h4>Turquía</h4>
                                    <span>2023</span>
                                </div>
                            </div>
                            <div class="mini-flipcard-back-hist">
                                <p><span class="arrow-indicator">➡</span> Críticas al gobierno y constructoras</p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>

        <p>
            A lo largo de los siglos, los terremotos han actuado como catalizadores legislativos e institucionales a escala global. La relación entre los eventos sísmicos de México (1985, 2017, Guerrero) y los ocurridos en naciones como Japón, Chile o Turquía nace de una realidad geológica compartida: el asentamiento sobre límites de placas tectónicas de alta energía. Mientras México, Chile y Japón enfrentan la subducción de placas oceánicas, Turquía lidia con fallas transformantes terrestres; todos compartiendo la amplificación de ondas en cuencas sedimentarias y detonando consecuencias estructurales que trascienden el movimiento de tierra.
        </p>

        <img class="inline-document-image" src="https://cdn.agenciasinc.es/var/ezwebin_site/storage/images/_aliases/img_1col/media/images/una-vision-geologica-del-terremoto-de-turquia/10578462-1-esl-MX/Una-vision-geologica-del-terremoto-de-Turquia.jpg" alt="Visión geológica de placas y fallas">

        <div class="flipcards-section-hist">
            <h3 class="title-hist">🌍 Historiografía y Vulnerabilidad Global</h3>
            <p class="subtitle-hist">Pasa el cursor o presiona las tarjetas para estudiar las brechas de fiscalización legal.</p>
            
            <div class="flipcards-container-hist">
                <div class="flipcard-hist">
                    <div class="flipcard-inner-hist">
                        <div class="flipcard-front-hist">
                            <div class="icon-box">🏛️</div>
                            <h4>Efecto de Sitio Urbano</h4>
                            <div class="flipcard-hint-hist">🔄 Ver análisis institucional</div>
                        </div>
                        <div class="flipcard-back-hist">
                            <h4>Desarrollo Metropolitano</h4>
                            <p><strong>Geología y Suelo:</strong> Históricamente, el crecimiento urbano sobre cuencas lacustres o sedimentarias desatendió las advertencias del terreno, maximizando el impacto físico de las ondas transitorias.</p>
                        </div>
                    </div>
                </div>

                <div class="flipcard-hist">
                    <div class="flipcard-inner-hist">
                        <div class="flipcard-front-hist">
                            <div class="icon-box">⚖️</div>
                            <h4>La Brecha Ética</h4>
                            <div class="flipcard-hint-hist">🔄 Ver análisis institucional</div>
                        </div>
                        <div class="flipcard-back-hist">
                            <h4>Ingeniería vs Fiscalización</h4>
                            <p><strong>Contraste Internacional:</strong> Mientras Chile y Japón actualizaron drásticamente sus marcos marcos punitivos e institucionales tras catástrofes históricas, en México y Turquía la corrupción administrativa y el vacío de supervisión técnica permitieron el colapso de estructuras teóricamente seguras.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <h3>La Brecha Ética y la Vulnerabilidad Urbana</h3>
        <p>
            El verdadero paralelismo internacional no es solo el movimiento de la tierra, sino la vulnerabilidad urbana: el "efecto de sitio" demuestra que el tipo de suelo y la rigurosidad de los marcos regulatorios determinan la supervivencia de la infraestructura infraestructura estatal. Las cicatrices normativas muestran cómo la desregulación convierte un fenómeno natural en una crisis de responsabilidad gubernamental y desigualdad en la distribución del espacio habitable.
        </p>

        <div class="timeline-section-hist">
            <h3 class="title-hist">🇲🇽 Evolución de Políticas Públicas en México</h3>
            <p class="subtitle-hist">Selecciona el periodo histórico para evaluar la transición institucional del Estado.</p>

            <input type="radio" id="tab-siglo20" name="timeline-tabs-hist" class="tab-control-hist" checked>
            <input type="radio" id="tab-siglo21" name="timeline-tabs-hist" class="tab-control-hist">

            <div class="timeline-nav-hist">
                <label for="tab-siglo20" class="nav-btn-hist">⏳ EL SIGLO XX Y EL GIRO DE 1985</label>
                <label for="tab-siglo21" class="nav-btn-hist">📡 MODERNIZACIÓN DEL SIGLO XXI</label>
            </div>

            <div class="timeline-container-hist">
                <div id="siglo20" class="phase-content-hist">
                    <div class="timeline-card-hist left">
                        <div class="card-header-hist"><span>🏛️</span><h4>Lógica Asistencialista</h4></div>
                        <p class="card-desc-hist">Durante gran parte del siglo XX, el Estado operó bajo un esquema reactivo de caridad post-desastre, caracterizado por un vacío operativo absoluto y la ausencia de agencias especializadas.</p>
                    </div>
                    <div class="timeline-card-hist right">
                        <div class="card-header-hist"><span>🚨</span><h4>Nacimiento del SINAPROC</h4></div>
                        <p class="card-desc-hist">La catástrofe de 1985 funcionó como un catalizador político que forzó la creación del Sistema Nacional de Protección Civil, formalizando la burocracia preventiva nacional.</p>
                    </div>
                </div>

                <div id="siglo21" class="phase-content-hist">
                    <div class="timeline-card-hist left">
                        <div class="card-header-hist"><span>📡</span><h4>Arquitectura Tecnocrática</h4></div>
                        <p class="card-desc-hist">Se consolidó una infraestructura legal sustentada en la gestión de datos, articulando la Red Sísmica Mexicana y el Sistema de Alerta Sísmica (SASMEX).</p>
                    </div>
                    <div class="timeline-card-hist right">
                        <div class="card-header-hist"><span>⚖️</span><h4>Centralización Geográfica</h4></div>
                        <p class="card-desc-hist">Concentrar los presupuestos e instrumentos de monitoreo prioritariamente en el centro del país perpetúa brechas institucionales con demarcaciones periféricas históricamente rezagadas.</p>
                    </div>
                </div>
            </div>
        </div>

        <h3>Cuestionamientos desde la Filosofía Ambiental</h3>
        <p>
            La filosofía ambiental cuestiona severamente las políticas de urbanismo al señalar que operan bajo un paradigma de dominación e ingeniería sobre la naturaleza en lugar de adaptación consciente al entorno geológico. El enfoque histórico de las administraciones ha sido reactivo y antropocéntrico, buscando "blindar" las metrópolis mediante el concreto pero ignorando las causas raíz de la exposición al peligro: el agotamiento de acuíferos que debilita el subsuelo y la ocupación de zonas ecológicamente frágiles (como antiguos lagos o laderas inestables). Una verdadera responsabilidad ética exige un ordenamiento territorial que respete las fronteras geológicas del entorno.
        </p>

        <img class="inline-document-image" src="https://ingeoexpert.com/wp-content/uploads/2021/01/earthquake-1665878_1920.jpg" alt="Fractura geológica y fuerzas de la naturaleza">

        <hr />

        <h3>Cooperación Internacional y Transferencia Tecnológica</h3>
        <p>
            La cooperación internacional funciona como una red de transferencia tecnológica y de ingeniería humanitaria esencial cuando los desastres superan la capacidad operativa de un solo Estado. Un ejemplo institucional ocurrió en 2023, cuando brigadas especializadas de México (Ejército, Marina y cuerpos de rescate técnico) se desplegaron en Turquía tras su devastador terremoto. Este esfuerzo bidireccional se complementa con la estandarización de de protocolos logísticos internacionales para optimizar los tiempos de respuesta transfronterizos ante colapsos a gran escala.
        </p>

        <h3>Modelos Matemáticos y Mapas de Riesgo Sísmico Global</h3>
        <p>
            A nivel historiográfico y científico, el intercambio de datos entre redes de monitoreo mundiales (como el United States Geological Survey y la Global Earthquake Model Foundation) alimenta modelos matemáticos estocásticos para la toma de decisiones gubernamentales:
        </p>
        <ul>
            <li><strong>Modelos de Recurrencia Sísmica:</strong> Estiman el periodo de retorno de grandes sismos basándose en registros históricos y leyes físicas de acumulación de energía en la corteza.</li>
            <li><strong>Análisis Probabilístico de Riesgo Sísmico (PSHA):</strong> Combina escenarios determinando la probabilidad de movimiento del suelo integrando variables de magnitud, profundidad, distancia al epicentro y tipo de suelo. Estos modelos permiten fijar fondos de contingencia internacionales internacionales y actuar planes de desarrollo urbano a largo plazo.</li>
        </ul>
        <p>
            Los mapas de riesgo representan visualmente estas estimaciones cartográficas mediante códigos de color. Regiones críticas situadas en el Cinturón de Fuego del Pacífico utilizan estas herramientas para diferenciar conceptualmente el <strong>peligro</strong> (probabilidad física del evento geológico), la <strong>vulnerabilidad</strong> (calidad de las edificaciones y preparación legal de las instituciones) y el <strong>riesgo</strong> (impacto potencial total evaluado en la infraestructura social).
        </p>

        <img class="inline-document-image" src="https://www.borderperiodismo.com/wp-content/uploads/2023/02/Boceto-13.png" alt="Esquema estructural y mapa analítico de fallas">

        <div class="quiz-section-hist">
            <h3 class="title-hist">📋 Evaluación de Cartografía y Riesgos</h3>
            <p class="subtitle-hist">Comprueba tus conocimientos sobre los modelos predictivos aplicados a la historia de los desastres urbanos.</p>

            <div class="quiz-container-hist">
                <div class="quiz-card-hist">
                    <p class="quiz-question-hist">¿Qué diferencia conceptual establece la cartografía moderna entre Peligro y Riesgo?</p>
                    <div class="quiz-options-hist">
                        
                        <div class="quiz-option-wrapper">
                            <input type="radio" name="qh1" id="qh1a" class="quiz-option-input wrong-ans">
                            <label for="qh1a" class="quiz-option-hist"> Son sinónimos utilizados de forma indistinta para medir daños estructurales.</label>
                            <div class="feedback-hist wrong">❌ Incorrecto. Tienen definiciones matemáticas y técnicas totalmente separadas.</div>
                        </div>

                        <div class="quiz-option-wrapper">
                            <input type="radio" name="qh1" id="qh1b" class="quiz-option-input correct-ans">
                            <label for="qh1b" class="quiz-option-hist"> El peligro es la probabilidad física del evento; el riesgo incorpora la vulnerabilidad de las edificaciones humanas.</label>
                            <div class="feedback-hist correct">🎉 ¡Exacto! El peligro mide la variable física natural, mientras que el riesgo integra las deficiencias de la ingeniería y planeación urbana del ser humano.</div>
                        </div>

                    </div>
                </div>

                <div class="quiz-card-hist">
                    <p class="quiz-question-hist">¿Cuál fue el principal cambio institucional en las políticas públicas de México tras los eventos sísmicos de 1985?</p>
                    <div class="quiz-options-hist">
                        
                        <div class="quiz-option-wrapper">
                            <input type="radio" name="qh2" id="qh2a" class="quiz-option-input correct-ans">
                            <label for="qh2a" class="quiz-option-hist"> La transición de un esquema asistencial y reactivo hacia la creación del SINAPROC.</label>
                            <div class="feedback-hist correct">🎉 ¡Correcto! El desastre funcionó como detonador para estructurar una burocracia técnica y formalizar códigos de edificación punitivos Leyes de construcción.</div>
                        </div>

                        <div class="quiz-option-wrapper">
                            <input type="radio" name="qh2" id="qh2b" class="quiz-option-input wrong-ans">
                            <label for="qh2b" class="quiz-option-hist"> La mudanza completa de la capital federal hacia zonas de bajo riesgo tectónico.</label>
                            <div class="feedback-hist wrong">❌ Incorrecto. La infraestructura centralizada permaneció en la cuenca, modificando únicamente sus leyes de construcción y alertas tecnológicas.</div>
                        </div>

                    </div>
                </div>
            </div>
        </div>

        <h3>Gestión de Infraestructura y Ordenamiento Territorial</h3>
        <p>
            La planeación de la geografía física busca mitigar los impactos antes, durante y después de los movimientos telúricos de gran escala:
        </p>
        <ul>
            <li><strong>Prevención (Antes):</strong> Planificación sostenible del territorio, regulando legalmente la prohibición de desplantar estructuras sobre fallas activas y promoviendo el respeto a la geografía física de los suelos lacustres.</li>
            <li><strong>Contención (Durante):</strong> Activación automatizada de válvulas de aislamiento y protocolos de seguridad industrial en redes energéticas e infraestructura crítica para prevenir daños secundarios masivos.</li>
            <li><strong>Recuperación (Después):</strong> Remoción tecnificada de escombros e ingeniería civil civil expedita para restablecer la conectividad terrestre de las vías primarias de comunicación bajo principios de resiliencia metropolitana.</li>
        </ul>

        <img class="inline-document-image" src="https://imagenes.elpais.com/resizer/v2/J3MXUIIPWVBMPLXQOLKSNCEHW4.jpg?auth=993621bf7e383261303fb2256846f5dab5497a2c899173122d7c6810c00be5ee&width=1200" alt="Análisis cartográfico y vista aérea del desplazamiento de suelo urbano">

        <div class="secret-archive-body">

            <div class="paper-page">
                <div class="archive-header">
                    <div class="confidential-tag">TOP SECRET // CLASIFICADO</div>
                    <h3 style="margin: 5px 0 0 0; font-size: 1.3rem; letter-spacing: 1px; color: #222;">DEPARTAMENTO DE CONTROL DE CRISIS METROPOLITANAS</h3>
                </div>

                <table class="meta-table">
                    <tr><td class="meta-label">EXPEDIENTE:</td><td>REF-MX/1985-09</td></tr>
                    <tr><td class="meta-label">FECHA EMISIÓN:</td><td>22 DE SEPTIEMBRE DE 1985</td></tr>
                    <tr><td class="meta-label">ASUNTO:</td><td>Evaluación del Impacto Institucional y Colapso de Estructuras del Estado</td></tr>
                    <tr><td class="meta-label">OPERATIVO:</td><td>Misión <span class="censored">CENSURADO_REDACTED</span></td></tr>
                </table>

                <p class="archive-p">
                    1. INFORME PRELIMINAR: Los sistemas de monitoreo técnico fallaron en registrar de manera oportuna el pulso de aceleración de onda en la zona centro. Las agencias asistenciales reportan una inacción operativa total durante las primeras 24 horas del evento sísmico.
                </p>
                <p class="archive-p">
                    2. VULNERABILIDAD DOCUMENTADA: Se constata que los registros de construcción de los edificios de la zona de <span class="censored">TLATELOLCO</span> presentaban alteraciones severas en las especificaciones del concreto estructural. Existe evidencia documental que vincula a la constructora privada con funcionarios del <span class="censored">DDF_SECRETARIA</span>.
                </p>
                <p class="archive-p">
                    3. RECOMENDACIÓN ESTRATÉGICA: Se sugiere la inmediata centralización de la información para evitar brotes revolucionarios o de organización ciudadana independiente. La población civil está asumiendo tareas de remoción de escombros sin autorización gubernamental, lo cual pone en riesgo el monopolio del orden logístico estatal.
                </p>

                <div class="clearfix">
                    <div class="signature-area">
                        Gral. de Div. <span class="censored">REDACTADO</span><br>Firma del Supervisor
                    </div>
                </div>
            </div>

            <div class="paper-page">
                <div class="archive-header">
                    <h3 style="margin: 0; font-size: 1.5rem; font-weight: bold; letter-spacing: 3px; color: #222;">TELEGRAMA INTERNACIONAL</h3>
                </div>

                <div class="telegram-box">
                    <div class="telegram-title">SERVICIO DE COMUNICACIONES TRANSATLÁNTICAS // ANKARA - CDMX</div>
                    <p class="archive-p" style="margin: 0; letter-spacing: 0.5px;">
                        URGENTE - URGENTE - URGENTE <br><br>
                        INFORMAMOS COLAPSO SISTÉMICO REGISTRADO EN LÍNEAS DETONADORAS ANATOLIA STOP BRIGADAS DE INGENIERÍA MEXICANA ADSCRITAS AL EJÉRCITO HAN SIDO DESPLEGADAS EN COORDINACIÓN LOGÍSTICA CON DISPOSITIVOS TÉCNICOS LOCALES STOP MARCOS REGULATORIOS EN CONSTRUCCIÓN DE TURQUÍA EXPONEN COMPLICIDAD CORPORATIVA SIMILAR A ESCENARIOS DE 1985 STOP TRANSFERENCIA TECNOLÓGICA DE MODELOS ESTOCÁSTICOS URGENTE PARA MAPEO DE RIESGO FUTURO STOP FIN DE TRANSMISIÓN.
                    </p>
                </div>

                <h4 style="margin: 30px 0 10px 0; font-size: 1.1rem; border-bottom: 1px solid #222; padding-bottom: 5px; color: #222;">ANÁLISIS HISTORIOGRÁFICO ADJUNTO</h4>
                <p class="archive-p">
                    El paradigma de la filosofía ambiental demuestra que los mapas de riesgo no configuran accidentes imprevistos, sino consecuencias de un ordenamiento territorial corrupto. Las fallas de subducción tanto en América Latina como en los bordes transformantes de Eurasia evidencian que el Estado prefiere subsidiar el concreto reactivo antes que auditar los cimientos éticos de las empresas constructoras asociadas a la cúpula política.
                </p>

                <div class="red-stamp-container">
                    <div class="red-stamp">
                        DESCLASIFICADO
                        <span>DEPARTAMENTO DE SEGURIDAD GENERAL</span>
                    </div>
                </div>
            </div>

        </div>
    `
};