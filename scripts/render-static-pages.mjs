#!/usr/bin/env node
// Writes the evergreen HTML pages from the shared page shell.
// The site serves the HTML files. Re-run after editing the copy here:
//   node scripts/render-static-pages.mjs

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { renderPage } from "../lib/chrome.js";
import { SITE_PAGES } from "../lib/site-pages.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const a = (href, text) =>
  `<a class="text-brand-700 font-semibold underline" href="${href}">${text}</a>`;
const ext = (href, text) =>
  `<a class="text-brand-700 font-semibold underline" href="${href}" rel="noopener noreferrer">${text}</a>`;

const more = (skip) => `
<nav class="mt-12 pt-6 border-t border-slate-200">
  <h2 class="text-lg font-bold text-slate-900">More on GarageOrphan</h2>
  <ul class="mt-3 space-y-2 text-sm">
    ${[
      ["/guides/charging-an-ev-in-an-apartment-or-condo", "Charging an EV in an apartment or condo"],
      ["/guides/right-to-charge", "Right-to-charge rules: British Columbia, Ontario, and California"],
      ["/guides/street-parking-and-curbside-charging", "Street parking and curbside charging"],
      ["/guides/resources", "Organizations that help apartment and condo EV drivers"],
      ["/#request-kit", "Free letter template for a landlord, strata, or HOA"],
      ["/news", "News archive"]
    ]
      .filter(([href]) => href !== skip)
      .map(([href, label]) => `<li>${a(href, label)}</li>`)
      .join("")}
  </ul>
</nav>`;

function guide({ eyebrow, title, lede, body, path }) {
  return `
    <section class="py-12 md:py-16 bg-light-grid border-b border-slate-200">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <p class="text-sm font-semibold text-brand-700 mb-3">${a("/", "Home")} <span class="text-slate-400">/</span> ${a("/guides", "Guides")}</p>
        <p class="text-xs font-bold uppercase tracking-wider text-brand-800 mb-3">${eyebrow}</p>
        <h1 class="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">${title}</h1>
        <p class="text-lg text-slate-600 mt-4 leading-relaxed">${lede}</p>
      </div>
    </section>
    <section class="py-12 md:py-16">
      <div class="guide-body max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-slate-700 text-base leading-relaxed">
        ${body}
        ${more(path)}
      </div>
    </section>`;
}

const h2 = (text) => `<h2 class="text-2xl font-bold text-slate-900 mt-10 mb-3">${text}</h2>`;
const p = (html) => `<p class="mt-4">${html}</p>`;
const ul = (items) =>
  `<ul class="mt-4 list-disc pl-5 space-y-2">${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;
const note = (html) =>
  `<div class="mt-6 p-4 rounded-xl bg-amber-50 border border-amber-200 text-sm text-amber-950 leading-relaxed">${html}</div>`;
const sources = (items) => `
  ${h2("Sources")}
  ${p("Checked December 21, 2026. Programs and statutes change. The linked page is the source.")}
  <ul class="mt-4 list-disc pl-5 space-y-2 text-sm">
    ${items.map((item) => `<li>${item}</li>`).join("")}
  </ul>`;

const pages = [];

pages.push({
  path: "/guides",
  title: "Guides for apartment, condo, and street-parked EV drivers | GarageOrphan",
  description:
    "Practical guides for charging an EV without a private garage: apartments and condos, right-to-charge rules in BC, Ontario, and California, curbside charging, and organizations that help.",
  current: "guides",
  main: `
    <section class="py-12 md:py-16 bg-light-grid border-b border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p class="text-sm font-semibold text-brand-700 mb-3">${a("/", "Home")}</p>
        <h1 class="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">Guides</h1>
        <p class="text-lg text-slate-600 mt-4 max-w-3xl">Pages you can send to a neighbor, a strata council, or an EV club. Facts on these pages are tied to a public source. The free letter template is a starting point, not a legal opinion.</p>
      </div>
    </section>
    <section class="py-12 md:py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
        ${[
          ["/guides/charging-an-ev-in-an-apartment-or-condo", "Charging an EV in an apartment or condo", "What Level 1 and Level 2 charging can and cannot do when the parking stall is shared, assigned, or missing, and how to ask the building."],
          ["/guides/right-to-charge", "Right-to-charge rules", "What the official texts actually say in British Columbia strata corporations, Ontario condominiums, and California, including who pays."],
          ["/guides/street-parking-and-curbside-charging", "Street parking and curbside charging", "Why a cord across a sidewalk is a local rule, plus two city programs that put chargers at the curb."],
          ["/guides/resources", "Organizations that can help", "EV associations, multifamily charging groups, and condo, strata, and apartment organizations, with links to their own sites."]
        ].map(([href, title, text]) => `
          <a href="${href}" class="block bg-white rounded-2xl border border-slate-200 p-6 shadow-card hover:shadow-card-hover hover:border-brand-500 transition-all">
            <h2 class="text-xl font-bold text-slate-900">${title}</h2>
            <p class="text-sm text-slate-600 mt-3 leading-relaxed">${text}</p>
          </a>`).join("")}
      </div>
    </section>`
});

pages.push({
  path: "/guides/charging-an-ev-in-an-apartment-or-condo",
  title: "Charging an EV in an apartment or condo | GarageOrphan",
  description:
    "How apartment and condo residents charge an EV: Level 1 and Level 2, assigned parking, what to ask the building, and what to do if you only have street parking.",
  current: "guides",
  main: guide({
    path: "/guides/charging-an-ev-in-an-apartment-or-condo",
    eyebrow: "Apartment and condo",
    title: "Charging an EV in an apartment or condo",
    lede: "A private garage is one way to charge. It is not the only way. What works depends on whether you have a parking stall the building can wire, and on the rules where you live.",
    body: `
      ${h2("Start with the parking, not the car")}
      ${p("If a stall is already assigned to you, the practical question is whether a charger or an ordinary outlet can be added there, who pays, and what the board or landlord is allowed to refuse. That is a building question. The " + a("/guides/right-to-charge", "right-to-charge guide") + " covers the published rules for British Columbia strata corporations, Ontario condominiums, and California.")}
      ${p("If your only parking is on the street, those building rules usually do not put a charger at the curb. Use the " + a("/guides/street-parking-and-curbside-charging", "street-parking guide") + " for cords, sidewalks, and city curbside chargers.")}
      ${p("Renting and owning are different. A condo or strata owner is dealing with a corporation and its declaration or bylaws. A renter is dealing with a lease. California publishes a rule for each. The Ontario regulation summarized on the right-to-charge page is a condominium rule, not a rule for every rental apartment.")}
      ${h2("Level 1 and Level 2")}
      ${p("Level 1 uses a 120-volt outlet, the kind a lamp uses. The U.S. Environmental Protection Agency describes Level 1 as adding around 3 to 5 miles of range per hour. A National Renewable Energy Laboratory handbook for electrical contractors describes Level 1 as about 2 to 5 miles of range per hour. Both say the rate depends on the vehicle. Check the manual for yours.")}
      ${p("Level 2 uses 240 volts, the kind of circuit a dryer uses. The EPA describes Level 2 as adding around 25 to 40 miles of range per hour, again depending on the vehicle and the equipment. It usually needs an electrician.")}
      ${p("The U.S. Department of Energy's Alternative Fuels Data Center says many EV drivers can cover daily driving by charging overnight on Level 1, if a power outlet on a dedicated branch circuit is near the parking spot. It also says charging at multifamily housing needs extra planning and can look more like public charging than charging in a house.")}
      ${h2("If you have a stall")}
      ${ul([
        "Ask what the stall is: deeded, limited common property, exclusive use, or a space the landlord assigned in the lease. The statutes linked from the right-to-charge page care about that distinction.",
        "Ask an electrician who has done this work whether the building has capacity, and whether the outlet would be on your meter or a house meter. Do not open panels or add circuits yourself.",
        "Outdoor equipment has to be rated for outdoors. The Alternative Fuels Data Center says outdoor installations require outdoor-rated equipment, and that EV charging is treated as a continuous load under the National Electrical Code, Article 625.",
        "Expect the request to say who pays for installation, electricity, insurance, and removal. In the three places this site summarizes, the resident is generally the one who pays unless a written agreement says otherwise."
      ])}
      ${p("A letter helps the board or landlord see the request in one place. GarageOrphan's " + a("/#request-kit", "free proposal packet") + " is a template: a request letter, a one-page note that you pay for your own electricity, and an electrician checklist. It is not a legal opinion and it is not filled in for your province or state. Read the official text before you rely on it.")}
      ${h2("If the building says no, or there is no stall")}
      ${p("A refusal is not the end of every option, and it is also not automatically illegal. Read the reason against the statute that actually applies. Some refusals are specifically allowed, such as a lack of electrical capacity in a B.C. strata, or a professional report of a safety or structural problem in an Ontario condo.")}
      ${p("Other ways people charge: a charger at work, a public charger while the car is parked for something else, and a city curbside charger where a city has built one. The " + ext("https://afdc.energy.gov/stations", "Alternative Fuels Data Center station locator") + " lists public stations in the United States. Canadian readers can use the same locator and the groups on the " + a("/guides/resources", "resources page") + ", including Plug In BC and Pollution Probe's guide for multi-unit buildings.")}
      ${sources([
        ext("https://afdc.energy.gov/fuels/electricity-charging-home", "Alternative Fuels Data Center: Charging Electric Vehicles at Home") + ". Overnight Level 1, multifamily charging, outdoor-rated equipment, and National Electrical Code Article 625.",
        ext("https://www.epa.gov/greenvehicles/getting-started-home-ev-charging", "U.S. EPA: Getting Started with Home EV Charging") + ". Level 1 around 3 to 5 miles of range per hour, and Level 2 around 25 to 40.",
        ext("https://afdc.energy.gov/files/u/publication/51228.pdf", "National Renewable Energy Laboratory, Plug-In Electric Vehicle Handbook for Electrical Contractors") + ". Level 1 about 2 to 5 miles of range per hour.",
        ext("https://www.pollutionprobe.org/guide-to-ev-charging-in-murbs/", "Pollution Probe: Guide to Electric Vehicle Charging in Multi-Unit Residential Buildings") + ". A Canadian guide for boards, stratas, managers, and residents.",
        ext("https://generation180.org/resource/home-charging-toolkit/", "Generation180: Toolkit for Charging at Multi-Unit Dwellings") + ". A U.S. overview of barriers and options for apartments and condos."
      ])}
    `
  })
});

pages.push({
  path: "/guides/right-to-charge",
  title: "Right-to-charge rules in BC, Ontario, and California | GarageOrphan",
  description:
    "A sourced summary of EV charging rules for B.C. strata corporations, Ontario condominiums, and California condos and rentals, with links to the official text.",
  current: "guides",
  main: guide({
    path: "/guides/right-to-charge",
    eyebrow: "Rules you can look up",
    title: "Right-to-charge rules: British Columbia, Ontario, and California",
    lede: "\"Right to charge\" is a shorthand, not one statute. These three places publish a process for installing a charger at parking the resident already has. This page says what those texts say, and what they do not say.",
    body: `
      ${note("This is a reading guide to public statutes and government pages. It is not legal advice. Whether a rule applies depends on the building, the parking, and the date of the request. Read the linked text or ask a lawyer before you rely on it.")}
      ${p("This page does not claim that every state or province has a right-to-charge law. It covers British Columbia strata corporations, Ontario condominiums, and California, because those texts are public and specific. If you live somewhere else, ask the association or the provincial or state government for the rule that applies there. The groups on the " + a("/guides/resources", "resources page") + " are a place to start.")}
      ${h2("What these rules have in common")}
      ${ul([
        "They are about a charger at parking the resident already has. They do not order the city to install a charger on the public street.",
        "The resident generally pays for the installation and the electricity, unless a written agreement says otherwise.",
        "A board or landlord can still say no for reasons the statute lists, such as electrical capacity, safety, or a request that does not include what the law requires.",
        "The building is not, in these texts, required to give you a new parking stall so that a charger will fit."
      ])}
      ${h2("British Columbia: strata corporations")}
      ${p("The Province of British Columbia's strata housing page says that, effective December 6, 2023, strata corporations can approve some EV charging decisions by a majority vote instead of a three-quarter vote. The page points to the Strata Property Act:")}
      ${ul([
        "Section 71: a significant change in the use or appearance of common property that is related to EV charging infrastructure, or to managing the electricity it uses, can be approved by a majority vote. Other significant changes still need a three-quarter vote.",
        "Section 82: acquiring or disposing of personal property for installing, operating, maintaining, or repairing EV charging infrastructure, or for managing that electricity, can be approved by a majority vote.",
        "Section 96: spending from the contingency reserve fund for those EV purposes, or for a report about them, can be approved by a majority vote.",
        "A three-quarter vote is still required for special levies, including a special levy for EV charging. The province's page says this in those words."
      ])}
      ${p("Sections 90.1 to 90.3 are the owner's request to alter common property, or land that is a common asset, in order to install EV charging at a parking stall. From the Act:")}
      ${ul([
        "The strata corporation must not unreasonably refuse a request made under section 90.1.",
        "It may consider the electrical system's capacity and the current and expected demand on it.",
        "It may require the owner to agree in writing to reasonable conditions, including approval of the equipment and contractors.",
        "If the request is approved, the owner is responsible for the expenses of the alteration unless the owner and the strata agree otherwise. If the strata does the work, the owner pays an amount the strata considers sufficient before the work, unless they agree otherwise."
      ])}
      ${p("The Act says the strata must decide within the prescribed period. The province's page states that period as three months from receiving the request, and it lists what the owner's request has to include: contact information and strata lot number, a description of the equipment, where it would be used, the qualified contractor's name and contact information, the contractor's description of the work, and the contractor's estimate of cost and time.")}
      ${p("The same provincial page says this owner-request process is not in force for every strata on the same day. For a strata with five or more lots, it applies once the strata has an electrical planning report, or once the deadline for that report has passed. The page gives those deadlines as December 31, 2026, or December 31, 2028, depending on where in British Columbia the strata is. For a strata that is not required to get an electrical planning report, including one with fewer than five strata lots, the page says the process is required as of December 31, 2026.")}
      ${p("The page also says a strata can give an owner who paid for EV charging exclusive use of a common-property parking stall for up to five years, under Strata Property Regulation 5.101, and that electricity can be recovered as a user fee under regulation 6.9 if the fee is reasonable and is authorized in a bylaw or in a rule ratified by a majority vote.")}
      ${p("These are strata rules. They are the ones to read for a B.C. strata or condo. A purpose-built rental that is not a strata is a different legal relationship.")}
      ${h2("Ontario: condominium corporations")}
      ${p("Ontario Regulation 48/01, under the Condominium Act, 1998, sets the process. Sections 24.2 to 24.7 are deemed to be part of the corporation's declaration, and section 24.1 says a board may not approve an amendment or repeal of that deemed text. The Condominium Authority of Ontario publishes a step-by-step guide and application templates that track the regulation. The notes below follow the regulation.")}
      ${p("This is a condominium process. It is not a statute this page can point to for every rental apartment in Ontario.")}
      ${p("An owner who wants a charger delivers a written application that identifies the owner and an address for service, is signed, and includes drawings, specifications, or information about the proposed installation and its location. That is section 24.5 of " + ext("https://www.ontario.ca/laws/regulation/010048", "Ontario Regulation 48/01") + ". The corporation has to provide, as soon as reasonably possible, information or permission the owner reasonably needs in order to supply that material.")}
      ${p("The board responds in writing within 60 days, or a longer time the owner and the corporation agree to. It may reject the application only if a report or opinion from a person whose profession lends credibility to it says the installation will be contrary to an Act, regulation, or by-law under that Act (the Electrical Safety Code is named as an example), will adversely affect structural integrity, or will pose a serious risk to health and safety or of damage to the property. That \"contrary to law\" reason does not include the corporation's own declaration, by-law, or rule. A rejection has to include the report, with a narrow exception. If the board does not respond on time, it is deemed not to have rejected the application.")}
      ${p("If the application is not rejected, the corporation and the owner have 90 days, unless they agree to another period, to enter a written agreement. The agreement has to cover how the work is done, who pays, who owns the system, operation, repair, maintenance, insurance, and how the arrangement ends. The owner is responsible for the installation costs unless the agreement says otherwise: all of the costs if the owner or the owner's contractor does the work, and all reasonable costs if the corporation does the work. The corporation registers the agreement against the owner's unit. The agreement does not take effect until it is registered.")}
      ${p("A disagreement about these sections goes to mediation and arbitration under section 132 of the Act. The owner's application is deemed abandoned if neither side submits the disagreement to mediation or arbitration within six months of a rejection, or within six months after the 90-day agreement period ends without an agreement.")}
      ${p("A corporation can also install charging itself under section 24.3, which is an exemption from the usual section 97 process if the corporation follows one of two notice paths. One path is available when the estimated cost to the corporation is not more than 10 percent of the annual budgeted common expenses and the board's reasonable opinion is that owners would not regard the work as a material loss of use or enjoyment. The corporation sends a notice and waits at least 60 days. The other path is used when that cost or opinion test is not met: owners can requisition a meeting within 60 days, and the installation proceeds only if no meeting is requisitioned, quorum fails, or the owners do not vote against it. Costs to the corporation of a system installed under section 24.3 are a common expense.")}
      ${h2("California: condo and HOA owners")}
      ${p(ext("https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=4745.", "Civil Code section 4745") + " applies to common interest developments, the statute's term for many condos and HOAs. From the section:")}
      ${ul([
        "A covenant or governing-document provision that effectively prohibits or unreasonably restricts the installation or use of an EV charging station in an owner's unit, or in a designated parking space, is void and unenforceable. Designated parking includes a deeded space, a space in the owner's exclusive-use common area, and a space specifically designated for a particular owner.",
        "Reasonable restrictions are still allowed. The section defines those as restrictions that do not significantly increase the cost of the station or significantly decrease its efficiency or specified performance.",
        "The station has to meet applicable health and safety standards and local zoning, land-use, and permit rules.",
        "If approval is required, the association processes it the way it processes an architectural modification. Approval or denial is in writing. If an application is not denied in writing within 60 days of receipt, it is deemed approved, unless the delay is the result of a reasonable request for additional information.",
        "For a station in a common area or an exclusive-use common area, the owner first obtains approval and agrees in writing to follow the architectural standards, use a licensed contractor, provide a certificate of insurance within 14 days of approval, and pay for both the installation and the electricity. The owner, and each later owner of the station, remains responsible for damage from the installation, for maintenance until the station is removed, and for the electricity."
      ])}
      ${h2("California: renters")}
      ${p(ext("https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.6.", "Civil Code section 1947.6") + " is the rental rule. For a lease executed, extended, or renewed on or after July 1, 2015, a lessor of a dwelling shall approve a written request to install an EV charging station at a parking space allotted to the lessee, if the request meets the section and the lessor's process for approving a modification.")}
      ${p("The section does not apply in every building. It lists these cases: charging stations already exist for at least 10 percent of the designated parking spaces; parking is not part of the lease; there are fewer than five parking spaces. It also lists rent-control exceptions that depend on the lease date and on whether the city already had its own approval ordinance. Read section 1947.6(b) for those, rather than assuming a rent-controlled unit is covered or excluded.")}
      ${p("The lessor does not have to provide an additional parking space. If the station has the effect of giving the tenant a reserved space, the lessor may charge a monthly rental amount for that space. The tenant's written request has to include agreement to the conditions in section 1947.6(g), including paying the costs of installation and the electricity. This is an obligation to approve a qualifying request that the tenant pays for. It is not an obligation for the landlord to buy the charger.")}
      ${h2("Using a letter")}
      ${p("GarageOrphan's " + a("/#request-kit", "proposal packet") + " is a template you can edit: a request letter, a page that says you will pay for your own electricity, and a checklist to hand an electrician. Match it to the statute above before you send it. A template cannot know your parking arrangement.")}
      ${sources([
        ext("https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/98043_05", "Strata Property Act, S.B.C. 1998, c. 43, Part 5") + ". Sections 71, 82, 90.1 to 90.3, and 96, as published by the King's Printer. The copy read for this page was marked current to December 15, 2026.",
        ext("https://www2.gov.bc.ca/gov/content/housing-tenancy/strata-housing/operating-a-strata/the-environment/electric-vehicle-charging", "Province of British Columbia: Electric vehicle charging in strata corporations") + ". Voting thresholds, the three-month decision period, what a request must include, electrical-planning-report dates, exclusive use, and user fees. Publication date on the page: April 24, 2025.",
        ext("https://www.ontario.ca/laws/regulation/010048", "Ontario Regulation 48/01") + " under the Condominium Act, 1998. Sections 24.1 to 24.7, including the text added by O. Reg. 114/18.",
        ext("https://www.condoauthorityontario.ca/resource/electric-vehicle-charging-systems/", "Condominium Authority of Ontario: Electric Vehicle Charging Systems guide") + ". The authority's walkthrough of the same regulation, with application templates.",
        ext("https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=4745.", "California Civil Code section 4745") + ". Common interest developments.",
        ext("https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.6.", "California Civil Code section 1947.6") + ". Residential tenants."
      ])}
    `
  })
});

pages.push({
  path: "/guides/street-parking-and-curbside-charging",
  title: "Street parking and curbside EV charging | GarageOrphan",
  description:
    "Charging an EV when you park on the street: why sidewalk cords are a local rule, what Seattle allows, and how Seattle and Los Angeles put chargers at the curb.",
  current: "guides",
  main: guide({
    path: "/guides/street-parking-and-curbside-charging",
    eyebrow: "Street parking",
    title: "Street parking and curbside charging",
    lede: "A right-to-charge rule for a condo stall does not give you a charger on the public curb. Street charging is decided by the city that owns the sidewalk and the curb, or by a public charger someone has already installed.",
    body: `
      ${h2("A cord across a sidewalk is a local question")}
      ${p("There is no single national permission to run a charging cord from a house or apartment to a car at the curb. Some cities forbid an obstruction in the sidewalk. At least one large city has written rules that allow a Level 1 cord if you follow them. Read the rule for your city before you leave a cord out overnight.")}
      ${p("Seattle is the example this page can cite, because the Seattle Department of Transportation publishes the rule. It is not a description of Vancouver, Toronto, or Los Angeles.")}
      ${p("SDOT's Client Assistance Memo 2119, and the department's electrification page, say a Street Use permit is not required to charge an EV on the street if you follow the guide. The guide is for Level 1 charging at 110 to 120 volts, for ground-floor residential use, at a property with an adjacent sidewalk. It says:")}
      ${ul([
        "Level 2 cords may not cross the public right-of-way. The guide is Level 1 only.",
        "Cover the cord with a visible, stable ramp while it is charging. The memo sets height and slope limits for that ramp.",
        "Run the cord perpendicular to the sidewalk.",
        "Remove the cord, the ramp, and any other equipment when you are not charging.",
        "You cannot reserve the parking space in front of your home with a sign or anything else.",
        "Use an outlet linked to your own utility bill, and follow the National Electrical Code.",
        "If you have off-street parking, use that instead of the street."
      ])}
      ${p("The memo is the text to follow in Seattle. A ramp that is legal there can still be a violation in another city.")}
      ${h2("Chargers the city puts at the curb")}
      ${p("Curbside charging, in the sense cities use the phrase, means a charger on the public street that any EV driver can use. You do not run a cord out of a building. Two city programs with their own pages:")}
      ${p(ext("https://www.seattle.gov/city-light/in-the-community/current-projects/curbside-level-2-ev-charging", "Seattle City Light") + " and SDOT describe a curbside Level 2 program for overnight residential charging. A pilot installed 58 public Level 2 chargers at 31 locations in Seattle. The expansion is aimed at up to 200 more public curbside stations in Seattle, Burien, SeaTac, Shoreline, and Tukwila. City Light says it will own, operate, and maintain the chargers. They are public, not a reserved stall for one address. The selection criteria on the page include proximity to multifamily housing and requests from multifamily properties that have a hard time installing their own charging. The page's timeline runs from applications in fall 2026 through chargers in service by 2030, so the \"up to 200\" figure is the program's aim, not a count of chargers already turned on.")}
      ${p("The Los Angeles Bureau of Street Lighting attaches chargers to streetlight poles and uses the streetlight circuit, which avoids a separate trench. The bureau's own FAQ says the city began a streetlight charging pilot in 2017 and describes the result as one of the largest networks of municipally owned public charging stations in the country. A City of Los Angeles news release on January 9, 2026, says more than 800 EV chargers are already installed in the city, and it names neighborhood charging for residents of multifamily housing as a reason. Residents can ask the bureau for a location through the contact form on its EV charging page. A request is not a promise that a pole near you will get a charger.")}
      ${h2("When there is no curb charger and no cord rule you can use")}
      ${ul([
        "Charge where the car already sits for a while: work, a grocery store, or a public station. The " + ext("https://afdc.energy.gov/stations", "Alternative Fuels Data Center station locator") + " is the U.S. Department of Energy's map.",
        ext("https://evmatch.com/", "EVmatch") + " offers EV charging for apartments, homes, and businesses. Its app lets a driver search for a charger and lets a host manage reservations.",
        "If the building has a stall it has not wired, the apartment guide and the right-to-charge guide are the relevant pages, not this one."
      ])}
      ${sources([
        ext("https://www.seattle.gov/transportation/projects-and-programs/programs/parking-program/electrification-program", "Seattle Department of Transportation: Electrification Program") + ". Cord-crossing guidance for Level 1 charging.",
        ext("https://www.seattle.gov/documents/departments/sdot/cams/cam2119.pdf", "SDOT Client Assistance Memo 2119") + " (PDF, last revised October 1, 2019). The cord, ramp, and no-reserved-space rules.",
        ext("https://www.seattle.gov/city-light/in-the-community/current-projects/curbside-level-2-ev-charging", "Seattle City Light: Curbside Level 2 Electric Vehicle Charging") + ". The pilot of 58 chargers at 31 locations, and the expansion aimed at up to 200 more.",
        ext("https://lights.lacity.gov/connected-infrastructure/ev_stations", "Los Angeles Bureau of Street Lighting: EV Charging Stations") + ". Streetlight-mounted chargers and the request form.",
        ext("https://lights.lacity.gov/residents/stlighting_and_benefits_of_stlights", "Bureau of Street Lighting FAQ") + ". The 2017 pilot and the description of the municipal network.",
        ext("https://lacity.gov/news/powering-greener-south-la-one-park-time", "City of Los Angeles, January 9, 2026") + ". More than 800 chargers installed, including neighborhood charging for multifamily residents.",
        ext("https://afdc.energy.gov/stations", "Alternative Fuels Data Center station locator"),
        ext("https://evmatch.com/", "EVmatch")
      ])}
    `
  })
});

const directory = [
  {
    heading: "EV driver associations",
    intro: "Member groups whose public sites are aimed at people who drive plug-in vehicles.",
    orgs: [
      ["Plug In America", "United States", "https://pluginamerica.org/", "A U.S. 501(c)(3) nonprofit. Its site publishes resources for people comparing plug-in vehicles, home chargers, and incentives."],
      ["Electric Vehicle Association", "North America", "https://www.myeva.org/", "The site titles itself the Electric Vehicle Association (EVA) and describes a nonprofit that supports local chapters whose members talk with neighbors about electric vehicles."],
      ["EV Society", "Canada", "https://evsociety.ca/", "A not-for-profit of electric vehicle owners and enthusiasts, founded in 1994, with chapters and a monthly webinar. The site calls itself Canada's owners' advocacy group."],
      ["Vancouver Electric Vehicle Association", "Vancouver", "https://www.veva.ca/", "A Vancouver association. Its site says it advocates for EVs and their infrastructure, and it posts local events and news."],
      ["Electric Mobility Canada", "Canada", "https://emc-mec.ca/", "A national membership organization. The site covers electric transportation policy, a national EV action plan, and EMC's conference."],
      ["Plug In BC", "British Columbia", "https://pluginbc.ca/", "A program of the Fraser Basin Council. The site provides information on EV incentives, charging stations, and resources for EV uptake in British Columbia."]
    ]
  },
  {
    heading: "Multifamily and curbside charging groups",
    intro: "Organizations that publish guidance, or install charging, for people who cannot plug in at a house.",
    orgs: [
      ["National Charging Access Coalition", "United States", "https://www.chargingaccess.org/", "Its mission statement is to accelerate affordable charging at home and at work, with a focus on charging codes for workplaces and for multi-family and rental housing."],
      ["Charge at Home", "United States", "https://chargeathome.org/", "Forth's site for EV charging guidance at multifamily properties, from apartments and condominiums to student housing, including installation toolkits."],
      ["Forth", "United States", "https://forthmobility.org/", "A nonprofit working on equitable access to electric transportation, including electric cars and charging, through demonstration projects and policy."],
      ["Generation180", "United States", "https://generation180.org/resource/home-charging-toolkit/", "Publishes a Toolkit for Charging at Multi-Unit Dwellings that walks through options and barriers for apartments and condos."],
      ["EVmatch", "United States", "https://evmatch.com/", "Offers EV charging for apartments, homes, and businesses. The driver app searches for charging; hosts manage reservations."],
      ["Pollution Probe", "Canada", "https://www.pollutionprobe.org/guide-to-ev-charging-in-murbs/", "Publishes the Guide to Electric Vehicle Charging in Multi-Unit Residential Buildings, written for condo boards, strata councils, property managers, and residents."]
    ]
  },
  {
    heading: "Condo, strata, and apartment organizations",
    intro: "Groups whose members are owners, boards, stratas, or rental-housing operators. They are the audience of a resident's charging request.",
    orgs: [
      ["CHOA", "British Columbia", "https://choa.bc.ca/", "The site describes CHOA as leadership, education, and resources for strata owners across British Columbia."],
      ["Canadian Condominium Institute", "Canada", "https://www.cci.ca/", "CCI National says it provides education and information for the Canadian condominium community, across owners, boards, managers, and professionals rather than a single trade."],
      ["Condominium Authority of Ontario", "Ontario", "https://www.condoauthorityontario.ca/resource/electric-vehicle-charging-systems/", "The provincial condominium authority. Its Electric Vehicle Charging Systems guide explains the owner application and the corporation's options under Ontario Regulation 48/01, and it provides templates."],
      ["Community Associations Institute", "United States", "https://www.caionline.org/", "Provides education, advocacy, and resources for HOA, condo, and housing co-op homeowners, volunteer board members, and managers. The site says CAI has worked on community associations since 1973."],
      ["National Apartment Association", "United States", "https://www.naahq.org/about", "Describes itself as the leading voice for the U.S. rental housing industry, serving apartment owners and operators through advocacy and education."]
    ]
  }
];

pages.push({
  path: "/guides/resources",
  title: "Organizations that help apartment and condo EV drivers | GarageOrphan",
  description:
    "A directory of EV associations, multifamily charging groups, and condo, strata, and apartment organizations, with links to their public sites.",
  current: "guides",
  main: guide({
    path: "/guides/resources",
    eyebrow: "Directory",
    title: "Organizations that help apartment and condo EV drivers",
    lede: "These groups publish advice, represent drivers, or represent the boards and landlords who receive a charging request. Each description is taken from that organization's own site. Listing a group here is not an endorsement by them of GarageOrphan.",
    body: `
      ${p("If a description is wrong, or your organization should be added, write to " + a("mailto:inquire@garageorphan.com", "inquire@garageorphan.com") + " and include the public page we should use.")}
      ${directory.map((group) => `
        ${h2(group.heading)}
        ${p(group.intro)}
        <div class="mt-6 grid grid-cols-1 gap-4">
          ${group.orgs.map(([name, region, url, blurb]) => `
            <article class="bg-white rounded-2xl border border-slate-200 p-5 shadow-card">
              <div class="flex flex-wrap items-baseline justify-between gap-2">
                <h3 class="text-lg font-bold text-slate-900">${name}</h3>
                <span class="text-xs font-semibold uppercase tracking-wide text-slate-500">${region}</span>
              </div>
              <p class="text-sm text-slate-600 mt-2 leading-relaxed">${blurb}</p>
              <p class="mt-3 text-sm">${ext(url, url.replace(/^https:\/\//, "").replace(/\/$/, ""))}</p>
            </article>`).join("")}
        </div>`).join("")}
      ${h2("City programs mentioned in the guides")}
      ${ul([
        ext("https://www.seattle.gov/city-light/in-the-community/current-projects/curbside-level-2-ev-charging", "Seattle City Light curbside Level 2 charging"),
        ext("https://www.seattle.gov/transportation/projects-and-programs/programs/parking-program/electrification-program", "Seattle sidewalk cord guidance"),
        ext("https://lights.lacity.gov/connected-infrastructure/ev_stations", "Los Angeles Bureau of Street Lighting EV chargers"),
        ext("https://afdc.energy.gov/stations", "U.S. Department of Energy station locator")
      ])}
      ${sources(directory.flatMap((group) => group.orgs.map((org) => ext(org[2], org[0] + " — " + org[2]))))}
    `
  })
});

pages.push({
  path: "/privacy",
  title: "Privacy Policy | GarageOrphan",
  description: "What GarageOrphan collects on the proposal form, how that email is used, and how to ask a question about it.",
  current: "",
  main: `
    <section class="py-12 md:py-16">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-slate-700 leading-relaxed">
        <h1 class="text-4xl font-extrabold tracking-tight text-slate-900">Privacy Policy</h1>
        <p class="mt-4 text-sm text-slate-500">December 21, 2026</p>
        ${p("GarageOrphan.com is an informational site for EV drivers who live in apartments or condos or park on the street. Questions about this policy go to " + a("mailto:inquire@garageorphan.com", "inquire@garageorphan.com") + ".")}
        ${h2("The proposal form")}
        ${p("The form on the homepage asks for your name, email address, living situation, city and state, and how many parking stalls the building has. The consent box is unticked. Ticking it is how you ask GarageOrphan to email you the proposal packet and occasional policy updates. The form does not submit unless that box is ticked.")}
        ${p("The form is emailed to the site operator so the packet can be sent and so we can see that you opted in. GarageOrphan does not sell that list and does not pass it to advertisers.")}
        ${p("To ask what we hold, or to ask us to delete the request you sent, email " + a("mailto:inquire@garageorphan.com", "inquire@garageorphan.com") + " from the address you used on the form.")}
        ${h2("Analytics")}
        ${p("The site loads Google Analytics, measurement ID G-33W0JTDTK9. Google may set cookies and receive the page you visited. Google's description of that processing is in the " + ext("https://policies.google.com/privacy", "Google Privacy Policy") + ".")}
        ${h2("Amazon links")}
        ${p("Some gear links on the homepage go to Amazon with the affiliate tag garageorphan-20. As an Amazon Associate, GarageOrphan earns from qualifying purchases. Amazon's own site, not this one, handles the purchase and any cookies on Amazon.")}
        ${h2("What this site does not do")}
        ${p("There is no account and no password. Guide pages and the news archive do not ask for your name. News summaries link out to other publications, which have their own privacy policies.")}
      </div>
    </section>`
});

pages.push({
  path: "/terms",
  title: "Terms of Service | GarageOrphan",
  description: "GarageOrphan is an informational site. It is not legal advice, and electrical work belongs with a licensed electrician.",
  current: "",
  main: `
    <section class="py-12 md:py-16">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-slate-700 leading-relaxed">
        <h1 class="text-4xl font-extrabold tracking-tight text-slate-900">Terms of Service</h1>
        <p class="mt-4 text-sm text-slate-500">December 21, 2026</p>
        ${p("GarageOrphan.com publishes guides, a weekly news summary, and a letter template for people who want to charge an EV without a private garage. Using the site means you have read this page.")}
        ${h2("Not legal, electrical, or financial advice")}
        ${p("The right-to-charge guide summarizes public statutes and government pages and links to them. It is not a legal opinion, and it is not a complete list of every city or province. Laws change, and how they apply depends on the building and the parking. Have a lawyer read a request before you treat it as a demand.")}
        ${p("Do not modify a panel, circuit, or outlet based on this site. Charging equipment that is installed in a building should be specified and installed by a licensed electrician, to the electrical code in force where you live.")}
        ${h2("News summaries")}
        ${p("Each item in the news archive is GarageOrphan's short summary of someone else's reporting. The original publication is linked from the summary. The summary can be incomplete. Read the original before you quote it.")}
        ${h2("The letter template")}
        ${p("The proposal packet is a template. It is not tailored to a province, state, or building, and sending the form does not create a lawyer-client relationship.")}
        ${h2("Gear links")}
        ${p("Product links that go to Amazon use the affiliate tag garageorphan-20. As an Amazon Associate, GarageOrphan earns from qualifying purchases. The product page on Amazon is the offer, including price and availability.")}
        ${h2("No warranty")}
        ${p("The site is provided as published. GarageOrphan does not warrant that a page is complete or current, or that a charger, cord, or request letter will be approved by a building or a city.")}
        ${p("Questions: " + a("mailto:inquire@garageorphan.com", "inquire@garageorphan.com") + ".")}
      </div>
    </section>`
});

const style = `<style>
  .guide-body h2 { scroll-margin-top: 5rem; }
  .guide-body p { margin-top: 1rem; }
</style>`;

for (const page of pages) {
  const sitePage = SITE_PAGES.find((item) => item.path === page.path);
  if (!sitePage || !sitePage.asset) throw new Error("Missing asset for " + page.path);
  const canonical = "https://garageorphan.com" + page.path;
  const html = renderPage({
    title: page.title,
    description: page.description,
    canonical,
    current: page.current,
    main: page.main,
    extraHead: style
  });
  const file = join(root, sitePage.asset.slice(1));
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  console.log("wrote", sitePage.asset);
}
