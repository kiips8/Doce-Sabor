// Faz os blocos aparecerem quando entram na tela
const observador = new IntersectionObserver((itens) => {
  itens.forEach((item) => {
    if (item.isIntersecting) {
      item.target.classList.add('visivel');
      observador.unobserve(item.target);
      setTimeout(() => item.target.classList.add('pronto'), 1500);
    }
  });
}, { threshold: 0.15 });

// Cada bloco vem de um lado, com atraso escalonado
const colunas = window.innerWidth > 900 ? 4 : 1;
document.querySelectorAll('.cards').forEach((grupo) => {
  grupo.querySelectorAll('.reveal').forEach((el, i) => {
    el.classList.add(i % 2 === 0 ? 'da-esquerda' : 'da-direita');
    el.style.transitionDelay = (i % colunas) * 0.12 + 's';
  });
});

document.querySelectorAll('.reveal').forEach((el) => observador.observe(el));

// Barra de progresso e efeito no topo ao rolar
const barra = document.querySelector('.barra');
const conteudo = document.querySelector('.hero-conteudo');

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  const total = document.documentElement.scrollHeight - window.innerHeight;
  barra.style.width = (y / total) * 100 + '%';

  if (y < 700) {
    conteudo.style.transform = 'translateY(' + y * 0.3 + 'px)';
    conteudo.style.opacity = Math.max(0, 1 - y / 500);
  }
});
