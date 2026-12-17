document.addEventListener('DOMContentLoaded', () => {
  // 1. Detección automática de sistema operativo para destacar la descarga recomendada
  const ua = navigator.userAgent.toLowerCase();
  const androidCard = document.getElementById('card-android');
  const windowsCard = document.getElementById('card-windows');

  if (ua.includes('android') && androidCard) {
    androidCard.classList.add('recommended');
  } else if (ua.includes('win') && windowsCard) {
    windowsCard.classList.add('recommended');
  }

  // 2. Acordeón de Preguntas Frecuentes (FAQ)
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const btn = item.querySelector('.faq-question');
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      faqItems.forEach((other) => {
        other.classList.remove('open');
        other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // 3. Feedback al hacer clic en descargar
  const toast = document.getElementById('toast');
  let toastTimer;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 4500);
  }

  document.querySelectorAll('.download-btn').forEach((btn) => {
    btn.addEventListener('click', async (e) => {
      const platform = btn.dataset.platform;
      const href = btn.getAttribute('href');

      try {
        const res = await fetch(href, { method: 'HEAD' });
        if (!res.ok) {
          e.preventDefault();
          showToast(`Coloca el instalador de ${platform} en "${href}" para habilitar la descarga directa.`);
        } else {
          showToast(`Iniciando descarga de ReproductorTV para ${platform}...`);
        }
      } catch {
        showToast(`Preparando descarga para ${platform}. Asegúrate de tener el archivo en "${href}".`);
      }
    });
  });

  // 4. Copiar URL de listas gratuitas
  document.querySelectorAll('.copy-url-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const url = btn.dataset.url;
      try {
        await navigator.clipboard.writeText(url);
        showToast('Enlace copiado al portapapeles.');
      } catch {
        showToast('No se pudo copiar automáticamente. Selecciona el enlace manualmente.');
      }
    });
  });

  // 5. Cargar versión y número de compilación dinámicamente desde version.json
  fetch('version.json', { cache: 'no-store' })
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      if (!data) return;
      const androidMeta = document.getElementById('android-version-meta');
      const windowsMeta = document.getElementById('windows-version-meta');
      if (androidMeta && data.android) {
        androidMeta.textContent = `Versión ${data.android.version} (Compilación ${data.android.build}) • Archivo .APK • Android 8.0+`;
      }
      if (windowsMeta && data.windows) {
        windowsMeta.textContent = `Versión ${data.windows.version} (Compilación ${data.windows.build}) • Instalador .MSI • Windows 10/11`;
      }
    })
    .catch(() => {});
});
