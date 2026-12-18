(() => {
  const db = window.getJarrebSupabase?.();
  if (!db) return;
  db.auth.getUser().then(({ data: { user } }) => {
    if (!user) return;
    document.querySelectorAll('a[href="login.html"],a[href="/login"]').forEach(link => {
      link.textContent = 'تسجيل الخروج';
      link.href = '#logout';
      link.addEventListener('click', async event => {
        event.preventDefault();
        const { error } = await db.auth.signOut();
        if (!error) location.href = 'index.html';
      });
    });
  }).catch(error => console.error('Could not read account session', error));
})();
