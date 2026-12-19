# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.2.6] - 2026-12-20
### Changed
- ci: migrate from jdx/mise-action to pnpm/setup (https://github.com/sciencesakura/mutf-8/pull/106).
- build: change the node version file referenced by mise to package.json (https://github.com/sciencesakura/mutf-8/pull/107).
- build(deps): bump vite from 8.3.1 to 8.3.4 (https://github.com/sciencesakura/mutf-8/pull/108).
- build(deps): bump markdown-it from 14.3.2 to 14.3.3 (https://github.com/sciencesakura/mutf-8/pull/109).
- build(deps-dev): bump vitest from 5.0.3 to 5.0.5 (https://github.com/sciencesakura/mutf-8/pull/111).
- ci: publish packages automatically via GitHub Actions (https://github.com/sciencesakura/mutf-8/pull/118).
- build(deps-dev): bump npm-run-all2 from 9.0.3 to 9.0.4 (https://github.com/sciencesakura/mutf-8/pull/112).
- build(deps-dev): bump rimraf from 6.1.3 to 6.1.4 (https://github.com/sciencesakura/mutf-8/pull/114).
- build(deps-dev): bump @biomejs/biome from 2.5.15 to 2.6.9 (https://github.com/sciencesakura/mutf-8/pull/115).
- build(deps-dev): bump vitest from 5.0.5 to 5.1.2 (https://github.com/sciencesakura/mutf-8/pull/116).
- build: bump Node.js from 24 to 26 (https://github.com/sciencesakura/mutf-8/pull/121).
- build: update Biome JSON Schema version (https://github.com/sciencesakura/mutf-8/pull/122).
- build: bump Groovy from 5.1.3 to 6.0.1 (https://github.com/sciencesakura/mutf-8/pull/123).
- ci: fix the lockfile path filter in the build workflow (https://github.com/sciencesakura/mutf-8/pull/128).
- build: bump cpx2 from 9.0.3 to 9.1.1 (https://github.com/sciencesakura/mutf-8/pull/131).
- build(deps): bump cross-spawn from 7.0.6 to 7.1.2 (https://github.com/sciencesakura/mutf-8/pull/119).
- build(deps): bump vite from 8.3.4 to 8.4.4 (https://github.com/sciencesakura/mutf-8/pull/120).

### Fixed
- fix: avoid stack overflow when decoding large inputs (https://github.com/sciencesakura/mutf-8/pull/125).
- fix: flush incomplete trailing bytes in `MUtf8DecoderStream` (https://github.com/sciencesakura/mutf-8/pull/127).
- fix: strip the BOM only at the beginning of the stream (https://github.com/sciencesakura/mutf-8/pull/130).

## [1.2.5] - 2026-10-03
### Changed
- Bump actions/setup-node from 6 to 7 (https://github.com/sciencesakura/mutf-8/pull/84).
- Bump npm-run-all2 from 9.0.2 to 9.0.3 (https://github.com/sciencesakura/mutf-8/pull/87).
- Bump @biomejs/biome from 2.5.5 to 2.5.6 (https://github.com/sciencesakura/mutf-8/pull/88).
- Bump postcss from 8.5.22 to 8.5.26 (https://github.com/sciencesakura/mutf-8/pull/89).
- Bump cpx2 from 9.0.0 to 9.0.3 (https://github.com/sciencesakura/mutf-8/pull/97).
- Bump @biomejs/biome from 2.5.6 to 2.5.14 (https://github.com/sciencesakura/mutf-8/pull/98).
- Bump vitest from 4.1.10 to 5.0.0 (https://github.com/sciencesakura/mutf-8/pull/99).
- build: Migrate from volta to mise (https://github.com/sciencesakura/mutf-8/pull/102).
- Bump brace-expansion from 5.0.7 to 5.0.12 (https://github.com/sciencesakura/mutf-8/pull/100).
- Bump markdown-it from 14.3.0 to 14.3.2 (https://github.com/sciencesakura/mutf-8/pull/101).
- build: Migrate from npm to pnpm (https://github.com/sciencesakura/mutf-8/pull/103).

## [1.2.4] - 2026-07-25
### Add
- Add Dependabot settings (https://github.com/sciencesakura/mutf-8/pull/56).
### Changed
- Bump npm-run-all2 from 8.0.4 to 9.0.1 (https://github.com/sciencesakura/mutf-8/pull/58).
- Bump vitest from 4.0.18 to 4.1.8 (https://github.com/sciencesakura/mutf-8/pull/61).
- Bump cpx2 from 8.0.0 to 9.0.0 (https://github.com/sciencesakura/mutf-8/pull/60).
- Bump renamer from 5.0.2 to 5.0.3 (https://github.com/sciencesakura/mutf-8/pull/62).
- Bump markdown-it from 14.1.1 to 14.2.0 (https://github.com/sciencesakura/mutf-8/pull/63).
- Bump shell-quote from 1.8.3 to 1.8.4 (https://github.com/sciencesakura/mutf-8/pull/67).
- Bump minimatch and typedoc (https://github.com/sciencesakura/mutf-8/pull/69).
- Arrage test code (https://github.com/sciencesakura/mutf-8/pull/70).
- Change Dependabot settings to ignore minor updates of Actions (https://github.com/sciencesakura/mutf-8/pull/71).
- Bump actions/checkout from 6 to 7 (https://github.com/sciencesakura/mutf-8/pull/73).
- Bump npm-run-all2 from 9.0.1 to 9.0.2 (https://github.com/sciencesakura/mutf-8/pull/75).
- Bump vitest from 4.1.8 to 4.1.10 (https://github.com/sciencesakura/mutf-8/pull/77).
- Bump typedoc from 0.28.19 to 0.28.20 (https://github.com/sciencesakura/mutf-8/pull/78).
- Bump brace-expansion from 5.0.6 to 5.0.7 (https://github.com/sciencesakura/mutf-8/pull/79).
- Bump shell-quote from 1.8.4 to 1.10.0 (https://github.com/sciencesakura/mutf-8/pull/80).
- build: Upgrade Node.js from 24.13.1 to 24.18.0 (https://github.com/sciencesakura/mutf-8/pull/81).
- ci: Reduce redundant CI runs (https://github.com/sciencesakura/mutf-8/pull/82).
- chore(deps): Upgrade TypeScript from 5.9 to 6.0 (https://github.com/sciencesakura/mutf-8/pull/83).
- docs: Change the edition of JVMS from 21 to 25 (https://github.com/sciencesakura/mutf-8/pull/86).

## [1.2.3] - 2026-06-20
### Changed
- Upgrade Node to v24 (https://github.com/sciencesakura/mutf-8/pull/49).
- Replace Debian base image with Alpine (https://github.com/sciencesakura/mutf-8/pull/51).
- To prepare for TS6, explicitly set rootDir (https://github.com/sciencesakura/mutf-8/pull/52).
- Migrate to npm trusted publishing (https://github.com/sciencesakura/mutf-8/pull/55).

### Fixed
- Fix decoder to respect buffer byteLength (https://github.com/sciencesakura/mutf-8/pull/54).

## [1.2.2] - 2025-06-30
### Fixed
- Fix decoder to respect offsets (https://github.com/sciencesakura/mutf-8/pull/46).

## [1.2.1] - 2025-06-28
### Added
- Add Dev Container configuration (https://github.com/sciencesakura/mutf-8/pull/39).

### Changed
- Enhance documentation in source files and README (https://github.com/sciencesakura/mutf-8/pull/40).
- Improve decoding performance (https://github.com/sciencesakura/mutf-8/pull/41).
- Improve encoding performance (https://github.com/sciencesakura/mutf-8/pull/42).

## [1.2.0] - 2025-02-17
### Add
- Implement the streaming equivalent of `MUtf8Encoder` and `MUtf8Decoder` (https://github.com/sciencesakura/mutf-8/pull/35).

### Changed
- Enhance documentation in source files and README (https://github.com/sciencesakura/mutf-8/pull/33).
- Introduce npm workspace support for planned module splitting (https://github.com/sciencesakura/mutf-8/pull/34).
- Enhance documentation in source files and README (https://github.com/sciencesakura/mutf-8/pull/36).
