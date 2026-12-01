# Artwork and icon sources

## Illustrations

The six original WebP illustrations in `assets/art/` were prepared from the user's supplied references. Originals are retained. The `-hd-1600.webp` and `-hd-3200.webp` files were processed locally on 2026-12-01; no user images were uploaded to an image service.

Processing uses the official Real-ESRGAN SRVGGNetCompact architecture with 32 convolution layers and 4x scaling. Official `realesr-general-x4v3` and `realesr-general-wdn-x4v3` weights were blended with denoising strength 0.7, inferred in FP32 on Apple MPS, in 256px tiles with 40px context. Edge-connected paper-colored regions were restored to the site's original paper colors, then outputs were resized with Lanczos and encoded as quality-94 WebP. The experience portrait is cropped from the enhanced illustration at 56% of the full image width to keep the complete portrait visible beside each internship.

- Architecture: `https://github.com/xinntao/Real-ESRGAN/blob/master/realesrgan/archs/srvgg_arch.py`
- Model release: `https://github.com/xinntao/Real-ESRGAN/releases/tag/v0.2.5.0`

| Original | Source size | Web output widths |
| --- | --- | --- |
| Introduction | 1954 x 1096 | 1600 / 3200 |
| Education | 734 x 406 | 1600 / 3200 |
| Experience | 730 x 404 | 1600 / 3200 |
| CultureWeave | 726 x 408 | 1600 / 3200 |
| Highway | 726 x 402 | 1600 / 3200 |
| Contact | 1512 x 848 | 1600 / 3200 |

Super-resolution estimates detail and sharpens edges; the generated pixel dimensions do not represent recovered original detail. The watercolor and pencil texture is retained where possible.

## Employer marks

Marks are used to identify the employers in the user's internship history. All files are stored locally to avoid third-party requests during page loads.

| Asset | Source | Preparation |
| --- | --- | --- |
| `brands/zhaolian.png` | `https://file.mucfc.com/cop/0/0/202211/2022110919085859d24b.png`, used by the official `mucfc.com` header | Symbol cropped from the official wordmark |
| `brands/kuaishou.svg` | `https://s1-11673.kwimgs.com/kos/nlav11673/ui-config/footer_logo_normal.svg`, referenced by `kuaishou.com` | Preserved official geometry, removed watermark opacity, applied orange fill |
| `brands/bytedance.png` | `https://lf3-static.bytednsdoc.com/obj/eden-cn/shjpmmv_ljuhklafi/ljhwZthlaukjlkulzlp/images/Pn04bTfD5oKbB3x1NFLcQ3Bxn1b-20261029135132-20261029150506.png`, used by `bytedance.com` | Official 300px transparent icon |

## Contact icons

- `icons/mail.svg`: Lucide, `https://github.com/lucide-icons/lucide/blob/main/icons/mail.svg`.
- `icons/instagram.svg`: Lucide 0.468.0, `https://github.com/lucide-icons/lucide/blob/0.468.0/icons/instagram.svg`.
- Lucide license is retained in `assets/lucide-LICENSE.txt`.
- `icons/wechat.svg`: Simple Icons, `https://github.com/simple-icons/simple-icons/blob/develop/icons/wechat.svg`.
- Simple Icons license is retained in `assets/icons/simple-icons-LICENSE.md`.
