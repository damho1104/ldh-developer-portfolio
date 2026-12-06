# 이담호 포트폴리오

[포트폴리오 웹사이트](https://damho1104.github.io/ldh-developer-portfolio/)

실무 프로젝트 4개, 개인 프로젝트 4개, 오픈소스 기여 저장소 7개를 각각 독립 페이지에서 보는 한국어 정적 사이트입니다. 사례별로 목적, 맡은 작업, 확인 근거, 구조도, 설계의 장단점을 담았습니다. 각 프로젝트 페이지는 프로젝트별 한 줄 요약으로 시작하며 첫 사례가 기본으로 열립니다. 다른 항목을 선택하면 해당 프로젝트 하나의 구조도와 설계 설명을 보여줍니다. 라이트와 다크 모드는 운영체제나 브라우저의 색상 설정에 따라 자동으로 적용됩니다.

## 실행

Node.js가 있는 환경에서 아래 명령을 실행하면 `dist/index.html`, `dist/work/index.html`, `dist/personal/index.html`, `dist/open-source/index.html`이 생성됩니다.

```sh
node build.mjs
python3 -m http.server 8724 --bind 127.0.0.1 --directory dist
```

홈은 `http://127.0.0.1:8724/`에서 열립니다. 실무는 `/work/`, 개인은 `/personal/`, 오픈소스 기여는 `/open-source/`에서 볼 수 있습니다.

## 배포

`main`에 푸시하면 GitHub Actions가 Pages 주소를 `SITE_URL`에 넣어 빌드하고 `dist/`를 배포합니다. `SITE_URL`은 공유 카드 이미지와 페이지의 절대 URL을 생성하는 데 사용합니다.

다른 정적 호스팅에 올릴 때는 배포 주소로 빌드한 뒤 `dist/`의 내용만 업로드합니다. 하위 경로에 배포한다면 주소에 그 경로까지 포함합니다.

```sh
SITE_URL=https://portfolio.example.com/ node build.mjs
```

## 편집

- `projects.mjs`에서 사례 문구, 구조도, 결과물 예시를 편집합니다. 화면과 음원 파일은 `assets/`에 둡니다.
- `styles.css`에서 색상, 타이포그래피, 반응형 레이아웃을 관리합니다.
- `build.mjs`가 콘텐츠를 정적 HTML로 변환합니다. 사례 주소를 공유할 수 있으며, 요약이나 맨 위로 이동해도 선택한 사례를 유지합니다. 기존 프로젝트 링크는 새 주소로 연결됩니다.

회사 사례는 시스템과 설계 판단을 이해할 수 있는 수준으로 일반화했습니다. 개인 프로젝트에는 공개 확인된 저장소 링크를 연결했습니다.
