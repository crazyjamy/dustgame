import {uiIcon} from './ui-icons.mjs?v=galaxy-stories-100-20261213';
// Each text file ships with the game so native players can read the notices offline.
const sections = [
  {
    heading: ['아이콘과 글꼴', 'Icons and typefaces'],
    items: [
      {
        name: 'useAnimations 3.1.1', license: 'MIT', file: 'useanimations-LICENSE.txt',
        description: ['게임 곳곳의 버튼과 메뉴에 useAnimations의 아이콘과 애니메이션을 사용해요.', 'Buttons and menus throughout the game use icons and animations from useAnimations.'],
        links: [['useAnimations', 'https://useanimations.com/#icons']]
      },
      {
        name: 'Noto Serif KR', license: 'SIL OFL 1.1', file: 'licenses/noto-serif-kr-OFL.txt',
        description: ['한국어와 영어 이야기 본문에 쓰는 글꼴이에요. Google Fonts에서 불러와요.', 'The game loads this typeface from Google Fonts for Korean and English story text.'],
        links: [['Noto Serif KR', 'https://fonts.google.com/noto/specimen/Noto+Serif+KR']]
      },
      {
        name: 'Noto Sans KR', license: 'SIL OFL 1.1', file: 'licenses/noto-sans-kr-OFL.txt',
        description: ['한국어와 영어 메뉴 및 버튼에 쓰는 글꼴이에요. Google Fonts에서 불러와요.', 'The game loads this typeface from Google Fonts for Korean and English interface text.'],
        links: [['Noto Sans KR', 'https://fonts.google.com/noto/specimen/Noto+Sans+KR']]
      }
    ]
  },
  {
    heading: ['모바일 앱과 개발 도구', 'Mobile app and build tools'],
    items: [
      {
        name: 'Capacitor · Ionic · tslib', license: 'MIT · 0BSD', file: 'licenses/mobile-runtime.txt',
        description: ['앱 실행, 파일 저장·공유, 진동과 기본 앱 아이콘·시작 화면에 사용해요. Synapse 1.0.4는 동봉한 원문에 MIT, 패키지 정보에 ISC로 표기돼 있어요.', 'These power the app, file sharing, haptics and default launcher and splash artwork. Synapse 1.0.4 ships an MIT license file and declares ISC in its package metadata.'],
        links: [['Capacitor', 'https://github.com/ionic-team/capacitor'], ['tslib', 'https://github.com/microsoft/tslib']]
      },
      {
        name: 'Apache Cordova', license: 'Apache-2.0', file: 'licenses/cordova.txt',
        description: ['모바일 앱에서 Capacitor가 사용하는 호환 구성요소예요.', 'Capacitor uses these compatibility components in the mobile app.'],
        links: [['Apache Cordova', 'https://cordova.apache.org/']]
      },
      {
        name: 'AndroidX · Kotlin · Android', license: 'Apache-2.0 · MIT', file: 'licenses/android-runtime.txt',
        description: ['Android 앱의 화면과 파일 처리를 지원해요. 아래에 릴리스 의존성의 이름과 버전이 있어요. Ionic 파일 라이브러리의 MIT 원문은 위 Capacitor 항목에 있어요.', 'These support the Android interface and file operations. The list gives each release dependency and version. The Ionic filesystem MIT text is in the Capacitor entry above.'],
        links: [['AndroidX', 'https://developer.android.com/jetpack/androidx'], ['Kotlin', 'https://github.com/JetBrains/kotlin']]
      },
      {
        name: ['npm 패키지 목록', 'npm package inventory'], file: 'licenses/npm-inventory.txt',
        description: ['모바일 실행 패키지와 Capacitor CLI·esbuild 등 빌드 도구의 버전과 라이선스 표기를 확인할 수 있어요.', 'This list records versions and declared licenses for mobile runtime packages and build tools such as the Capacitor CLI and esbuild.'],
        links: [['npm', 'https://www.npmjs.com/']]
      },
      {
        name: 'Gradle Wrapper · esbuild', license: 'Apache-2.0 · MIT', file: 'licenses/build-tools.txt',
        description: ['Android 앱을 빌드하고 모바일용 스크립트를 묶는 도구예요.', 'These tools build the Android app and bundle scripts for mobile.'],
        links: [['Gradle', 'https://gradle.org/'], ['esbuild', 'https://github.com/evanw/esbuild']]
      }
    ]
  },
  {
    heading: ['게임 콘텐츠와 참고 자료', 'Game content and references'],
    items: [
      {
        name: ['게임 코드와 에셋 이용 조건', 'Using the game’s code and assets'],
        description: ['누구나 게임을 플레이할 수 있어요. 자체 제작한 코드, 별·설치물 그림, 이야기, 효과음 등을 재사용하려면 법령상 허용되는 경우를 제외하고 해당 권리자의 사전 허락을 받아 주세요. 외부 자료에는 각 자료의 이용 조건이 적용돼요.', 'Everyone is welcome to play. To reuse the game’s original code or assets, including star and furniture artwork, stories and sounds, get prior permission from the relevant rights holder unless the law permits your use. Third-party materials are subject to their own terms.']
      },
      {
        name: 'D3-Celestial', license: 'BSD-3-Clause', file: 'licenses/d3-celestial.txt',
        description: ['별자리 달력에 별무늬 좌표와 겉보기등급을 사용해요.', 'The calendar uses constellation outlines and apparent stellar magnitudes.'],
        links: [['D3-Celestial', 'https://github.com/ofrohn/d3-celestial']]
      },
      {
        name: ['천문 자료와 사진', 'Astronomy and photography'],
        description: ['관측 노트는 NASA와 국제천문연맹 자료를 참고해요. 장미성운 사진은 NASA의 오늘의 천체사진에서 열려요. 사진의 저작권자는 Olivier Bernard와 Philippe Bernhard예요.', 'The observation notes refer to NASA and the International Astronomical Union. The Rosette Nebula photo opens on NASA’s Astronomy Picture of the Day, with image credit and copyright to Olivier Bernard and Philippe Bernhard.'],
        links: [['NASA APOD', 'https://apod.nasa.gov/apod/ap240214.html'], ['NASA', 'https://www.nasa.gov/nasa-brand-center/images-and-media/'], ['IAU', 'https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx']]
      },
      {
        name: 'Material Design 3 · Material Shapes',
        description: ['화면의 색과 간격은 Material Design 3를, 별의 성장 단계별 윤곽은 Material Shapes를 참고했어요. AndroidX의 공식 도형 구현에는 Apache License 2.0이 적용돼요.', 'We used Material Design 3 as a reference for color and spacing, and Material Shapes as a reference for the stars’ changing silhouettes. The official AndroidX shape implementation is licensed under the Apache License 2.0.'],
        links: [
          ['Material Design 3', 'https://m3.material.io/styles/spacing/overview'],
          ['Material Shapes', 'https://developer.android.com/reference/kotlin/androidx/compose/material3/MaterialShapes'],
          [['AndroidX 공식 구현', 'AndroidX source'], 'https://github.com/androidx/androidx/blob/androidx-main/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/MaterialShapes.kt'],
          ['Apache License 2.0', 'https://www.apache.org/licenses/LICENSE-2.0']
        ]
      },
      {
        name: 'Google Tag Manager · Google Analytics',
        description: ['웹 버전에서 측정 태그를 불러오고 플레이 이벤트를 기록하는 데 사용하는 서비스예요.', 'The web version uses these services to load measurement tags and record gameplay events.'],
        links: [[['Analytics 약관', 'Analytics terms'], 'https://marketingplatform.google.com/about/analytics/terms/kr/'], [['Tag Manager 이용 정책', 'Tag Manager use policy'], 'https://marketingplatform.google.com/about/analytics/tag-manager/use-policy/']]
      }
    ]
  }
];

export function showLicenses(modal, language) {
  const label = value => Array.isArray(value) ? value[language === 'en' ? 1 : 0] : value;
  const loading = label(['원문을 불러오는 중…', 'Loading notice…']);
  const retry = label(['원문을 불러오지 못했어요. 닫았다가 다시 펼쳐 주세요.', 'Could not load the notice. Close and reopen this item to try again.']);
  function item({name, license, description, links = [], file}) {
    const sources = links.map(([text, url]) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${label(text)} ${uiIcon('arrow')}</a>`).join('');
    return `<details class="player-options license-item" data-card-surface="group">
      <summary><span>${label(name)}${license ? ` <small>${license}</small>` : ''}</span>${uiIcon('next')}</summary>
      <p>${label(description)}</p>
      ${sources ? `<div class="license-links">${sources}</div>` : ''}
      ${file ? `<pre data-notice="assets/${file}" lang="en" translate="no" tabindex="0" aria-label="${label(name)}"></pre>` : ''}
    </details>`;
  }
  const body = sections.map(({heading, items}) =>
    `<section class="license-group"><h3>${label(heading)}</h3>${items.map(item).join('')}</section>`
  ).join('');
  modal(label(['라이선스와 출처', 'Licenses and credits']),
    body, () => {
      const card = document.querySelector('#modal .modal-card');
      card.classList.add('settings-dialog', 'license-dialog');
      for (const block of card.querySelectorAll('[data-notice]')) {
        const details = block.closest('details');
        details.ontoggle = async () => {
          if (!details.open || block.dataset.state) return;
          block.dataset.state = 'loading';
          block.textContent = loading;
          block.lang = language;
          try {
            const response = await fetch(block.dataset.notice);
            if (!response.ok) throw new Error(String(response.status));
            block.textContent = await response.text();
            block.lang = 'en';
            block.dataset.state = 'ready';
          } catch {
            block.textContent = retry;
            delete block.dataset.state;
          }
        };
      }
    });
}
