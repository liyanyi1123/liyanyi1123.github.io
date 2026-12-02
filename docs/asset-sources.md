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

## Individual experience illustrations

Selected by the user on 2026-12-02 from the numbered candidate preview. The public collection credits PDOHK: `https://k.sina.cn/article_3851597278_pe592b5de027011idk.html`. Titles below are descriptive labels, not verified artwork titles. The source is not an open-license asset collection; publication rights have not been independently verified.

| Experience | Selected candidate | Source image | Website asset stem |
| --- | --- | --- | --- |
| Zhaolian Finance | 01, flower-petal dress | Collection image 3, 700 x 704 | `experience-zhaolian` |
| Kuaishou | 02, red flowers | Collection image 5, 700 x 768 | `experience-kuaishou` |
| ByteDance AML | 03, blue skirt | Collection image 14, 700 x 831 | `experience-bytedance-aml` |
| ByteDance Data | 04, raised hand | Collection image 15, 700 x 824 | `experience-bytedance-data` |

Each image has local 800px and 1600px WebP versions for responsive delivery. Processing uses the same local Real-ESRGAN model and 0.7 denoising blend documented above. Only edge-connected paper regions are matched to the page's background; the full composition and signatures remain visible. These outputs are enhanced previews, not newly obtained high-resolution originals.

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

## Skills and interests media

Added on 2026-12-02. Personal media was supplied by the user in `27秋招/个人网站` and processed locally; originals remain untouched. Photography, hiking and travel images are autorotated, resized within 1400px, and encoded as quality-86 WebP without embedded location metadata. Both videos retain their audio and full duration, with H.264/AAC MP4 and fast-start metadata for browser playback. Knowledge graphs uses 1280px width; Art x AI uses 960px width. Posters are extracted from the corresponding videos.

| Card | Supplied file or existing project asset | Website files |
| --- | --- | --- |
| Knowledge graphs | `skill-KG.mov` | `cards/knowledge-graphs.mp4`, `cards/knowledge-graphs.webp` |
| Art x AI | `爱好-AI艺术.mp4` | `cards/art-ai.mp4`, `cards/art-ai.webp` |
| Photography | `爱好-摄影.JPG` | `cards/photography.webp` |
| Travel | `爱好-旅行.jpeg` | `cards/travel.webp` |
| Hiking | `爱好-徒步.JPG` | `cards/hiking.webp` |
| Multimodal generation | Existing CultureWeave project poster | `demos/culturalweaver/yi-inherit.jpg` |

The following supplementary photographs are illustrative, not represented as the user's work. Each card links to its source. Files are downloaded at 1200px width, quality 85, as WebP under the Unsplash license (`https://unsplash.com/license`).

| Card | Photo page | Image identifier |
| --- | --- | --- |
| AI product design | `https://unsplash.com/photos/bjemWZcNF34` | `photo-1526378787940-576a539ba69d` |
| Prompts and workflows | `https://unsplash.com/photos/zoCDWPuiRuA` | `photo-1512758017271-d7b84c2113f1` |
| Model evaluation and data quality | `https://unsplash.com/photos/JKUTrJ4vK00` | `photo-1551288049-bebda4e38f71` |
| AI application development | `https://unsplash.com/photos/MgtHZ4zlC1U` | `photo-1576836165612-8bc9b07e7778` |

Video controls reuse Lucide's `play`, `pause`, `volume-x` and `volume-2` geometry from `https://github.com/lucide-icons/lucide/tree/main/icons`. The existing Lucide license applies.

The designer and illustrator of the six original user-supplied poster references remain unverified. The site should not attribute these illustrations to a named artist based solely on stylistic similarity.

## University marks

Added on 2026-12-02, above the corresponding school names. Marks identify the user's education and retain their official colors and proportions.

| Asset | Official source |
| --- | --- |
| `brands/hkust.svg` | `https://hkust.edu.hk/sites/default/files/2024-03/HKUST_logo_1.svg`, referenced on the university homepage |
| `brands/bupt.png` | `https://vi.bupt.edu.cn/images/ls1-icn1.png`, the university visual identity site's emblem specification preview |
