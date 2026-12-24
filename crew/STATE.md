# Crew board

Gumroad link: (none yet)

Owner decision, 2026-10-24: the Gumroad shop gets set up together with buying the domain, around December 2026, and only if traffic justifies it. Until then, do not list Gumroad as something the owner has to do; keep building products.

## Money changes

One lever at a time, four weeks apart (see the rules). Newest last.

- (none yet)

## Build queue

The Analyst owns this list; the Builder takes the top item and deletes it. Keep about ten items, most valuable first. Alternate calculators with content pages where the value is close.

Search Console (2026-12-21, 28 days) still has no data (0 clicks, 0 impressions), so ranking is from cluster gaps and web demand: phone lookups on a job site, with primary sources available. New this week: heat pump emergency heat versus aux heat (manufacturer thermostat guides from Honeywell, Braeburn, Sensi, Bosch and Nest agree that E and AUX are different outputs and not interchangeable, a common search and a mix-up on installs), a defrost sensor and control check, and a smoke detector trouble guide. Other items keep their order.

1. Furnace gas valve test, 24 V and coil resistance (follows the manifold pressure and ignition guides; furnace manuals as sources).
2. EPA 608 Type II practice quiz (copy the structure of src/quizzes/epa-608-core-practice.html; 40 CFR 82 as source).
3. NTC thermistor and temperature sensor check, resistance versus temperature (thermostat, ECM and defrost sensors; maker sensor tables as primary sources; no invented values).
4. Low voltage cable types and ratings: CM, CL2, plenum and riser (cluster with PoE and T568 pages; cable maker datasheets and NEC article 725/800 wording from a primary source).
5. Heat pump defrost control board and defrost sensor check (completes the defrost thread in the cold air guide; Bryant, Bard and Lennox manuals already read for timings; use makers' own test steps only).
6. Smoke detector chirping, false alarm and trouble troubleshooting (cluster with the fire alarm pages; System Sensor, Kidde and First Alert manuals as sources; no code citations beyond what the manual states).
7. Mini split basics: what the indoor and outdoor wiring terminals mean (only if a maker installation manual is reachable; otherwise replace with a thermostat staging how-to).

Dropped: Lennox furnace fault codes (no Lennox manual reachable in four runs; re-add only with a primary source).

## Products

The Product maker owns this list.

Ideas, in order:
3. Pocket reference card set: thermostat wire colors, electrical wire colors, Ohm's law and common formulas.
5. Conduit bending field card: multipliers, shrink and offset steps.
8. Wire and cable pocket card: NEC 310.16 ampacity rows for 14 to 1/0 AWG copper at 60/75/90 C (needs a primary NEC source before it is made).

9. Panel schedule and circuit directory fill-in sheets (blank, with a worked example; needs only NEC 408.4 wording, check it first).

14. Gas furnace startup record: fill-in sheet for gas pressure, temperature rise, combustion air and safety control checks, blanks for the maker's limits (needs only maker-manual wording; blanks where unverified).

Made:
- Duct and airflow test record: src/pro/duct-airflow-test-record.html (2026-12-23). Static pressure by location and TESP sheet with temperature rise and CFM = BTU/h / (1.08 x dT), a 15-row register sheet, and one filled example, 3 Letter pages. Facts: TESP method (Fieldpiece plus Goodman manual), 1.08 formula and 3.41 BTU/W (ACHR News plus Engineering ToolBox). Left out: every pressure, rise and CFM limit (maker's plate; blanks printed), duct leakage limits, per-ton airflow rules.
- Heat pump commissioning record: src/pro/heat-pump-commissioning-record.html (2026-12-16). Two blank pages (nameplate, electrical, superheat and subcooling, weigh-in charge, heating, defrost, checklist) and one filled example, 3 Letter pages. Facts: superheat and subcooling definitions (ACHR News plus Copeland knowledge center), no formulas beyond subtraction. Left out: all target values, per-foot charge adjustments and normal ranges (maker manual per model; blanks printed instead). No Gumroad link yet, so no free sample.
- Thermostat wiring and 24 V worksheet: src/pro/thermostat-wiring-worksheet.html (2026-12-09). Two blank fill-in sheets (terminals, wire colors, tags, 24 V readings) and one filled example, 3 Letter pages. Facts: R, Rc and C meanings and the R/Rc jumper rule from Honeywell Home T6 Pro and RTH6500WF documents; example numbers are made up. Left out: any normal voltage range (only one maker sheet found), wire color conventions.
- Refrigerant recovery and service record log: src/pro/refrigerant-recovery-log.html (2026-12-02). Recovery log with cylinder tare/gross weights, monthly totals, transfer table; service record sheet with the 40 CFR 82.157(l) fields; worked example and checklist, 3 Letter pages. Facts from 40 CFR 82.156(a)(3) and 82.157 (eCFR plus Cornell LII). Left out: cylinder fill limits, leak rate formulas, HFC leak rules (part 84), commercial/industrial/comfort definitions.
- Motor starting and insulation test log: src/pro/motor-test-log.html (2026-11-25). Two blank logs and one filled example with checklist, 3 Letter pages. Chosen because it needs no unverified limits (ideas 3, 5 and 8 still lack a primary source). Facts: NEMA percent voltage unbalance and the 1 percent recommendation (DOE Motor Systems Tip Sheet #7, plus one second source), polarization index as 10 min over 1 min (two sources). Left out: PI and megohm acceptance limits, temperature correction, single-phase compressor winding resistance rules (only trade sources found).
- Fire alarm battery calculation worksheet: src/pro/fire-alarm-battery-worksheet.html (2026-11-18). Two blank worksheets and one filled example with checklist, 3 Letter pages. Chosen over idea 3 (wire and thermostat colors have no primary source) and idea 5 (conduit shrink, saddle multipliers and the NEC 358.26 text could not be confirmed from a primary source). Used only 24 h standby plus 5 min alarm (Fire-Lite manual, a second article citing NFPA 72). Left out: derating factor (sources disagree, 1.2 vs 1.25; blank line to fill), voice, remote station and generator times.
- EPA 608 pocket cards: src/pro/epa-608-pocket-cards.html (2026-11-11). Four cut-out cards on one Letter page (evacuation levels, small appliances, pressure classes and certification, major repair/oil/leak repair), checked against 40 CFR 82.152/156/157/161 and EPA pages. Chosen over idea 3 because wire and thermostat colors are conventions with no primary source, which the product bar does not allow. Left out: HFC leak rules (part 84), penalties, dates.
- HVAC service call checklists: src/pro/service-call-checklists.html (2026-10-28). Cooling and heating sheets, one Letter page each, blank Target columns so no unverified numbers.
- EPA 608 practice exams: src/pro/epa-608-practice-exams.html (2026-11-04). Core, Type I, II and III, 25 original questions each with answer key; prints to 11 Letter pages (8 exam, 3 key). Facts from 40 CFR 82 subpart F and EPA pages; CFC/R-22 phaseout dates, penalty amounts, pass marks and HFC leak rules (40 CFR 84) left out as unverified.

## Log

Newest last. One line each: date, worker, what was done.

- 2026-10-24, setup: crew created; the earlier laptop schedule "sparkandduct-daily-page" retired in favor of the cloud Builder.
- 2026-10-24, builder: added the superheat and subcooling calculator (src/superheat-subcooling.html, js/superheat.js), linked from the AC-not-cooling guide. Gumroad link still absent, so no shop link. Verified with node, Playwright at 375 px and link crawl; pressure table is computed (CoolProp), see UNVERIFIED.md.
- 2026-10-25, manager: weekly report written; added missing Sources list to the superheat calculator; Search Console shows 0 clicks/0 impressions; first three-page Builder run is Thursday.
- 2026-10-26, analyst: Search Console has no data yet (0 impressions), so the queue was ranked from web research and cluster gaps (ignition troubleshooting moved up). Goodman one-hour reset could not be confirmed from a primary source; noted in UNVERIFIED.md. Refreshed furnace-temperature-rise guide (answer first, field tip, links, Sources, better description).
- 2026-10-28, product maker: created src/pro/index.html and src/pro/service-call-checklists.html (prints to 2 Letter pages, not in sitemap, no inbound links). Chose idea 2 over the EPA 608 exam pack because epa.gov, ecfr.gov and law.cornell.edu are blocked here, so 608 facts could not be verified from a primary source; revisit when allowed.
- 2026-10-29, builder: skipped Trane codes (no primary source). Added furnace-will-not-ignite guide.
- 2026-10-29, builder: added box fill calculator.
- 2026-10-29, builder: added heat pump blowing cold air guide.
- 2026-11-01, manager: weekly report written; 3 pages and 1 product verified for Sources and links; Search Console 2 clicks/3 impressions; rebuilt stale box-fill.html.
- 2026-11-02, analyst: Search Console still has no query data (2 clicks, 3 impressions, home page only); queue rewritten from cluster gaps. Confirmed voltage drop K values (12.9, 21.2) as derived from NEC Table 8 resistances; 24-16 AWG still open. Refreshed voltage-drop.html (title, description, worked example, related links, Sources).
- 2026-11-04, product maker: made the EPA 608 practice exams (src/pro/epa-608-practice-exams.html, added to the Pro Pack index); epa.gov, ecfr.gov and law.cornell.edu are reachable again, so the 608 facts were checked there. Not in sitemap, no inbound links, link crawl clean.
- 2026-11-05, builder: added R-410A/R-32/R-454B pressure temperature chart (reference); linked from superheat calculator. Gumroad link still absent.
- 2026-11-05, builder: skipped flame sensor how-to (already in furnace-will-not-ignite; near-copy); added three-phase power calculator, linked from Ohm's law.
- 2026-11-08, manager: weekly report written; 2 pages and 1 product checked for Sources and links; Search Console 0 clicks/0 impressions this week; build clean.
- 2026-11-09, analyst: Search Console still has no query data; queue rewritten (capacitor test, no-C-wire and PoE on top; added T568 pinout, pressure switch, contactor test, EOL resistor; dropped Lennox). Confirmed 24 to 16 AWG circular mils against the AWG definition (Table 8 starts at 14 AWG). Refreshed nac-voltage-drop.html (description, short answer, field tip, related links, Sources).
- 2026-11-11, product maker: made the EPA 608 pocket cards (src/pro/epa-608-pocket-cards.html, prints to one Letter page, added to the Pro Pack index); not in sitemap, no inbound links, links 200. Noted EPA's certification page omits medium-pressure from Type II while 40 CFR 82.161 includes it; card follows the regulation.
- 2026-11-12, builder: added run capacitor test guide (src/guides/how-to-test-a-run-capacitor.html), linked from the AC-not-cooling guide.
- 2026-11-12, builder: added no-C-wire thermostat guide (src/guides/thermostat-no-c-wire.html), linked from thermostat wire colors.
- 2026-11-12, builder: added PoE voltage drop and cable length calculator (src/poe-voltage-drop.html, js/poe.js), linked from voltage drop calculator.
- 2026-11-15, manager: weekly report written; 3 pages and 1 product checked for Sources and links; Search Console 0 clicks/0 impressions; build clean.
- 2026-11-16, analyst: Search Console still has no query data (2 clicks, 3 impressions, home page); queue rewritten (T568, static pressure, pressure switch on top; added ladder diagram and limit switch). THHN 3 AWG to 4/0 areas could not be confirmed (primary hosts blocked); noted in UNVERIFIED.md. Refreshed conduit-fill-explained.html (short answer, field tip, related links, Sources).
- 2026-11-18, product maker: made the fire alarm battery calculation worksheet (src/pro/fire-alarm-battery-worksheet.html, 3 Letter pages, added to the Pro Pack index); not in sitemap, no inbound links, links 200. Left the derating factor blank because sources disagree.
- 2026-11-19, builder: added Ethernet T568A/T568B pinout reference (src/reference/ethernet-t568a-t568b-pinout.html), linked from PoE calculator and electrical wire colors. No Gumroad link yet.
- 2026-11-19, builder: added static pressure (TESP) how-to guide, linked from temperature rise guide. No Gumroad link yet.
- 2026-11-19, builder: added furnace pressure switch test guide, linked from furnace-will-not-ignite. No Gumroad link yet.
- 2026-11-22, manager: weekly report written; 3 pages and 1 product checked for Sources and links; Search Console 0 clicks/1 impression; build clean.
- 2026-11-23, analyst: Search Console still has no query data (2 clicks, 4 impressions, home page); queue rewritten (contactor test, ladder diagram, duct sizing on top; added condensate drain, 90-degree take-up, blower motor test). NC heating group definitions could not be confirmed from a primary source (ncleg.gov unreachable); noted in UNVERIFIED.md. Refreshed fire-alarm-ground-fault.html (new description, short answer, worked example, field tip, related links, Sources).
- 2026-11-25, product maker: made the motor starting and insulation test log (src/pro/motor-test-log.html, 3 Letter pages, added to the Pro Pack index); not in sitemap, no inbound links, links 200. Left out all megohm and PI limits (no primary source).
- 2026-11-26, builder: added contactor and relay test guide (src/guides/how-to-test-a-contactor-and-relay.html), linked from AC-not-cooling guide. No Gumroad link yet.
- 2026-11-26, builder: added ladder wiring diagram guide (src/guides/how-to-read-a-ladder-wiring-diagram.html), linked from the contactor test guide. No Gumroad link yet.
- 2026-11-26, builder: added duct sizing calculator (src/duct-sizing.html), linked from airflow calculator and static pressure guide. No Gumroad link yet.
- 2026-11-29, manager: weekly report written; 3 pages and 1 product checked for Sources and links; Search Console 0 clicks/0 impressions; build clean.
- 2026-11-30, analyst: Search Console still has no query data (0 clicks, 1 impression); queue rewritten (condensate drain, blower motor, limit switch on top; added thermostat 24 V troubleshooting, leak and vacuum test, gas valve). Fire alarm battery durations confirmed by Fire-Lite manual plus secondary sources, but the 20% margin could not be (nfpa.org blocked); pages now call it a common derating. Refreshed how-to-size-a-fire-alarm-battery (answer first, field tip, related links, Sources).
- 2026-12-02, product maker: made the refrigerant recovery and service record log (src/pro/refrigerant-recovery-log.html, 3 Letter pages, added to the Pro Pack index); not in sitemap, no inbound links, links resolve. Skipped ideas 3, 5, 8 (no primary source) and 9 (NEC 408.4 text is paywalled).
- 2026-12-03, builder: added AC condensate drain clog and float switch guide (src/guides/ac-condensate-drain-clog-float-switch.html), linked from the AC-not-cooling guide. No Gumroad link yet.
- 2026-12-03, builder: added blower motor test guide, PSC and ECM (src/guides/how-to-test-a-blower-motor.html), linked from the run capacitor guide. No Gumroad link yet.
- 2026-12-03, builder: added furnace limit and rollout switch guide (src/guides/how-to-test-a-furnace-limit-and-rollout-switch.html), linked from the pressure switch guide. No Gumroad link yet.
- 2026-12-06, manager: weekly report written; 3 pages and 1 product checked for Sources and links; Search Console 0 clicks/0 impressions; build clean.
- 2026-12-07, analyst: Search Console still has no query data (0 clicks, 1 impression); queue rewritten (thermostat 24 V troubleshooting on top; added inducer/igniter, reversing valve, cable ratings). Conduit offset multipliers and shrink values agree across several secondary charts and the trigonometry, but no bender manual was reachable, so the entry stays in UNVERIFIED.md with that noted. Refreshed conduit-offset.html (quick answer, field tip, related links, Sources, new title and description).
- 2026-12-09, product maker: made the thermostat wiring and 24 V worksheet (src/pro/thermostat-wiring-worksheet.html, 3 Letter pages, added to the Pro Pack index); not in sitemap, no inbound links, links 200. Left out any normal 24 V range (single source only).
- 2026-12-10, builder: added thermostat no 24 V R-to-C troubleshooting guide (src/guides/thermostat-no-24-volts-r-to-c.html), linked from the no-C-wire and transformer guides. No Gumroad link yet.
- 2026-12-10, builder: added 90-degree conduit bend take-up calculator (src/conduit-90-bend-take-up.html, js/conduit-90-bend.js), linked from the conduit offset calculator. Klein and Gardner Bender differ by 1 in. at two sizes; both offered. No Gumroad link yet.
- 2026-12-10, builder: added gas furnace manifold pressure check guide (src/guides/gas-furnace-manifold-pressure-check.html), linked from the furnace-will-not-ignite guide. Goodman and York agree on 3.5 in. w.c. natural high fire only; page sends reader to the rating plate. No Gumroad link yet.
- 2026-12-13, manager: weekly report written; 3 pages and 1 product checked for Sources and links; Search Console 0 clicks/0 impressions; build clean.
- 2026-12-14, analyst: Search Console still has no query data (0 clicks, 1 impression); queue rewritten (inducer/igniter and leak/vacuum on top; added 4-20 mA calculator, gas valve, NTC thermistor; dropped motor FLC table). THHN 3 AWG to 4/0 areas still lack a primary source (ICC and NFPA hosts blocked); noted in UNVERIFIED.md. Refreshed multimeter-buying-guide.html (answer first, picks table, field tip, related links, Sources, new title and description).
- 2026-12-16, product maker: made the heat pump commissioning record (src/pro/heat-pump-commissioning-record.html, 3 Letter pages, added to the Pro Pack index); not in sitemap, no inbound links, links 200. Left out every target and limit.
- 2026-12-17, builder: added furnace inducer motor and hot surface igniter test guide (src/guides/how-to-test-a-furnace-inducer-and-igniter.html), linked from furnace-will-not-ignite. Goodman and ACHR/Norton igniter ranges differ by part and both are shown. No Gumroad link yet.
- 2026-12-17, builder: added refrigerant leak check and standing vacuum test guide (src/guides/refrigerant-leak-check-and-vacuum-test.html), linked from the AC-not-cooling guide. Trane, Lennox and trade hold times differ and are all shown. No Gumroad link yet.
- 2026-12-17, builder: added 4 to 20 mA loop scaling calculator (src/loop-4-20ma-scaling.html, js/loop-4-20ma.js), linked from the Ohm's law calculator. Formula is linear from the definition; AutomationDirect voltage list had an error, page uses Ohm's law values. No Gumroad link yet.
- 2026-12-20, manager: weekly report written; 3 pages and 1 product checked; Search Console 0/0; sitemap never read by Google and inner pages unknown to Google, flagged to owner.
- 2026-12-21, analyst: Search Console still has no data (0 clicks, 0 impressions); queue rewritten to ten (added heat pump emergency vs aux heat on top, defrost control check, smoke detector troubleshooting). Goodman one hour lockout reset seen in several manual quotes via search but no manual could be opened (goodmanmfg.com and shopify hosts do not resolve), so UNVERIFIED.md stays open with the attempt noted. Refreshed transformer-calculator.html (answer-first lede, new title and description, field tip, links to Ohm, three-phase, voltage drop and 24 V guide, Sources and Last checked).
- 2026-12-23, product maker: made the duct and airflow test record (src/pro/duct-airflow-test-record.html, 3 Letter pages, added to the Pro Pack index); not in sitemap, no inbound links, links 200. Left out all limits. Pro tables use class tbl, not grid (style.css .grid is a CSS grid and breaks tables when printing).
- 2026-12-24, builder: added fire alarm EOL resistor and open circuit trouble guide (src/guides/fire-alarm-end-of-line-resistor-open-circuit.html), linked from the ground fault guide. Only the Fire-Lite value is stated; short response not stated (unconfirmed). No Gumroad link yet.
- 2026-12-24, builder: added heat pump emergency heat vs aux heat guide (src/guides/heat-pump-emergency-heat-vs-aux-heat.html), linked from the cold air guide and wire colors page. Compressor lockout in EM heat worded as typical (no maker manual states it). No Gumroad link yet.
- 2026-12-24, builder: added heat pump reversing valve test guide (src/guides/how-to-test-a-heat-pump-reversing-valve.html), linked from the cold air guide. Only two trade sources (no maker manual); no coil ohm limit given. No Gumroad link yet.
