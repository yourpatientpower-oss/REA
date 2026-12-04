# NVIDIA and China: AI-Chip Export Controls, Licenses and Revenue

**Client briefing report** · Last updated 2026-12-04 · Coverage: May 2020 to 2026-12-04

> **Informational only.** This report is not legal, compliance, investment or procurement advice. Export-control status depends on the exact item, its ECCN, the destination, the end user, the end use, license conditions and the transaction date. Confirm any specific transaction with export counsel and, where needed, with BIS.

**How to read the labels.** Every material figure carries one of these source labels: **Company-disclosed** (NVIDIA SEC filings), **Regulator** (Federal Register, BIS, White House), **Congressional** (House committee records), **Media-reported**, **Estimate** (our arithmetic or third-party estimates, always labelled), or **Not publicly specified**.

---

## 1. Executive summary

Until August 2022, NVIDIA sold its top data-center GPUs, the A100 and its systems, into China under general export rules. Since then, U.S. policy has moved in layers. A letter-based license requirement came first in August 2022. Rule-based thresholds followed in October 2022 and were tightened in October 2023. NVIDIA's China-specific designs then lost their compliant status one after another.

- **A100 and H100** have needed a license for China since 26 August 2022.
- **A800 and H800**, the China variants with slower interconnect, were caught by the October 2023 rule, effective immediately on 23 October 2023.
- **H20**, designed to sit under the 2023 thresholds, was NVIDIA's main China product until 9 April 2025, when it too became license-dependent. NVIDIA took a **$4.5 billion charge** (company-disclosed). Licenses granted from August 2025 produced only about **$60 million** of H20 revenue (company-disclosed). A **15% government revenue share** was announced but never codified.
- **H200** followed a different route. On 8 December 2025 the President announced sales to "approved customers" with **25%** to the U.S. In January 2026 two separate actions put this in place. A **Section 232 tariff** of 25% applies when chips enter the U.S. for mandatory testing. A **BIS rule** moved H200-class chips to **case-by-case** review for China and Macau, subject to nine exporter certifications.

Approvals did not translate cleanly into sales. As of 11 May 2026, BIS had approved licenses covering **879,868** NVIDIA and AMD chips for Chinese buyers, and none had shipped (congressional records, media-reported). Beijing restricted imports, and NVIDIA booked a **$0.4 billion H200 charge**. Shipments then reached **$2.4 billion** in the quarter to 25 October 2026 (company-disclosed). On 17 November 2026 NVIDIA said it had stopped selling H200 to China, and its outlook now assumes **no China data-center compute revenue**.

Keep four things apart throughout this report: a **restriction**, a **license requirement**, an **approved license**, and an actual **shipment or recognized revenue**. The central uncertainty is speed. U.S. policy, Chinese import policy and NVIDIA's own commercial choices have each reversed within months, so an approved license is permission, not a forecast.

## 2. Bottom line

- **A100 / H100: license required for China since 2022-08-26.** They are not generally available for China sales. Since 2026-01-15 they technically fall within the case-by-case policy, because they are below the H200 thresholds. No licenses for them have been publicly reported. *Confidence: high.*
- **A800 / H800: license-dependent since 2023-10-23.** The China-variant route closed. Treat both as restricted items. *Confidence: high.*
- **H20: license-dependent since 2025-04-09.** Selected licenses followed from August 2025, but they produced only about $60M of revenue in FY2026. The 15% revenue share was never written into regulation. *Confidence: high (company-disclosed).*
- **H200: case-by-case review for China/Macau since 2026-01-15.** Approvals are specific to customer, quantity and conditions. Every shipment needs U.S. third-party testing, which triggers a 25% import tariff that NVIDIA says it absorbs. *Confidence: high (regulator and company-disclosed).*
- **B200 / Blackwell and newer: no public pathway.** They exceed the 21,000 TPP or 6,500 GB/s thresholds and stay under presumption of denial for China. *Confidence: high.*
- **NVIDIA's current stance: stopped selling H200 to China (2026-11-17).** Its Q4 FY2027 outlook assumes no China data-center compute revenue, so policy permission no longer equals commercial intent. *Confidence: high for the outlook (filed). The "stopped selling" statement is media-reported from the earnings call.*
- **Approved licenses are not shipments.** The roughly 880,000 approved chips are permissions as of May 2026. They are not deliveries, and they are not revenue. *Confidence: medium (secondary reporting of congressional records).*
- **New third-country and cloud controls (2026-11-19).** Licenses are now needed for Indonesia, Malaysia, Singapore, Thailand and Brazil, and remote access for China-headquartered firms is restricted. Diversion routes are narrowing. *Confidence: high (regulator).*

## 3. Policy timeline

The table lists the main events in order. The appendix holds every event in the dataset, with full fields.

{{TIMELINE_TABLE}}

**Points of correction against the brief.**

- NVIDIA disclosed the August 2022 requirement in an 8-K filed **31 August 2022**. The 1 September 2022 filing reported follow-on authorizations: H100 development, A100 support to 1 March 2023, and Hong Kong logistics to 1 September 2023.
- The **16 December 2025** Alibaba date and the **16 March 2026** Tesla Shanghai date appear to be *application* dates in the committee records. NVIDIA's own filings say the first H200 license was granted in **February 2026**, after the January rule.
- The **16 April 2026** 8-chip license could not be found in any source we reviewed. It is retained as *Unclear / low confidence*.

## 4. Chip-by-chip status

Technical specifications **do not by themselves determine export eligibility**. What matters is the item's ECCN classification (usually 3A090 or 4A090 for these products), the destination, the end user and its parent's headquarters, the end use, the license conditions and the date of the transaction. TPP figures below are **our estimates**, worked out as dense tensor TFLOPS × operand bit length, which is the 3A090 formula applied to published peak specs. They are not official classifications.

| Chip | Architecture | Key specifications | China sales status (2026-12-04) | Governing policy / license treatment | Revenue arrangement | Financial impact | Confidence |
|---|---|---|---|---|---|---|---|
| **A100** (SXM 80GB) | Ampere (2020) | 80 GB HBM2e; 2,039 GB/s; NVLink 600 GB/s; 312 TFLOPS dense FP16/BF16; 19.5 TFLOPS FP64 Tensor; 400 W; est. TPP ≈ 4,990 | Restricted; license required | License since 2022-08-26; 3A090 since Oct 2022. Since 2026-01-15, case-by-case eligible if all certifications are met (no licenses publicly reported) | None | ~$400M of Q3 FY23 outlook put at risk (company-disclosed) | High (NVIDIA datasheet) |
| **H100** (SXM5) | Hopper (2022) | 80 GB HBM3; 3.35 TB/s; NVLink 900 GB/s; ~989 TFLOPS dense BF16, ~1,979 dense FP8; up to 700 W; est. TPP ≈ 15,800 | Restricted; license required | As A100 (named in the Aug 2022 letter). Below the 2026 thresholds, so technically case-by-case eligible | None | Not separately disclosed | High (NVIDIA datasheet) |
| **A800** | Ampere (China variant, 2022) | A100-class compute and memory; NVLink cut to 400 GB/s (reported) | Restricted since 2023-10-23 | Sold without a license Nov 2022 to Oct 2023; licensed under the Oct 2023 rule (TPP ≥ 4,800) | None | Not publicly specified | Medium. NVIDIA's current "A800 40GB Active" is a separate workstation card; do not confuse the two |
| **H800** | Hopper (China variant, 2023) | H100-class compute; 80 GB HBM3; NVLink cut to ~400 GB/s (reported); full datasheet not public | Restricted since 2023-10-23 | As A800 | None | Not publicly specified | Low–medium (media-reported specs) |
| **H20** | Hopper (China variant, 2023–24) | 96 GB HBM3; ~4.0 TB/s; NVLink 900 GB/s; ~148 TFLOPS dense BF16, ~296 dense FP8; ~400 W; est. TPP ≈ 2,370 | License required since 2025-04-09; selected licenses from Aug 2025; negligible sales | USG letter covers H20 and any IC matching its memory or interconnect bandwidth (China, HK, Macau, D:5). Case-by-case eligible since 2026-01-15 | 15%+ "expectation" announced Aug 2025; not codified; payment not disclosed | $4.5B charge (Q1 FY26); $2.5B unshippable in Q1; ~$8.0B Q2 FY26 loss (est.); ~$60M licensed revenue in FY26 | Specs: medium (third-party reported; no public NVIDIA datasheet). Financials: high |
| **H200** (SXM) | Hopper (2024) | 141 GB HBM3e; 4.8 TB/s; NVLink 900 GB/s; ~1,979 TFLOPS dense FP8; up to 700 W; est. TPP ≈ 15,800 | Case-by-case since 2026-01-15; licenses from Feb 2026; $2.4B shipped in Q3 FY27; NVIDIA stopped selling 2026-11-17 | 91 FR 1684: TPP < 21,000 and total DRAM bandwidth < 6,500 GB/s; nine certifications; US third-party testing of every shipment | 25% Section 232 tariff on import for testing; NVIDIA says it is not passed on | $0.4B charge (H1 FY27); <1% of DC revenue in Q2 FY27; $2.4B in Q3 FY27 | High (NVIDIA product page; regulator; company-disclosed) |
| **B200 / GB200 / Blackwell Ultra / Rubin** | Blackwell (2024–25); Rubin (2026) | B200: up to 192 GB HBM3e; 8 TB/s; NVLink 1.8 TB/s; ~4.5 PFLOPS dense FP8 per GPU; ~1,000 W; est. TPP ≈ 36,000 | Not authorized | Above the case-by-case thresholds, so presumption of denial for China/Macau; explicitly excluded on 2025-12-08 | None | None (no sales) | High for policy; medium for specs (configuration-dependent) |

*Specification sources: NVIDIA A100 datasheet, H100 and H200 product pages, DGX/HGX B200 pages; H20, A800 and H800 from contemporaneous third-party reporting. Peak figures vary by form factor (SXM vs PCIe) and sparsity; dense figures are used here.*

## 5. BIS rules and licensing framework

**What a BIS license requirement is.** The Export Administration Regulations (EAR) control certain items by classification (for example ECCN 3A090 for advanced ICs). When a control applies to a destination or party, the export, reexport or in-country transfer is unlawful without a license from BIS, the Commerce Department's Bureau of Industry and Security. A license requirement does not ban the trade. It makes each transaction depend on a government decision.

**Presumption of denial.** BIS reviews the application but starts from "no". An approval needs unusual justification, and in practice approvals are rare. This was the default for advanced chips to China and Macau from October 2023 until January 2026.

**Case-by-case review.** BIS and the other reviewing agencies (State, Defense, Energy) weigh each application on its merits, with no presumption either way. Under the January 2026 rule, case-by-case review is available only if the applicant makes every certification below. Without them, the application falls back to presumption of denial.

**What an approved license authorizes.** One exporter may ship specific items (by model and specifications), up to a stated quantity, to named parties in a named destination, subject to the stated conditions and validity period. It is not a general permission for the product or for the country.

**Why approval ≠ shipment ≠ revenue.** After approval, the exporter still needs a buyer willing and allowed to import, which Beijing has restricted. It also needs product built and tested, the U.S. third-party lab certification filed before export, tariffs paid on import for testing, and delivery accepted. Revenue is then recognized under accounting rules, usually when control passes to the customer. Any step can fail. The H200 record shows this: 879,868 chips approved, none shipped by May 2026, $2.4B shipped in one later quarter, then a halt.

**Destinations.**

- **China and Macau.** These are the core controlled destinations. The January 2026 case-by-case policy covers exports *from the United States* to end users *located in* China or Macau.
- **Hong Kong.** It has been treated as part of China for EAR purposes since 2020. NVIDIA's filings describe the H20 requirement as covering "China (including Hong Kong and Macau)".
- **Country Group D:5** (U.S. arms-embargoed countries, which include China) and **Macau**. Reexports and in-country transfers of H200-class chips stay under presumption of denial. So do exports to entities headquartered in, or whose ultimate parent is headquartered in, D:5 or Macau but located elsewhere.
- **D:1 and D:4** (national-security and missile-technology concern groups). These have needed licenses since the October 2023 rule. Under the November 2026 rule, applications for these items to D:1 and D:4 destinations and the UAE are reviewed under a presumption of approval. This excludes D:5 destinations, destinations also in Country Groups A:5 or A:6, and D:5- or Macau-headquartered parties.
- **Indonesia, Malaysia, Singapore, Thailand, Brazil.** These have needed licenses since 2026-11-19 because of diversion risk. Recipients headquartered in the U.S. are exempt if they meet the reporting conditions.

**The nine certifications in the January 15, 2026 rule** (91 FR 1684, Supplement No. 2 to Part 748, paragraph (dd)):

| # | Condition | What it means in practice |
|---|---|---|
| i | Disclose U.S. shipment volume and specs (TPP, total DRAM bandwidth, interconnect bandwidth, co-packaged DRAM capacity, peak power) | BIS can check the chip really sits under 21,000 TPP and 6,500 GB/s |
| ii | **Sufficient U.S. supply; no foundry diversion** | No export if it would delay any U.S. order for advanced-node ICs; foundry capacity for U.S. customers may not be diverted |
| iii | **50% volume cap** | Aggregate TPP shipped to China/Macau must not exceed 50% of aggregate TPP shipped to U.S. end users of the same product |
| iv | No military, military-intelligence or WMD end use or user; no Entity List or §744.8 parties; no remote access for such parties | Standard end-use and end-user screening, extended to remote access |
| v | **Know-your-customer procedures** from the ultimate consignee | Written KYC to stop prohibited remote access |
| vi | List of remote IaaS users in China, Macau, Russia, Iran, North Korea, Cuba, Venezuela, Belarus | Visibility of cloud customers |
| vii | IaaS limits: no transfer of model weights to prohibited parties; no undisclosed end users | Cloud and model-weight leakage controls |
| viii | **Recipient security demonstration** | A description of physical security at the consignee's site |
| ix | **Independent U.S. third-party testing of every shipment** | A lab headquartered in the U.S., not controlled from D:5 or Macau, with no stake in the deal, tests representative samples in the U.S. before export. BIS may revoke a lab's qualification at any time |

These conditions explain the tariff mechanics. Chips must physically enter the U.S. for testing, and the 14 January 2026 proclamation imposes a 25% duty on covered advanced chips imported for purposes other than the U.S. supply-chain buildout. NVIDIA's filings link the two.

## 6. Financial impact analysis

These metrics are different things. Do not add them together or treat them as substitutes for one another:

- **Foregone revenue**: sales that could not happen, which are usually estimates.
- **Charges**: inventory write-downs and purchase-obligation reserves, which are actual and one-time.
- **Government take**: the 15% expectation for H20 and the 25% tariff for H200, which are separate mechanisms.
- **Approved-license value**, **potential order value**, **shipments**, and **recognized revenue**: four separate stages of a sale.
- **China share of revenue**: based on customer location, and the basis changed in FY2026.

### Financial events

| Date | Event | Chip | Financial metric | Amount / % | Period | Basis | Confidence | Source |
|---|---|---|---|---|---|---|---|---|
| 2022-08-31 | Aug 2022 license requirement | A100/H100 | Outlook at risk | ~$400M | Q3 FY23 | Company-disclosed; forward-looking | High | [S01](#sources) |
| 2025-04-15 | H20 license requirement | H20 | Expected charges | Up to ~$5.5B | Q1 FY26 | Company estimate | High | [S10](#sources) |
| 2025-05-28 | Q1 FY26 results | H20 | Inventory and purchase-obligation charge | **$4.538B** | Q1 FY26 (Feb–Apr 2025) | Company-disclosed; actual; one-time | High | [S11](#sources) |
| 2025-05-28 | Q1 FY26 results | H20 | H20 sales before requirement | $4.6B | Q1 FY26 | Company-disclosed; actual | High | [S11](#sources) |
| 2025-05-28 | Q1 FY26 results | H20 | Revenue unable to ship | $2.5B | Q1 FY26 | Company-disclosed; actual foregone | High | [S11](#sources) |
| 2025-05-28 | Q2 FY26 outlook | H20 | Foregone revenue in outlook | ~$8.0B | Q2 FY26 | Company estimate | High | [S11](#sources) |
| 2025-08-11 | H20 licenses / 15% | H20 | Government revenue share | 15% (or more) | From Aug 2025 | Announced; **not codified**; payment not disclosed | Medium | [S13](#sources), [S15](#sources) |
| 2025-08-27 | Q2 FY26 results | H20 | Reserve release; H20 China sales | +$180M; $0 to China | Q2 FY26 | Company-disclosed; actual | High | [S12](#sources) |
| 2026-02-25 | FY26 10-K | H20 | Licensed H20 revenue | ~$60M | FY26, cumulative | Company-disclosed; actual | High | [S15](#sources) |
| 2026-01-15 | Section 232 proclamation | H200 | Import tariff | 25% ad valorem | From 2026-01-15 | Regulator; amount paid not disclosed | High | [S17](#sources) |
| 2025-12 to 2026-05 | H200 approvals | H200 (+AMD MI325X) | Approved license quantity | 879,868 chips (of 3,444,160 requested; 21 applications) | As of 2026-05-11, cumulative | Congressional records via media; **licenses, not shipments** | Medium | [S23](#sources), [S24](#sources) |
| 2025-12-16 (app.) | Alibaba approval | H200 | Approved quantity | 75,000 (of 948,950 requested) | As of 2026-05-11 | Congressional records via media | Medium | [S29](#sources) |
| 2026-03-16 (app.) | Tesla Shanghai approval | H200 | Approved quantity | 4,000 | As of 2026-05-11 | Congressional records via media | Medium | [S30](#sources) |
| 2026-04-16 | 8-chip approval | H200 | Approved quantity | 8 | Not publicly specified | Client dataset; **not verified** | Low | [S22](#sources) |
| 2026-05-20 | Q1 FY27 | H200 | China DC Hopper shipments; H200 revenue | $0; $0 | Q1 FY27 | Company-disclosed; actual | High | [S19](#sources) |
| 2026-08-26 | Q2 FY27 | H200 | Inventory and purchase-obligation charge | **$0.4B** | H1 FY27 | Company-disclosed; actual; one-time | High | [S20](#sources) |
| 2026-08-26 | Q2 FY27 | H200 | China DC Hopper shipments | < 1% of $89.0B DC revenue | Q2 FY27 | Company-disclosed; actual | High | [S20](#sources) |
| 2026-11-17 | Q3 FY27 | H200 | China DC Hopper shipments | **$2.4B** (2.2% of DC revenue; 2.1% of total) | Q3 FY27 (Jul 27–Oct 25, 2026) | Company-disclosed; percentages are our calculation | High | [S21](#sources) |
| 2026-11-17 | Q4 FY27 outlook | All DC compute | China DC compute revenue assumed | $0 (outlook $130.0B ±3%) | Q4 FY27 | Company-disclosed; forward-looking | High | [S21](#sources) |

**Why we did not value the approvals.** No credible source gives both a contractual H200 price for China and a shipment basis. Multiplying 879,868 chips by a list-price estimate would produce a number that looks like revenue but has no basis. NVIDIA's own disclosures show the gap: zero revenue against hundreds of thousands of approved units through May 2026.

**The 15% versus the 25%.** The H20 share was a stated *expectation* tied to licenses, never published as a regulation, and NVIDIA has not disclosed any payment. If it had applied to the ~$60M of licensed H20 revenue, it would come to about $9M (illustrative arithmetic only). The H200 25% is a *tariff* on import into the U.S. for mandatory testing, under the Section 232 proclamation. NVIDIA says it absorbs the tariff rather than passing it on. The tariff is charged on customs value, which is not the same as NVIDIA's selling price, so it cannot be derived from the $2.4B shipment figure.

### China as a share of NVIDIA revenue

| Fiscal year | China (incl. Hong Kong) revenue | Total revenue | Share | Basis |
|---|---|---|---|---|
| FY2023 (to Jan 2023) | $5.785B | $26.974B | 21% | Billing location (FY25 10-K) |
| FY2024 (to Jan 2024) | $10.306B | $60.922B | 17% | Billing location |
| FY2025 (to Jan 2025) | $17.108B | $130.497B | 13% | Billing location |
| FY2025 (recast) | $25.048B | $130.497B | 19% | **Customer HQ location** (FY26 10-K recast) |
| FY2026 (to Jan 2026) | $19.677B | $215.938B | 9% | Customer HQ location |
| Q2 FY2027 (to Jul 2026) | $7.880B | $96.221B | 8% | Customer HQ location |

*Shares are our calculations. The geographic line covers all product lines, including gaming, so it is **not** China data-center sales. NVIDIA changed the basis in Q3 FY2026, so do not compare the two bases directly.*

## 7. What "authorized to sell" does and does not mean

> **Six rules for reading any China chip headline**
>
> 1. **A restriction** can ban an export outright or attach conditions to it. Most U.S. AI-chip controls are license requirements, not outright bans.
> 2. **A license requirement** means each transaction needs U.S. government authorization. It says nothing about whether that authorization will be given.
> 3. **A license approval** is specific to one exporter, one product, one customer, one quantity, one destination and a set of conditions, and it has a validity period.
> 4. **A policy change** (for example, presumption of denial → case-by-case) makes approvals *possible*. It is not a blanket authorization for anyone to sell.
> 5. **A revenue share or tariff** is separate from license approval. The H20 15% was never codified. The H200 25% is a tariff under a different legal authority.
> 6. **Reported approvals** are not deliveries and not revenue. Use company filings for shipments and recognized revenue.

## 8. Risks, open questions and monitoring points

| Risk / question | Why it matters | Evidence that would signal a change |
|---|---|---|
| **Further BIS rule changes** | The November 2026 IFR is open for comment to 2027-01-19 and can be revised; BIS can also amend thresholds or certifications | Federal Register final rule; changes to Supplement No. 2 to Part 748 (dd); new FAQs |
| **Congressional constraints** | The committee release and bills such as the GAIN AI Act and the Remote Access Security Act (cited in NVIDIA's 10-Q) could limit executive discretion | NDAA text; committee hearings; ECRA disclosure requests |
| **U.S.–China negotiations** | The H200 opening was announced alongside presidential diplomacy and could be traded away or widened | Joint statements; Truth Social posts; Commerce announcements |
| **Entity List and end-user changes** | Approved buyers (Alibaba, Tencent, Baidu) are reportedly on the Pentagon's Chinese military companies list; designation would end their eligibility | Entity List additions; 1260H list updates; license revocations |
| **Chinese import, security and localization policy** | Beijing restricted H200 imports and questioned H20 security; it decides whether licensed chips are bought | MIIT/CAC guidance; customs data; Chinese buyers' procurement statements; Huawei Ascend supply |
| **Diversion and enforcement** | Media reports of licensees with empty offices raise enforcement and revocation risk | BIS penalties; DOJ cases; license suspensions; third-party lab revocations |
| **NVIDIA's commercial choice** | NVIDIA stopped H200 China sales; leadership changed twice in November 2026 | Q4 FY27 results (expected late Feb 2027); new board security committee disclosures; outlook language on China |
| **Do approvals convert?** | 879,868 approved chips against $2.4B shipped in one quarter | China DC Hopper shipments line in CFO commentary; 10-Q risk factors |
| **H20 revenue share** | The 15% was never codified, so its legal basis and payments are unclear | Any regulation, contract disclosure or Treasury receipts |
| **Scope of H200 case-by-case** | Approvals could widen (more buyers, MI325X-class peers) or narrow (fewer approvals, tighter certifications) | Future congressional releases; BIS licensing statistics; NVIDIA disclosures |
| **Supply and roadmap** | The 50% cap and the U.S.-supply certification tie China volumes to U.S. demand; Hopper is end-of-life | NVIDIA supply commitments; Hopper inventory charges |

## 9. Sources and methodology

{{SOURCES_TABLE}}

**Methodology.**

- **Event selection.** We included every event named in the client brief, plus well-sourced events that change legal status, commercial status or disclosed financials: authorizations, the tariff, financial disclosures, the November 2026 IFR and the governance changes. Product launches are included only where they changed China eligibility.
- **Source hierarchy.** Primary sources come first: Federal Register, White House documents and NVIDIA SEC filings, all read directly for this report. Congressional records come next. We could **not** retrieve the House committee PDF directly, so license-level figures rely on consistent secondary reporting and are rated medium confidence. Media sources are used only for announcements and context.
- **Financial treatment.** Each figure is tagged by basis (company-disclosed, regulator, congressional, media-reported, estimate), by period, and as actual, estimated, cumulative or one-time. Percentages we calculated are labelled. We did not multiply approved quantities by prices.
- **Uncertainty.** Each event carries a confidence rating: **High** (primary text read), **Medium** (consistent credible secondary reporting or partial primary), **Low** (single or unverified source). Where sources conflict, the conflict is stated in the event row.
- **Dataset.** The full event dataset (33 events) is included in the appendix and as `events.csv` (UTF-8, ISO dates) for spreadsheet use.

**Disclaimer.** This report is informational. It is not legal, compliance, investment or procurement advice. Policies cited here can change without notice.

## 10. Assumptions

1. "China" follows NVIDIA's and BIS's usage: the People's Republic of China, with Hong Kong treated as part of China for EAR purposes and Macau treated alongside it.
2. NVIDIA fiscal years end in late January; FY2027 runs from 26 January 2026 to about 31 January 2027.
3. "Data Center Hopper shipments to China" in CFO commentary is treated as the best available proxy for licensed H200 (and residual H20) China revenue. NVIDIA does not split the line by model.
4. Dates in the brief for the Alibaba, Tesla and 8-chip approvals are assumed to come from the committee records. Where they conflict with NVIDIA's "February 2026" first-license statement, we assume they are application dates.
5. TPP values are estimates from published dense specs. Official classification may differ.
6. The 879,868 figure covers NVIDIA H200 and AMD MI325X combined. NVIDIA's share is reported at about 580,000 by one outlet, which is unverified.

## 11. Facts to verify before reliance

1. **The House committee PDF itself** (S22): totals, the Alibaba, Tencent and Tesla rows, the application and approval dates, and whether an 8-chip NVIDIA approval dated 2026-04-16 exists.
2. **Approval dates versus application dates** for the December 2025 entries, given NVIDIA's statement that licenses began in February 2026.
3. **The "stopped selling H200 to China" statement**: confirm from the Q3 FY27 call transcript (the filed commentary confirms only the outlook exclusion).
4. **H20, A800 and H800 specifications**: NVIDIA has not published full datasheets for these China variants.
5. **Federal Register citations** for the 2022, 2023 and 2025 rules (document numbers 2022-21658, 2023-23055, 2025-00636), which were not re-fetched for this edition.
6. **Whether any 15% H20 payment was made**, and under what legal instrument.
7. **The Pentagon-list status** of named licensees, which is the committee's characterization.
8. **Exact launch dates** of A800 (late 2022) and H800 (March 2023), which are from press reports.

## 12. Monitoring calendar

| When | Item | Why |
|---|---|---|
| 2027-01-19 | Comment deadline, BIS remote-access IFR (RIN 0694-AK50) | Possible revisions to remote-access, five-country and H200-class provisions |
| Late Feb 2027 (date TBC) | NVIDIA Q4 FY27 results and FY27 10-K | First full disclosure after the H200 halt; China revenue by HQ location; any further charges |
| Late May 2027 (date TBC) | NVIDIA Q1 FY28 results | Whether China DC compute stays at zero |
| Ongoing, weekly | Federal Register (BIS, 15 CFR 734–774) | Rule changes, Entity List additions |
| Ongoing | House Foreign Affairs and Senate Banking committees | Further ECRA disclosures; GAIN AI Act and Remote Access Security Act progress |
| Ongoing | U.S.–China leader and trade-team meetings | Any bargaining over chip access |
| Ongoing | MIIT / CAC / customs guidance in China | Import permission for licensed chips |
| Periodic | Section 232 semiconductor tariff updates | The proclamation directs Commerce reporting that may modify the 25% duty |

## Appendix: event table

Columns match the dashboard fields. Dates are ISO 8601. `null` means not publicly specified. The same data is in `events.csv`.

{{APPENDIX}}
