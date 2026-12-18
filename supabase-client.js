(() => {
  const db = window.getJarrebSupabase?.();
  window.jarrebAuth = {
    client: db,
    async user() {
      if (!db) return null;
      const { data, error } = await db.auth.getUser();
      if (error) throw error;
      return data.user;
    },
    async saveProgress(challengeId, answers) {
      if (!db) return false;
      const { data: { user }, error: userError } = await db.auth.getUser();
      if (userError) throw userError;
      if (!user) return false;
      const { error } = await db.from('challenge_progress').upsert({
        user_id: user.id,
        challenge_id: challengeId,
        answers,
        completed: Boolean(answers.completed),
        updated_at: answers.savedAt || new Date().toISOString()
      }, { onConflict: 'user_id,challenge_id' });
      if (error) throw error;
      return true;
    },
    async getProgress() {
      if (!db) return null;
      const { data: { user }, error: userError } = await db.auth.getUser();
      if (userError) throw userError;
      if (!user) return null;
      const { data, error } = await db.from('challenge_progress')
        .select('challenge_id,answers,completed,updated_at')
        .eq('user_id', user.id);
      if (error) throw error;
      return Object.fromEntries(data.map(row => [row.challenge_id, {
        ...row.answers, completed: row.completed, savedAt: row.updated_at
      }]));
    },
    async removeProgress(challengeId) {
      if (!db) return;
      const { data: { user }, error: userError } = await db.auth.getUser();
      if (userError) throw userError;
      if (!user) return;
      const { error } = await db.from('challenge_progress').delete()
        .eq('user_id', user.id).eq('challenge_id', challengeId);
      if (error) throw error;
    },
    async importLocalProgress() {
      if (!db) return;
      if (!db) return;
      const { data: { user }, error: userError } = await db.auth.getUser();
      if (userError) throw userError;
      if (!user) return;
      const rows = [];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (!key?.startsWith('jarreb-challenge-')) continue;
        try {
          const answers = JSON.parse(localStorage.getItem(key));
          if (answers && Object.keys(answers).length) rows.push({
            user_id: user.id, challenge_id: key.slice('jarreb-challenge-'.length),
            answers, completed: Boolean(answers.completed), updated_at: answers.savedAt || new Date().toISOString()
          });
        } catch { /* Ignore corrupt browser-local records. */ }
      }
      if (rows.length) {
        const { error } = await db.from('challenge_progress').upsert(rows, { onConflict: 'user_id,challenge_id', ignoreDuplicates: true });
        if (error) throw error;
      }
    }
  };
})();
