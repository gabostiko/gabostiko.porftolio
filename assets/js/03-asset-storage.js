/**
 * External Asset & Auto-Save Storage Manager
 * Guarantees ZERO Base64 images/media ever enter portfolio JSON, localStorage, or index.html.
 * Supports:
 *   1. Local Editor Server (editor-server.js / start-editor.bat) -> instant zero-prompt disk saves
 *   2. Browser File System Access API (Chrome/Edge) -> 1-click folder connection persisted in IndexedDB
 *   3. Graceful fallback -> downloads optimized .webp/media file with clear ./assets/ path instructions
 */
(function initPortfolioStorage() {
  if (window.PortfolioStorage) return;

  const IDB_NAME = 'gf_portfolio_fs_v1';
  const IDB_STORE = 'handles';
  const DIR_KEY = 'projectRootDir';

  let serverAvailable = false;
  let serverVersion = '';
  let serverChecked = false;
  let rootDirHandle = null;
  let persistTimer = null;
  let lastSavedAt = null;
  const previewBlobMap = new Map(); // relPath -> objectURL for immediate preview before manual copy

  function stripBase64(value) {
    if (typeof value === 'string') {
      if (/^data:(image|video|audio)\//i.test(value.trim())) return '';
      return value;
    }
    if (Array.isArray(value)) {
      return value.map(stripBase64);
    }
    if (value && typeof value === 'object') {
      const out = {};
      for (const [k, v] of Object.entries(value)) {
        if (k === 'frames' && Array.isArray(v)) {
          out[k] = v.filter((item) => typeof item === 'string' && item.trim() && !/^data:/i.test(item.trim()));
        } else {
          out[k] = stripBase64(v);
        }
      }
      return out;
    }
    return value;
  }

  function sanitizeSlug(name) {
    return String(name || 'asset')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 48) || 'asset';
  }

  async function sha256Short(blob) {
    try {
      const buf = await blob.arrayBuffer();
      if (window.crypto && window.crypto.subtle) {
        const hashBuf = await window.crypto.subtle.digest('SHA-256', buf);
        return Array.from(new Uint8Array(hashBuf))
          .map((b) => b.toString(16).padStart(2, '0'))
          .join('')
          .slice(0, 10);
      }
    } catch (_) {}
    return Date.now().toString(36).slice(-8);
  }

  // IndexedDB helpers for persisting FileSystemDirectoryHandle
  function openIdb() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) return resolve(null);
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(IDB_STORE)) {
          req.result.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    });
  }

  async function saveDirHandleToIdb(handle) {
    try {
      const db = await openIdb();
      if (!db) return;
      await new Promise((resolve) => {
        const tx = db.transaction(IDB_STORE, 'readwrite');
        tx.objectStore(IDB_STORE).put(handle, DIR_KEY);
        tx.oncomplete = resolve;
        tx.onerror = resolve;
      });
    } catch (_) {}
  }

  async function loadDirHandleFromIdb() {
    try {
      const db = await openIdb();
      if (!db) return null;
      return await new Promise((resolve) => {
        const tx = db.transaction(IDB_STORE, 'readonly');
        const req = tx.objectStore(IDB_STORE).get(DIR_KEY);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      });
    } catch (_) {
      return null;
    }
  }

  function updateStatusUI(stateText, modeType) {
    const badge = document.getElementById('autosave-status-badge');
    const dot = document.getElementById('autosave-status-dot');
    const lbl = document.getElementById('autosave-status-label');
    const connectBtn = document.getElementById('connect-folder-btn');
    if (lbl && stateText) lbl.textContent = stateText;
    if (dot) {
      dot.className = modeType === 'active'
        ? 'w-2 h-2 rounded-full bg-oliveNode shadow-[0_0_8px_#8FA95D]'
        : modeType === 'saving'
          ? 'w-2 h-2 rounded-full bg-steelLight animate-pulse'
          : 'w-2 h-2 rounded-full bg-amberKey';
    }
    if (badge) {
      badge.title = serverAvailable
        ? 'Auto-guardado directo activo vía servidor local (assets/data/ y assets/images/)'
        : rootDirHandle
          ? 'Auto-guardado directo activo en tu carpeta conectada'
          : 'Conecta la carpeta del portafolio o inicia start-editor.bat para auto-guardar cambios e imágenes en assets/';
    }
    if (connectBtn) {
      connectBtn.classList.toggle('hidden', serverAvailable);
      connectBtn.textContent = rootDirHandle ? '📁 Carpeta conectada' : '📁 Conectar Carpeta';
    }
  }

  async function detectLocalServer(forceRecheck = false) {
    if (serverChecked && serverAvailable && serverVersion === '2.5' && !forceRecheck) return serverAvailable;
    serverChecked = true;
    const proto = window.location.protocol;
    const host = window.location.hostname;
    if ((proto === 'http:' || proto === 'https:') && (host === 'localhost' || host === '127.0.0.1')) {
      try {
        const resp = await fetch('/api/health', { cache: 'no-store' });
        if (resp.ok) {
          const data = await resp.json();
          if (data && data.ok && data.mode === 'local-server') {
            serverAvailable = true;
            serverVersion = String(data.version || '1.0');
            if (serverVersion === '2.5') {
              updateStatusUI('Auto-guardado: Servidor Local v2.5', 'active');
            } else {
              updateStatusUI('Reinicia start-editor.bat (actualizar a v2.5)', 'idle');
            }
            return true;
          }
        }
      } catch (_) {}
    }
    serverAvailable = false;
    serverVersion = '';
    // Check if we have a previously stored directory handle with granted permission
    const stored = await loadDirHandleFromIdb();
    if (stored && stored.queryPermission) {
      try {
        const perm = await stored.queryPermission({ mode: 'readwrite' });
        if (perm === 'granted') {
          rootDirHandle = stored;
          updateStatusUI('Auto-guardado: Carpeta conectada', 'active');
          return false;
        }
      } catch (_) {}
    }
    updateStatusUI('Conecta carpeta para auto-guardar', 'idle');
    return false;
  }

  async function ensureDirPermission(handle) {
    if (!handle) return false;
    try {
      const opts = { mode: 'readwrite' };
      if ((await handle.queryPermission(opts)) === 'granted') return true;
      if ((await handle.requestPermission(opts)) === 'granted') return true;
    } catch (_) {}
    return false;
  }

  async function connectProjectFolder() {
    if (serverAvailable) {
      updateStatusUI('Auto-guardado: Servidor Local', 'active');
      return true;
    }
    if (!window.showDirectoryPicker) {
      return false;
    }
    // First try re-authorizing previously saved handle
    const stored = await loadDirHandleFromIdb();
    if (stored && (await ensureDirPermission(stored))) {
      rootDirHandle = stored;
      updateStatusUI('Auto-guardado: Carpeta conectada', 'active');
      return true;
    }
    try {
      const picked = await window.showDirectoryPicker({
        id: 'gf-portfolio-root',
        mode: 'readwrite'
      });
      if (await ensureDirPermission(picked)) {
        rootDirHandle = picked;
        await saveDirHandleToIdb(picked);
        updateStatusUI('Auto-guardado: Carpeta conectada', 'active');
        return true;
      }
    } catch (err) {
      if (err && err.name === 'AbortError') return false;
    }
    return false;
  }

  async function writeFileToDir(dirHandle, subFolders, filename, blobOrString) {
    let dir = dirHandle;
    for (const seg of subFolders) {
      dir = await dir.getDirectoryHandle(seg, { create: true });
    }
    const fileHandle = await dir.getFileHandle(filename, { create: true });
    const writable = await fileHandle.createWritable();
    await writable.write(blobOrString);
    await writable.close();
  }

  function imageFileToWebpBlob(file, maxWidth = 1600, quality = 0.88) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        try {
          let w = img.naturalWidth || img.width;
          let h = img.naturalHeight || img.height;
          if (w > maxWidth) {
            h = Math.round((h * maxWidth) / w);
            w = maxWidth;
          }
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, w);
          canvas.height = Math.max(1, h);
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          canvas.toBlob(
            (blob) => {
              URL.revokeObjectURL(url);
              if (blob) resolve(blob);
              else reject(new Error('No se pudo convertir la imagen a WebP'));
            },
            'image/webp',
            quality
          );
        } catch (err) {
          URL.revokeObjectURL(url);
          reject(err);
        }
      };
      img.onerror = (err) => {
        URL.revokeObjectURL(url);
        reject(err);
      };
      img.src = url;
    });
  }

  async function saveExternalAsset(file, options = {}) {
    await detectLocalServer();
    const folder = options.folder === 'media' ? 'media' : 'images';
    const maxWidth = options.maxWidth || 1600;
    const quality = options.quality || 0.88;
    const prefix = options.prefix || '';

    let blobToSave = file;
    let finalExt = '';
    const rawName = file.name || (folder === 'images' ? 'image.webp' : 'media.mp4');
    const baseName = rawName.replace(/\.[^.]+$/, '');
    const slug = sanitizeSlug(prefix ? `${prefix}-${baseName}` : baseName);

    if (folder === 'images' && file.type !== 'image/svg+xml') {
      blobToSave = await imageFileToWebpBlob(file, maxWidth, quality);
      finalExt = '.webp';
    } else {
      const m = rawName.toLowerCase().match(/(\.[a-z0-9]+)$/);
      finalExt = m ? m[1] : (folder === 'images' ? '.webp' : '.mp4');
    }

    const hash = await sha256Short(blobToSave);
    const filename = `${slug}-${hash}${finalExt}`;
    const relPath = `./assets/${folder}/${filename}`;

    // 1) Local Editor Server (instant, zero dialogs)
    if (serverAvailable) {
      const resp = await fetch('/api/upload-asset', {
        method: 'POST',
        headers: {
          'Content-Type': blobToSave.type || 'application/octet-stream',
          'X-Asset-Folder': folder,
          'X-Asset-Filename': encodeURIComponent(filename)
        },
        body: blobToSave
      });
      if (!resp.ok) throw new Error('Error subiendo archivo al servidor local');
      const data = await resp.json();
      return { ok: true, path: data.path, filename: data.filename, mode: 'server' };
    }

    // 2) File System Access API (connected folder or 1-click prompt)
    if (!rootDirHandle && window.showDirectoryPicker) {
      await connectProjectFolder();
    }
    if (rootDirHandle && (await ensureDirPermission(rootDirHandle))) {
      await writeFileToDir(rootDirHandle, ['assets', folder], filename, blobToSave);
      return { ok: true, path: relPath, filename, mode: 'fsa' };
    }

    // 3) Fallback without server/FSA: download optimized external file, NEVER embed Base64!
    const previewUrl = URL.createObjectURL(blobToSave);
    previewBlobMap.set(relPath, previewUrl);
    const a = document.createElement('a');
    a.href = previewUrl;
    a.download = filename;
    a.click();
    return {
      ok: true,
      path: relPath,
      filename,
      previewUrl,
      manualCopy: true,
      mode: 'download'
    };
  }

  function resolvePreviewSrc(src) {
    if (!src) return '';
    if (previewBlobMap.has(src)) return previewBlobMap.get(src);
    return src;
  }

  async function writeStateNow(rawState) {
    await detectLocalServer();
    const clean = stripBase64(rawState);
    clean.updatedAt = new Date().toISOString();

    const jsonStr = JSON.stringify(clean, null, 2) + '\n';
    const jsStr = `// Auto-generated external portfolio data (no Base64 assets)\nwindow.__PORTFOLIO_DATA__ = ${JSON.stringify(clean, null, 2)};\n`;

    // Update global in-memory copy
    window.__PORTFOLIO_DATA__ = clean;

    if (serverAvailable) {
      updateStatusUI('Guardando en assets/data/...', 'saving');
      try {
        const resp = await fetch('/api/save-state', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(clean)
        });
        if (resp.ok) {
          lastSavedAt = clean.updatedAt;
          updateStatusUI('Auto-guardado: assets/data/', 'active');
          return { ok: true, mode: 'server', updatedAt: lastSavedAt };
        }
      } catch (err) {
        console.warn('Server save failed:', err);
      }
    }

    if (rootDirHandle && (await ensureDirPermission(rootDirHandle))) {
      updateStatusUI('Guardando en carpeta...', 'saving');
      try {
        await writeFileToDir(rootDirHandle, ['assets', 'data'], 'portfolio-data.json', jsonStr);
        await writeFileToDir(rootDirHandle, ['assets', 'data'], 'portfolio-data.js', jsStr);
        lastSavedAt = clean.updatedAt;
        updateStatusUI('Auto-guardado: Carpeta conectada', 'active');
        return { ok: true, mode: 'fsa', updatedAt: lastSavedAt };
      } catch (err) {
        console.warn('FSA save failed:', err);
      }
    }

    updateStatusUI('Conecta carpeta para auto-guardar', 'idle');
    return { ok: false, mode: 'local-only', updatedAt: clean.updatedAt };
  }

  function persistStateToDisk(rawState, immediate = false) {
    if (immediate) {
      clearTimeout(persistTimer);
      return writeStateNow(rawState);
    }
    return new Promise((resolve) => {
      clearTimeout(persistTimer);
      persistTimer = setTimeout(async () => {
        const res = await writeStateNow(rawState);
        resolve(res);
      }, 250);
    });
  }

  function applyBodyLockToSourceHtml(sourceHtml, lockEditor = true) {
    return String(sourceHtml || '').replace(/<body([^>]*)>/i, (full, attrs) => {
      const clsMatch = attrs.match(/class="([^"]*)"/i);
      let classes = clsMatch ? clsMatch[1].split(/\s+/).filter(Boolean) : [];
      classes = classes.filter((c) => c !== 'edit-mode' && c !== 'focus-mode' && c !== 'editor-locked');
      if (!classes.includes('published-mode')) classes.push('published-mode');
      if (lockEditor) classes.push('editor-locked');
      if (clsMatch) {
        return `<body${attrs.replace(/class="[^"]*"/i, `class="${classes.join(' ')}"`)}>`;
      }
      return `<body class="${classes.join(' ')}"${attrs}>`;
    });
  }

  function makeTimestampSlug() {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}_${pad(d.getHours())}-${pad(d.getMinutes())}-${pad(d.getSeconds())}`;
  }

  function triggerHtmlDownload(htmlString, filename = 'index.html') {
    const blob = new Blob([htmlString], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function copyDirHandleClean(srcDirHandle, destDirHandle) {
    for await (const [name, handle] of srcDirHandle.entries()) {
      if (name.endsWith('.bak') || name.endsWith('.export') || name.endsWith('.tmp')) continue;
      if (handle.kind === 'directory') {
        const subDest = await destDirHandle.getDirectoryHandle(name, { create: true });
        await copyDirHandleClean(handle, subDest);
      } else if (handle.kind === 'file') {
        const file = await handle.getFile();
        const outHandle = await destDirHandle.getFileHandle(name, { create: true });
        const writable = await outHandle.createWritable();
        await writable.write(await file.arrayBuffer());
        await writable.close();
      }
    }
  }

  async function exportCleanHtml(fallbackHtmlOrGetter, rawState, filename = 'index.html', options = {}) {
    await detectLocalServer(true);
    const lockEditor = options.lockEditor !== false;
    const getFallbackHtml = () => (typeof fallbackHtmlOrGetter === 'function' ? fallbackHtmlOrGetter() : String(fallbackHtmlOrGetter || ''));

    // 1) Always sync external data files first (assets/data/portfolio-data.json + .js, 0 Base64)
    await writeStateNow(rawState);

    // 2) Local Editor Server v2.5: creates ./publish/ first, backs up ./index.html -> ./backups/, writes ./publish/index.html + assets/ + fonts/
    if (serverAvailable) {
      if (serverVersion !== '2.5') {
        throw new Error('Tu servidor local en el puerto 3000 es una versión anterior. Cierra su ventana y vuelve a abrir start-editor.bat.');
      }
      const resp = await fetch('/api/export-html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lockEditor, filename })
      });
      if (!resp.ok) {
        const errTxt = await resp.text().catch(() => '');
        throw new Error(`Error del servidor al exportar (${resp.status}): ${errTxt}`);
      }
      const data = await resp.json();
      return {
        ok: true,
        mode: 'server',
        backupPath: data.backupPath,
        publishDir: data.publishDir,
        publishIndexPath: data.publishIndexPath || './publish/index.html',
        bytes: data.bytes,
        locked: Boolean(data.locked)
      };
    }

    // 3) Without local server: if Chrome/Edge supports File System Access API, prompt to connect folder ONCE so we can create ./publish/ and ./backups/ directly!
    if (!rootDirHandle && window.showDirectoryPicker) {
      await connectProjectFolder();
    }
    if (rootDirHandle && (await ensureDirPermission(rootDirHandle))) {
      let sourceHtml = '';
      try {
        const idxHandle = await rootDirHandle.getFileHandle('index.html');
        const idxFile = await idxHandle.getFile();
        sourceHtml = await idxFile.text();
      } catch (_) {
        sourceHtml = getFallbackHtml();
      }

      // Create ./publish/ folder first
      const publishDirHandle = await rootDirHandle.getDirectoryHandle('publish', { create: true });

      // Save timestamped backup of current ./index.html into ./backups/
      const stamp = makeTimestampSlug();
      const backupName = `index-${stamp}.html`;
      await writeFileToDir(rootDirHandle, ['backups'], backupName, sourceHtml);

      // Write identical locked index.html + .nojekyll inside ./publish/ and copy clean assets/ + fonts/
      const lockedHtml = applyBodyLockToSourceHtml(sourceHtml, lockEditor);
      await writeFileToDir(publishDirHandle, [], filename, lockedHtml);
      await writeFileToDir(publishDirHandle, [], '.nojekyll', '');
      for (const folderName of ['assets', 'fonts']) {
        try {
          const srcSub = await rootDirHandle.getDirectoryHandle(folderName);
          const dstSub = await publishDirHandle.getDirectoryHandle(folderName, { create: true });
          await copyDirHandleClean(srcSub, dstSub);
        } catch (_) {}
      }

      return {
        ok: true,
        mode: 'fsa',
        backupPath: `./backups/${backupName}`,
        publishDir: './publish/',
        publishIndexPath: `./publish/${filename}`,
        bytes: lockedHtml.length,
        locked: lockEditor
      };
    }

    // 4) Static fallback (without server or connected folder): fetch clean source ./index.html and download locked copy
    let cleanSource = '';
    if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
      try {
        const r = await fetch('./index.html', { cache: 'no-store' });
        if (r.ok) {
          const txt = await r.text();
          if (txt.trim().toLowerCase().startsWith('<!doctype html>')) cleanSource = txt;
        }
      } catch (_) {}
    }
    if (!cleanSource) cleanSource = getFallbackHtml();
    const lockedHtml = applyBodyLockToSourceHtml(cleanSource, lockEditor);
    triggerHtmlDownload(lockedHtml, filename);
    return {
      ok: true,
      mode: 'download',
      bytes: lockedHtml.length,
      locked: lockEditor
    };
  }

  // Kick off auto-detection on load
  detectLocalServer();

  window.PortfolioStorage = {
    detectLocalServer,
    connectProjectFolder,
    stripBase64,
    saveExternalAsset,
    resolvePreviewSrc,
    persistStateToDisk,
    exportCleanHtml,
    isDiskAutoSaveReady: () => Boolean(serverAvailable || rootDirHandle),
    getMode: () => (serverAvailable ? 'local-server' : rootDirHandle ? 'folder' : 'browser-only')
  };
})();
