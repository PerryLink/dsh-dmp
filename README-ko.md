# dsh-dmp

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**10개 섹션 연구 데이터 관리 계획(DMP) 초안 작성·정합성 감사·SARIF 2.1.0 내보내기를 오프라인으로 수행합니다.**

- **호환성**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (`0.4.1-alpha.1` PTC 기본 모드 지원) · Node.js `^24.22.3 || >=26.13.1` · Windows / macOS / Linux · Apache-2.0

![dsh-dmp 도구 카드](docs/assets/dsh-dmp-tool-card-2026-12-13.png)

## 개요

`dsh-dmp`는 연구 사실을 임의로 지어내지 않고 과제 제출용 데이터 관리 계획(DMP)을 구성하도록 돕습니다. 작성 안내 프롬프트가 채워진 10개 섹션 골격을 생성하고, 개인정보 대 공개 공유 충돌·최소 보존 기간·백업·리포지토리/라이선스/DOI 정합성을 점검한 뒤 Markdown, JSON, SARIF 2.1.0으로 내보냅니다.

## 빠른 시작

DeepSeek Harness 프로필에 설치합니다:

```bash
dsh plugin --profile <name> add dsh-research-core dsh-dmp
```

`dmp_scaffold`로 10개 섹션 템플릿을 만들고, 내용을 채운 뒤 `dmp_check`로 감사하며 `dmp_export`로 Markdown 및 SARIF 보고서를 출력하세요.

## 핵심 기능

- **10개 섹션 프롬프트 골격(`dmp_scaffold`)**: 데이터 설명·수집·문서화·저장/백업·보안·공유·보존·역할·법적 근거·비용 10개 표준 섹션을 구체적 작성 안내와 함께 생성합니다.
- **완전성 및 정합성 감사(`dmp_check`)**: 섹션 누락, 데이터셋 메타데이터(리포지토리·라이선스·DOI), 개인정보 충돌(비식별화 없는 공개 공유 오류 표시), 최소 보존 기간(기본 5년), 백업 및 연락처를 점검합니다.
- **다중 서식 내보내기(`dmp_export`)**: 과제 양식에 바로 붙여넣을 수 있는 Markdown, 구조화 JSON, SARIF 2.1.0 진단을 출력합니다.

## 작동 방식

![dsh-dmp 감사 및 내보내기 흐름](docs/assets/dsh-dmp-flow-v5-light.svg)

1. `dmp_scaffold`가 10개 안내 섹션과 데이터셋 항목을 포함한 JSON/Markdown 골격을 반환합니다.
2. 연구자가 프로젝트 사실을 채운 뒤 `dmp_check`가 결정론적 완전성·일관성 규칙을 평가합니다.
3. `dmp_export`가 Markdown, JSON, SARIF 2.1.0 보고서를 생성하며 필요 시 `dsh-research-core`에 기록합니다.

## 명령, 도구 및 UI

| 도구 | 용도 |
| :--- | :--- |
| `dmp_scaffold` | 작성 프롬프트와 데이터셋 자리표시자가 포함된 10개 섹션 DMP 템플릿 생성 |
| `dmp_check` | 10개 섹션 완전성, 개인정보-공유 정합성, 최소 보존 기간, 백업, DOI/라이선스 감사 |
| `dmp_export` | 감사된 DMP를 Markdown, 구조화 JSON, SARIF 2.1.0으로 내보내기 |

## 설정

보존 기간 임계값, 필수 필드, 도구 매개변수 스키마는 [docs/configuration.md](docs/configuration.md)를 참고하세요.

## 보안 경계, 권한 및 알려진 제한 사항

- **오프라인 및 읽기 전용**: 네트워크 요청이나 직접 파일 쓰기 없이 로컬에서 동작합니다.
- **사실 창작 금지**: `dmp_scaffold`는 구조화된 프롬프트만 제공해 연구자가 정확한 기관·과제 정보를 기입하도록 합니다.
- **내부 정합성 점검**: 구조적 누락과 논리적 모순을 탐지하지만 기관 데이터 거버넌스나 지원기관 법무 검토를 대체하지 않습니다.

## 호환성

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (`0.4.1-alpha.1` PTC 기본 모드 지원) · Node.js `^24.22.3 || >=26.13.1` · Windows / macOS / Linux · Apache-2.0.

## 확장 및 고급 사용법

- **`dsh-dataset-card` 및 `dsh-grant-cn` 연계**: `dsh-dataset-card`로 실제 PII 컬럼을 먼저 감사한 뒤 DMP의 공유·비식별화 섹션을 확정할 수 있습니다.

## 자주 묻는 질문

- **개인정보가 포함되었을 때 공개 공유가 오류로 표시되는 이유는?** 비식별화 명시 없이 개인정보를 공개 공유하면 표준 연구비·프라이버시 규정에 위배되기 때문입니다.
- **최소 보존 기간(기본 5년)을 변경할 수 있나요?** 네, [docs/configuration.md](docs/configuration.md)에 따라 매개변수로 조정할 수 있습니다.

## 생태계 및 상호 운용성

`dsh-research-core`, `dsh-dataset-card`, `dsh-irb`, `dsh-grant-cn`, `dsh-academic-workbench`와 함께 동작합니다. 전체 목록은 [docs/family.md](docs/family.md)를 참고하세요.

## 개발 및 라이선스

```bash
pnpm install
pnpm test
pnpm build
```

[Apache-2.0 라이선스](LICENSE)로 배포됩니다. 커뮤니티 플러그인이며 DeepSeek 공식 프로젝트가 아닙니다.
