# 별이 머무는 곳 · 라이선스와 출처

2026-11-30 공개 웹 게임 및 모바일 프로젝트 기준. 플레이어는 **작은 기록과 설정 → 라이선스와 출처**에서 항목을 펼쳐 배포본에 포함된 저작권 고지와 원문을 읽을 수 있습니다.

## 아이콘과 글꼴

| 요소 | 게임에서의 사용 | 저작권 표기와 원문 |
| --- | --- | --- |
| useAnimations 3.1.1 | 설정 슬라이더, 보관함, 격자 대기 등 표준 조작의 도형과 움직임을 게임의 24px SVG·CSS에 맞춰 조정 | © 2018–2026 useAnimations · MIT. [배포본 원문](web/assets/useanimations-LICENSE.txt) · [아이콘 모음](https://useanimations.com/#icons) |
| Feather Icons | 별 표시 전환에 쓰는 눈·빗금 등 기본 선 도형 | © 2013–2023 Cole Bemis · MIT. [원문](web/assets/licenses/feather-MIT.txt) · [원본 SVG](https://github.com/feathericons/feather/tree/main/icons) |
| DM Sans | Google Fonts에서 불러오는 영문·숫자 글꼴 | © 2014 The DM Sans Project Authors · SIL Open Font License 1.1. [원문](web/assets/licenses/dm-sans-OFL.txt) · [공식 파일](https://github.com/google/fonts/blob/main/ofl/dmsans/OFL.txt) |
| Noto Sans KR | Google Fonts에서 불러오는 한글 글꼴 | © 2014–2021 Adobe · SIL Open Font License 1.1. 원문에 예약 글꼴 이름 ‘Source’가 명시되어 있습니다. [원문](web/assets/licenses/noto-sans-kr-OFL.txt) · [공식 파일](https://github.com/google/fonts/blob/main/ofl/notosanskr/OFL.txt) |

MIT 아이콘을 복제·수정해 배포할 때에는 저작권 표시와 허가문을 함께 제공합니다. OFL 글꼴 파일을 함께 배포하면 각 글꼴의 고지와 OFL 원문을 포함하고, 수정판을 만들 때는 해당 원문의 예약 이름 조건을 확인합니다.

## 모바일 앱

| 구성요소 | 적용 범위 | 배포 고지 |
| --- | --- | --- |
| Capacitor Core·Android·iOS 8.6.3, Filesystem 8.1.5, Haptics 8.0.2, Share 8.0.3 | 네이티브 앱, 저장·공유, 햅틱. 저장소의 Android 런처 아이콘과 양 플랫폼 시작 화면·앱 아이콘 PNG는 CLI 8.6.3 템플릿과 일치 | MIT. Drifty Co.와 Ionic의 패키지별 [라이선스 원문](web/assets/licenses/mobile-runtime.txt) · [Capacitor](https://github.com/ionic-team/capacitor) |
| capacitor-swift-pm 8.6.3, ion-ios-filesystem 2.0.1, ionfilesystem-android 1.1.1 | iOS 프레임워크와 양 플랫폼의 네이티브 파일 처리 | MIT. [배포 고지](web/assets/licenses/mobile-runtime.txt) · [Swift 패키지](https://github.com/ionic-team/capacitor-swift-pm) · [iOS 파일 라이브러리](https://github.com/ionic-team/ion-ios-filesystem) · [Android 파일 라이브러리](https://github.com/ionic-team/ion-android-filesystem) |
| @capacitor/synapse 1.0.4, tslib 2.9.1 | Filesystem의 npm 의존성 | Synapse 배포본의 LICENSE.md는 MIT, package.json과 잠금 파일은 ISC로 표시합니다. tslib는 0BSD입니다. [동봉 원문과 Microsoft 고지](web/assets/licenses/mobile-runtime.txt) · [npm 버전 목록](web/assets/licenses/npm-inventory.txt) |
| Apache Cordova | Capacitor에 포함된 Cordova JS·iOS 호환 코드 및 Android framework 14.0.1 | Apache-2.0. [LICENSE 및 플랫폼별 NOTICE](web/assets/licenses/cordova.txt) · [Cordova Android 원본](https://github.com/apache/cordova-android/tree/14.0.1) |
| AndroidX, Kotlin 표준 라이브러리·코루틴, JetBrains annotations, JSpecify, Guava ListenableFuture | Android 릴리스 실행 의존성. 목록에는 Gradle이 선택한 버전과 플랫폼 메타데이터가 포함됩니다. | Apache-2.0. 같은 그래프의 Ionic 파일 라이브러리는 MIT입니다. [55개 모듈과 원문](web/assets/licenses/android-runtime.txt) · [Ionic 고지](web/assets/licenses/mobile-runtime.txt) |

## 개발·빌드 도구

npm 잠금 파일의 130개 항목을 모바일 실행 의존성 8개와 개발·빌드 의존성 122개로 나눴습니다. 개발 목록에는 다른 운영체제용 esbuild 실행 파일도 포함됩니다. [패키지별 버전과 선언된 라이선스](web/assets/licenses/npm-inventory.txt)

| 도구 | 용도와 라이선스 |
| --- | --- |
| Capacitor CLI 8.6.3 · esbuild 0.28.2 | 네이티브 프로젝트 동기화·JS 번들 생성. 둘 다 MIT입니다. [CLI 고지](web/assets/licenses/mobile-runtime.txt) · [esbuild 원문](web/assets/licenses/build-tools.txt) |
| Gradle Wrapper 8.14.3 · Android Gradle Plugin 8.13.0 · Google Services Gradle Plugin 4.4.4 | Android 빌드 도구, Apache-2.0. Google Services 플러그인은 설정 파일이 있을 때 적용됩니다. [Wrapper의 동봉 원문](web/assets/licenses/build-tools.txt) |
| JUnit 4.13.2 · AndroidX Test JUnit 1.3.0 · Espresso Core 3.7.0 | Android 테스트용. 각각 EPL-1.0, Apache-2.0, Apache-2.0입니다. [JUnit](https://github.com/junit-team/junit4/blob/r4.13.2/LICENSE-junit.txt) · [AndroidX Test](https://github.com/android/android-test) |

## 게임 콘텐츠와 외부 자료

- 별·가구 원화, 게임 고유 코드와 이야기, Web Audio로 합성한 효과음 등 자체 제작물의 재사용에는 법령상 허용되는 경우를 제외하고 해당 권리자의 사전 허락이 필요합니다. [자체 제작물 이용 조건](LICENSE)
- 화면의 색상 역할과 간격은 Material Design 3를, 별의 성장 단계별 윤곽은 Material Shapes를 참고했습니다. 게임은 별의 윤곽을 SVG 경로로 그립니다. [간격 가이드](https://m3.material.io/styles/spacing/overview) · [Material Shapes 도형 목록](https://developer.android.com/reference/kotlin/androidx/compose/material3/MaterialShapes)
- AndroidX의 공식 도형 구현인 `MaterialShapes.kt`에는 Apache License 2.0이 적용됩니다. 원본의 저작권 표시는 © 2024 The Android Open Source Project입니다. [공식 구현](https://github.com/androidx/androidx/blob/androidx-main/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/MaterialShapes.kt) · [Apache License 2.0 원문](https://www.apache.org/licenses/LICENSE-2.0)
- 관측 노트는 NASA와 국제천문연맹 자료를 참고합니다. 장미성운 사진은 원본 페이지로 연결하며, 사진의 저작권 표기는 Olivier Bernard와 Philippe Bernhard입니다. [장미성운 사진과 크레디트](https://apod.nasa.gov/apod/ap240214.html) · [NASA 미디어 이용 안내](https://www.nasa.gov/nasa-brand-center/images-and-media/) · [IAU 별자리 자료](https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx)
- 웹 게임은 Google Tag Manager에서 태그를 불러오고 Google Analytics용 플레이 이벤트를 기록합니다. 모바일 웹 자산을 만들 때는 측정 태그를 제외합니다. [Google Analytics 서비스 약관](https://marketingplatform.google.com/about/analytics/terms/kr/) · [Tag Manager 이용 정책](https://marketingplatform.google.com/about/analytics/tag-manager/use-policy/)

## 갱신 방법

외부 아이콘·글꼴·패키지를 바꾸면 사용 화면, 원본 출처, 버전과 배포본의 LICENSE·NOTICE를 확인합니다. 설정 화면 목록은 `web/licenses.mjs`, 원문은 `web/assets/`에서 관리합니다. 모바일은 `package-lock.json`, iOS의 `Package.resolved`, Android의 `./gradlew :app:dependencies --configuration releaseRuntimeClasspath` 결과와 대조합니다.
