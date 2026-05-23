infoMaterias.ecologia = {
    titulo: "Ecología del Terremoto en México",
    meta: "CIENCIAS BIOLÓGICAS // INFORME DE BIODIVERSIDAD",
    tagline: "Perturbaciones en ecosistemas terrestres debido a fallas activas",
    detalle: `
        <style>
            /* Layout compacto general */
            .seccion-ecologia p { margin: 0 0 10px 0; line-height: 1.4; }
            .seccion-ecologia h3 { margin: 15px 0 8px 0; font-size: 1.2rem; border-bottom: 1px solid #eee; padding-bottom: 3px; }
            .seccion-ecologia ul.lista-general { margin: 0 0 10px 0; padding-left: 20px; }
            .seccion-ecologia ul.lista-general li { margin-bottom: 4px; }

            /* Estilo para imágenes editoriales fijas de la revista */
            .imagen-editorial-contenedor {
                margin: 15px 0;
                border-radius: 6px;
                overflow: hidden;
                box-shadow: 0 4px 10px rgba(0,0,0,0.08);
                border: 1px solid #e2e8f0;
                background: #fff;
                padding: 6px;
            }
            .imagen-editorial-contenedor img {
                width: 100%;
                height: auto;
                display: block;
                border-radius: 4px;
            }
            .imagen-editorial-pie {
                font-size: 0.78rem;
                color: #556b2f;
                font-style: italic;
                margin-top: 6px;
                text-align: center;
                line-height: 1.3;
                font-family: Georgia, serif;
            }

            /* Estilizado Pro de las Cartas Giratorias */
            .flip-card-container {
                display: block;
                margin: 14px 0;
                perspective: 1000px;
            }
            .flip-card {
                background-color: transparent;
                width: 100%;
                height: 240px;
                perspective: 1000px;
            }
            .flip-card-inner {
                position: relative;
                width: 100%;
                height: 100%;
                text-align: center;
                transition: transform 0.5s ease-in-out;
                transform-style: preserve-3d;
                box-shadow: 0 4px 10px rgba(0,0,0,0.12);
                border-radius: 8px;
            }
            .flip-card:hover .flip-card-inner, .flip-card:focus .flip-card-inner {
                transform: rotateY(180deg);
            }
            .flip-card-front, .flip-card-back {
                position: absolute;
                width: 100%;
                height: 100%;
                -webkit-backface-visibility: hidden;
                backface-visibility: hidden;
                border-radius: 8px;
                overflow: hidden;
            }
            .flip-card-front img {
                width: 100%;
                height: 100%;
                object-fit: cover;
            }
            .flip-card-front .badge {
                position: absolute;
                bottom: 12px;
                left: 50%;
                transform: translateX(-50%);
                background: rgba(0, 0, 0, 0.75);
                color: #fff;
                padding: 6px 16px;
                border-radius: 20px;
                font-size: 0.8rem;
                font-weight: bold;
                letter-spacing: 0.5px;
                white-space: nowrap;
                box-shadow: 0 2px 4px rgba(0,0,0,0.3);
            }
            .flip-card-back {
                background-color: #ffffff;
                color: #333;
                transform: rotateY(180deg);
                display: flex;
                flex-direction: column;
                justify-content: flex-start;
                padding: 0;
                box-sizing: border-box;
                border: 1px solid #e0e0e0;
            }
            .flip-card-back h4 { 
                margin: 0 0 10px 0; 
                font-size: 1rem; 
                color: #ffffff; 
                background: #2E7D32; 
                width: 100%;
                padding: 10px 0;
                font-weight: 600;
            }
            .flip-card-salud h4 {
                background: #0277BD; 
            }
            .flip-card-back ul { 
                text-align: left; 
                margin: 0; 
                padding: 0 15px 15px 15px; 
                list-style: none;
            }
            .flip-card-back li {
                margin-bottom: 8px;
                font-size: 0.85rem;
                line-height: 1.3;
                position: relative;
                padding-left: 18px;
            }
            .flip-card-back li::before {
                content: "✓";
                position: absolute;
                left: 0;
                top: 0;
                color: #2E7D32;
                font-weight: bold;
            }
            .flip-card-salud li::before {
                color: #0277BD;
            }

            /* NUEVA TABLA DECORADA Y ANIMADA AL CARGAR */
            .tabla-animada-contenedor {
                margin: 20px 0;
                border-radius: 12px;
                overflow: hidden;
                box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
                border: 1px solid #e2e8f0;
                background: #ffffff;
                opacity: 0;
                animation: fadeInUpTabla 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
            }
            
            @keyframes fadeInUpTabla {
                from { opacity: 0; transform: translateY(15px); }
                to { opacity: 1; transform: translateY(0); }
            }

            .tabla-sismos { 
                width: 100%; 
                border-collapse: collapse; 
                font-size: 0.92rem; 
                text-align: left;
            }
            
            .tabla-sismos th { 
                background: linear-gradient(135deg, #37474f, #263238);
                color: #ffffff; 
                font-weight: 600;
                padding: 12px 16px;
                letter-spacing: 0.5px;
                font-size: 0.88rem;
                text-transform: uppercase;
            }
            
            .tabla-sismos td { 
                padding: 12px 16px; 
                border-bottom: 1px solid #edf2f7; 
                color: #4a5568;
                line-height: 1.4;
                transition: background-color 0.2s ease;
            }
            
            .tabla-sismos tr:nth-child(even) { background-color: #f8fafc; }
            .tabla-sismos tr:hover td { background-color: #f1f5f9; color: #1a202c; }

            /* INTERFAZ PREMIUM DEL SIMULADOR DE TSUNAMI */
            .simulador-tsunami {
                background: #fdfdfd;
                border: 1px solid #cfd8dc;
                border-radius: 12px;
                padding: 18px;
                margin: 20px 0;
                box-shadow: 0 5px 20px rgba(0,0,0,0.08);
            }
            .sim-controles {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
                gap: 12px;
                margin-bottom: 18px;
            }
            .sim-grupo { display: flex; flex-direction: column; }
            .sim-grupo label { font-size: 0.82rem; font-weight: 600; color: #546e7a; margin-bottom: 5px; }
            .sim-grupo select, .sim-grupo input {
                padding: 8px; font-size: 0.9rem; border: 1px solid #b0bec5; border-radius: 6px;
                background: #fff; height: 38px; box-sizing: border-box; color: #263238;
            }
            .sim-btn {
                grid-column: 1 / -1; background: linear-gradient(135deg, #0277BD, #01579B);
                color: white; border: none; padding: 10px; font-size: 0.95rem; font-weight: 600;
                border-radius: 8px; cursor: pointer; height: 44px; text-shadow: 0 1px 1px rgba(0,0,0,0.2);
            }
            .sim-pantalla {
                position: relative; width: 100%; height: 200px; background: #eef1f5;
                border-radius: 10px; overflow: hidden; margin-bottom: 18px; border: 1px solid #eceff1;
            }
            #canvasTsunami { width: 100%; height: 100%; display: block; background: #eef1f5; }
            .sim-resultados { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 12px; background: #fff; padding: 15px; border-radius: 10px; border: 1px solid #e0e0e0; }
            .res-item { font-size: 0.88rem; line-height: 1.35; border-left: 3px solid #eee; padding-left: 10px; }
            .res-item strong { display: block; color: #c62828; font-size: 0.92rem; margin-bottom: 3px; font-weight: 600; }
            .res-item span { color: #455a64; font-size: 0.85rem;}

            /* INTERFAZ DEL LABORATORIO DE ECOSISTEMAS (ADAPTADA A LA ESTÉTICA DE LA REVISTA) */
            .lab-ecosistemas {
                background: #fdfbf7; 
                color: #2d3748;
                border-radius: 8px;
                padding: 24px;
                margin: 25px 0;
                box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
                font-family: Georgia, serif; 
                border: 4px double #cbd5e1; 
            }
            .lab-titulo {
                font-size: 1.4rem;
                font-weight: 700;
                color: #1e293b;
                margin: 0 0 4px 0;
                text-align: center;
                letter-spacing: 0.5px;
                font-family: inherit;
            }
            .lab-sub { 
                font-size: 0.85rem; 
                color: #64748b; 
                text-align: center; 
                margin-bottom: 22px; 
                font-style: italic;
                font-family: system-ui, -apple-system, sans-serif;
            }
            .lab-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
                gap: 16px;
                margin-bottom: 20px;
                font-family: system-ui, -apple-system, sans-serif;
            }
            .lab-control { display: flex; flex-direction: column; gap: 6px; }
            .lab-control label { font-size: 0.78rem; font-weight: 700; color: #475569; text-transform: uppercase; letter-spacing: 0.5px; }
            .lab-control select {
                background: #ffffff;
                color: #334155;
                border: 1px solid #cbd5e1;
                padding: 9px;
                border-radius: 6px;
                font-size: 0.88rem;
                cursor: pointer;
                outline: none;
                transition: border-color 0.2s, box-shadow 0.2s;
            }
            .lab-control select:focus { border-color: #2e7d32; box-shadow: 0 0 0 2px rgba(46,125,50,0.1); }
            
            .lab-btn-ejecutar {
                background: #2e7d32; 
                color: #ffffff;
                border: none;
                padding: 12px;
                font-size: 0.9rem;
                font-weight: 600;
                border-radius: 6px;
                cursor: pointer;
                width: 100%;
                transition: background-color 0.2s;
                text-transform: uppercase;
                letter-spacing: 1px;
                font-family: system-ui, -apple-system, sans-serif;
            }
            .lab-btn-ejecutar:hover { background: #1b5e20; }
            
            /* Monitor de resultados integrado */
            .lab-pantalla {
                background: #ffffff;
                border-radius: 8px;
                padding: 16px;
                margin-top: 22px;
                border: 1px dashed #cbd5e1;
            }
            .lab-status-bar {
                height: 4px;
                background: #f1f5f9;
                width: 100%;
                border-radius: 2px;
                overflow: hidden;
                margin-bottom: 16px;
            }
            .lab-progress { height: 100%; width: 100%; background: #2e7d32; transform: scaleX(0); transform-origin: left; }
            .lab-progress.animar { animation: simularProgreso 1s ease-in-out forwards; }
            
            @keyframes simularProgreso {
                0% { transform: scaleX(0); }
                100% { transform: scaleX(1); }
            }

            .lab-resultados {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
                gap: 14px;
                font-family: system-ui, -apple-system, sans-serif;
            }
            .lab-metrica {
                background: #f8fafc;
                padding: 12px;
                border-radius: 6px;
                border-top: 3px solid #94a3b8;
                border-left: 1px solid #e2e8f0;
                border-right: 1px solid #e2e8f0;
                border-bottom: 1px solid #e2e8f0;
            }
            .lab-metrica.resiliencia { border-top-color: #2e7d32; }
            .lab-metrica.colapso { border-top-color: #c62828; }
            .lab-metrica.regeneracion { border-top-color: #ef6c00; }
            
            .lab-metrica-nom { font-size: 0.72rem; color: #64748b; text-transform: uppercase; font-weight: 700; letter-spacing: 0.5px; }
            .lab-metrica-val { font-size: 1.1rem; font-weight: 700; margin: 4px 0; color: #1e293b; }
            .lab-metrica-desc { font-size: 0.8rem; color: #475569; line-height: 1.4; }

            /* CONTENEDOR DEL ENLACE DE IMAGEN FINAL */
            .contenedor-enlace-final {
                text-align: center; margin: 25px 0 10px 0; padding-top: 15px; border-top: 1px dashed #cfd8dc;
            }
            .enlace-conamat {
                display: inline-block; text-decoration: none; border-radius: 10px; overflow: hidden;
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08); transition: transform 0.3s ease;
            }
            .enlace-conamat:hover { transform: scale(1.02); }
            .enlace-conamat img { display: block; max-width: 100%; height: auto; border-radius: 10px; }
        </style>

        <div class="seccion-ecologia">
            <p>
                Los sismos en México —originados por su posición en el Cinturón de Fuego del Pacífico— provocan transformaciones drásticas inmediatas e invisibles que alteran desde la biodiversidad hasta la salud pública y el tejido social.
            </p>

            <div class="flip-card-container">
                <div class="flip-card" tabindex="0">
                    <div class="flip-card-inner">
                        <div class="flip-card-front">
                            <img src="https://cdn0.ecologiaverde.com/es/posts/5/4/6/diferencia_entre_sismos_temblores_y_terremotos_3645_1200.jpg" alt="Impacto Ambiental">
                            <div class="badge">🔄 Ver Impacto en Biodiversidad</div>
                        </div>
                        <div class="flip-card-back">
                            <h4>Efectos Ecológicos Inmediatos</h4>
                            <ul>
                                <li><strong>Destrucción de Hábitat:</strong> Deslaves masivos sepultan ecosistemas enteros de forma inmediata.</li>
                                <li><strong>Fragmentación:</strong> Desplaza faunas locales al fracturar radicalmente la continuidad del suelo.</li>
                                <li><strong>Perturbación Marina:</strong> Tsunamis barren con la biodiversidad de los litorales costeros.</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            <h3>Simulador de Tsunami y Ecosistema Costero</h3>
            <p>Monitoree cómo las variables geofísicas de un sismo submarino desencadenan olas destructivas y alteran críticamente el equilibrio ecológico del litoral costero mexicano:</p>
            
            <div class="simulador-tsunami">
                <div class="sim-controles">
                    <div class="sim-grupo">
                        <label for="simMagnitud">Magnitud (Mw)</label>
                        <input type="number" id="simMagnitud" min="6.0" max="9.5" step="0.1" value="8.0">
                    </div>
                    <div class="sim-grupo">
                        <label for="simProfundidad">Profundidad Fosa</label>
                        <select id="simProfundidad">
                            <option value="somera">Somera ( &lt; 20 km )</option>
                            <option value="media" selected>Media ( 20 - 60 km )</option>
                            <option value="profunda">Profunda ( &gt; 60 km )</option>
                        </select>
                    </div>
                    <div class="sim-grupo">
                        <label for="simCosta">Geometría de Costa</label>
                        <select id="simCosta">
                            <option value="playa">Playa Abierta y Plana</option>
                            <option value="bahia" selected>Bahía semicerrada / Golfo</option>
                            <option value="acantilado">Acantilado Rocoso</option>
                        </select>
                    </div>
                    
                    <button class="sim-btn" onclick="
                        const canvas = document.getElementById('canvasTsunami');
                        if (!canvas) return;
                        const ctx = canvas.getContext('2d');
                        canvas.width = canvas.clientWidth || 400; canvas.height = canvas.clientHeight || 180;
                        const mag = parseFloat(document.getElementById('simMagnitud').value) || 8.0;
                        const prof = document.getElementById('simProfundidad').value;
                        const costa = document.getElementById('simCosta').value;
                        let factorProf = prof === 'somera' ? 1.5 : (prof === 'media' ? 1.0 : 0.5);
                        let factorCosta = costa === 'bahia' ? 1.6 : (costa === 'playa' ? 1.1 : 0.8);
                        const alturaOla = Math.max(0.5, (Math.pow(2, mag - 6.0)) * factorProf * factorCosta);
                        
                        const lblM = document.getElementById('lblManglares'); const detM = document.getElementById('detManglares');
                        const lblA = document.getElementById('lblArrecifes'); const detA = document.getElementById('detArrecifes');
                        const lblS = document.getElementById('lblSalinizacion'); const detS = document.getElementById('detSalinizacion');
                        const lblF = document.getElementById('lblFauna'); const detF = document.getElementById('detFauna');
                        const borderItemM = lblM.closest('.res-item'); const borderItemA = lblA.closest('.res-item');
                        const borderItemS = lblS.closest('.res-item'); const borderItemF = lblF.closest('.res-item');

                        if(alturaOla &lt; 2.5) {
                            lblM.innerText = 'Manglares: Impacto Bajo'; lblM.style.color = '#43a047'; detM.innerText = 'Amortiguación elástica sin daños estructurales.';
                            borderItemM.style.borderColor = '#43a047';
                            lblA.innerText = 'Arrecifes: Estable'; lblA.style.color = '#43a047'; detA.innerText = 'El flujo limpia sedimentos superficiales.';
                            borderItemA.style.borderColor = '#43a047';
                            lblS.innerText = 'Salinización: Leve'; lblS.style.color = '#43a047'; detS.innerText = 'Dispersión rápida por lavado pluvial.';
                            borderItemS.style.borderColor = '#43a047';
                            lblF.innerText = 'Fauna: Alerta'; lblF.style.color = '#43a047'; detF.innerText = 'Escape preventivo instantáneo de cardúmenes.';
                            borderItemF.style.borderColor = '#43a047';
                        } else if(alturaOla &gt;= 2.5 && alturaOla &lt; 7) {
                            lblM.innerText = 'Manglares: Daño Moderado'; lblM.style.color = '#ef6c00'; detM.innerText = 'Fracturas de ramas y defoliación parcial.';
                            borderItemM.style.borderColor = '#ef6c00';
                            lblA.innerText = 'Arrecifes: Daño Parcial'; lblA.style.color = '#ef6c00'; detA.innerText = 'Ruptura de colonias por choque hidrodinámico.';
                            borderItemA.style.borderColor = '#ef6c00';
                            lblS.innerText = 'Salinización: Intrusión'; lblS.style.color = '#ef6c00'; detS.innerText = 'Infiltración salina que quema la flora costera.';
                            borderItemS.style.borderColor = '#ef6c00';
                            lblF.innerText = 'Fauna: Pérdida Nichos'; lblF.style.color = '#ef6c00'; detF.innerText = 'Destrucción de zonas de desove por turbidez.';
                            borderItemF.style.borderColor = '#ef6c00';
                        } else {
                            lblM.innerText = 'Manglares: COLAPSO'; lblM.style.color = '#b71c1c'; detM.innerText = 'Desarraigo total de árboles y erosión basal.';
                            borderItemM.style.borderColor = '#b71c1c';
                            lblA.innerText = 'Arrecifes: DESTRUCCIÓN'; lblA.style.color = '#b71c1c'; detA.innerText = 'Enterramiento bajo sedimentos y colapso estructural.';
                            borderItemA.style.borderColor = '#b71c1c';
                            lblS.innerText = 'Salinización: ECOCIDIO'; lblS.style.color = '#b71c1c'; detS.innerText = 'Mantos freáticos esterilizados por sodio.';
                            borderItemS.style.borderColor = '#b71c1c';
                            lblF.innerText = 'Fauna: Mortandad'; lblF.style.color = '#b71c1c'; detF.innerText = 'Destrucción total de la biomasa litoral activa.';
                            borderItemF.style.borderColor = '#b71c1c';
                        }
                        
                        if(window.activeTsunamiInterval) clearInterval(window.activeTsunamiInterval);
                        let simX = 0; let frame = 0; const w = canvas.width; const h = canvas.height;
                        const waterGradient = ctx.createLinearGradient(0, h/2, 0, h);
                        waterGradient.addColorStop(0, 'rgba(1, 87, 155, 0.7)'); waterGradient.addColorStop(1, 'rgba(129, 212, 250, 0.9)');

                        window.activeTsunamiInterval = setInterval(() =&gt; {
                            frame++; ctx.clearRect(0, 0, w, h); ctx.fillStyle = '#eef1f5'; ctx.fillRect(0,0,w,h);
                            ctx.fillStyle = '#e0d4d0'; ctx.beginPath(); let lineaCostaY = h - 40;
                            if(costa === 'playa') { ctx.moveTo(0, h); ctx.lineTo(w * 0.4, h); ctx.lineTo(w, h - 35); ctx.lineTo(w, h); lineaCostaY = h - 35; }
                            else if(costa === 'bahia') { ctx.moveTo(0, h); ctx.lineTo(w * 0.4, h); ctx.quadraticCurveTo(w * 0.6, h - 10, w * 0.7, h - 45); ctx.lineTo(w, h - 50); ctx.lineTo(w, h); lineaCostaY = h - 48; }
                            else { ctx.moveTo(0, h); ctx.lineTo(w * 0.5, h); ctx.lineTo(w * 0.55, h - 90); ctx.lineTo(w, h - 90); ctx.lineTo(w, h); lineaCostaY = h - 90; }
                            ctx.fill();
                            
                            if (simX &lt; w * 0.35 || alturaOla &lt; 6) { ctx.fillStyle = '#ff4081'; ctx.fillRect(w * 0.28, h - 35, 20, 10); }
                            else { let dest = Math.min(1, (simX - w*0.35) / 50); ctx.fillStyle = 'rgba(176, 190, 197, '+dest+')'; ctx.fillRect(w * 0.28, h - 35, 20 - (5*dest), 10 - (7*dest)); }
                            
                            if (simX &lt; w * 0.68 || alturaOla &lt; 5) { ctx.fillStyle = '#2e7d32'; ctx.fillRect(w * 0.72, lineaCostaY - 28, 14, 28); }
                            else { let dest2 = Math.min(1, (simX - w*0.68) / 80); ctx.fillStyle = '#8d6e63'; ctx.fillRect(w * 0.72 + (2*dest2), lineaCostaY - 8, 18*dest2, 8); }

                            simX += 6; let baseWaveAmp = Math.min(75, alturaOla * 5); let amortiguacion = Math.max(0.1, 1 - (simX / (w * 1.1))); let waveAmp = baseWaveAmp * amortiguacion;
                            ctx.fillStyle = waterGradient; ctx.beginPath(); ctx.moveTo(0, h);
                            for(let i = 0; i &lt;= simX; i += 4) {
                                let sY = (h - 40) - Math.sin((i - simX) * 0.03 + (frame * 0.05)) * waveAmp * (i / (simX || 1)) * (i > w*0.6 ? Math.cos((i-w*0.6)*0.01) : 1);
                                ctx.lineTo(i, sY);
                            }
                            ctx.lineTo(simX, h); ctx.lineTo(0, h); ctx.fill();
                            if(simX &gt; w + 80) clearInterval(window.activeTsunamiInterval);
                        }, 20);
                    ">
                        Lanzar Simulación Dinámica
                    </button>
                </div>

                <div class="sim-pantalla">
                    <canvas id="canvasTsunami"></canvas>
                </div>

                <div class="sim-resultados">
                    <div class="res-item">
                        <strong id="lblManglares">Manglares: -</strong>
                        <span id="detManglares">Configure los parámetros y pulse simular.</span>
                    </div>
                    <div class="res-item">
                        <strong id="lblArrecifes">Arrecifes de Coral: -</strong>
                        <span id="detArrecifes">El oleaje de fondo ejerce una presión hidrodinámica directa.</span>
                    </div>
                    <div class="res-item">
                        <strong id="lblSalinizacion">Salinización: -</strong>
                        <span id="detSalinizacion">La intrusión marina altera mantos y sustratos vegetales.</span>
                    </div>
                    <div class="res-item">
                        <strong id="lblFauna">Fauna Marina: -</strong>
                        <span id="detFauna">Impacto por turbidez masiva y pérdida de nichos alimentarios.</span>
                    </div>
                </div>
            </div>

            <h3>Alteración en los Ciclos de Nutrientes del Suelo</h3>
            <p>Los movimientos telúricos degradan la fertilidad del sustrato mediante tres mecanismos biológicos:</p>
            <ul class="lista-general">
                <li><strong>Pérdida Química:</strong> Reducción de hasta un 50% en nitrógeno, fósforo, potasio y carbono orgánico.</li>
                <li><strong>Acidificación:</strong> Liberación de compuestos de azufre subterráneo que alteran drásticamente el pH.</li>
                <li><strong>Licuación:</strong> Colapso por ascenso freático en llanuras, transformando suelo firme en lodo denso.</li>
            </ul>

            <div class="imagen-editorial-contenedor">
                <img src="https://museoecologiahumana.org/wp-content/uploads/2019/02/BS_MVEH_0020.jpg" alt="Muestreo científico de suelos post-sismo">
                <div class="imagen-editorial-pie">Fig 4.2. Análisis estratigráfico y recolección de muestras de sustrato vegetal posterior a fallas sísmicas activas. Cortesía del Museo de Ecología Humana.</div>
            </div>

            <div class="flip-card-container">
                <div class="flip-card" tabindex="0">
                    <div class="flip-card-inner">
                        <div class="flip-card-front">
                            <img src="https://www.uninorte.edu.co/documents/13400067/23243164/salud-pu%CC%81blica-seguridad-internacional-2020.jpeg/90ba4c11-801b-251a-1873-3790e002237d?t=1651105918719" alt="Efectos en la Salud">
                            <div class="badge">🔄 Ver Consecuencias en la Salud</div>
                        </div>
                        <div class="flip-card-back flip-card-salud">
                            <h4>Impacto en la Salud Pública</h4>
                            <ul>
                                <li><strong>Traumatismos Directos:</strong> Alta tasa de laceraciones (65%), fracturas (22%) y contusiones.</li>
                                <li><strong>Vías Respiratorias:</strong> Inhalación de nubes de polvo de sílice y escombros de colapsos.</li>
                                <li><strong>Riesgo Epidemiológico:</strong> Brotes infecciosos causados por fractura sanitaria y hacinamientos.</li>
                                <li><strong>Salud Mental:</strong> Secuelas severas de estrés postraumático y ansiedad colectiva.</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            <h3>Registros Históricos e Impacto Global</h3>
            <p>
                Mientras que el sismo de 1985 en México reconfiguró la protección civil, el de 2017 evidenció la fragilidad de la infraestructura urbana (369 decesos). A nivel global, en archipiélagos de alto riesgo sísmico como Japón, los eventos $\ge 7.0$ detonan crisis recurrentes de salud sistémica:
            </p>

            <div class="imagen-editorial-contenedor">
                <img src="https://fundacioncarlosslim.org/wp-content/uploads/2017/09/Terremoto85_.jpg" alt="Registro fotográfico del sismo de 1985 en CDMX">
                <div class="imagen-editorial-pie">Archivo Histórico: Documentación de colapsos estructurales en el centro de la Ciudad de México durante el evento telúrico de 1985. Fundación Carlos Slim.</div>
            </div>

            <div class="tabla-animada-contenedor">
                <table class="tabla-sismos">
                    <thead>
                        <tr>
                            <th>Salud Física (Trauma)</th>
                            <th>Patologías Respiratorias</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Fracturas y síndromes de aplastamiento</td>
                            <td>Irritación aguda de vías aéreas</td>
                        </tr>
                        <tr>
                            <td>Mortalidad por colapso estructural</td>
                            <td>Exacerbación de asma y bronquitis</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div class="flip-card-container">
                <div class="flip-card" tabindex="0">
                    <div class="flip-card-inner">
                        <div class="flip-card-front">
                            <img src="https://static.nationalgeographicla.com/files/styles/image_3200/public/01_earthquake_gettyimages-844900018.webp?w=1600&h=900" alt="Regeneración Vegetal">
                            <div class="badge">🔄 Ver Resiliencia Botánica</div>
                        </div>
                        <div class="flip-card-back">
                            <h4>Estrategias de Colonización Vegetal</h4>
                            <ul>
                                <li><strong>Gramíneas:</strong> Especies pioneras que amarran y estabilizan taludes desnudos rápidamente.</li>
                                <li><strong>Rebrote Vegetativo:</strong> Capacidad de regeneración desde raíces profundas no dañadas.</li>
                                <li><strong>Leñosas Resilientes:</strong> Árboles como el mezquite y el ébano que vuelven a fijar nitrógeno.</li>
                                <li><strong>Plantas de Resurrección:</strong> Musgos y helechos perfectamente adaptados a la desecación brusca.</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            <h3>Modelado Matemático de la Regeneración</h3>
            <p>
                La resiliencia ecológica se cuantifica midiendo la recuperación de la biomasa en el tiempo ($t$) mediante el Modelo de Crecimiento Logístico. Para evaluar el índice de recuperación neta, se integra la función de la biomasa acumulada:
            </p>
            <p style="text-align:center; margin: 8px 0;">
                $$\int_{0}^{t} f(\tau) \, d\tau$$
            </p>
            <p>
                Un valor elevado de esta integral en un lapso corto demuestra una alta resiliencia y adaptabilidad del ecosistema perturbado.
            </p>

            <h3>Filosofía y Desigualdad en el Antropoceno</h3>
            <p>
                Desde la perspectiva de la hipótesis de Gaia y el <i>conatus</i> de Spinoza, el renacer botánico no clona el pasado, sino que resetea el paisaje hacia una nueva sucesión ecológica. Sin embargo, en el Antropoceno este riesgo es asimétrico: la sobreexplotación de acuíferos agrava la inestabilidad basal, desnudando una dura <strong>desigualdad social</strong> donde las poblaciones marginadas sufren el mayor impacto habitacional, mientras que la reconstrucción posterior eleva la huella de carbono global.
            </p>

            <div class="lab-ecosistemas">
                <div class="lab-titulo">Laboratorio de Ecosistemas</div>
                <div class="lab-sub">Modelado predictivo de perturbaciones y equilibrios dinámicos en biomas americanos</div>
                
                <div class="lab-grid">
                    <div class="lab-control">
                        <label for="labEcosistema">Selecciona un Ecosistema</label>
                        <select id="labEcosistema">
                            <option value="bosque">Bosque</option>
                            <option value="manglar">Manglar</option>
                            <option value="selva">Selva</option>
                            <option value="desierto">Desierto</option>
                        </select>
                    </div>
                    <div class="lab-control">
                        <label for="labPerturbacion">Aplica una Variable</label>
                        <select id="labPerturbacion">
                            <option value="sismo">Magnitud Sísmica</option>
                            <option value="urbanizacion">Urbanización</option>
                            <option value="extraccion">Extracción de Agua</option>
                        </select>
                    </div>
                    <div class="lab-control">
                        <label for="labSeveridad">Nivel de Impacto</label>
                        <select id="labSeveridad">
                            <option value="bajo">Bajo</option>
                            <option value="medio" selected>Medio</option>
                            <option value="alto">Alto</option>
                        </select>
                    </div>
                </div>

                <button class="lab-btn-ejecutar" onclick="
                    const pBar = document.getElementById('labPBar');
                    pBar.classList.remove('animar');
                    void pBar.offsetWidth;
                    pBar.classList.add('animar');
                    
                    const eco = document.getElementById('labEcosistema').value;
                    const pert = document.getElementById('labPerturbacion').value;
                    const sev = document.getElementById('labSeveridad').value;
                    
                    setTimeout(() => {
                        let resVal = 'Alta'; let colVal = 'Bajo'; let regVal = 'Rápida';
                        let resDesc = 'El bioma absorbe el impacto de forma elástica.';
                        let colDesc = 'Baja probabilidad de fractura sistémica.';
                        let regDesc = 'Establecimiento de especies pioneras inmediato.';
                        
                        if(sev === 'alto') {
                            resVal = 'Crítica'; colVal = 'Inminente'; regVal = 'Lenta';
                            resDesc = 'Pérdida severa de la biodiversidad y servicios del ecosistema.';
                            colDesc = 'Degradación irreversible del sustrato y redes tróficas.';
                            regDesc = 'Requiere un periodo prolongado para alcanzar el clímax original.';
                        } else if(sev === 'medio') {
                            resVal = 'Moderada'; colVal = 'Latente'; regVal = 'Media';
                            resDesc = 'El ecosistema resiste con cambios parciales en su biomasa.';
                            colDesc = 'Vulnerabilidad ante nuevas perturbaciones secundarias.';
                            regDesc = 'Sucesión secundaria activa con rebrotes vegetativos.';
                        }
                        
                        if(eco === 'manglar' && pert === 'sismo' && sev !== 'bajo') {
                            colVal = 'Alta'; colDesc = 'Riesgo por choque hidrodinámico y afectación radicular.';
                        }
                        if(eco === 'desierto' && pert === 'extraccion') {
                            resVal = 'Mínima'; colVal = 'Crítica'; colDesc = 'El matorral xerófilo pierde el acceso al manto freático.';
                        }
                        if(eco === 'selva' && pert === 'urbanizacion') {
                            regVal = 'Impedida'; regDesc = 'La fragmentación del hábitat corta corredores biológicos.';
                        }

                        document.getElementById('valResiliencia').innerText = resVal;
                        document.getElementById('descResiliencia').innerText = resDesc;
                        document.getElementById('valColapso').innerText = colVal;
                        document.getElementById('descColapso').innerText = colDesc;
                        document.getElementById('valRegeneracion').innerText = regVal;
                        document.getElementById('descRegeneracion').innerText = regDesc;
                    }, 1000);
                ">Simular Comportamiento Ecológico</button>

                <div class="lab-pantalla">
                    <div class="lab-status-bar">
                        <div id="labPBar" class="lab-progress"></div>
                    </div>
                    <div class="lab-resultados" id="labResBlock">
                        <div class="lab-metrica resiliencia">
                            <div class="lab-metrica-nom">Resiliencia</div>
                            <div class="lab-metrica-val" id="valResiliencia">Esperando...</div>
                            <div class="lab-metrica-desc" id="descResiliencia">Defina variables y ejecute el análisis computacional.</div>
                        </div>
                        <div class="lab-metrica colapso">
                            <div class="lab-metrica-nom">Colapso</div>
                            <div class="lab-metrica-val" id="valColapso">Esperando...</div>
                            <div class="lab-metrica-desc" id="descColapso">Cálculo de vulnerabilidad de fractura ecosistémica.</div>
                        </div>
                        <div class="lab-metrica regeneracion">
                            <div class="lab-metrica-nom">Regeneración</div>
                            <div class="lab-metrica-val" id="valRegeneracion">Esperando...</div>
                            <div class="lab-metrica-desc" id="descRegeneracion">Tiempo estimado de sucesión botánica secundaria.</div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="contenedor-enlace-final">
                <a href="https://www.conamat.com/" target="_blank" class="enlace-conamat" title="Visitar CONAMAT">
                    <img src="https://www.conamatacapulco.com/galeria/2002201552d06.jpg" alt="Enlace a CONAMAT">
                </a>
            </div>
        </div>
    `
};