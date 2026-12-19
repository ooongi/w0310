// 햄버거 메뉴 (모든 페이지 공통)
$(document).ready(function () {
    const $overlay = $('#overlay');       // 배경 오버레이
    const $sideNav = $('.side-nav');      // 사이드 메뉴

    function openMenu() {
        $overlay.stop(true, true).fadeIn(300);
        // fadeIn 직후에 클래스를 붙여야 슬라이드 transition이 보임
        requestAnimationFrame(() => $sideNav.addClass('open'));
    }

    function closeMenu() {
        $sideNav.removeClass('open');
        $overlay.stop(true, true).fadeOut(300);
    }

    $('#menuToggle').on('click', openMenu);
    $('#closeBtn').on('click', closeMenu);

    // 메뉴 바깥(어두운 배경) 클릭 / ESC 키로 닫기
    $overlay.on('click', function (e) {
        if (e.target === this) closeMenu();
    });
    $(document).on('keydown', function (e) {
        if (e.key === 'Escape') closeMenu();
    });
});
