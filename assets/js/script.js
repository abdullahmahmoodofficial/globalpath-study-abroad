/*
 * GlobalPath Study Abroad — Website #26 of the 100 Websites Challenge
 * Built by Abdullah Mahmood.
 *
 * Shared behaviour for all 6 pages (index, universities, services,
 * booking, about, contact). Every feature is guarded: a page simply
 * skips the features it does not contain, so one file serves the
 * whole site. No backend: bookings show an on-page confirmation only,
 * built with textContent (no innerHTML for user input).
 */
(function () {
  'use strict';

  function $(id) { return document.getElementById(id); }
  function on(el, ev, fn) { if (el) el.addEventListener(ev, fn); }

  /* --- Mobile menu ----------------------------------------------------- */
  var menuBtn = $('menuBtn'), navLinks = $('navLinks');
  on(menuBtn, 'click', function () {
    var open = navLinks.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
  });
  on(navLinks, 'click', function (e) {
    if (e.target.tagName === 'A') {
      navLinks.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }
  });

  /* --- University search: text + country + budget (universities page) -- */
  var uniSearch = $('uniSearch'), uniCountry = $('uniCountry'), uniBudget = $('uniBudget');
  var destGrid = $('destGrid'), destNote = $('destNote');
  if (destGrid && uniSearch) {
    function applyUniFilter() {
      var q = uniSearch.value.trim().toLowerCase();
      var c = uniCountry ? uniCountry.value : 'all';
      var b = uniBudget ? uniBudget.value : 'all';
      var shown = 0, total = 0;
      destGrid.querySelectorAll('.dest').forEach(function (card) {
        total++;
        var text = (card.getAttribute('data-search') || '').toLowerCase();
        var country = card.getAttribute('data-country') || '';
        var budget = card.getAttribute('data-budget') || '';
        var show = (!q || text.indexOf(q) > -1) &&
                   (c === 'all' || country === c) &&
                   (b === 'all' || budget === b);
        card.style.display = show ? '' : 'none';
        if (show) shown++;
      });
      if (destNote) {
        destNote.textContent = shown === total
          ? 'Showing all ' + total + ' destinations — tuition figures are typical estimates; exact fees vary by university.'
          : 'Showing ' + shown + ' of ' + total + ' destinations — tuition figures are typical estimates; exact fees vary by university.';
      }
    }
    uniSearch.addEventListener('input', applyUniFilter);
    on(uniCountry, 'change', applyUniFilter);
    on(uniBudget, 'change', applyUniFilter);
    applyUniFilter();
  }

  /* --- Services filter by category (services page) --------------------- */
  var svcGrid = $('svcGrid'), filterNote = $('filterNote');
  var filterBtns = document.querySelectorAll('.filter-btn');
  if (svcGrid && filterBtns.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var f = btn.getAttribute('data-filter');
        var shown = 0;
        svcGrid.querySelectorAll('.svc').forEach(function (card) {
          var cats = (card.getAttribute('data-cats') || '').split(' ');
          var show = f === 'all' || cats.indexOf(f) > -1;
          card.style.display = show ? '' : 'none';
          if (show) shown++;
        });
        if (filterNote) {
          filterNote.textContent = f === 'all'
            ? 'Showing all 6 services — your first counseling session is free.'
            : 'Showing ' + shown + ' service' + (shown === 1 ? '' : 's') + ' — your first counseling session is free.';
        }
      });
    });
  }

  /* --- Booking form + live summary + reference + WhatsApp (booking) ---- */
  var dest = 'UK';
  var destPick = $('destPick');
  var service = $('service'), counselor = $('counselor'), dateEl = $('date'), timeEl = $('time');
  var studentName = $('studentName'), phone = $('phone'), level = $('level');
  var sumDest = $('sumDest'), sumService = $('sumService'), sumCounselor = $('sumCounselor');
  var sumDate = $('sumDate'), sumTime = $('sumTime'), sumTotal = $('sumTotal');
  if (service && destPick) {
    var today = new Date();
    if (dateEl) dateEl.min = today.toISOString().split('T')[0];
    function fmtDate(v) {
      if (!v) return 'Select a date';
      var d = new Date(v + 'T00:00:00');
      return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
    }
    function update() {
      if (sumDest) sumDest.textContent = dest + (level && level.value ? ' — ' + level.value : '');
      var opt = service.options[service.selectedIndex];
      if (sumService) sumService.textContent = opt.getAttribute('data-label');
      if (sumCounselor && counselor) sumCounselor.textContent = counselor.value;
      if (sumDate && dateEl) sumDate.textContent = fmtDate(dateEl.value);
      if (sumTime && timeEl) sumTime.textContent = timeEl.value;
      if (sumTotal) {
        var val = Number(service.value);
        sumTotal.textContent = val === 0 ? 'Free' : 'Rs. ' + val.toLocaleString('en-PK');
      }
    }
    destPick.addEventListener('click', function (e) {
      if (e.target.tagName !== 'BUTTON') return;
      destPick.querySelectorAll('button').forEach(function (b) { b.classList.remove('active'); });
      e.target.classList.add('active');
      dest = e.target.getAttribute('data-dest');
      update();
    });
    [service, counselor, dateEl, timeEl, level].forEach(function (el) {
      if (el) { el.addEventListener('change', update); el.addEventListener('input', update); }
    });
    update();

    // Confirmation messages are built with DOM nodes + textContent only,
    // so anything the visitor types is shown as plain text and can never
    // inject markup into the page.
    function msgEl(tag, text) { var n = document.createElement(tag); if (text != null) n.textContent = text; return n; }
    function msgText(text) { return document.createTextNode(text); }

    var bookForm = $('bookForm');
    if (bookForm) bookForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var box = $('successBox');
      box.textContent = '';
      var waWrap = $('waWrap'), waLink = $('waLink');
      if (waWrap) waWrap.hidden = true;
      if (!studentName.value.trim() || !phone.value.trim() || !dateEl.value) {
        box.className = 'success show'; box.style.borderColor = '#d97706'; box.style.background = 'var(--amber-soft)';
        box.appendChild(msgEl('b', '⚠️ Almost there!'));
        box.appendChild(document.createElement('br'));
        box.appendChild(msgText('Please fill in your name, mobile number and a preferred date, then confirm again.'));
        box.scrollIntoView({ behavior: 'smooth', block: 'center' }); return;
      }
      // Booking reference, e.g. GP-7K2Q9A — generated in the browser only.
      var chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', ref = 'GP-';
      for (var i = 0; i < 6; i++) ref += chars[Math.floor(Math.random() * chars.length)];
      box.className = 'success show'; box.style.borderColor = '#22a06b'; box.style.background = '';
      box.appendChild(msgEl('b', '✅ Counseling session booked!'));
      box.appendChild(document.createElement('br'));
      box.appendChild(msgText('Thank you, ' + studentName.value.trim() + '! Your session for '));
      box.appendChild(msgEl('b', sumService.textContent));
      box.appendChild(msgText(' (' + dest + ') with '));
      box.appendChild(msgEl('b', counselor.value));
      box.appendChild(msgText(' is booked for '));
      box.appendChild(msgEl('b', fmtDate(dateEl.value)));
      box.appendChild(msgText(' at '));
      box.appendChild(msgEl('b', timeEl.value));
      box.appendChild(msgText('. Estimated cost: '));
      box.appendChild(msgEl('b', sumTotal.textContent));
      box.appendChild(msgText('. Your booking reference is '));
      box.appendChild(msgEl('b', ref));
      box.appendChild(msgText('.'));
      box.appendChild(document.createElement('br'));
      box.appendChild(msgText('We will call '));
      box.appendChild(msgEl('b', phone.value.trim()));
      box.appendChild(msgText(' shortly to confirm.'));
      // WhatsApp confirmation: opens a pre-filled message to the office.
      if (waWrap && waLink) {
        var msg = 'Hello GlobalPath! I would like to confirm my counseling booking ' + ref + ': ' +
          studentName.value.trim() + ' — ' + sumService.textContent + ' (' + dest + ')' +
          ' with ' + counselor.value + ' on ' + fmtDate(dateEl.value) + ' at ' + timeEl.value +
          '. Estimated cost: ' + sumTotal.textContent + '.';
        waLink.href = 'https://wa.me/923009876543?text=' + encodeURIComponent(msg);
        waWrap.hidden = false;
      }
      box.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  /* --- Contact form (contact page): on-page confirmation only ---------- */
  var contactForm = $('contactForm'), contactResult = $('contactResult');
  if (contactForm && contactResult) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      contactResult.textContent = '';
      var name = $('cName').value.trim(), ph = $('cPhone').value.trim(), msg = $('cMsg').value.trim();
      if (!name || !ph || !msg) {
        contactResult.className = 'success show'; contactResult.style.borderColor = '#d97706';
        contactResult.textContent = 'Please fill in your name, mobile number and message.';
        return;
      }
      contactResult.className = 'success show'; contactResult.style.borderColor = '#22a06b';
      var b = document.createElement('b'); b.textContent = '✅ Message received — thank you, ' + name + '! ';
      contactResult.appendChild(b);
      contactResult.appendChild(document.createTextNode('We will reply to ' + ph + ' during office hours. For quick answers, call 0300 987 6543.'));
    });
  }

  /* --- FAQ accordion (about page) -------------------------------------- */
  document.querySelectorAll('.faq-item button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.parentElement, wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(function (i) {
        i.classList.remove('open');
        i.querySelector('button').setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) { item.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); }
    });
  });

  /* --- Highlight today's hours (contact page) --------------------------- */
  var day = new Date().getDay();
  document.querySelectorAll('#hoursTable tr[data-day]').forEach(function (tr) {
    if (Number(tr.getAttribute('data-day')) === day) {
      tr.classList.add('today');
      tr.cells[0].innerHTML += ' · <small>Today</small>'; // static label only, no user input
    }
  });

  /* --- Hero status: "Office Open Now" only during the office's own ---- */
  /* opening hours (see the hours table). Times are minutes after      */
  /* midnight: 9:00=540, 19:00=1140, Fri break 13:00=780 to 15:00=900, */
  /* Sunday closed.                                                    */
  function officeOpenAt(d) {
    var mins = d.getHours() * 60 + d.getMinutes(), dow = d.getDay();
    function within(a, b) { return mins >= a && mins < b; }
    if (dow === 0) return false;                                  // Sunday closed
    if (dow === 5) return within(540, 780) || within(900, 1140);  // Friday 9–1 and 3–7
    return within(540, 1140);                                     // Mon–Thu & Sat 9:00 AM – 7:00 PM
  }
  var statusTitle = $('statusTitle'), statusDot = $('statusDot');
  if (statusTitle && statusDot) {
    function updateStatus() {
      var open = officeOpenAt(new Date());
      statusTitle.textContent = open ? 'Office Open Now' : 'Office Closed — Book Online';
      statusDot.classList.toggle('closed', !open);
    }
    updateStatus();
    setInterval(updateStatus, 60000);
  }
})();
