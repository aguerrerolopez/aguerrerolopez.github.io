(() => {
  const root = document.documentElement;
  const theme = document.querySelector('.theme');
  function applyTheme(dark) {
    root.dataset.theme = dark ? 'dark' : 'light';
    theme.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  }
  applyTheme(root.dataset.theme === 'dark');
  theme.addEventListener('click', () => {
    applyTheme(root.dataset.theme !== 'dark');
    try { localStorage.setItem('agl-theme', root.dataset.theme); } catch (error) {}
  });

  const menu = document.querySelector('.menu');
  const nav = document.querySelector('#navigation');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
  }
  menu.addEventListener('click', () => {
    setMenu(!nav.classList.contains('open'));
    if (nav.classList.contains('open')) nav.querySelector('a').focus();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      setMenu(false);
      menu.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!event.target.closest('.menu')) setMenu(false);
  });
  document.addEventListener('focusin',event => {
    if(!event.target.closest('.topbar')) setMenu(false);
  });

  const dialog = document.querySelector('#figure-view');
  document.querySelectorAll('[data-figure]').forEach(link => {
    link.addEventListener('click', event => {
      if (!dialog.showModal || event.metaKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();
      const image = dialog.querySelector('img');
      image.src = link.href;
      image.alt = link.querySelector('img').alt;
      dialog.querySelector('p').textContent = image.alt + ' ' + link.dataset.credit + '.';
      dialog.querySelector('[data-full-image]').href = link.href;
      const source = dialog.querySelector('[data-source-link]');
      source.hidden = !link.dataset.source;
      if (link.dataset.source) source.href = link.dataset.source;
      dialog.showModal();
    });
  });
  dialog.addEventListener('click', event => {
    if(event.target !== dialog) return;
    const {left,right,top,bottom} = dialog.getBoundingClientRect();
    if(event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.close();
  });
  document.querySelectorAll('[data-panel]').forEach(button => {
    button.addEventListener('click', () => {
      const show = button.getAttribute('aria-expanded') !== 'true';
      button.closest('.paper').querySelectorAll('[data-panel]').forEach(current => {
        const open = current === button && show;
        current.setAttribute('aria-expanded', String(open));
        document.getElementById(current.getAttribute('aria-controls')).hidden = !open;
      });
    });
  });
  document.querySelectorAll('[data-copy]').forEach(button => {
    button.addEventListener('click', async () => {
      const paragraph = button.parentNode.querySelector('p');
      try {
        await navigator.clipboard.writeText(paragraph.innerText);
        button.textContent = 'Copied';
      } catch (error) {
        const range = document.createRange();
        range.selectNodeContents(paragraph);
        window.getSelection().removeAllRanges();
        window.getSelection().addRange(range);
        button.textContent = 'Citation selected';
      }
      setTimeout(() => {button.textContent = 'Copy citation';}, 1800);
    });
  });

  const topics = document.querySelector('.topics');
  if (!topics) return;
  const buttons = [...topics.querySelectorAll('[data-topic]')];
  const input = document.querySelector('.filters input');
  const select = document.querySelector('.filters select');
  const status = document.querySelector('main [role=status]');
  const empty = document.querySelector('#no-results');
  const normalize = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  const records = [...document.querySelectorAll('.paper')].map(row => ({
    row,
    hasDataset: !!row.querySelector('.dataset-link'),
    tags: row.dataset.topics.split(' '),
    text: input ? normalize(row.textContent) : ''
  }));

  function filter() {
    const requested = location.hash.slice(1);
    const topic = buttons.some(b => b.dataset.topic === requested) ? requested : topics.dataset.default;
    buttons.forEach(b => b.setAttribute('aria-pressed', b.dataset.topic === topic));
    const words = input ? normalize(input.value).split(' ') : [];
    const type = select ? select.value : '';
    let count = 0;
    records.forEach(({row, tags, hasDataset, text}) => {
      const matches = topic === 'all' || tags.includes(topic) || (topic === 'selected' && row.hasAttribute('data-featured'));
      const typeMatches = type === 'Datasets' ? hasDataset : !type || type === row.dataset.type;
      row.hidden = !matches || !typeMatches || !words.every(word => text.includes(word));
      if (!row.hidden) count++;
    });
    document.querySelectorAll('.year').forEach(year => {
      year.hidden = !year.querySelector('.paper:not([hidden])');
    });
    if (empty) empty.hidden = count > 0;
    status.textContent = count + (count === 1 ? ' result' : ' results');
  }

  function choose(topic) {
    const url = new URL(location.href);
    url.hash = topic === topics.dataset.default ? '' : topic;
    if (url.href !== location.href) history.pushState(null, '', url);
    filter();
  }
  buttons.forEach(button => button.addEventListener('click', () => choose(button.dataset.topic)));
  if (input) {
    input.addEventListener('input', filter);
    select.addEventListener('change', filter);
    document.querySelector('[data-reset]').addEventListener('click', () => {
      input.value = select.value = '';
      choose(topics.dataset.default);
      input.focus();
    });
  }
  window.addEventListener('hashchange', filter);
  window.addEventListener('pageshow', filter);
  filter();
  topics.hidden = false;
})();
