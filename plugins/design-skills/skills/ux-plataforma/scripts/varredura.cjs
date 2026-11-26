// Varre páginas atrás de detalhes de "feito à mão": caixas lado a lado que começam juntas e terminam
// desencontradas por poucos pixels, selects sem seta, e conteúdo saindo da tela na largura.
// Ajustar para outro projeto: listas de rotas (visitante, aluno, empresa) e as funções de login em run().
const { chromium } = require(process.env.PW);
const fs = require('fs');
(async () => {
  const out = process.argv[2];
  const W = +(process.argv[3] || 1512), H = +(process.argv[4] || 747);
  const visitante = ['/', '/aluno', '/talentos', '/servicos', '/vagas', '/freelas', '/portfolios', '/publicar', '/login', '/empresa/cadastro', '/empresa/entrar', '/cadastro', '/esqueci-senha'];
  const aluno = ['/aluno', '/perfil/completar', '/minhas-candidaturas', '/minhas-propostas', '/meus-servicos', '/preferencias', '/notificacoes', '/vagas', '/freelas'];
  const empresa = ['/empresa/painel', '/publicar', '/talentos', '/servicos'];
  const b = await chromium.launch();
  const report = [];
  async function run(nome, rotas, login) {
    for (const tema of ['light', 'dark']) {
      const ctx = await b.newContext({ viewport: { width: W, height: H } });
      await ctx.addInitScript(t => { try { localStorage.setItem('cj-theme', t); } catch {} }, tema);
      const p = await ctx.newPage();
      if (login) await login(p);
      for (const r of rotas) {
        await p.goto('http://localhost:5173' + r, { waitUntil: 'networkidle' }).catch(() => {}); await p.waitForTimeout(900);
        // revela tudo para medir o estado final
        await p.evaluate(() => document.querySelectorAll('[data-reveal]').forEach(e => e.classList.add('is-in')));
        await p.waitForTimeout(700);
        const achados = await p.evaluate(() => {
          const res = [];
          const boxy = el => { const c = getComputedStyle(el); return (parseFloat(c.borderTopWidth) > 0 && c.borderTopStyle !== 'none' && c.borderTopColor !== 'rgba(0, 0, 0, 0)') || (c.backgroundColor !== 'rgba(0, 0, 0, 0)' && c.backgroundColor !== 'transparent'); };
          const name = el => (el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : ''));
          const cards = [...document.querySelectorAll('main *, #conteudo *')].filter(el => {
            const c = getComputedStyle(el); const r = el.getBoundingClientRect();
            return r.width > 140 && r.height > 70 && parseFloat(c.borderTopLeftRadius) >= 8 && boxy(el) && c.visibility !== 'hidden' && c.position !== 'fixed';
          });
          for (let i = 0; i < cards.length; i++) for (let j = i + 1; j < cards.length; j++) {
            const x = cards[i], y = cards[j];
            if (x.contains(y) || y.contains(x)) continue;
            const a = x.getBoundingClientRect(), c = y.getBoundingClientRect();
            if (Math.abs(a.top - c.top) > 2) continue;
            const gap = a.right <= c.left ? c.left - a.right : c.right <= a.left ? a.left - c.right : -1;
            if (gap < 0 || gap > 80) continue;
            const d = Math.round(Math.abs(a.bottom - c.bottom));
            if (d >= 2 && d <= 400) res.push(`pé desencontrado ${d}px: ${name(x)} × ${name(y)} y=${Math.round(a.top + scrollY)}`);
          }
          for (const s of document.querySelectorAll('select')) {
            const c = getComputedStyle(s); const r = s.getBoundingClientRect();
            if (r.width && c.appearance === 'none' && c.backgroundImage === 'none') res.push(`select sem seta: ${name(s.parentElement)} > select[name=${s.name}]`);
          }
          if (document.documentElement.scrollWidth > innerWidth + 1) res.push(`rolagem lateral: ${document.documentElement.scrollWidth}px`);
          return [...new Set(res)];
        });
        for (const a of achados) report.push(`${nome} ${tema} ${r}: ${a}`);
      }
      await ctx.close();
    }
  }
  await run('visitante', visitante);
  await run('aluno', aluno, async p => { await p.goto('http://localhost:5173/aluno?sso_token=mock-op50k', { waitUntil: 'networkidle' }); await p.waitForTimeout(1200); });
  await run('empresa', empresa, async p => {
    await p.goto('http://localhost:5173/login', { waitUntil: 'networkidle' });
    await p.fill('input[type=email]', process.env.TESTE_EMAIL || ''); await p.fill('input[type=password]', process.env.TESTE_SENHA || '');   // login de teste do SEU ambiente local
    await p.getByRole('button', { name: /^Entrar/ }).last().click(); await p.waitForTimeout(2500);
  });
  fs.writeFileSync(`${out}/varredura-${W}.txt`, report.join('\n'));
  console.log(report.length ? report.join('\n') : 'nada encontrado');
  await b.close();
})();
