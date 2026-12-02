const menuButton = document.getElementById("menu-button");
const menuLabel = menuButton.querySelector(".menu-label") || menuButton;
const navigation = document.getElementById("site-nav");
const header = document.querySelector(".site-header");
const mobile = window.matchMedia("(max-width: 860px)");

const menuItems = {
  "department.html": `
    <li><a href="#introduction">학과소개</a>
      <ul>
        <li><a href="#major">전공소개</a></li>
        <li><a href="#objectives">교육목표</a></li>
        <li><a href="https://www.youtube.com/watch?v=Dbmnn6h9Y0Y">정통 소개영상</a></li>
      </ul>
    </li>
    <li><a href="#greeting">학과장 인사말</a></li>
    <li><a href="#history">학과연혁</a></li>
    <li><a href="#education">교육안내</a>
      <ul>
        <li><a href="#education-guide">교육안내</a>
          <ul>
            <li><a href="#tracks">전공트랙</a></li>
            <li><a href="#curriculum">이수체계도</a></li>
            <li><a href="#credits">최저이수요구학점표</a></li>
          </ul>
        </li>
        <li><a href="https://www.sungkyul.ac.kr/sungkyulice/4169/subview.do">강의시간표</a></li>
        <li><a href="https://www.sungkyul.ac.kr/sungkyulice/8924/subview.do">비교과 프로그램</a></li>
      </ul>
    </li>
    <li><a href="#faculty">교수진 소개</a>
      <ul>
        <li><a href="https://www.sungkyul.ac.kr/sungkyulice/7201/subview.do">교수진 소개</a></li>
        <li><a href="https://www.sungkyul.ac.kr/sungkyulice/7203/subview.do">퇴임 교수님</a></li>
      </ul>
    </li>
    <li><a href="#directions">찾아오시는 길</a></li>`,
  "admissions.html": `
    <li><a href="https://ipsi.sungkyul.ac.kr/main">입학</a></li>
    <li><a href="https://ipsi.sungkyul.ac.kr/10000016">편입</a></li>`,
  "notices.html": `
    <li><a href="https://www.sungkyul.ac.kr/sungkyulice/4167/subview.do">학과공지사항</a></li>
    <li><a href="https://www.sungkyul.ac.kr/sungkyulice/4168/subview.do">취업공지사항</a></li>
    <li><a href="https://www.sungkyul.ac.kr/sungkyulice/6043/subview.do">교내외 활동안내</a></li>`,
  "community.html": `
    <li><a href="https://www.sungkyul.ac.kr/sungkyulice/6632/subview.do">자유게시판</a></li>
    <li><a href="#gallery">갤러리</a>
      <ul>
        <li><a href="https://www.sungkyul.ac.kr/sungkyulice/6634/subview.do">학과행사</a></li>
        <li><a href="https://www.sungkyul.ac.kr/sungkyulice/7148/subview.do">학술대회·공모전</a></li>
      </ul>
    </li>
    <li><a href="https://www.sungkyul.ac.kr/sungkyulice/6637/subview.do">우수학생 소감문</a></li>
    <li><a href="https://www.sungkyul.ac.kr/sungkyulice/11219/subview.do">졸업작품</a></li>
    <li><a href="https://www.sungkyul.ac.kr/sungkyulice/6648/subview.do">수상실적</a></li>`,
  "careers.html": `
    <li><a href="#career-fields">졸업 후 진로</a></li>
    <li><a href="https://www.sungkyul.ac.kr/sungkyulice/6644/subview.do">자랑스러운 동문</a></li>
    <li><a href="#employment">졸업생 취업</a></li>`,
  "abeek.html": `
    <li><a href="#accreditation">소개</a>
      <ul>
        <li><a href="#purpose">목적</a></li>
        <li><a href="#benefits">효과</a></li>
      </ul>
    </li>
    <li><a href="https://www.sungkyul.ac.kr/sungkyulice/4171/subview.do">공지사항</a></li>
    <li><a href="#archive">역대 이수체계도</a></li>`,
};

let activeButton = null;
let pinned = false;

function showPanel(button, keepOpen = false) {
  if (activeButton && activeButton !== button) {
    activeButton.setAttribute("aria-expanded", "false");
    activeButton.nextElementSibling.hidden = true;
  }
  activeButton = button;
  pinned = Boolean(button) && keepOpen;
  if (button) {
    button.setAttribute("aria-expanded", "true");
    button.nextElementSibling.hidden = false;
  }
}

function setMenu(open) {
  navigation.classList.toggle("is-open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuLabel.textContent = open ? "메뉴 닫기" : "메뉴 열기";
  if (!open) showPanel(null);
}

// 각 페이지의 기본 링크를 패널 안의 ‘전체 보기’ 링크로 재사용한다.
for (const link of navigation.querySelectorAll("a")) {
  const file = link.href.split("/").pop();
  const group = document.createElement("div");
  group.className = "nav-group";
  const button = document.createElement("button");
  button.type = "button";
  button.className = "mega-toggle";
  button.textContent = link.textContent;
  if (link.hasAttribute("aria-current")) button.classList.add("current");

  const panel = document.createElement("div");
  panel.className = "mega-panel";
  panel.id = "menu-" + file.replace(".html", "");
  panel.hidden = true;
  button.setAttribute("aria-expanded", "false");
  button.setAttribute("aria-controls", panel.id);
  panel.innerHTML = '<div class="wrap mega-inner"><ul class="mega-links">' + menuItems[file] + '</ul></div>';
  for (const item of panel.querySelectorAll('a[href^="#"]')) {
    item.href = link.href + item.getAttribute("href");
  }

  link.replaceWith(group);
  link.className = "mega-overview";
  const hint = document.createElement("small");
  hint.textContent = "전체 보기";
  link.append(" ", hint);
  panel.firstElementChild.prepend(link);
  group.append(button, panel);

  button.addEventListener("pointerenter", function (event) {
    if (!mobile.matches && event.pointerType === "mouse" && activeButton !== button) {
      showPanel(button);
    }
  });
  button.addEventListener("click", function () {
    showPanel(activeButton === button && pinned ? null : button, true);
  });
  button.addEventListener("keydown", function (event) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      showPanel(button, true);
      link.focus();
    }
  });
  group.addEventListener("focusout", function (event) {
    if (!mobile.matches && activeButton === button && !group.contains(event.relatedTarget)) {
      showPanel(null);
    }
  });
}

menuButton.addEventListener("click", function () {
  setMenu(menuButton.getAttribute("aria-expanded") === "false");
});
navigation.addEventListener("click", function (event) {
  if (event.target.closest("a")) setMenu(false);
});
header.addEventListener("focusout", function (event) {
  if (event.relatedTarget && !header.contains(event.relatedTarget)) setMenu(false);
});
header.addEventListener("pointerleave", function (event) {
  if (!mobile.matches && event.pointerType === "mouse" && !pinned &&
      !activeButton?.nextElementSibling.contains(document.activeElement)) showPanel(null);
});
document.addEventListener("pointerdown", function (event) {
  if (!header.contains(event.target)) setMenu(false);
});
document.addEventListener("keydown", function (event) {
  if (event.key !== "Escape") return;
  if (activeButton) {
    const button = activeButton;
    const restoreFocus = navigation.contains(document.activeElement);
    showPanel(null);
    if (restoreFocus) button.focus();
  } else if (menuButton.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menuButton.focus();
  }
});
mobile.addEventListener("change", function () { setMenu(false); });
header.classList.add("menu-ready");

const noticeTabs = document.querySelector("#notices .tabs");
if (noticeTabs) {
  const tabs = Array.from(noticeTabs.querySelectorAll('[role="tab"]'));
  function selectTab(selected) {
    for (const tab of tabs) {
      const active = tab === selected;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      document.getElementById(tab.getAttribute("aria-controls")).hidden = !active;
    }
  }
  tabs.forEach(function (tab, index) {
    const panel = document.getElementById(tab.getAttribute("aria-controls"));
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", tab.id);
    tab.addEventListener("click", function () { selectTab(tab); });
    tab.addEventListener("keydown", function (event) {
      let next;
      if (event.key === "ArrowRight") next = tabs[(index + 1) % tabs.length];
      if (event.key === "ArrowLeft") next = tabs[(index - 1 + tabs.length) % tabs.length];
      if (event.key === "Home") next = tabs[0];
      if (event.key === "End") next = tabs[tabs.length - 1];
      if (next) {
        event.preventDefault();
        selectTab(next);
        next.focus();
      }
    });
  });
  selectTab(tabs[0]);
  noticeTabs.hidden = false;
}
