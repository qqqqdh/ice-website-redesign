# 정보통신공학과 홈페이지

성결대학교 정보통신공학과 웹프로그래밍 팀 프로젝트 시안입니다. HTML·CSS·JavaScript로 구성한 정적 웹사이트입니다.

## 실행

`index.html`을 브라우저에서 바로 엽니다. Node.js, 패키지 설치, 빌드가 필요하지 않습니다. 정적 웹 호스팅에도 그대로 올릴 수 있습니다.

## 파일 구성

- `index.html`은 학과 홈입니다. `pages/`에는 학과 소개, 입학안내, 공지사항, 열린광장, 취업안내, ABEEK 페이지가 있습니다.
- `src/style.css`는 공통 메뉴와 하위 페이지의 스타일을, `src/home.css`는 학과 홈의 배너·빠른 메뉴·공지·학사일정·활동 카드 배치를 담당합니다.
- `src/app.js`의 `menuItems`에서 모든 페이지에 공통으로 표시하는 메가 메뉴의 하위 항목과 링크를 관리합니다.
- `assets/`에는 프로젝트에서 사용해 온 캠퍼스 이미지와 교표 등이 있습니다.
- `licenses/`: 외부 디자인 자산과 관련 라이선스 고지.

## 디자인 참고

팀 디자인 자산: https://astryx-design-gallery.selbo06.chatgpt.site

## 수업 내용 적용

3·4주차의 링크, 목록, 표와 `details`·`summary`로 페이지를 구성했습니다. PC에서는 대메뉴에 마우스를 올리면 하위 항목이 열립니다. 키보드로는 대메뉴에서 Enter로 열고 Tab으로 이동하며 Escape로 닫습니다. 모바일에서는 ‘메뉴 열기’를 누른 뒤 카테고리를 선택합니다. 메뉴 전환에는 13주차의 DOM 선택과 이벤트 처리를 사용합니다.

학과와 교육과정 설명은 학교 안내를 요약했습니다. 이수체계도는 학번별 원본으로, 게시판·갤러리는 공식 목록으로 연결됩니다. 입학과 편입은 각각 입학처와 편입학 모집요강으로 연결됩니다. [학과 공식 소개](https://www.sungkyul.ac.kr/sungkyulice/4158/subview.do) · [교육안내](https://www.sungkyul.ac.kr/sungkyulice/4162/subview.do) · [ABEEK](https://www.sungkyul.ac.kr/sungkyulice/4170/subview.do)

## 수정 반영

HTML, CSS 또는 JavaScript를 수정하고 브라우저를 새로고침합니다.

## GitHub Pages 배포

배포 주소: https://qqqqdh.github.io/ice-website-redesign/

최초 한 번 저장소 Settings → Pages → Build and deployment → Source에서 **GitHub Actions**를 선택합니다. 이후 Actions → Deploy to GitHub Pages → Run workflow로 첫 배포를 실행합니다.

그다음부터는 PR이 `main` 브랜치에 병합되면 자동으로 배포됩니다. 실행 결과와 배포 링크는 Actions 및 `github-pages` 환경에서 확인할 수 있습니다.

워크플로는 `index.html`, `pages/`, 두 스타일시트, `src/app.js`, `assets/`를 배포합니다. 로컬 페이지와 파일은 상대 경로로 연결해 저장소 하위 주소에서도 동작합니다.

## GitHub Flow로 작업하기

1. 최신 `main`에서 작업별 브랜치를 만듭니다. 예: `feature/notice-list`, `fix/mobile-menu`.
2. 수정 내용을 커밋하고 작업 브랜치에 push합니다.
3. `main`을 대상으로 PR을 열고 변경 이유와 확인 결과를 적습니다.
4. `Site checks` 통과와 팀원 1명 이상의 승인을 받은 뒤 병합합니다. 수정 커밋을 추가하면 다시 검사하고 승인을 받습니다.
5. Pages 배포 성공을 확인하고 병합한 작업 브랜치를 삭제합니다.

`main` 보호 규칙은 GitHub 저장소 설정에서 관리합니다. 관리자에게도 PR·승인·필수 검사를 적용하며, 강제 push와 브랜치 삭제를 허용하지 않습니다.

PR 자동 검사는 JavaScript 문법, HTML 태그 중첩, 중복 ID, HTML에서 참조한 로컬 파일, 내부 링크와 접근성 ID 연결을 확인합니다. 화면 배치와 실제 브라우저 조작은 PR 작성자가 별도로 확인합니다.

같은 검사를 로컬에서 실행하려면 Node.js와 Python 3.10 이상이 필요합니다. 사이트를 여는 데에는 설치가 필요하지 않습니다.

```sh
node --check src/app.js
python -B -m unittest discover -s tests
python -B scripts/check_site.py
```
