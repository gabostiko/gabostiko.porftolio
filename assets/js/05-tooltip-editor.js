
    (function initEditModeTooltips() {
      const tip = document.getElementById('edit-mode-tooltip');
      const tipText = document.getElementById('edit-mode-tooltip-text');
      if (!tip || !tipText) return;

      // Diccionario de explicaciones claras por ID o selector
      const helpById = {
        'editor-toggle-btn': 'Activa o desactiva el Modo Editor Visual (atajo: Shift + E).',
        'brand-badge-btn': 'Haz clic para cambiar la imagen del botón superior izquierdo (GF.) o volver a las iniciales.',
        'lang-toggle-btn': 'Alterna el idioma visible del portafolio entre Inglés (EN) y Español (ES).',
        'tab-menu-trigger': 'Abre el menú rápido tipo Houdini/Nuke (Tab o Ctrl+K) para saltar a cualquier sección o acción.',
        'scene-menu-btn': 'Abre los controles de escena: color de Key Light, transición FX, LUT de color y Modo Focus.',
        'editor-scene-fx-btn': 'Abre el menú de Escena y Efectos (Key Light, Transición FX para imágenes/videos y LUT) que se guardan para publicación.',
        'key-light-toggle': 'Cambia el color de la luz ambiental que sigue al cursor (Warm / Steel / Sage / Off).',
        'transition-mode-toggle': 'Cambia el efecto visual de transición al navegar entre secciones.',
        'lut-preset-select': 'Aplica un perfil de color (LUT) solo a las imágenes y videos del portafolio.',
        'sfx-preset-select': 'Elige uno de los 5 efectos de sonido ultra-sutiles para los clics de la interfaz.',
        'tx-sfx-preset-select': 'Elige uno de los 5 efectos de sonido ultra-sutiles para las transiciones de imágenes y videos.',
        'sfx-volume-slider': 'Ajusta el volumen general de los efectos de sonido (clics y transiciones).',
        'focus-mode-toggle-btn': 'Oscurece el resto de la página para destacar únicamente el reproductor del Showreel.',
        'toggle-vis-drawer-btn': 'Muestra u oculta las casillas para activar o desactivar secciones, herramientas y efectos.',
        'export-html-btn': '[Export v2.5 · Carpeta publish/] Crea primero ./publish/ con index.html bloqueado (0 Base64) + assets/ y fonts/, y guarda backup de tu index.html en ./backups/.',
        'export-json-btn': 'Descarga un respaldo en JSON de toda la configuración editable del sitio.',
        'import-json-input': 'Carga un archivo de respaldo JSON previo para restaurar tus ediciones.',
        'reset-all-btn': 'Restaura el contenido, imágenes y visibilidad a los valores originales.',
        'lock-editor-export-chk': 'Si está marcado, el HTML exportado bloqueará el acceso al Modo Editor (incluso con Shift + E).',
        'save-hero-video-btn': 'Aplica el enlace de video (Vimeo, YouTube o .mp4) como fondo animado del Hero.',
        'clear-hero-video-btn': 'Quita el video de fondo animado del Hero.',
        'hero-video-opacity-range': 'Ajusta la opacidad/visibilidad del video de fondo del Hero.',
        'save-resume-url-btn': 'Guarda la ruta o enlace del archivo PDF que se descargará desde el botón Resume PDF.',
        'save-site-audio-btn': 'Aplica el enlace de audio (.mp3/.ogg) o deja vacío para usar el pad ambiental.',
        'clear-site-audio-btn': 'Quita el archivo de audio personalizado y vuelve al silencio/pad por defecto.',
        'nav-avatar-sync-btn': 'Copia el Avatar Principal al botón circular superior izquierdo (GF.).',
        'nav-avatar-reset-btn': 'Restaura el botón circular superior izquierdo a las iniciales "GF.".',
        'close-nav-popover': 'Cierra este menú de edición del avatar superior.',
        'close-scene-popover': 'Cierra el menú de escena e iluminación.',
        'avatar-tilt-card': 'Haz clic o arrastra una imagen aquí para reemplazar el Avatar Principal.',
        'cdmx-live-clock': 'Muestra la hora local actual en Ciudad de México (CST).'
      };

      function getTooltipMessage(el) {
        if (!el) return null;
        if (el.dataset && el.dataset.editTip) return el.dataset.editTip;
        if (el.id && helpById[el.id]) return helpById[el.id];
        if (el.classList && el.classList.contains('vis-chk')) {
          return 'Activa o desactiva la visibilidad de este elemento en la versión publicada.';
        }
        if (el.classList && el.classList.contains('skill-dot')) {
          return 'Haz clic para ajustar el nivel de dominio de esta habilidad.';
        }
        if (el.hasAttribute && el.hasAttribute('data-editable')) {
          return 'Texto editable: haz clic para modificarlo directamente.';
        }
        if (el.classList && el.classList.contains('booking-slot')) {
          return 'Haz clic para cambiar el estado de disponibilidad de este periodo.';
        }
        if (el.classList && el.classList.contains('studio-credit-pill')) {
          return 'Haz clic para editar o actualizar el logotipo de este estudio.';
        }
        if (el.title && el.title.trim()) return el.title.trim();
        return null;
      }

      function positionTip(e) {
        const pad = 14;
        const rect = tip.getBoundingClientRect();
        let x = e.clientX + pad;
        let y = e.clientY + pad;
        if (x + rect.width > window.innerWidth - 10) {
          x = e.clientX - rect.width - pad;
        }
        if (y + rect.height > window.innerHeight - 10) {
          y = e.clientY - rect.height - pad;
        }
        tip.style.left = Math.max(8, x) + 'px';
        tip.style.top = Math.max(8, y) + 'px';
      }

      let activeTarget = null;

      document.addEventListener('mouseover', (e) => {
        if (!document.body.classList.contains('edit-mode')) return;
        const candidate = e.target.closest('button, a, label, input, select, [data-editable], .skill-dot, .booking-slot, .studio-credit-pill, #avatar-tilt-card, #cdmx-live-clock');
        if (!candidate) {
          activeTarget = null;
          tip.classList.remove('visible');
          return;
        }
        const msg = getTooltipMessage(candidate);
        if (!msg) {
          activeTarget = null;
          tip.classList.remove('visible');
          return;
        }
        activeTarget = candidate;
        tipText.textContent = msg;
        tip.classList.add('visible');
        positionTip(e);
      });

      document.addEventListener('mousemove', (e) => {
        if (!activeTarget || !document.body.classList.contains('edit-mode')) {
          tip.classList.remove('visible');
          return;
        }
        positionTip(e);
      });

      document.addEventListener('mouseout', (e) => {
        if (!activeTarget) return;
        if (e.relatedTarget && activeTarget.contains(e.relatedTarget)) return;
        activeTarget = null;
        tip.classList.remove('visible');
      });
    })();
  