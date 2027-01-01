// Reveal on scroll
(function () {
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.rv').forEach(function (el) { io.observe(el); });

  // Mobile nav
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('open'); burger.classList.remove('open');
      });
    });
  }

  // Quote form -> mailto handoff (no backend required). Nothing reaches the office until the
  // visitor presses Send in their own email app, so the page says so and offers two other ways.
  var form = document.getElementById('quoteform');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = Object.fromEntries(new FormData(form).entries());
      if (d.rcs_website) return; // honeypot
      var to = form.getAttribute('data-to') || '';
      var subject = 'Estimate request — ' + (d.service || 'General') + ' — ' + (d.name || '');
      var body =
        'Name: ' + (d.name || '') + '\n' +
        'Phone: ' + (d.phone || '') + '\n' +
        'Email: ' + (d.email || '') + '\n' +
        'Project location: ' + (d.location || '') + '\n' +
        'Service needed: ' + (d.service || '') + '\n\n' +
        'Details:\n' + (d.message || '');
      window.location.href = 'mailto:' + to + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      var panel = document.getElementById('quotenext');
      if (!panel) {
        panel = document.createElement('div');
        panel.id = 'quotenext';
        panel.className = 'formok';
        panel.setAttribute('role', 'status');
        form.appendChild(panel);
      }
      panel.innerHTML = '<p>One more step: press Send in the email that just opened. We do not have your request until you do.</p>' +
        '<p style="font-weight:400">No email opened? Call <a href="tel:+12817856877">(281) 785-6877</a>, or copy your request and email it to <a href="mailto:' + to + '">' + to + '</a>.</p>' +
        '<button type="button" class="btn btn-primary" id="quotecopy">Copy my request</button>';
      document.getElementById('quotecopy').addEventListener('click', function () {
        var btn = document.getElementById('quotecopy');
        var done = function () { btn.textContent = 'Copied'; };
        var failed = function () { btn.textContent = 'Could not copy. Please call us.'; };
        if (!navigator.clipboard) { failed(); return; }
        navigator.clipboard.writeText(body).then(done, failed);
      });
      panel.scrollIntoView({ block: 'nearest' });
    });
  }

  // Footer year
  var y = document.getElementById('yr');
  if (y) y.textContent = new Date().getFullYear();
})();
