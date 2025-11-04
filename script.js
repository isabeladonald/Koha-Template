
(function($){
  $(function(){

    function cleanUserDropdown(){
      var userToggle = $('#user-menu.nav-link.dropdown-toggle');

      var dropdown = userToggle.closest('.nav-item').find('.dropdown-menu');
      if (!dropdown.length) {
        dropdown = userToggle.next('.dropdown-menu');
      }
      if (!dropdown.length) return false;

      // Mantém apenas os links de "Minha conta" e "Sair"
      dropdown.find('a').each(function(){
        var $a = $(this);
        var href = ($a.attr('href') || '').toLowerCase();
        var text = ($a.text() || '').trim().toLowerCase();

        var isLogout = href.includes('logout') || text === 'sair' || text === 'logout';
        var isMinhaConta = text.includes('minha conta') || href.includes('members') || href.includes('user');

        // Remove tudo que não for "Sair" nem "Minha conta"
        if (!isLogout && !isMinhaConta) {
          $a.remove();
        }
      });

      // Remove divisores extras
      dropdown.find('.dropdown-divider, .dropdown-header').remove();

      // Se não existir o link de logout, adiciona um padrão
      if (!dropdown.find('a').filter(function(){ 
            var h = ($(this).attr('href')||'').toLowerCase(); 
            var t = ($(this).text()||'').trim().toLowerCase(); 
            return h.includes('logout') || t === 'sair' || t === 'logout';
          }).length) {
        dropdown.append('<a class="dropdown-item text-danger" href="/cgi-bin/koha/mainpage.pl?logout.x=1">Sair</a>');
      }

      return true;
    }

    if (!cleanUserDropdown()) {
      var tries = 0;
      var iv = setInterval(function(){
        tries++;
        if (cleanUserDropdown() || tries > 20) {
          clearInterval(iv);
        }
      }, 300);
    }

    var observer = new MutationObserver(function(){
      cleanUserDropdown();
    });
    observer.observe(document.body, { childList: true, subtree: true });

  });
})(jQuery);
