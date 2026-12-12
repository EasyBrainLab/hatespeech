// Hilfsfunktionen für alle Seiten
window.H = {
  // Adresse der Schüler-Seite, egal wo die Website liegt (GitHub Pages oder lokal)
  studentUrl() {
    // Online (GitHub Pages): eigene Adresse. Als Datei vom Laptop geöffnet: Adresse aus config.js.
    const online = location.protocol.startsWith('http') && !['localhost', '127.0.0.1'].includes(location.hostname);
    const base = online || !(window.CONFIG && CONFIG.websiteUrl) ? location.href : CONFIG.websiteUrl.replace(/\/?$/, '/');
    return new URL('schueler.html', base).href.split('#')[0];
  },
  qrSvg(url) {
    const qr = qrcode(0, 'M');
    qr.addData(url);
    qr.make();
    return qr.createSvgTag({ cellSize: 8, margin: 2, scalable: true });
  },
  esc(s) {
    return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  },
};
