# Progress Tracker

> Resume guide. Read this first. Never delete this file.
> Trust the filesystem over this file: if they disagree, the filesystem wins.

stage: qa
status: in_progress
updated: 2026-11-19T19:50Z

## Next action
Run the immutable QA harness and fix L0–L4 failures.

## Gates
- [x] extract — routes mapped (20/20)
- [x] extract — `.txt` filled (20/20)
- [x] extract — assets copied (12/12)
- [x] extract — `content-manifest.json` complete
- [x] extract — manifest validated against the `.txt` files
- [ ] extract — `site_old` deleted
- [x] plan — planning appended to every `.txt` (20/20)
- [x] build — app initialized
- [x] build — layout wrappers
- [x] build — design system / tokens
- [x] build — routes implemented (20/20)
- [ ] build — `.txt` removed
- [ ] qa — L0 / L1 / L2 / L3 / L4 / L5
- [ ] qa — `QA_REPORT.md`

## Routes
| route | .txt | planned | implemented | parity | notes |
| --- | --- | --- | --- | --- | --- |
| `/` | `home.txt` | ✅ | ✅ | ☐ | Home |
| `/about` | `about.txt` | ✅ | ✅ | ☐ | About Us (new page for the old dropdown parent) |
| `/our-team` | `our-team.txt` | ✅ | ✅ | ☐ | Our Team |
| `/our-office` | `our-office.txt` | ✅ | ✅ | ☐ | Our Office |
| `/services` | `services.txt` | ✅ | ✅ | ☐ | Services |
| `/services/cleanings` | `services/cleanings.txt` | ✅ | ✅ | ☐ | Cleanings |
| `/services/dental-exams-x-rays` | `services/dental-exams-x-rays.txt` | ✅ | ✅ | ☐ | Dental Exams & X-Rays |
| `/services/fillings` | `services/fillings.txt` | ✅ | ✅ | ☐ | Fillings |
| `/services/extractions` | `services/extractions.txt` | ✅ | ✅ | ☐ | Extractions |
| `/services/crowns-bridges-veneers` | `services/crowns-bridges-veneers.txt` | ✅ | ✅ | ☐ | Crowns, Bridges & Veneers + Same Visit Crowns |
| `/services/whitening` | `services/whitening.txt` | ✅ | ✅ | ☐ | Whitening |
| `/services/smile-makeover` | `services/smile-makeover.txt` | ✅ | ✅ | ☐ | Smile Makeover |
| `/services/suresmile-aligners` | `services/suresmile-aligners.txt` | ✅ | ✅ | ☐ | SureSmile Aligners |
| `/new-patients` | `new-patients.txt` | ✅ | ✅ | ☐ | New Patients |
| `/testimonials` | `testimonials.txt` | ✅ | ✅ | ☐ | Testimonials |
| `/education` | `education.txt` | ✅ | ✅ | ☐ | Education/Blog |
| `/contact-us` | `contact-us.txt` | ✅ | ✅ | ☐ | Contact Us |
| `/faq` | `faq.txt` | ✅ | ✅ | ☐ | New: FAQ hub from existing Q&A |
| `/appointments` | `appointments.txt` | ✅ | ✅ | ☐ | New: internal appointment request |
| `/insurance` | `insurance.txt` | ✅ | ✅ | ☐ | New: insurance answer expanded into a page |

## Assets
copied: 12/12
missing: (none)

## Blockers
- (none)

## Log
- 18:20 extract — tracker created; old site is a single captured homepage plus a full-page design reference. Navigation exposes 16 canonical pages.
- 18:45 extract — 20 routes mapped; all `.txt` files filled; 12 authentic media assets copied; manifest written and validated against the route tree and disk.
- 18:45 plan — build plan appended to every route file; switching to architecture and implementation.
