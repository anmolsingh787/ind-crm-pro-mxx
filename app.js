/* ============================================================
   IndCRM Pro — App Scripts
   ============================================================ */

(function () {
  'use strict';

  // ---- Sidebar toggle (mobile) ----
  var sidebar    = document.getElementById('sidebar');
  var menuToggle = document.getElementById('menuToggle');

  if (menuToggle && sidebar) {
    menuToggle.addEventListener('click', function () {
      sidebar.classList.toggle('open');
    });

    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', function (e) {
      if (
        sidebar.classList.contains('open') &&
        !sidebar.contains(e.target) &&
        e.target !== menuToggle
      ) {
        sidebar.classList.remove('open');
      }
    });
  }

  // ---- Task checkbox: strike-through on complete ----
  var taskItems = document.querySelectorAll('.task-item input[type="checkbox"]');
  taskItems.forEach(function (checkbox) {
    checkbox.addEventListener('change', function () {
      var label = this.closest('.task-item').querySelector('.task-title');
      if (label) {
        label.style.textDecoration = this.checked ? 'line-through' : '';
        label.style.color = this.checked ? 'var(--color-muted)' : '';
      }
    });
  });

  // ---- "New Deal" button feedback ----
  var newDealBtn = document.getElementById('newDealBtn');
  if (newDealBtn) {
    newDealBtn.addEventListener('click', function () {
      this.textContent = '✓ Deal added!';
      this.style.background = 'var(--color-green)';
      var btn = this;
      setTimeout(function () {
        btn.textContent = '+ New Deal';
        btn.style.background = '';
      }, 2000);
    });
  }

  // ---- "Add Task" button feedback ----
  var addTaskBtn = document.getElementById('addTaskBtn');
  if (addTaskBtn) {
    addTaskBtn.addEventListener('click', function () {
      this.textContent = '✓ Added!';
      var btn = this;
      setTimeout(function () {
        btn.textContent = '+ Add Task';
      }, 2000);
    });
  }

  // ---- Animate pipeline bars on load ----
  var bars = document.querySelectorAll('.stage-bar');
  bars.forEach(function (bar) {
    var target = bar.style.width;
    bar.style.width = '0';
    setTimeout(function () {
      bar.style.width = target;
    }, 100);
  });
})();
