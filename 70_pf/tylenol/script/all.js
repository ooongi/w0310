// 메인 페이지 전체 스크롤 / 슬라이드 (Swiper 플러그인 사용)
// - 세로: sec1 → section2 → sec3 → footer
// - 가로: sec1, sec3 내부 슬라이드
// - section2: 3단계 장면 전환
// 마우스 휠, 키보드, 터치(스와이프) 모두 지원
document.addEventListener("DOMContentLoaded", () => {
    const section2 = document.getElementById("section2");

    // 내부 슬라이드가 끝에 닿으면 바깥(세로) 슬라이드로 넘어가도록 하는 공통 휠 설정
    const innerWheel = {
        releaseOnEdges: true,
        thresholdDelta: 10,
        thresholdTime: 600,
    };

    // ===== Section1 : 가로 슬라이드 =====
    const sec1Swiper = new Swiper(".sec1_slider", {
        nested: true,
        speed: 700,
        mousewheel: innerWheel,
        keyboard: { enabled: true, onlyInViewport: true },
        pagination: { el: ".sec1_slider .swiper-pagination", clickable: true },
    });

    // ===== Section2 : 3단계 장면 (fade) =====
    const sec2Swiper = new Swiper(".sec2_steps", {
        nested: true,
        direction: "vertical",
        effect: "fade",
        fadeEffect: { crossFade: true },
        speed: 800,
        allowTouchMove: true,
        mousewheel: innerWheel,
        on: {
            // 단계에 따라 section2에 step-0 / step-1 / step-2 클래스를 붙여
            // 배경·제품 위치를 CSS(반응형)로 제어
            slideChange(swiper) {
                section2.classList.remove("step-0", "step-1", "step-2");
                section2.classList.add("step-" + swiper.activeIndex);
            },
        },
    });

    // ===== Section3 : 가로 슬라이드 =====
    const sec3Swiper = new Swiper(".sec3_slider", {
        nested: true,
        speed: 700,
        mousewheel: innerWheel,
        pagination: { el: ".sec3_slider .swiper-pagination", clickable: true },
    });

    // ===== 전체 세로 슬라이드 =====
    new Swiper(".main-swiper", {
        direction: "vertical",
        slidesPerView: "auto", // footer는 내용 높이만큼만
        speed: 800,
        mousewheel: { thresholdDelta: 10, thresholdTime: 600 },
        keyboard: { enabled: true },
        on: {
            init: syncInnerWheel,
            slideChange: syncInnerWheel,
            reachEnd: syncInnerWheel,
            fromEdge: syncInnerWheel,
        },
    });

    // 지금 보이는 섹션의 내부 슬라이드만 휠에 반응하도록
    // (예: footer에서 위로 휠 → sec3 내부가 아니라 섹션 전체가 이동)
    function syncInnerWheel(main) {
        // footer는 화면보다 낮아서 activeIndex가 sec3에 머무르므로 isEnd로 판단
        const activeId = main.isEnd ? "footer" : main.slides[main.activeIndex].id;
        const inner = { sec1: sec1Swiper, section2: sec2Swiper, sec3: sec3Swiper };
        Object.entries(inner).forEach(([id, sw]) => {
            sw.mousewheel[id === activeId ? "enable" : "disable"]();
        });
    }
});
