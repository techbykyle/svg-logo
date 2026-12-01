# Brand assets, provenance, and usage

The MIT License in this repository applies to package code, build scripts, tests, and original software documentation. It does not grant rights in third-party names, logos, trademarks, trade dress, or other brand assets merely because those assets are distributed by the package.

`icons.json` is the source of truth for the catalog. The published package exposes the same public records through `@techbykyle/svg-logo/metadata` and `@techbykyle/svg-logo/metadata.json`. Each record contains the known source, optional source and guidelines URLs, asset-license classification, visual variant, and color mode.

Records classified as `trademark` should be treated as identification assets belonging to their respective owners. Use them only to identify the corresponding product, company, service, or integration; do not imply affiliation, sponsorship, or endorsement. Consult the owner's current brand guidelines before public or commercial use.

Records classified as `project-owned` identify artwork controlled by the package maintainer or the named project. Their inclusion does not transfer ownership or create a separate trademark license.

## Android

The `Android` component uses Google's flat robot SVG and preserves its 152×89 canvas, clipping boundary, paths, and colors. The component adds a view box for scaling and gives each clip path an instance-specific ID. Android is a trademark of Google LLC. [Android source SVG](https://developer.android.com/static/images/brand/android-head_flat.svg) · [Android brand guidelines](https://developer.android.com/distribute/marketing-tools/brand-guidelines#android_robot)

> The Android robot is reproduced or modified from work created and shared by Google and used according to terms described in the [Creative Commons 3.0 Attribution License](https://creativecommons.org/licenses/by/3.0/).

## Bitbucket

The `Bitbucket` component uses [Simple Icons `bitbucket.svg`](https://github.com/simple-icons/simple-icons/blob/521c96fd04b0ea93034db8715eda5a4de27a58bb/icons/bitbucket.svg), retaining its original 24×24 view box and single vector path on a transparent canvas and inheriting `currentColor`. Simple Icons distributes its contribution under [CC0 1.0 Universal](https://github.com/simple-icons/simple-icons/blob/521c96fd04b0ea93034db8715eda5a4de27a58bb/LICENSE.md). The Bitbucket name and logo remain Atlassian trademarks, subject to [Atlassian's trademark guidelines](https://www.atlassian.com/legal/trademark); the package code's MIT License does not grant rights to those marks.

## Docker

The `Docker` component uses the standalone symbol from Docker’s November 2026 brand identity. It retains the original `0 0 1252 757.78` view box and single vector path and inherits `currentColor` as the source SVG does. [Docker brand guidelines](https://www.docker.com/company/newsroom/media-resources/#logo) · [Docker trademark guidelines](https://www.docker.com/legal/trademark-guidelines/)

## Forgejo

The `Forgejo` component uses the [official monochrome SVG](https://codeberg.org/forgejo/governance/raw/branch/main/branding/logo/forgejo-monochrome.svg) by [Caesar Schinas](https://caesarschinas.com/), distributed under [Creative Commons Attribution-ShareAlike 4.0 International](https://creativecommons.org/licenses/by-sa/4.0/) as stated in the [Forgejo branding documentation](https://codeberg.org/forgejo/governance/src/branch/main/branding#logo). The original 212×212 view box, two paths, three circles, transform, stroke widths, and inherited `currentColor` are retained. The SVG's global stylesheet is replaced with scoped presentation attributes, and its RDF attribution is recorded here and in the package metadata. This adaptation remains under CC BY-SA 4.0, separately from the package code's MIT License.

## Git

The `Git` component uses Jason Long’s standalone Git logomark under CC BY 3.0. It preserves the original view box, path, and transform, and inherits `currentColor` in place of the fixed fill. [Git logo downloads](https://git-scm.com/community/logos) · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) · [Git trademark policy](https://git-scm.com/about/trademark)

## Go

The `Go` component preserves the official blue wordmark’s original `0 0 207 78` view box, five vector paths, and fixed `#00acd7` fill. The Go name and logo are Google trademarks. [Go source SVG](https://go.dev/images/go-logo-blue.svg) · [Go trademark usage guidelines](https://go.dev/brand)

## Google Play

The `GooglePlay` component preserves the Google Play Store header icon’s original 40×40 view box and four colored vector paths. Google Play is a trademark of Google LLC. [Google Play Store header](https://play.google.com/store/games) · [Google Play brand guidelines](https://developer.android.com/distribute/marketing-tools/brand-guidelines#google-play)

## Helm

The `Helm` component retains the official black wheel logo’s original 500×500 view box and all six paths, including the lettering, and inherits `currentColor`. CNCF distributes the artwork under the Linux Foundation’s trademark usage guidelines. [CNCF source SVG](https://raw.githubusercontent.com/cncf/artwork/main/projects/helm/icon/black/helm-icon-black.svg) · [Helm styleguide](https://docs.helm.sh/community/art/) · [CNCF artwork terms](https://github.com/cncf/artwork/blob/main/LICENSE.md)

## Kubernetes

The `Kubernetes` component uses the official black wheel mark from CNCF. It retains the original view box and both vector paths and inherits `currentColor`. [CNCF source SVG](https://raw.githubusercontent.com/cncf/artwork/main/projects/kubernetes/icon/black/kubernetes-icon-black.svg) · [Linux Foundation trademark usage guidelines](https://www.linuxfoundation.org/trademark-usage/)

## Longhorn

The `Longhorn` component uses CNCF’s official standalone black icon for Longhorn, the Kubernetes storage project. It preserves the original view box and both vector paths and inherits `currentColor`. [CNCF source SVG](https://raw.githubusercontent.com/cncf/artwork/main/projects/longhorn/icon/black/longhorn-icon-black.svg) · [Linux Foundation trademark usage guidelines](https://www.linuxfoundation.org/trademark-usage/)

## Microsoft and Windows 11

`MicrosoftColor` uses the four colored squares from Microsoft's 21×21 symbol. [Microsoft identity platform artwork](https://learn.microsoft.com/en-us/entra/identity-platform/howto-add-branding-in-apps)

`Windows11` uses the four-pane Windows 11 path from Simple Icons 9.21.0 with a fixed blue fill (`#0078D4`). [Windows 11 source SVG](https://github.com/simple-icons/simple-icons/blob/9.21.0/icons/windows11.svg)

## Microsoft Store

The `MicrosoftStore` component uses Microsoft's standalone shopping bag from its developer site. It preserves the original 48×49 view box, geometry, colors, gradients, and effects, with instance-specific IDs for SVG definitions. [Microsoft Store source SVG](https://developer.microsoft.com/_devcom/images/views/microsoft-store/logo/store-dark.svg) · [Microsoft Trademark and Brand Guidelines](https://www.microsoft.com/en-us/legal/intellectualproperty/trademarks)

## PostgreSQL

The `PostgreSQL` component preserves the official three-color Slonik elephant’s original view box, vector paths, and blue, white, and black artwork. PostgreSQL and the Slonik logo are registered trademarks of the PostgreSQL Community Association of Canada. [PostgreSQL source SVG](https://wiki.postgresql.org/images/a/a4/PostgreSQL_logo.3colors.svg) · [PostgreSQL trademark policy](https://www.postgresql.org/about/policies/trademarks/)

## Newly added in 0.4.0

| Export | Source basis | Treatment | Classification |
| --- | --- | --- | --- |
| `Antigravity` | [Google Antigravity press kit `antigravity-icon__one-color.svg`](https://antigravity.google/assets/image/brand/antigravity-icon__one-color.svg) | Original 180×180 view box and single path retained exactly; the fixed `#202124` fill is replaced by inherited `currentColor`. | `trademark` |
| `AntigravityColor` | [Google Antigravity press kit `antigravity-icon__full-color.svg`](https://antigravity.google/assets/image/brand/antigravity-icon__full-color.svg) | Original 180×180 view box, paths, ellipses, mask, blur filters, and colors retained exactly. Attribute syntax is converted to JSX, and mask and filter IDs are generated per instance so repeated icons on a page do not collide. | `trademark` |
| `Swift` | [Apple Developer `swift_logo_color.svg`](https://developer.apple.com/swift/resources/images/swift_logo_color.svg), from the official [Swift logo kit](https://developer.apple.com/swift/resources/) | Original view box, tile path, bird path, and fixed colors (`#f05138`, `#fff`) retained exactly; only the Illustrator `enable-background` attribute is dropped. | `trademark` |

Google publishes the Antigravity icons on its [press page](https://antigravity.google/press) and lists no separate brand-usage terms; treat them as identification assets only. Antigravity and Google are trademarks of Google LLC.

Apple's [Swift Logo Guidelines](https://developer.apple.com/swift/resources/) permit the logo only for educators and publishers (course materials and technical publications) and Apple Developer Program members (materials promoting Swift in their apps), and Apple may withdraw that permission at any time. Use only unmodified Apple artwork scaled proportionally: do not recolour it, do not use the bird without its tile, do not add ™ or ®, keep it at least 30 px tall with clear space of a quarter of its height, and do not imply Apple affiliation. Credit it with "The Swift logo is a trademark of Apple Inc." Apple's black and white tile variants are not included because rendering them from the fixed-colour tile would require modifying the artwork.

### Apple platform logos not included

`macOS`, `Mac`, `iOS`, `iPhone`, and `iPad` icons are intentionally absent. Apple publishes no logo artwork for macOS or iOS. The [Mac logo](https://developer.apple.com/licensing-trademarks/mac-logo/) requires a signed, non-transferable Mac Logo Trademark License Agreement, and Apple's iPhone and iPad compatibility icons are limited to authorized licensees. Neither can be redistributed in an open-source package. SF Symbols and Apple product imagery are likewise not permitted for this use.

## Newly added in 0.3.3

| Export | Source basis | Treatment | Classification |
| --- | --- | --- | --- |
| `Linux` | [Simple Icons `linux.svg`](https://github.com/simple-icons/simple-icons/blob/521c96fd04b0ea93034db8715eda5a4de27a58bb/icons/linux.svg), depicting Tux by Larry Ewing | Original 24×24 view box and single path retained exactly; transparent background and inherited `currentColor`. | `trademark` |

Simple Icons distributes its contribution under [CC0 1.0 Universal](https://github.com/simple-icons/simple-icons/blob/develop/LICENSE.md). The original Tux artwork was created by Larry Ewing using The GIMP. The [kernel.org FAQ](https://www.kernel.org/faq.html#can-i-use-the-word-linux-or-the-tux-logo) permits use, including commercial use, with proper credit to Larry Ewing if asked. Retain credit to Larry Ewing and The GIMP when providing attribution. The Linux name remains a trademark of Linus Torvalds; the package code's MIT License does not replace these asset terms.

## Newly added in 0.3.2

| Export | Source basis | Treatment | Classification |
| --- | --- | --- | --- |
| `ArchLinux` | Arch Linux's official [one-color SVG](https://archlinux.org/static/logos/archlinux-logo-black-scalable.svg), linked from its [artwork page](https://archlinux.org/art/) | Standalone symbol path retained exactly, without the wordmark or TM lettering. Its inherited transforms and fixed black fill are omitted; a square `22.734375 16.625 166.1875 166.1875` view box centers the original symbol geometry and allows `currentColor`. | `trademark` |
| `Debian` | Official [Debian Open Use Logo without text](https://www.debian.org/logos/openlogo-nd.svg), by Raul Silva | All 12 original vector paths retained; fixed red fills and editor metadata omitted. The 87.041×108.445 artwork is centered in a square `-10.702 0 108.445 108.445` view box and inherits `currentColor`. | `open-source` |
| `Fedora` | [Simple Icons `fedora.svg`](https://github.com/simple-icons/simple-icons/blob/develop/icons/fedora.svg) | Original 24×24 standalone mark and single path retained, inheriting `currentColor`. | `trademark` |
| `LinuxMint` | [Simple Icons `linuxmint.svg`](https://github.com/simple-icons/simple-icons/blob/develop/icons/linuxmint.svg) | Original 24×24 circular LM mark and single path retained, inheriting `currentColor`. | `trademark` |
| `Manjaro` | [Simple Icons `manjaro.svg`](https://github.com/simple-icons/simple-icons/blob/develop/icons/manjaro.svg) | Original 24×24 rounded mark and single path retained, inheriting `currentColor`. | `trademark` |
| `OpenSUSE` | [Simple Icons `opensuse.svg`](https://github.com/simple-icons/simple-icons/blob/develop/icons/opensuse.svg) | Original 24×24 circular Geeko-head mark and single path retained, inheriting `currentColor`. | `trademark` |

These are transparent, monochrome UI treatments. They identify the distributions without adding wordmarks or background tiles. Fedora's [brand resources](https://docs.fedoraproject.org/en-US/project/brand/) describe its logo usage.

The Debian artwork is copyright © 1999 Software in the Public Interest, Inc., created by Raul Silva, and distributed here under [Creative Commons Attribution-ShareAlike 3.0 Unported](https://creativecommons.org/licenses/by-sa/3.0/), as permitted by [Debian's logo license](https://www.debian.org/logos/). The monochrome square adaptation remains under that license; the changes are listed above. This asset license is separate from the package code's MIT License, and Debian's trademarks remain subject to its policies.

## Newly added in 0.3.1

| Export | Source basis | Treatment | Classification |
| --- | --- | --- | --- |
| `Ubuntu` | Canonical's official standalone [Circle of Friends SVG](https://assets.ubuntu.com/v1/82818827-CoF_white.svg), used on [ubuntu.com](https://ubuntu.com/) | All three circle elements and three vector paths retained exactly. The 60.45×57.87 canvas is centered in a square `0 -1.29 60.45 60.45` view box; fixed white fills are omitted so the mark inherits `currentColor`. Transparent background; no extended orange tag or wordmark. | `trademark` |
| `Canonical` | Same official Ubuntu Circle of Friends SVG | Identical square geometry and monochrome treatment, exposed under a separate identifier at the maintainer's request. This is a package-provided alias for the Ubuntu mark, not Canonical's separate corporate wordmark. | `trademark` |

These are package-provided UI treatments derived from the official standalone vector asset. Brand resources are available from [Canonical Design](https://design.ubuntu.com/resources).

## Newly added in 0.2.9

| Export | Source basis | Treatment | Classification |
| --- | --- | --- | --- |
| `LinkedIn` | Legacy Simple Icons `linkedin.svg`, based on LinkedIn brand assets | Original 24×24 path retained; the fixed fill is omitted so the mark inherits `currentColor`. Consult LinkedIn’s current brand policies before use. | `trademark` |

## Newly added in 0.2.8

| Export | Source basis | Treatment | Classification |
| --- | --- | --- | --- |
| `Npm` | Simple Icons `npm.svg` | Official 24×24 npm mark retained as a single path; the fixed fill is omitted so the mark inherits `currentColor`. | `trademark` |

## Newly added in 0.2.7

| Export | Source basis | Treatment | Classification |
| --- | --- | --- | --- |
| `ACP` | User-supplied `acp_mark-black.svg` | Original vector path and wide view box retained; fixed black fill removed so the mark inherits `currentColor`. | `unknown` |

## Newly added in 0.2.6

| Export | Source basis | Treatment | Classification |
| --- | --- | --- | --- |
| `ClaudeCodeMonochrome` | Anthropic press kit, `Claude Spark - Clay.svg` | Official 94×94 view box and path geometry retained; the Clay fill is omitted so the path inherits `currentColor`. | `trademark` |
| `OpenCodeMonochrome` | OpenCode official repository, `favicon-v3.svg` | Official two-path logo geometry retained; the fixed background rectangle and explicit path fills are omitted so both paths inherit `currentColor`. | `trademark` |
| `XAISquareTransparent` | xAI/SpaceXAI media kit, `spacexai - symbol - black - squared.svg` | Official 600×600 view box, clipping boundary, and black paths retained; only the visible white background rectangle is omitted. | `trademark` |

The existing `ClaudeCode`, `OpenCode`, and `XAI` exports remain unchanged as the official-color assets. The new exports are package-provided UI variants for uniform icon systems; they are not additional official brand-kit files.

## Newly added in 0.2.5

| Export | Source basis | Treatment | Classification |
| --- | --- | --- | --- |
| `Anthropic` | Anthropic press kit, `Anthropic symbol - Slate.svg` | Original view box and vector paths retained; the single Slate fill was removed so the mark inherits `currentColor`. | `trademark` |
| `ClaudeCode` | Anthropic press kit, `Claude Spark - Clay.svg` | Original view box, vector path, and Clay `#D97757` fill retained. Exported as the Claude Code identifier rather than claiming a separate Claude Code wordmark. | `trademark` |
| `GitHubCopilot` | GitHub Primer Octicons, `copilot-24.svg` | Official 24px vector paths retained without fixed fills so the mark inherits `currentColor`. | `trademark` |
| `OpenCode` | OpenCode official repository, `favicon-v3.svg` | Redundant nested SVG and media-query wrapper removed; official view box, geometry, and fixed three-color palette retained. | `trademark` |
| `XAI` | xAI/SpaceXAI media kit, `spacexai - symbol - black - squared.svg` | Official 600×600 view box, clipping, white square background, and black vector paths retained exactly; only SVG-to-JSX attribute syntax was changed. | `trademark` |

`XAI` remains fixed-color because xAI's brand guidelines require its logos to be used exactly as provided, without alteration or adjustment.

## Newly added in 0.2.0

| Export | Source basis | Treatment | Classification |
| --- | --- | --- | --- |
| `Grok` | User-supplied `Grok_Logomark_Dark.svg` | Original vector paths retained; fixed black fills removed so the mark inherits `currentColor`. | `trademark` |
| `GrokKFull` | User-supplied `Grok_Full_Logomark_Dark(1).svg` | Original vector paths and wide view box retained; fixed black fills removed so the mark inherits `currentColor`. | `trademark` |
| `Ranteater` | Ranteater project artwork | Original gradients flattened into a stable palette, the 336×333 canvas centered in a square 336×336 view box, and palette values exposed through CSS custom properties. | `project-owned` |

Some legacy assets predate the metadata manifest and have no verified source URL recorded. A null source or guidelines URL means the repository does not currently document that provenance; it is not a representation that the asset is unrestricted.

Corrections to provenance, licensing classification, official geometry, or brand-guideline links should be made in `icons.json` before expanding use of an affected asset.
