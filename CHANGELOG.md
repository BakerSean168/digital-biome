# Changelog

All notable Digital Biome changes are documented here.

The project follows Semantic Versioning for repository releases. Performance numbers are build
artifact measurements, not synthetic browser timing claims.

## [0.20.2](https://github.com/BakerSean168/digital-biome/compare/v0.20.1...v0.20.2) (2026-12-27)


### Bug Fixes

* **sync:** merge local blog edges into upstream link graph ([#317](https://github.com/BakerSean168/digital-biome/issues/317)) ([2efc470](https://github.com/BakerSean168/digital-biome/commit/2efc470790c6256cf7f184945afe6316691edf1b))

## [0.20.1](https://github.com/BakerSean168/digital-biome/compare/v0.20.0...v0.20.1) (2026-12-27)


### Bug Fixes

* **search:** normalize slug-style separators in Pagefind queries ([#315](https://github.com/BakerSean168/digital-biome/issues/315)) ([8dd54dc](https://github.com/BakerSean168/digital-biome/commit/8dd54dc872b9dff16f6212b753ef763b73f1416c))

## [0.20.0](https://github.com/BakerSean168/digital-biome/compare/v0.19.3...v0.20.0) (2026-12-27)


### Features

* **search:** index note slug so notes are findable by filename ([#313](https://github.com/BakerSean168/digital-biome/issues/313)) ([fc712e1](https://github.com/BakerSean168/digital-biome/commit/fc712e15cc7ad67e282cdb9798dcade41663939a))

## [0.19.3](https://github.com/BakerSean168/digital-biome/compare/v0.19.2...v0.19.3) (2026-12-25)


### Bug Fixes

* **delivery:** fail content deployment loudly when baseline blocks it ([#310](https://github.com/BakerSean168/digital-biome/issues/310)) ([453dace](https://github.com/BakerSean168/digital-biome/commit/453daced99bfdbf251d7fcd67a6407d16db3bf9e))

## [0.19.2](https://github.com/BakerSean168/digital-biome/compare/v0.19.1...v0.19.2) (2026-12-25)


### Bug Fixes

* **delivery:** restore reliable single-build content publication ([#305](https://github.com/BakerSean168/digital-biome/issues/305)) ([7f03ae9](https://github.com/BakerSean168/digital-biome/commit/7f03ae9e76cd7af4c460ad6fd068461f7e1eff1d))

## [0.19.1](https://github.com/BakerSean168/digital-biome/compare/v0.19.0...v0.19.1) (2026-11-28)


### Bug Fixes

* **navigation:** unify native and keyboard scrolling ([#306](https://github.com/BakerSean168/digital-biome/issues/306)) ([5702836](https://github.com/BakerSean168/digital-biome/commit/5702836f4a3e7e4f323641da2b52afdf2c53b8f6))

## [0.19.0](https://github.com/BakerSean168/digital-biome/compare/v0.18.0...v0.19.0) (2026-11-26)


### Features

* **site:** public Obsidian-authored Dashboard ([#299](https://github.com/BakerSean168/digital-biome/issues/299)) ([13c475c](https://github.com/BakerSean168/digital-biome/commit/13c475c2ad22135625c5788fe0f10bc1d4830b6b))

## [0.18.0](https://github.com/BakerSean168/digital-biome/compare/v0.17.2...v0.18.0) (2026-11-21)


### Features

* **site:** publish Other slash pages and current host inventory ([#296](https://github.com/BakerSean168/digital-biome/issues/296)) ([9b215bd](https://github.com/BakerSean168/digital-biome/commit/9b215bd8a65884f2585264a514ee709c63a88de5))

## [0.17.2](https://github.com/BakerSean168/digital-biome/compare/v0.17.1...v0.17.2) (2026-11-21)

### Maintenance

* **site:** retire unused public-data sync lanes, old route redirects, and stale v5 plans ([#290](https://github.com/BakerSean168/digital-biome/pull/290)).
* **data:** pin current Thought Forest knowledge-public-v1 publication ([#291](https://github.com/BakerSean168/digital-biome/pull/291)).
* **data:** pin current Personal Infrastructure infra-public-v2 publication ([#292](https://github.com/BakerSean168/digital-biome/pull/292)).
* **quality:** format all remaining grandfathered files and remove format waivers ([#293](https://github.com/BakerSean168/digital-biome/pull/293)).

## [0.17.1](https://github.com/BakerSean168/digital-biome/compare/v0.17.0...v0.17.1) (2026-11-20)


### Bug Fixes

* **about:** render chapter-anchored wikilinks consistently ([e8c2c69](https://github.com/BakerSean168/digital-biome/commit/e8c2c6964c4f6f7563227c47fd112127eb377b04))
* **about:** support anchored Wikilinks and verify authored links ([67f2863](https://github.com/BakerSean168/digital-biome/commit/67f2863a44bf317d08f3c2cb02c47e89ad1836b7))
* **notes:** keep Friends pages out of knowledge routes ([c418b4b](https://github.com/BakerSean168/digital-biome/commit/c418b4b7d40fb357deacb4e841efbf3aded32259))
* **site:** preserve friends identity and renamed MemoFlow URLs ([3c5e5f9](https://github.com/BakerSean168/digital-biome/commit/3c5e5f9b9ac4d0226fdcd2c65bef0a3afd7de2f2))
* **site:** preserve friends identity and renamed MemoFlow URLs ([2fc3969](https://github.com/BakerSean168/digital-biome/commit/2fc396948c53f5d4b8da4c19a7d65985c273a173))

## [0.17.0](https://github.com/BakerSean168/digital-biome/compare/v0.16.0...v0.17.0) (2026-11-20)


### Features

* **site:** adopt v6 data products and retire PDS catalog ([#274](https://github.com/BakerSean168/digital-biome/issues/274)) ([166dbeb](https://github.com/BakerSean168/digital-biome/commit/166dbeb5979596ba91b2f21e3fdec7f58a60b764))


### Bug Fixes

* **site:** enforce resource directory boundary and align v6 docs ([2bf4d81](https://github.com/BakerSean168/digital-biome/commit/2bf4d8192ebed5ef452fccef7a67639b04e923ea))

## [0.16.0](https://github.com/BakerSean168/digital-biome/compare/v0.15.1...v0.16.0) (2026-11-19)


### Features

* **site:** explain empty Slash Page collections ([4ad6e6e](https://github.com/BakerSean168/digital-biome/commit/4ad6e6e17c3c063a8cf18d80fc16f7e9df64360b))
* **site:** Obsidian-backed projects, uses, bookmarks and slash pages ([4475480](https://github.com/BakerSean168/digital-biome/commit/4475480db571c2baf425a2de8a6aebb84246aaef))


### Bug Fixes

* **navigation:** avoid overlapping cross-document view transitions ([3d4563b](https://github.com/BakerSean168/digital-biome/commit/3d4563b4438456cfd30d64df005424b8800e0fd3))
* **site:** remove page overlap and render empty Slash Page states ([6f5713f](https://github.com/BakerSean168/digital-biome/commit/6f5713fadd4d6dde7f9b452ef3a114390df8127d))

## [0.15.1](https://github.com/BakerSean168/digital-biome/compare/v0.15.0...v0.15.1) (2026-11-19)


### Bug Fixes

* **sync:** align upstream metadata comparison with relocated notes ([b2789cd](https://github.com/BakerSean168/digital-biome/commit/b2789cde185048849d90926eaa4fa9d5d836c8e8))

## [0.15.0](https://github.com/BakerSean168/digital-biome/compare/v0.14.0...v0.15.0) (2026-11-19)


### Features

* **site:** make About and Now Obsidian-backed with Vault layout compatibility ([7e665d0](https://github.com/BakerSean168/digital-biome/commit/7e665d065974873e86ba78103828ac9fa5fba7c4))

## [0.14.0](https://github.com/BakerSean168/digital-biome/compare/v0.13.1...v0.14.0) (2026-11-18)


### Features

* **personal:** refine About Now Uses and link published Blogs ([a6285c1](https://github.com/BakerSean168/digital-biome/commit/a6285c1d68e7729574f90f2a1607bfbec4566815))


### Bug Fixes

* **data:** allow trusted manual PDS/infra reconciliation aliases to approve PR CI ([#259](https://github.com/BakerSean168/digital-biome/issues/259)) ([f72c641](https://github.com/BakerSean168/digital-biome/commit/f72c6417824d33aabae77a6c6ec8c92ad15a2560))

## [0.13.1](https://github.com/BakerSean168/digital-biome/compare/v0.13.0...v0.13.1) (2026-11-11)


### Bug Fixes

* **functions:** report suspended state when Nezha telemetry is unconfigured ([#251](https://github.com/BakerSean168/digital-biome/issues/251)) ([4291efc](https://github.com/BakerSean168/digital-biome/commit/4291efc272384ecf645a7b6fc699fda083db0278))

## [0.13.0](https://github.com/BakerSean168/digital-biome/compare/v0.12.0...v0.13.0) (2026-11-11)


### Features

* **notes:** render Mermaid diagrams in note bodies ([#249](https://github.com/BakerSean168/digital-biome/issues/249)) ([b01f81c](https://github.com/BakerSean168/digital-biome/commit/b01f81cd855eecc6373de54242ce0cd2b404b0ba))


### Bug Fixes

* **notes:** render same-page Obsidian heading links as in-page anchors ([#247](https://github.com/BakerSean168/digital-biome/issues/247)) ([7855cd6](https://github.com/BakerSean168/digital-biome/commit/7855cd60010ee3145cfc983eb440ecbea2c08f1a))

## [0.12.0](https://github.com/BakerSean168/digital-biome/compare/v0.11.1...v0.12.0) (2026-11-08)


### Features

* **systems:** filter service catalog by lifecycle state ([#244](https://github.com/BakerSean168/digital-biome/issues/244)) ([cb1f164](https://github.com/BakerSean168/digital-biome/commit/cb1f1644ef3a95aa5dc7049bada75a181054c344))


### Bug Fixes

* **digital-biome:** recover Pagefind after failed imports without unsafe eval (DB-Q08) ([#197](https://github.com/BakerSean168/digital-biome/issues/197)) ([7827d04](https://github.com/BakerSean168/digital-biome/commit/7827d04fef7fb4f2b0bb3e23fa6e029536f949d7))
* **functions:** drop double cast in servers API via workers-types lib ([#222](https://github.com/BakerSean168/digital-biome/issues/222)) ([609d5f6](https://github.com/BakerSean168/digital-biome/commit/609d5f6a7bce62e51ba987bee483884cccc33943))
* **functions:** remove servers API double type assertions ([#222](https://github.com/BakerSean168/digital-biome/issues/222)) ([36d90a1](https://github.com/BakerSean168/digital-biome/commit/36d90a175b096c12c8043f5b0bfe6650bf855b8c))
* **infra:** make Personal Systems resilient to retired fleet and services ([#239](https://github.com/BakerSean168/digital-biome/issues/239)) ([1c4da59](https://github.com/BakerSean168/digital-biome/commit/1c4da5997d5172377f2273207a069b367131c5a2))
* **infra:** make retired monitor optional in showcase ([#241](https://github.com/BakerSean168/digital-biome/issues/241)) ([eda2480](https://github.com/BakerSean168/digital-biome/commit/eda24804607780ce1855d374c16477ed7656aecd))
* **markdown:** highlight Obsidian base fences as yaml ([#219](https://github.com/BakerSean168/digital-biome/issues/219)) ([451fe04](https://github.com/BakerSean168/digital-biome/commit/451fe0488f1a92317eb7a80d43c3e5b1e3505529))
* **markdown:** highlight Obsidian base fences as yaml ([#219](https://github.com/BakerSean168/digital-biome/issues/219)) ([6bb21ec](https://github.com/BakerSean168/digital-biome/commit/6bb21ec16912301bbca3a07dcb10c8f9e0c2543f))
* **security:** update undici to patched 7.30.1 ([4fb9f57](https://github.com/BakerSean168/digital-biome/commit/4fb9f577547768c11637f24a7ae810d252841a9d))


### Performance Improvements

* **digital-biome:** build-time wikilink previews with a delegated hover card (DB-R04) ([#228](https://github.com/BakerSean168/digital-biome/issues/228)) ([ad5c7e3](https://github.com/BakerSean168/digital-biome/commit/ad5c7e31fa686a5c8876cc5216e18fdac4c78b2d))
* **digital-biome:** derive note kind/href client-side in the notes catalog (DB-R09) ([ec691b7](https://github.com/BakerSean168/digital-biome/commit/ec691b7d0e16ed84a2be5adef2a6880f4b3b4454))
* **digital-biome:** derive note kind/href client-side in the notes catalog (DB-R09) ([aae043b](https://github.com/BakerSean168/digital-biome/commit/aae043b5d0584cf550c42219ef9d856acc9fcb33))
* **digital-biome:** render note link icons via CSS mask in one NoteLinkList (DB-R01) ([#225](https://github.com/BakerSean168/digital-biome/issues/225)) ([32e9ccd](https://github.com/BakerSean168/digital-biome/commit/32e9ccdfe864093e9babbe88367c3c8738958f2b))

## [0.11.1](https://github.com/BakerSean168/digital-biome/compare/v0.11.0...v0.11.1) (2026-10-18)


### Bug Fixes

* **knowledge:** provide public fallback for Obsidian Bases ([#158](https://github.com/BakerSean168/digital-biome/issues/158)) ([1aaeba9](https://github.com/BakerSean168/digital-biome/commit/1aaeba96fe24ecb3970f0d1dc621c8733846c5a1))

## [0.11.0](https://github.com/BakerSean168/digital-biome/compare/v0.10.3...v0.11.0) (2026-10-16)


### Features

* **blog:** support retrospective archive months in blog timelines ([#151](https://github.com/BakerSean168/digital-biome/issues/151)) ([3b4b625](https://github.com/BakerSean168/digital-biome/commit/3b4b625a455571925c895eb356e55409ac27e828))


### Bug Fixes

* **brand:** restore spacing in emergent mark ([0facd15](https://github.com/BakerSean168/digital-biome/commit/0facd1535bc3dddcb399e0b00bd8dba1733fe753))
* **data:** gate auto-merge on real protected pull request CI ([9496fc8](https://github.com/BakerSean168/digital-biome/commit/9496fc891eb37b263276d66d5356e8ec9fe9fffe))
* **data:** use real PR required CI for trusted lock auto-merge ([12189af](https://github.com/BakerSean168/digital-biome/commit/12189af1a85499481f049340710e90a1d7cd3bdd))


### Performance Improvements

* **knowledge:** deduplicate notes href in transport and sync published data locks ([6a4016c](https://github.com/BakerSean168/digital-biome/commit/6a4016c4c83e038bbdcf2675696e055b2bce9916))

## [0.10.3](https://github.com/BakerSean168/digital-biome/compare/v0.10.2...v0.10.3) (2026-10-08)

### Bug Fixes

* **brand:** publish the finalized Emergent v22q favicon and site logo, with Digital Biome and Thought Forest brand assets ([e53871a](https://github.com/BakerSean168/digital-biome/commit/e53871a1288a722164be93326d14fafa60644a8f)).

## [0.10.2](https://github.com/BakerSean168/digital-biome/compare/v0.10.1...v0.10.2) (2026-10-07)


### Bug Fixes

* **brand:** ship the emergent icon and homepage delivery closure ([#141](https://github.com/BakerSean168/digital-biome/issues/141)) ([9a3ee1b](https://github.com/BakerSean168/digital-biome/commit/9a3ee1b459938f4ef61d56ab650dbf634dd8c2a5))

## [0.10.1](https://github.com/BakerSean168/digital-biome/compare/v0.10.0...v0.10.1) (2026-10-07)


### Bug Fixes

* **resources:** refresh restored views after catalog completion ([#139](https://github.com/BakerSean168/digital-biome/issues/139)) ([aee7295](https://github.com/BakerSean168/digital-biome/commit/aee7295f93bc16e744b0ac3ece870ce714dbf5b1))

## [0.10.0](https://github.com/BakerSean168/digital-biome/compare/v0.9.0...v0.10.0) (2026-10-07)


### Features

* **resources:** improve browsing feedback and data-driven curation ([#134](https://github.com/BakerSean168/digital-biome/issues/134)) ([55a798e](https://github.com/BakerSean168/digital-biome/commit/55a798e997a1a24540093456cf3eb61be781967f))


### Bug Fixes

* **resources:** complete published curation migration ([#137](https://github.com/BakerSean168/digital-biome/issues/137)) ([e22adb9](https://github.com/BakerSean168/digital-biome/commit/e22adb96e4fc611e7349f3c51d5e326fabc47c0a))

## [0.9.0](https://github.com/BakerSean168/digital-biome/compare/v0.8.1...v0.9.0) (2026-10-07)


### Features

* **data-products:** consume immutable PDS catalog and unify preparation ([c42abd9](https://github.com/BakerSean168/digital-biome/commit/c42abd92de071fe0984449ecd0c3edad8cc88590))
* **data-products:** migrate infra consumer to immutable releases ([41a29c5](https://github.com/BakerSean168/digital-biome/commit/41a29c589357b17b04c67566ef259b88e16541ff))
* **delivery:** automate verified public data updates and content promotion ([b4fc79b](https://github.com/BakerSean168/digital-biome/commit/b4fc79bc2331aca2ab96de0e8921eeb3bfe1a7b3))
* **delivery:** preserve all data-product identities through v5 promotion ([fe7b120](https://github.com/BakerSean168/digital-biome/commit/fe7b120abadb6c8355b069bd97ef61bfa0505fee))

## [0.8.1](https://github.com/BakerSean168/digital-biome/compare/v0.8.0...v0.8.1) (2026-10-06)


### Bug Fixes

* **delivery:** keep public detail smoke compatible with rollback archives ([8bc179f](https://github.com/BakerSean168/digital-biome/commit/8bc179f385e85ea8caeb9899117ab018119839db))
* **delivery:** preserve precise Pages invocation routes when packaging ([10b3001](https://github.com/BakerSean168/digital-biome/commit/10b3001dab9d85731f01c57065bcc4a334ba0b1a))
* **delivery:** preserve precise Pages invocation routes when packaging ([d64aa11](https://github.com/BakerSean168/digital-biome/commit/d64aa11f67f6164526718923b6f87af4adcdef2b))

## [0.8.0](https://github.com/BakerSean168/digital-biome/compare/v0.7.0...v0.8.0) (2026-10-06)


### Features

* **data-products:** add public protocol v1 verification foundation ([dd7f0c8](https://github.com/BakerSean168/digital-biome/commit/dd7f0c85d0f51bed70b0db8ed0f329d73ab34125))
* **data-products:** read and verify exact immutable GitHub Releases ([ce12c06](https://github.com/BakerSean168/digital-biome/commit/ce12c06efb1058c8093bd4ef85a8dbfbf227f883))
* **data-products:** share knowledge event and reconciliation PR flow ([03fb74b](https://github.com/BakerSean168/digital-biome/commit/03fb74bdcf24b428d6e0a090b75c2d4aace9bfac))
* **data-products:** unify immutable knowledge consumption ([f37007d](https://github.com/BakerSean168/digital-biome/commit/f37007d3767ebafeaa549cd0c64b35af6dad5fae))
* **knowledge:** migrate verified lock and stage materialization safely ([2aa52fd](https://github.com/BakerSean168/digital-biome/commit/2aa52fd926bb3b78e5a99db86691cd5397f3c31e))
* **portal:** add fail-closed systems access policy ([795f32a](https://github.com/BakerSean168/digital-biome/commit/795f32a34db145f9b4e6018cd15fb3da163b4629))
* **portal:** add fail-closed systems access policy ([b4c0898](https://github.com/BakerSean168/digital-biome/commit/b4c08985efd02a6019485c2851b253e46d44e39c))
* **portal:** add Personal Systems hub ([7a37906](https://github.com/BakerSean168/digital-biome/commit/7a37906c58ede372678a08b840acdc48e126960f))
* **portal:** add Personal Systems hub ([72d97fa](https://github.com/BakerSean168/digital-biome/commit/72d97fa20e2ef3912657581336aa9d11bef2a210))
* **portal:** refine Personal Systems visual hierarchy ([fc69b3b](https://github.com/BakerSean168/digital-biome/commit/fc69b3becd72c6988e037c6cebbe3fa6afd3ba65))
* **portal:** refine systems visual hierarchy ([e6670e8](https://github.com/BakerSean168/digital-biome/commit/e6670e8e35c8038a1de63fc81e77165e2cace30e))
* **portal:** simplify Personal Systems around current assets ([548187d](https://github.com/BakerSean168/digital-biome/commit/548187d94cae2272cbadae790b4b15356f69c236))
* **portal:** simplify Personal Systems landing page ([33c2f03](https://github.com/BakerSean168/digital-biome/commit/33c2f03a676fc3f008c9be3a0ee554f11d0a88e9))
* **portal:** turn Personal Systems into a launcher ([0b8903e](https://github.com/BakerSean168/digital-biome/commit/0b8903e9382f4a82e434ce456c73b0f7b5f1e781))
* **portal:** turn Personal Systems into a personal launcher ([bd27f77](https://github.com/BakerSean168/digital-biome/commit/bd27f77a5a60fc321f1ce03aa2c62f6528eb0958))
* **ui:** add shared TUI and GUI presentation modes ([848189a](https://github.com/BakerSean168/digital-biome/commit/848189a552bdad6b35219cd032d6237d001fe671))
* **ui:** deliver shared TUI and GUI modes across Digital Biome ([34fc428](https://github.com/BakerSean168/digital-biome/commit/34fc428f3dc407f6bcf5e9aec29c669f241ffd71))


### Bug Fixes

* **data-products:** reject unexpected manifest fields ([fd091a4](https://github.com/BakerSean168/digital-biome/commit/fd091a42be386e4edd91d399daed50e8845f8ca8))
* **data-products:** share strict manifest validation ([9bb680d](https://github.com/BakerSean168/digital-biome/commit/9bb680da4ee8180d2561ee7e5740820cd7c3b8a3))
* **data:** make PDS catalog sync self-verifying ([c82f379](https://github.com/BakerSean168/digital-biome/commit/c82f3799c6153595d538c57bdfb0aaafd3d0539e))
* **data:** make PDS catalog sync self-verifying ([6eaad69](https://github.com/BakerSean168/digital-biome/commit/6eaad6915d1bac41e5b9bd991e82efaf1081cfda))
* **nav:** keep global header to Search and Access ([9f9b308](https://github.com/BakerSean168/digital-biome/commit/9f9b308dc943bf22bab0c4710e853572755f2a11))
* **nav:** keep header to search and access ([05c98d0](https://github.com/BakerSean168/digital-biome/commit/05c98d08b8415a4ceab2f06dae4f681d4c7179ef))
* open private launchers in new tabs ([4d04e30](https://github.com/BakerSean168/digital-biome/commit/4d04e30317b522fe7fc62c34b98793d173bd6b47))
* **portal:** open private launchers externally ([a795079](https://github.com/BakerSean168/digital-biome/commit/a7950797fba6c9c616b2aec6f4bc90f8a7818dec))
* **ui:** preserve composition and reading context across modes ([0d55523](https://github.com/BakerSean168/digital-biome/commit/0d55523b3bc99a6e0b4545959fa2e392f0b22003))
* **ui:** retain About section anchors within definition lists ([2006cca](https://github.com/BakerSean168/digital-biome/commit/2006ccae89c0cb07cb8c330231768cd3c16d406c))

## [0.7.0](https://github.com/BakerSean168/digital-biome/compare/v0.6.1...v0.7.0) (2026-10-02)


### Features

* **infra:** render from Personal Infrastructure projection ([7e20850](https://github.com/BakerSean168/digital-biome/commit/7e208501dec2aac5ecc5b699396852d46e2f8840))
* **infra:** render from Personal Infrastructure projection ([4742b80](https://github.com/BakerSean168/digital-biome/commit/4742b800dfd3b6861db43f3fbaa5af79692a8284))


### Bug Fixes

* **ci:** read private infra projection through deploy key ([640f23a](https://github.com/BakerSean168/digital-biome/commit/640f23a6e6a4b2f715eca7148acd20b7ceef12e0))
* **data:** verify producer tag without refetching deploy key ([29b028c](https://github.com/BakerSean168/digital-biome/commit/29b028c6733a5772a9a083aae84ea05c5f0dc188))
* **data:** verify producer tag without refetching deploy key ([3a5aa11](https://github.com/BakerSean168/digital-biome/commit/3a5aa115052093eab10b378e82bbd77ee8b70e8c))
* **release:** grant label finalizer write access ([034a2d1](https://github.com/BakerSean168/digital-biome/commit/034a2d1bd1c4167e38f41abcbef3311ea11970cc))
* **release:** grant label finalizer write access ([e4fc2d2](https://github.com/BakerSean168/digital-biome/commit/e4fc2d2d239cd0789553befa76a7432b7d5e0af7))
* **release:** update labels through REST API ([4fa3682](https://github.com/BakerSean168/digital-biome/commit/4fa368246bddcdf815b89ef193f099d7c715d2ff))
* **release:** update labels through REST API ([46e00df](https://github.com/BakerSean168/digital-biome/commit/46e00df23b5f203c1c01f2e04e2181fecef6e7cf))

## [0.6.1](https://github.com/BakerSean168/digital-biome/compare/v0.6.0...v0.6.1) (2026-10-02)


### Bug Fixes

* **delivery:** build deployable Pages worker module ([0cd5111](https://github.com/BakerSean168/digital-biome/commit/0cd5111b3ddbfd4513dafeb0aaba5007d6b049ac))
* **delivery:** build deployable Pages worker module ([9b7833b](https://github.com/BakerSean168/digital-biome/commit/9b7833b73fe5155587067d99bce49de038f2d38d))
* **delivery:** prepare public projection before v3 binding checks ([975d71d](https://github.com/BakerSean168/digital-biome/commit/975d71d2c79319a1ac54febb3ddd6360051ce0b9))
* **delivery:** prepare public projection before v3 binding checks ([6e705b7](https://github.com/BakerSean168/digital-biome/commit/6e705b722b50075fa56c97fe330c8af8867b7fc9))
* **release:** finalize release-please labels after publish ([6262c48](https://github.com/BakerSean168/digital-biome/commit/6262c489336ddcaa0df6a6a2ffc81cfcb0c127e9))
* **release:** finalize release-please labels after publish ([bd833ea](https://github.com/BakerSean168/digital-biome/commit/bd833eab50e0b81502cdfe4d56e5e7550c71e59f))

## [0.6.0](https://github.com/BakerSean168/digital-biome/compare/v0.5.0...v0.6.0) (2026-10-02)


### Features

* **data:** add infrastructure public projection consumer ([f903925](https://github.com/BakerSean168/digital-biome/commit/f903925a5c22c33fa976128838bd1e38d12e6aad))
* **data:** add knowledge public projection consumer ([65c6708](https://github.com/BakerSean168/digital-biome/commit/65c67088f2be7455714bfbb7cbd4fb1cbcf51a73))
* **data:** add twin public projection consumer ([487d09b](https://github.com/BakerSean168/digital-biome/commit/487d09b8ec11a51bb2372fd6139cedbcfc52cdc9))
* **data:** build from immutable knowledge projection ([fdf2d65](https://github.com/BakerSean168/digital-biome/commit/fdf2d65ec2ded0a836b6646015290024e697f520))
* **data:** build from immutable knowledge projection ([5dbdfc5](https://github.com/BakerSean168/digital-biome/commit/5dbdfc5d6f95340567d386aa610806a15fcb06c6))
* **data:** consume PDS public data products v1 ([fd07ee0](https://github.com/BakerSean168/digital-biome/commit/fd07ee021aac463b4b4deb90dc035ae62e9009e6))
* **delivery:** cut production private runtime to Personal Infrastructure ([1955dec](https://github.com/BakerSean168/digital-biome/commit/1955decde297aea7644fac2a1c6231672fb1a56f))
* **delivery:** own private infrastructure runtime contract ([fb14c68](https://github.com/BakerSean168/digital-biome/commit/fb14c684affc0f12cc59663e1bbfce4bb8e67634))
* **nav:** add private JobSync shortcut ([a7e515a](https://github.com/BakerSean168/digital-biome/commit/a7e515a80494ac56b7cec2ee2e1df89f74763ef2))


### Bug Fixes

* **ci:** preserve candidate artifact after checkout ([251e070](https://github.com/BakerSean168/digital-biome/commit/251e070f8c816e3bed496eac83ac0032fa3c5389))
* **ci:** preserve candidate artifact after checkout ([832b6fc](https://github.com/BakerSean168/digital-biome/commit/832b6fc87ef24c1194adab96b1dae2ef42b9c315))
* **data:** enforce infrastructure public contract boundary ([0423696](https://github.com/BakerSean168/digital-biome/commit/0423696a83f97b36bb74a8b37e51269cfacb4a6b))
* **delivery:** preserve legacy private rollback exporter ([cc1eeeb](https://github.com/BakerSean168/digital-biome/commit/cc1eeeb19ff44a632aaf2661a9b5e504d3793705))
* **nav:** move JobSync shortcut into tools catalog ([0e5ad69](https://github.com/BakerSean168/digital-biome/commit/0e5ad695347a9af7141baedb98d7d3871680d432))
* **nav:** replace JobSync with Job Harness ([891ccdd](https://github.com/BakerSean168/digital-biome/commit/891ccdd466af1cbcf77e7469c51cd1a664a7b212))
* **release:** approve protected Release PR CI ([84b3998](https://github.com/BakerSean168/digital-biome/commit/84b39984d505d08e0d50ce30bde214ea5113e30b))
* **release:** approve protected Release PR CI ([fa3592c](https://github.com/BakerSean168/digital-biome/commit/fa3592c6295d01638b8fbbfa288560d279507acb))
* **release:** dispatch Release PR CI with explicit repository ([76fde5d](https://github.com/BakerSean168/digital-biome/commit/76fde5d4a5a53033448e72bd551080f72f160149))
* **release:** dispatch Release PR CI with explicit repository ([da924d2](https://github.com/BakerSean168/digital-biome/commit/da924d232ee1dc764e2c72b1701504048c81968a))

## [Unreleased]

### Removed

- Retired the temporary `/about/refactor` learning surface; its reusable lessons now live in `docs/refactor-retrospective-v0.1-v0.4.md` and the phase-specific refactor documents.
- Retired `/discover`; global Search remains the canonical search/navigation surface, while asset browsing lives in `/systems`, `/infrastructure`, `/dev`, and `/notes`.

## [0.5.0] - 2026-09-11

### Added

- Added `/about/refactor`, a static Refactor Lab that teaches the v0.1.0-v0.4.0 optimization path through
  problem/root-cause/solution/evidence cards, before/after metrics, and architecture diagrams for data boundaries,
  metadata authority, privacy revocation, and incremental quality gates. The About hero now links to the guide.

### Validation

- The learning page builds to 32.90 KiB raw / 9.44 KiB gzip HTML and adds no page-specific runtime data fetch.
  Production verification remains green, and focused Chromium coverage is now 7/7 including the guide's About
  entry point, four released phases, key evidence, and a 390 px no-horizontal-overflow check.

## [0.4.0] - 2026-09-10

### Added

- Phase 4 adds Biome recommended linting for TypeScript/JavaScript with warnings promoted to CI failures.
- Prettier with the official Astro plugin is enforced through an incremental format ratchet: untouched legacy
  formatting debt is content-hash frozen, while every new or changed code/config file must pass Prettier.

### Changed

- The subscription snapshot builder now consumes the shared full-YAML frontmatter adapter instead of retaining
  a third line-oriented parser; the six-subscription normalized output is byte-semantic-equivalent aside from
  the generated timestamp.
- Existing lint findings were resolved without mass formatting: suspicious callback returns, assignment-in-
  expression loops, control-character validation, unsafe global isNaN calls, production any casts, and avoidable
  non-null assertions were replaced with explicit typed control flow.

## [0.3.1] - 2026-09-10

### Fixed

- Replaced Digital Biome's duplicate line-oriented frontmatter scanners with one shared full-YAML adapter.
  This fixes quoted boolean publication flags such as `private: "true"`, which the old scanner could
  incorrectly treat as public. A postbuild contract now rejects any protected knowledge note route in `dist`.
- Protected knowledge-note routes are now emitted into the production `_routes.json` at build time and
  handled by a generic non-cacheable 404 Pages Function. This prevents an older cached static asset from
  reviving content after a note is made private, while public Notes remain on the static path.

### Changed

- `build-indexes` and the static note catalog fallback now share explicit YAML parsing semantics while
  preserving Thought Forest as canonical metadata authority and keeping asset nested metadata on its existing
  upstream enrich path. Malformed YAML now fails closed instead of silently projecting partial metadata.

## [0.3.0] - 2026-09-10

### Added

- Phase 3 adds structural build gates for About markup density so the full tag directory and contribution
  heatmap cannot regress to per-item SVG/tooltip subtrees.

### Changed

- `/about/tags` keeps the complete SSR tag directory but replaces one Lucide SVG per tag and long repeated
  utility-class payloads with compact semantic links and component-scoped CSS.
- The GitHub contribution heatmap on `/about` now renders one compact SSR cell per day and projects the
  hover tooltip from `data-tooltip`, instead of repeating a tooltip DOM subtree for every contribution day.
- The generated Pagefind surface now prunes default UI, modular UI, and standalone highlight bundles that
  have no runtime owner in Digital Biome's custom typed search adapter; `pagefind.js`, WASM, and index metadata
  remain intact. The Tools E2E synchronization was also corrected to observe the real lazy-load response rather
  than racing the IntersectionObserver with a button click.

### Performance

Phase 3 markup-density measurements use the same committed tag/contribution snapshot before and after the
change. `/about` raw HTML fell from 358.15 KiB to 147.40 KiB (-58.8%) and DOM elements from 2660 to 1176
(-55.8%); gzip fell from 20.76 KiB to 18.75 KiB (-9.6%). `/about/tags` raw HTML fell from 651.27 KiB to
125.13 KiB (-80.8%), DOM elements from 4277 to 1478 (-65.4%), and gzip from 15.80 KiB to 12.31 KiB
(-22.1%). The full 700-tag SSR directory remains present, while SVG count on that page fell from 703 to 3.

Pagefind generated-artifact pruning removes 161.1 KiB of unused files from each production build. Total dist
JavaScript falls from 209.5 KiB to 69.7 KiB (-66.7%) and CSS from 179.5 KiB to 157.9 KiB (-12.0%). This is an
artifact/deployment-surface reduction, not a claim that initial page transfer was 161.1 KiB smaller: those default
UI files were already unreferenced by the rendered site.

### Validation

- Phase 3 implementation merged through PRs #68-#69 with exact-head GitHub checks passing before merge.
- Final local implementation gates: edge 32/32, unit 109/109, infrastructure 42/42, Playwright Chromium 6/6.
- Production build generated 3512 pages; Pagefind indexed 3512 pages / 45176 words; the 130-value private
  infrastructure leak scan passed.
- Hard budgets now enforce `/about` <= 200/32 KiB raw/gzip, `/about/tags` <= 220/24 KiB, total generated
  JavaScript <= 100 KiB, and CSS <= 190 KiB.

## [0.2.0] - 2026-09-10

### Added

- Phase 2 restores focused regression coverage for Cloudflare Access/private handlers, note routing,
  wikilink parsing, Markdown transforms, visibility, and asset-card projection.
- Focused Playwright Chromium E2E now exercises the production-built Notes lazy catalog and URL filters,
  SiteSearch Pagefind integration, Discover's asset fallback, and the Tools lazy catalog/category state.

### Changed

- Removed the unused `mdast` runtime stub and `@pagefind/default-ui`; type-only mdast imports remain
  backed by `@types/mdast`, and Pagefind continues to use the custom typed adapter.
- Notes list pages no longer render empty graph/outline columns; note detail pages expose an explicit
  back-to-Notes route, and title decoration now preserves frontmatter-derived text through DOM
  `textContent` rather than `innerHTML`.
- `/tools` now renders only 16 real bookmark cards into the initial HTML and lazy-loads the complete
  public catalog from `/data/tools-catalog.json` for search, category filtering, or continued browsing.
  The catalog is schema-validated, single-flight/retryable, and shares the existing bookmark repository
  as its publication authority.
- Bookmark favicon fallback no longer relies on inline `onerror` code or raw custom-icon HTML; static
  and deferred cards use DOM event handling and text-only fallbacks.
- Notes now exposes a visible clear-filter action whenever query/tag filters are active and keeps `q`/`tag`
  URL state synchronized, so clearing filters remains stable across refresh/navigation.
- Search intent scheduling now wraps browser timer methods instead of storing unbound host functions, fixing
  the production `TypeError: Illegal invocation` that prevented SiteSearch results from rendering.
- Tag and asset indexes are now rebuilt from the final reconciled Notes snapshot before asset-specific
  enrichment, eliminating the split where 40 of 82 asset entries still carried pre-reconciliation metadata.
- The production deploy verifier now regenerates Digital Biome's gitignored derived indexes from the
  already hash-verified pinned Vault before running infrastructure contracts in a fresh checkout.

### Performance

DB-P2-201 was measured against the same 19-category / 180-assignment content set before and after
implementation. `/tools` raw HTML fell from 633.96 KiB to 63.46 KiB (-90.0%); gzip HTML fell from
34.21 KiB to 8.19 KiB (-76.1%). The deferred tools catalog is 47.75 KiB raw / 14.75 KiB gzip. The
BookmarkGrid client chunk grew from 4.28 KiB raw / 1.57 KiB gzip to 10.65 KiB / 3.76 KiB to own
lazy loading, filtering, keyboard navigation, safe dynamic DOM construction, and recovery behavior.
The initial HTML + grid JavaScript raw footprint still falls by about 88.4%.

### Validation

- Final Phase 2 implementation merged through PRs #62-#65; all exact-head GitHub checks passed.
- Final local gates: edge 32/32, unit 109/109, infrastructure 36/36, Playwright Chromium 5/5.
- Production artifact gates retain the private-data leak scan and hard HTML/JS/CSS/catalog budgets.
- Current-vault authority contracts: 720 tag entries with zero drift and 82 asset entries with zero
  generic metadata drift after reconciliation (down from 40/82 drift before the derived-index fix).
- Legacy PRs #46-#48 were closed after their valid work was migrated; rejected portions were not revived.

## [0.1.0] - 2026-09-10

### Added

- A lazy public Notes catalog at `/data/notes-catalog.json`, with exactly 12 real public NoteCards
  rendered into the initial `/notes` HTML.
- Shared typed browser modules for Notes filtering/pagination, request supersession, Pagefind loading
  and hydration, Discover search/fallback behavior, and safe excerpt normalization.
- Reusable `pnpm verify` and `pnpm verify:full` engineering gates.
- Hard performance budgets for key HTML routes, total JavaScript/CSS output, and the deferred Notes
  catalog, plus structural checks that prevent the full catalog from leaking back into `/notes`.
- Focused regression coverage for Notes lifecycle/recovery, Pagefind failures, stale async searches,
  Discover data-island parsing/classification, Tag Wall accessibility, and verification discovery.

### Changed

- `/notes` now pays only for the first 12 cards on initial navigation; search, tag filtering, and
  further pagination load the catalog on demand instead of embedding the entire knowledge base in
  the page script.
- The About hero Tag Wall is bounded to a representative set while `/about/tags` remains the full
  directory. Duplicate marquee content is hidden from assistive technology and keyboard focus.
- Site Search and Discover now share one typed Pagefind adapter instead of maintaining separate
  loader/init/hydration implementations.
- Discover uses a safe versioned data island and exact normalized asset matching rather than loose
  substring classification.
- PR verification now includes the production build, Pagefind generation, private-data leak scan,
  and performance budgets before merge.
- Public server telemetry now consumes Nezha v2's anonymous `/api/v1/ws/server` stream behind a short
  Cloudflare edge cache instead of retaining a long-lived dashboard PAT in the deployment.
- `AGENTS.md` and touched implementation details were aligned with the current Cloudflare Pages,
  Thought Forest, and verification topology.

### Performance

The Phase 1 baseline was measured before implementation, and the final candidate was measured from
one production build of the integrated branch. KiB uses 1024 bytes.

| Artifact           |     Before |    v0.1.0 |                     Change |
| ------------------ | ---------: | --------: | -------------------------: |
| `/notes` raw HTML  | 1089.4 KiB |  47.8 KiB |                     -95.6% |
| `/notes` gzip HTML |  286.6 KiB |   9.4 KiB |                     -96.7% |
| `/about` raw HTML  |  779.5 KiB | 358.1 KiB |                     -54.1% |
| `/about` gzip HTML |   31.4 KiB |  21.3 KiB |                     -32.2% |
| dist JavaScript    |  187.9 KiB | 202.8 KiB | +7.9% (bounded to 250 KiB) |
| dist CSS           |  176.2 KiB | 176.3 KiB |   ~0% (bounded to 220 KiB) |

The final Notes catalog is 1260.6 KiB, but it is deferred rather than embedded in the initial Notes
HTML and is bounded to 1400 KiB. The final build produced 3512 pages; Pagefind indexed 3512 pages and
45219 words; the private-infrastructure leak scan checked 130 sensitive values successfully.

### Validation

- Final integrated implementation head: `8a2ea3335a85cad7904a02e8f13e32e002ca0cc6`.
- Integration merge on `main`: `f6f7fc03bc3a2aee0c38ac18d79fe7f11065fe8b` (PR #59).
- Final implementation tests: edge 19/19, unit 47/47, infrastructure 6/6.
- Final production build, Pagefind generation, private-data leak scan, and every performance budget
  passed.
- Local artifact smoke returned HTTP 200 for `/notes`, Notes `q`/`tag` URLs, `/about`, `/discover`,
  the Notes catalog, and Pagefind runtime; `/notes` contained exactly 12 SSR cards and no inline full
  catalog.
- Official Reviewer findings on the final repair cycle were resolved before merge; the exact PR head
  and the resulting `main` merge commit both passed GitHub CI.
