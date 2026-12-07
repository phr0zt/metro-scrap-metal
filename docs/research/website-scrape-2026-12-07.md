# Metro Scrap Metal Inc. — full website scrape

Source: https://www.metroscrapmetal.com/
Scraped: 2026-12-07 (curl + WebFetch, raw HTML saved under /tmp/msm/)

## 0. Platform / technical notes

- Platform: custom ASP.NET WebForms 4.0 on Microsoft IIS 10.0 (`__VIEWSTATE`, `__VIEWSTATEGENERATOR`, `WebResource.axd`, Telerik.Web.UI 2016.2.504.40 RadGrid/RadWindow). Not Wix / Squarespace / WordPress — no `/wp-json/`, no sitemap, no CMS API.
- `robots.txt` → 404. `sitemap.xml` → 404. `favicon.ico`, `favicon.png`, `/images/favicon.ico`, `apple-touch-icon.png` → all 404. **The site has no favicon.**
- No `<meta name="description">`, no `<meta name="keywords">`, no Open Graph tags, no JSON-LD / structured data on any page. Only meta tag present: `<meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />`.
- No social links anywhere (the CSS references `images/icons/twitter_16.png` and `feed_16.png` from the theme, but no social markup is rendered).
- Every page shares the same `<title>`: **"Metro Scrap Metal Inc. - Ottawa's Choice for Scrap Metal"**.
- The footer is empty (`<div id="footer">` contains only an empty widget div). No copyright line, no year.
- Theme is an adapted WordPress-style theme ("tia_pixelscroll", superfish menu, League Gothic webfont) rebuilt in ASP.NET.
- Vehicle year dropdowns cap at 2014 and the newest parts-car entry was added Sept 2017, so the content appears frozen around 2014–2017.

## 1. Pages (complete inventory)

Nav structure (identical on every page):

```
[logo] METRO SCRAP METAL Inc.      613-683-1375
  Sell your Scrap  (/whatwebuy.aspx)
      What We Buy              /WhatWeBuy.aspx
      Scrap Cars               /ScrapCars.aspx
      Scrap Price              /ScrapPrice.aspx
      Pick-up Service          /PickupService.aspx
      Used Cars & Truck Parts  /CarsForSale.aspx
      Stuff For Sale           /StuffForSale.aspx
  Find Us  (/contactus.aspx)
```

| # | URL | Title | Status |
|---|-----|-------|--------|
| 1 | https://www.metroscrapmetal.com/ (= /Default.aspx) | Metro Scrap Metal Inc. - Ottawa's Choice for Scrap Metal | 200 |
| 2 | https://www.metroscrapmetal.com/WhatWeBuy.aspx | (same) | 200 |
| 3 | https://www.metroscrapmetal.com/ScrapCars.aspx | (same) | 200 |
| 4 | https://www.metroscrapmetal.com/ScrapPrice.aspx | (none – plain text stub) | 200, 87 bytes |
| 5 | https://www.metroscrapmetal.com/PickupService.aspx | (same) | 200 |
| 6 | https://www.metroscrapmetal.com/CarsForSale.aspx | (same) | 200 |
| 7 | https://www.metroscrapmetal.com/StuffForSale.aspx | (same) | 200 |
| 8 | https://www.metroscrapmetal.com/contactus.aspx | (same) | 200 |
| 9 | https://www.metroscrapmetal.com/VehicleCalculator.aspx | (same) | 200 |
| 10 | https://www.metroscrapmetal.com/VehicleCalculator_Pop.aspx (modal) | (empty title) | 200 |
| 11 | https://www.metroscrapmetal.com/ScrapPrice_Pop.aspx (modal) | serves the homepage HTML | 200 |
| 12 | https://www.metroscrapmetal.com/Vehicle_Pop.aspx?s={stock_id} (modal) | (vehicle detail) | 200 |
| – | /about.aspx, /aboutus.aspx, /services.aspx | – | 404 |

---

### 1.1 Home — https://www.metroscrapmetal.com/

Background image: `/images/page1_bg.jpg` (close-up of bright copper stampings/punchings in a drum).

> # Welcome to MSM
>
> Metro Scrap Metal, located in Ottawa (Canada's National Capital Region) is a full service scrap metal and processing operation.  Our prices are highly competitive and our service cannot be beat.
>
> We can handle simple walk-in shipments as well as truck loads.  One time residential customers and corporate accounts are both welcome.  You can drop off your old junker or we can send a truck to pickup your scrap vehicle or large quantity of steel.  Get paid for any scrap metal that you have accumulated or found.  We are equipped with a 80 foot long 100-ton scale for weighing scrap steel and a 2500lbs scale for non-ferros metals.
>
> We buy any car or truck, vehicle parts, aluminum and steel wheels, scrap metal, copper, aluminum, brass, batteries, catalytic converters, wire, lead, cans, nickle, titanium, stainless steel etc...
>
> ## Bring down your metals to *6776 Rothbourne Road* and get paid in cash today!
>
> [commented out in HTML: `<a href="/ScrapPrice.aspx">See our Scrap Metal Prices</a>`]
>
> **Get an INSTANT ESTIMATE for Scrap Vehicles!** → /VehicleCalculator.aspx
>
> [image /images/page1_snap.png]
>
> **Click for a Complete List of Parts Cars** → /CarsForSale.aspx

Images: `/images/header_logo.png` (no alt), `/images/page1_snap.png` (no alt; photo of stacked crushed cars in the yard, polaroid-style border).

### 1.2 What We Buy — https://www.metroscrapmetal.com/WhatWeBuy.aspx

Background image: `/images/page2_bg.jpg` (dark-toned stacked bales of baled wire/cable).

> # What We Buy
>
> In addition to scrap cars, aluminum wheels and standard scrap steel, Metro Scrap Metal buys almost all kinds of ferrous and non-ferrous metals such as brass, copper, aluminum and lead.  We also buy catalytic converters and batteries of all sizes.
>
> **See our Scrap Metal Prices** (opens modal `ScrapPrice_Pop.aspx`)
>
> **Get an INSTANT ESTIMATE for Scrap Vehicles!** (opens modal `VehicleCalculator_Pop.aspx`)

Five expandable category tiles (each a 500px-wide banner with a background photo):

- **COPPER** (bg `/images/wwb_copper_main.jpg`)
  - `/images/wwb_copper_1.jpg` — **Number 1 Copper:** Cooper solids that are free of other material such as paint, solder, insulation and attachments, and tarnished wire of at least 16 gauge.
  - `/images/wwb_copper_2.jpg` — **Number 2 Copper:** Copper of this grade mostly includes copper tubing that is either oxidized or has paint or solder, copper castings, fine gauge wire and wire that has been burnt, tinned, lacquered or shellacked. Insulation and attachments should be removed.
- **ALUMINUM** (bg `/images/wwb_aluminum_main.jpg`)
  - `/images/wwb_aluminum_extrusion.jpg` — **Aluminum Extrusion:** Structural and architectural applications such as window frames, door frames and screen doors.
  - `/images/wwb_aluminum_painted.jpg` — **Painted Aluminum:** Generally shaped, it would be most commonly recognized as painted siding, gutters and downspouts.
  - `/images/wwb_aluminum_mlc.jpg` — **Mixed Low Copper:** Clean, uncoated, unpainted low copper aluminum scrap usually in the form of clips or plate. It should be free of plastic.
  - `/images/wwb_aluminum_cast.jpg` — **Cast Aluminum:** Aluminum alloyed with silicon can be identified by a rough, grainy texture when broken. Barbecue lids and bottoms and some automotive parts are made from aluminum castings.
  - `/images/wwb_aluminum_wheels.jpg` — **Aluminum Wheels:** These should be clean, and un-plated.
- **BRASS** (bg `/images/wwb_brass_main.jpg`)
  - `/images/wwb_brass_yellow.jpg` — **Yellow Brass:** This most common type of brass is used in plumbing and to make musical instruments, hardware, ornaments, keys and plaques.
- **INSULATED WIRE** (bg `/images/wwb_wire_main.jpg`)
  - `/images/wwb_wire_1.jpg` — **Number 1 Insulated Wire:** Copper wire that is at least 16 gauge with no coating on the copper wire such as lacquer, shellac or tin.
  - `/images/wwb_wire_2.jpg` — **Number 2 Insulated Wire:** Copper wire that is less than 16 gauge or has a tinned, lacquered or shellac coating.
  - `/images/wwb_wire_communications.jpg` — **Communications Wire:** Plastic outer casing with number 2 insulated wires inside.
  - `/images/wwb_wire_bx.jpg` — **Bx:** Aluminum outer casing with Number 1 insulated wires inside.
  - `/images/wwb_wire_house.jpg` — **House Wire:** Plastic outer casing with number 1 Romex insulated wires inside.
  - `/images/wwb_wire_tek.jpg` — **Tek Cable:** Plastic outer casing over aluminum armour with cables of number 1 insulated wire inside. The insulated wire may be of various sizes.
  - `/images/wwb_wire_coreflex.jpg` — **Coreflex:** Plastic outer casing over aluminum armour, inside of which, is another plastic casing with copper at the centre. The copper may be of various sizes.
- **STEEL** (bg `/images/wwb_steel_main.jpg`)
  - `/images/wwb_steel_1.jpg` — **No. 1 Heavy Melt:** Wrought iron and steel scrap that is one quarter of an inch and over in thickness with individual pieces not exceeding sixty inches by eighteen inches. (60" x 18")
  - `/images/wwb_steel_2.jpg` — **No. 2 Heavy Melt:** Wrought iron and steel scrap, black and galvanized, that is 1/8" of an inch and over in thickness with individual pieces not exceeding sixty inches by eighteen inches. (60" x 18")
  - `/images/wwb_steel_plate.jpg` — **Prepared Plate & Structural:** Cut structural and plate scrap that is four feet by twenty four inches and under and not less than one quarter of an inch in thickness. It includes clean steel plates, structural shapes, crop ends and shearings.
  - `/images/wwb_steel_cast.jpg` — **Cast Iron:** Clean, cast iron scrap including columns, pipe, plates and castings.It's size should not exceed twenty four inches by thirty inches.
  - `/images/wwb_steel_shred.jpg` — **Shredding Material:** Under one quarter of an inch in thickness, it would include old sheet, auto parts and miscellaneous scrap steel.

(None of the `wwb_*` images carry alt text.)

### 1.3 Scrap Cars — https://www.metroscrapmetal.com/ScrapCars.aspx

Background image: `/images/SYC_bg.jpg` (abandoned rusted car under tree branches beside a stone building).

> # Scrap Your Car
>
> Metro Scrap Metal pays top dollar for your broken, abandoned, derelict, damaged or unwanted vehicles.  We accept all cars, trucks, trailers and other vehicles in any condition.
>
> We will also pay better then scrap value for any classic cars, 2010 and newer vehicles or other vehicles who's sum of the parts is worth more then the scrap metal value.
>
> ### Do you scrap cars for a living?
>
> Do you spend you days buying and selling scrap cars?  Is it your party time side job or your full time job?  Give us a call and let's strike a deal to earn you money and make your scrapping experience faster and easier.

Polaroid gallery (the only images on the site with alt text):

| Image | alt / title |
|---|---|
| `/images/SYC_polaroid1.jpg` | "Any Condition" (rusty yellow Ford Econoline van) |
| `/images/SYC_polaroid3.jpg` | "Recycle your car" (fire-damaged red Toyota Corolla hatchback loaded with scrap) |
| `/images/SYC_polaroid2.jpg` | "Environment Friendly" (front-end-collision red Toyota MR2 Spyder) |

### 1.4 Scrap Price — https://www.metroscrapmetal.com/ScrapPrice.aspx

The page is NOT a real page — it returns 87 bytes of plain text, verbatim:

```
Loading data .......
wait for a while please......
Website under maintainance .......
```

The "See our Scrap Metal Prices" modal link on What We Buy points to `ScrapPrice_Pop.aspx`, which just returns the homepage HTML (the price pop-up has been removed). On the homepage the "See our Scrap Metal Prices" link is commented out in the HTML. **There is no published per-pound/per-kg price list anywhere on the site.**

### 1.5 Pick-up Service — https://www.metroscrapmetal.com/PickupService.aspx

Background image: `/images/PUS_bg.jpg` (dark diamond-plate steel texture).

> # Pick-up Service
>
> Have a car rotting away in your driveway?  Got a car that was in accident that you've decided not to repair?  If it's undrivable, unplated, unlicensed and/or unininsured, the only way to dispose of your wreck is to have it towed away.
>
> Metro Scrap Metal has a fleet of tow trucks with friendly and capable drivers who can haul away your scrap car at no charge.  Give us a call at 613-683-1375 to find out what we will pay you, in cash on the spot for your scrap vehicle.

### 1.6 Used Cars & Truck Parts — https://www.metroscrapmetal.com/CarsForSale.aspx

> # Car and Truck Parts
>
> Metro Scrap Metal has hundreds of cars and trucks on site available to be parted-out. Customers may remove the parts themselves or ask one of our attendants to assist. Prices depend on the vehicle and the part.

Filter controls: Year dropdown (2014 down to 1981), Make dropdown (~85 makes incl. truck makers Freightliner, Hino, International, Kenworth, Mack, Peterbilt, Sterling, Western Star, bus makers MCI, New Flyer, Thomas, and RV makes Fleetwood, Winnebago, Roadmaster).

Telerik RadGrid: columns Stock ID | Year | Make | Model | Sale Price | Status. "163 items in 9 pages" (page size 20). Every row shows Sale Price `$ -` and Status `Sale Status not set`. Clicking a row opens `Vehicle_Pop.aspx?s={veh_id}`.

Sample vehicle popup (`Vehicle_Pop.aspx?s=1564`), verbatim fields:

> **2004 Nissan Maxima** (Added Tuesday, September 19, 2017)
> Stock #: 1564 | Year: 2004 | Make: Nissan | Model: Maxima | Fuel: Gasoline | Colour: Colour not set | Mileage: (blank) | Engine: 3.5L V6 DOHC 24V | Trim Level: SE | Body Style: SEDAN 4-DR | Drive Line: FWD | Transmission: Manual ( 5-Speed Automatic | 6-Speed Manual ) | Description: (blank) | Sale Price: $ Call
> Image: `/images/defaultimage_400x300.jpg` (placeholder — no real vehicle photos)
> NOTICE: All specifications are may be incorrect. You must verify vehicle mileage, options, condition and other factors yourself when buying a vehicle. Metro is not not responsible for any errors or ommissions.

(`Vehicle_Pop.aspx?s=1319` = 2009 Honda Civic, added Tuesday, May 19, 2015, 1.8L L4 SOHC 16V, LX Sedan 5-Speed AT, FWD, Sale Price: $ Call.)

The complete 163-vehicle inventory (scraped via ASP.NET postback paging) is in Appendix A at the end of this file.

### 1.7 Stuff For Sale — https://www.metroscrapmetal.com/StuffForSale.aspx

Entire content, verbatim:

> Details coming soon!

### 1.8 Find Us — https://www.metroscrapmetal.com/contactus.aspx

Background image: `/images/page10_bg.jpg` (darkened satellite map of the Ottawa–Gatineau region with a pin "A" on Ottawa).

> # Find Us
>
> **Metro Scrap Metal Inc.**
> 6776 Rothbourne Road,
> Ottawa, Ontario, K0A 1L0
>
> **Phone:** 613-683-1375
> **Email:** buyer@metroscrapmetal.com
>
> **Monday:** 8:00am to 5:00pm
> **Tuesday:** 8:00am to 5:00pm
> **Wednesday:** 8:00am to 5:00pm
> **Thursday:** 8:00am to 5:00pm
> **Friday:** 8:00am to 5:00pm
>
> Special arrangements can be made in advance for weekend and night time drop offs.
>
> [Google Maps embed, 640x480] View Metro Scrap Metal Inc. in a larger map
>
> Metro Scrap Metal is located just one minute from the Highway 7 offramp from the 417.  We are easily accessible from Highway 7, Hazeldean Road and Carp Road and we are excellently positioned to receive your scrap metal from Carleton Place, Carp, Kanata, Arnprior Perth and anywhere in the Ottawa valley region.

Map iframe src (verbatim):
`https://maps.google.com/maps/ms?msa=0&msid=204709869235354768956.0004e18ebd68b67f8511d&ie=UTF8&t=h&ll=45.257791,-75.970556&spn=0.003625,0.006866&z=17&output=embed`
(legacy "My Maps" embed; Google retired this URL format so the iframe likely renders broken today).

### 1.9 Vehicle Calculator — https://www.metroscrapmetal.com/VehicleCalculator.aspx (and modal `VehicleCalculator_Pop.aspx`)

Background image: `/images/page7_bg.jpg` (dark golden brass/bronze turnings close-up).

> # Calculate Vehicle Scrap Value   (modal title: "Vehicle Scrap Price Estimate Calculator")
>
> In addition to scrap cars, aluminum wheels and standard scrap steel, Metro Scrap Metal buys almost all kinds of ferrous and non-ferrous metals such as brass, copper, aluminum and lead.  We also buy catalytic converters and batteries of all sizes.
>
> This page can give you an estimate of the value of your scrap vehicle.  This price does not include pickup.  Modifications to vehicles and inaccuracies in curb weights can result in varying weights and price estimates.  The numbers below are only for estimation purposes!  The scale value determins actual payout unless other arrangments have been made.
>
> Start by selecting a year from the drop down box on the left.
>
> [Year] [Make] [Model] [Trim] [Show Weight]
>
> ## Call 613-683-1375 to get your vehicle picked up today!

Mechanics: uses the public CarQuery API (`/js/carquery.0.3.3.js`, year range 1980–2014, `sold_in_us: true`) to look up curb weight, then computes a payout from a hard-coded rate — see section 4.

---

## 2. Business facts

| Field | Value (verbatim from site) |
|---|---|
| Legal / trade name | **Metro Scrap Metal Inc.** (header: "METRO SCRAP METAL Inc."; abbreviation "MSM" — "Welcome to MSM", logo reads "MSM") |
| Address | **6776 Rothbourne Road, Ottawa, Ontario, K0A 1L0** (Rothbourne Rd is in the Carp / Stittsville area of west Ottawa, off Hwy 7 near the 417) |
| Second location? | **None on the site.** No "Metro Scrap Metal East", no Gatineau/Quebec address. One location only. |
| Phone | **613-683-1375** (header on every page; Pick-up and Calculator pages) |
| Email | **buyer@metroscrapmetal.com** |
| Hours | Mon–Fri 8:00am to 5:00pm; closed Sat/Sun; "Special arrangements can be made in advance for weekend and night time drop offs." |
| Year founded | Not stated anywhere on the site |
| Owners / staff | Not named anywhere on the site |
| Service area (verbatim) | "Carleton Place, Carp, Kanata, Arnprior Perth and anywhere in the Ottawa valley region"; "located just one minute from the Highway 7 offramp from the 417. We are easily accessible from Highway 7, Hazeldean Road and Carp Road" |
| Map coordinates | 45.257791, -75.970556 (from Google Maps embed `ll=` param, zoom 17, satellite/hybrid `t=h`) |
| Social links | None |
| Languages | English only (no French despite NCR location) |

## 3. Services — how they work (verbatim quotes)

**Drop-off / walk-in**
- "We can handle simple walk-in shipments as well as truck loads. One time residential customers and corporate accounts are both welcome."
- "Bring down your metals to 6776 Rothbourne Road and get paid in cash today!"
- "Special arrangements can be made in advance for weekend and night time drop offs."

**Scales / weighing**
- "We are equipped with a 80 foot long 100-ton scale for weighing scrap steel and a 2500lbs scale for non-ferros metals."
- "The scale value determins actual payout unless other arrangments have been made."

**Payment method**
- "get paid in cash today!" (home); "what we will pay you, in cash on the spot for your scrap vehicle" (pick-up). Cash is the only payment method mentioned.
- ID requirements: **not mentioned** anywhere on the site.

**Scrap vehicle purchase**
- "Metro Scrap Metal pays top dollar for your broken, abandoned, derelict, damaged or unwanted vehicles. We accept all cars, trucks, trailers and other vehicles in any condition."
- "We will also pay better then scrap value for any classic cars, 2010 and newer vehicles or other vehicles who's sum of the parts is worth more then the scrap metal value."
- Dealer/flipper program: "Do you scrap cars for a living? ... Give us a call and let's strike a deal to earn you money and make your scrapping experience faster and easier."

**Pick-up / towing (free)**
- "Metro Scrap Metal has a fleet of tow trucks with friendly and capable drivers who can haul away your scrap car at no charge."
- "You can drop off your old junker or we can send a truck to pickup your scrap vehicle or large quantity of steel."
- Calculator caveat: "This price does not include pickup."

**Used auto parts (U-pull / assisted)**
- "Metro Scrap Metal has hundreds of cars and trucks on site available to be parted-out. Customers may remove the parts themselves or ask one of our attendants to assist. Prices depend on the vehicle and the part."
- Vehicle sale prices all listed as "$ Call".

**Bin / container rental, demolition, industrial accounts**
- Bin rental: **not mentioned**. Demolition: **not mentioned**. "corporate accounts are both welcome" and "truck loads" / "large quantity of steel" are the only commercial-service references.

**What they accept (verbatim lists)**
- "any car or truck, vehicle parts, aluminum and steel wheels, scrap metal, copper, aluminum, brass, batteries, catalytic converters, wire, lead, cans, nickle, titanium, stainless steel etc..."
- "almost all kinds of ferrous and non-ferrous metals such as brass, copper, aluminum and lead. We also buy catalytic converters and batteries of all sizes."
- "all cars, trucks, trailers and other vehicles in any condition"
- Grade definitions (section 1.2): #1/#2 Copper; Aluminum Extrusion / Painted / Mixed Low Copper / Cast / Wheels; Yellow Brass; #1/#2 Insulated Wire, Communications Wire, Bx, House Wire, Tek Cable, Coreflex; #1/#2 Heavy Melt, Prepared Plate & Structural, Cast Iron, Shredding Material.

**What they don't accept**
- No exclusion list anywhere. Only prep requirements: copper "free of other material such as paint, solder, insulation and attachments"; "Insulation and attachments should be removed"; aluminum wheels "clean, and un-plated"; MLC "free of plastic"; steel size limits (60"x18", 4'x24", 24"x30").

## 4. Pricing

- **No metal price list is published.** `/ScrapPrice.aspx` = "Website under maintainance"; the price modal is dead; the homepage price link is commented out.
- **Only hard number on the site** — scrap-vehicle rate hard-coded in JavaScript on both `/VehicleCalculator.aspx` (line 45) and `/VehicleCalculator_Pop.aspx` (line 11), verbatim:

  ```js
  var priceperton = 255
  ```

  Formula in `/js/carquery.0.3.3.js` (lines 868–869), verbatim:

  ```js
  out += '<tr><td>Current Price per Ton:</td><td>$' + priceperton.toFixed(2) + '</td></tr>';
  out += '<tr><td><strong>Basic Scale Payout Estimate:</strong></td><td>$' + (priceperton * data.model_weight_kg / 1000).toFixed(2) + '</td></tr>';
  ```

  i.e. **$255 per metric tonne of vehicle curb weight** (CarQuery `model_weight_kg / 1000`), labelled "Current Price per Ton" and "Basic Scale Payout Estimate". Example: 1,500 kg car → $382.50. No date shown; the figure is static code (file timestamps suggest 2016–2017).
- Used parts / vehicles: "Prices depend on the vehicle and the part."; every listed vehicle "Sale Price: $ Call".
- Vehicles: "pays top dollar"; "better then scrap value for any classic cars, 2010 and newer vehicles".
- No prices for copper, brass, aluminum, catalytic converters, batteries, etc.

## 5. Brand: taglines, slogans, colours, logo

**Taglines / slogans (verbatim)**
- "Ottawa's Choice for Scrap Metal" (the `<title>` tagline on every page)
- "Welcome to MSM"
- "Our prices are highly competitive and our service cannot be beat."
- "Bring down your metals to 6776 Rothbourne Road and get paid in cash today!"
- "Get an INSTANT ESTIMATE for Scrap Vehicles!"
- "Get paid for any scrap metal that you have accumulated or found."
- "Call 613-683-1375 to get your vehicle picked up today!"
- "Scrap Your Car" / "Any Condition" / "Recycle your car" / "Environment Friendly"
- "Do you scrap cars for a living?"
- "Click for a Complete List of Parts Cars"

**Ads / promotions:** none (no banners, coupons, seasonal offers). Only CTAs are the instant-estimate calculator and the free tow-away.

**Logo**
- URL: https://www.metroscrapmetal.com/images/header_logo.png — 93x60 PNG RGBA. Design: black rounded rectangle, bold white italic "MSM" wordmark with two green (recycling-style) curved arrows top-right and bottom-left. Wordmark text in header: "METRO SCRAP METAL Inc." in League Gothic 46px with 2px #bbb text-shadow.
- Favicon: none (404).

**Colours**
- Logo: black background, white "MSM", green arrows (approx. #3a9a3a-range green, sampled visually from the PNG).
- Header bar: `background:#fff`, `border-bottom:#333 solid 1px`, text `#000`; nav links `#333` bold uppercase Trebuchet MS 18px, hover `#999`; phone number in header `color:#FFFFFF` (inline).
- Body `<body class="home blog black">`: text `#000`, font Helvetica/Tahoma/Arial 14px; headings `#2c2c2c` League Gothic (h1 32px); h1.white used over photo backgrounds.
- Content card (used on Home, What We Buy, Pick-up, Calculator): `border: 2px solid #800000` (maroon), `background-color: #FFFFFF`, `color: #000000`, `border-radius: 15px`, `box-shadow: 10px 10px 5px rgba(0,0,0,0.5)`, `opacity: 0.9`.
- Inline link colours: `#content a {color: #ff9c33}` (orange), hover `#ff6600`; CTA links inline `color: blue`.
- Pager dots: `#ddd` / border `#aaa`, active `#222`.
- CSS palette by frequency in `/css/metroscrap.css`: #fff (17), #333 (11), #000 (8), #e4e4e4, #dbdad8, #777, #555, #999, #2c2c2c, #06c, #686868, #3896f5, #dbdbdb, #ccc, #bbb, #888.
- **Practical brand palette:** black #000 / white #fff / dark grey #333 / maroon #800000 / orange #ff9c33–#ff6600 / logo green; photography is dark-overlaid copper, wire bales, brass turnings and diamond plate.
- Fonts: League Gothic (webfont, headings/logo), Trebuchet MS (nav, h3+), Helvetica/Tahoma/Arial (body), "Marker Felt" (polaroid captions).

## 6. Social, maps, structured data, meta

- Social: none.
- Google Maps embed: legacy My Maps `msid=204709869235354768956.0004e18ebd68b67f8511d`, centre `ll=45.257791,-75.970556`, `z=17`, `t=h`.
- JSON-LD / microdata / OpenGraph: none.
- Meta description / keywords: none.
- External scripts: jQuery 1.8.0 (googleapis + code.jquery.com), CarQuery API 0.3.3, Telerik Web UI, Shadowbox (vehicle popup), superfish/supersubs menu, modernizr 2.6.2, jquery.watermark.

## 7. Complete image inventory (all `<img>` and CSS background images found)

Site chrome / photos:
- /images/header_logo.png — logo (no alt)
- /images/page1_snap.png — 500x359, stacked crushed cars in the yard (no alt)
- /images/page1_bg.jpg — Home background, copper stampings
- /images/page2_bg.jpg — What We Buy background, wire bales
- /images/SYC_bg.jpg — Scrap Cars background, abandoned car
- /images/PUS_bg.jpg — Pick-up background, diamond plate
- /images/page10_bg.jpg — Find Us background, Ottawa satellite map
- /images/page7_bg.jpg — Calculator background, brass turnings
- /images/SYC_polaroid1.jpg — alt "Any Condition"
- /images/SYC_polaroid2.jpg — alt "Environment Friendly"
- /images/SYC_polaroid3.jpg — alt "Recycle your car"
- /images/defaultimage_400x300.jpg — vehicle placeholder
- /images/wwb_copper_main.jpg, wwb_aluminum_main.jpg, wwb_brass_main.jpg, wwb_wire_main.jpg, wwb_steel_main.jpg — category banners
- /images/wwb_copper_1.jpg, wwb_copper_2.jpg, wwb_aluminum_extrusion.jpg, wwb_aluminum_painted.jpg, wwb_aluminum_mlc.jpg, wwb_aluminum_cast.jpg, wwb_aluminum_wheels.jpg, wwb_brass_yellow.jpg, wwb_wire_1.jpg, wwb_wire_2.jpg, wwb_wire_communications.jpg, wwb_wire_bx.jpg, wwb_wire_house.jpg, wwb_wire_tek.jpg, wwb_wire_coreflex.jpg, wwb_steel_1.jpg, wwb_steel_2.jpg, wwb_steel_plate.jpg, wwb_steel_cast.jpg, wwb_steel_shred.jpg — grade thumbnails
Theme assets referenced from CSS (not visible content): images/btn_bkg.png, comment_marker.gif, cover-left/right-black/white-small.gif, icons/feed_16.png, icons/twitter_16.png, list_item_marker.png, postbgblack.png, postbgwhite.png, sub_menu_arrow.png, League_Gothic-webfont.{eot,svg,ttf,woff}.

## 8. Downloaded assets — /tmp/paperclip-run-zeu-93-86f9b92d-b68-pRciLc/assets/

| Local file | Source URL | Content |
|---|---|---|
| header_logo.png | https://www.metroscrapmetal.com/images/header_logo.png | LOGO, 93x60 PNG |
| page1_snap.png | https://www.metroscrapmetal.com/images/page1_snap.png | Yard photo: stacked crushed cars |
| page1_bg.jpg | https://www.metroscrapmetal.com/images/page1_bg.jpg | Copper stampings in drum (1920w) |
| page2_bg.jpg | https://www.metroscrapmetal.com/images/page2_bg.jpg | Baled wire/cable (dark) |
| SYC_bg.jpg | https://www.metroscrapmetal.com/images/SYC_bg.jpg | Abandoned rusty car |
| PUS_bg.jpg | https://www.metroscrapmetal.com/images/PUS_bg.jpg | Diamond-plate steel texture |
| page10_bg.jpg | https://www.metroscrapmetal.com/images/page10_bg.jpg | Ottawa region satellite map |
| page7_bg.jpg | https://www.metroscrapmetal.com/images/page7_bg.jpg | Brass turnings |
| wwb_copper_main.jpg | https://www.metroscrapmetal.com/images/wwb_copper_main.jpg | Copper category banner |
| wwb_aluminum_main.jpg | https://www.metroscrapmetal.com/images/wwb_aluminum_main.jpg | Aluminum category banner |
| wwb_brass_main.jpg | https://www.metroscrapmetal.com/images/wwb_brass_main.jpg | Brass category banner |
| wwb_wire_main.jpg | https://www.metroscrapmetal.com/images/wwb_wire_main.jpg | Insulated wire category banner |
| wwb_steel_main.jpg | https://www.metroscrapmetal.com/images/wwb_steel_main.jpg | Steel category banner |
| SYC_polaroid1.jpg | https://www.metroscrapmetal.com/images/SYC_polaroid1.jpg | Yellow van ("Any Condition") |
| SYC_polaroid2.jpg | https://www.metroscrapmetal.com/images/SYC_polaroid2.jpg | Crashed red MR2 ("Environment Friendly") |
| SYC_polaroid3.jpg | https://www.metroscrapmetal.com/images/SYC_polaroid3.jpg | Burnt red Corolla ("Recycle your car") |

No photos of trucks, bins, signage or the building exist on the site (the tow-truck "fleet" is text only).

Raw HTML / CSS / JS of every page saved under /tmp/msm/ (home.html, *.aspx.html, css/metroscrap.css, css/superfish.css, js/carquery.0.3.3.js, cars.json).


## Appendix A — Complete parts-car inventory (163 vehicles, scraped from CarsForSale.aspx RadGrid, pages 1–9)

All rows show Sale Price `$ -` and Status `Sale Status not set`; vehicle detail pages show `Sale Price: $ Call`.

| Stock ID | Year | Make | Model |
|---|---|---|---|
| 1564 | 2004 | Nissan | Maxima |
| 1545 | 2009 | Mitsubishi | Lancer |
| 1544 | 2008 | Dodge | Charger |
| 1515 | 2009 | Chevrolet | Uplander |
| 1506 | 2004 | Suzuki | VZ800 |
| 1504 | 2006 | Honda | Civic |
| 1503 | 2005 | Pontiac | Grand Prix |
| 1502 | 2009 | Kia | Rio5 |
| 1495 | 2011 | Hyundai | Sonata Hybrid |
| 1451 | 2014 | Acura | (blank) |
| 1408 | 2007 | Hyundai | Tucson |
| 1393 | 2002 | Audi | A4 |
| 1388 | 2007 | Chrysler | Sebring |
| 1380 | 2006 | Toyota | Tacoma |
| 1369 | 2008 | Ford | Focus |
| 1336 | 2008 | Smart | Fortwo |
| 1333 | 2004 | BMW | 7-Series |
| 1320 | 2007 | Mercedes-Benz | B-Class |
| 1319 | 2009 | Honda | Civic |
| 1317 | 1999 | GMC | Jimmy |
| 1296 | 2014 | Acura | (blank) |
| 1295 | 2000 | Honda | Accord |
| 1294 | 2003 | Audi | A6 |
| 1276 | 2007 | Ford | Escape |
| 1273 | 2000 | Toyota | Camry |
| 1272 | 1999 | Toyota | Corolla |
| 1262 | 2003 | Honda | Civic |
| 1234 | 1990 | Ford | Mustang |
| 1207 | 1998 | Land Rover | Discovery |
| 1206 | 2000 | Honda | Accord |
| 1205 | 2000 | Yamaha | ATV |
| 1191 | 1998 | Mercury | Grand Marquis |
| 1190 | 2001 | Honda | Civic |
| 1189 | 2005 | Ford | Focus |
| 1188 | 2004 | Chevrolet | Epica |
| 1187 | 2002 | Pontiac | Grand Prix |
| 1186 | 2003 | Pontiac | Grand Prix |
| 1185 | 2001 | Ford | Mustang |
| 1184 | 1997 | Toyota | Camry |
| 1183 | 2003 | Oldsmobile | Silhouette |
| 1182 | 2000 | GMC | Jimmy |
| 1181 | 1999 | Oldsmobile | Alero |
| 1180 | 1992 | Honda | Accord |
| 1179 | 1999 | Pontiac | Montana |
| 1178 | 1996 | Acura | TL |
| 1177 | 2005 | Honda | Accord |
| 1176 | 1995 | Buick | Regal |
| 1175 | 1993 | Mazda | 626 |
| 1174 | 1995 | GMC | Sierra C/K 1500 |
| 1173 | 2000 | Pontiac | Grand AM |
| 1172 | 1995 | Mazda | Protege |
| 1171 | 1999 | Mercury | Mystique |
| 1170 | 2003 | Pontiac | Montana |
| 1169 | 1997 | Ford | Escort Wagon |
| 1168 | 1998 | Pontiac | Sunfire |
| 1167 | 1998 | Chrysler | Intrepid |
| 1166 | 1996 | Ford | Escort Wagon |
| 1165 | 2005 | Honda | Civic |
| 1164 | 2006 | Mazda | MAZDA3 |
| 1163 | 2001 | Honda | Accord |
| 1162 | 2000 | Mazda | Protege |
| 1161 | 1998 | Dodge | Neon |
| 1160 | 2005 | Pontiac | Sunfire |
| 1159 | 1999 | Dodge | Dakota |
| 1158 | 1997 | Ford | Escort |
| 1157 | 1997 | Volkswagen | Golf |
| 1156 | 2000 | Chevrolet | Silverado 1500 |
| 1155 | 1993 | Toyota | Tercel |
| 1154 | 1992 | Acura | Vigor |
| 1153 | 1997 | Acura | TL |
| 1152 | 2002 | Pontiac | Grand Prix |
| 1151 | 2004 | Ford | Crown Victoria |
| 1150 | 1995 | Ford | Taurus |
| 1149 | 2003 | Ford | Windstar |
| 1148 | 1995 | Chrysler | Intrepid |
| 1147 | 1998 | Plymouth | Neon |
| 1146 | 2005 | Ford | E-Series Van |
| 1145 | 2004 | Ford | E-Series Van |
| 1144 | 1998 | Honda | CR-V |
| 1143 | 1994 | Chevrolet | Astro |
| 1142 | 2002 | Pontiac | Montana |
| 1141 | 1991 | Honda | Accord |
| 1140 | 2001 | Toyota | Corolla |
| 1139 | 2007 | Chevrolet | Cobalt |
| 1138 | 1997 | Chevrolet | Cavalier |
| 1137 | 2002 | Ford | Focus |
| 1136 | 1988 | BMW | 5-Series |
| 1135 | 2001 | Toyota | Corolla |
| 1134 | 1999 | Pontiac | Grand AM |
| 1133 | 2004 | Ford | Focus |
| 1132 | 2001 | Ford | Focus |
| 1131 | 2003 | Oldsmobile | Silhouette |
| 1124 | 2002 | Chevrolet | Suburban |
| 1123 | 1997 | Volkswagen | Jetta |
| 1122 | 1997 | Ford | Mustang |
| 1121 | 1998 | Volkswagen | Jetta |
| 1120 | 2002 | Kia | Spectra |
| 1119 | 2002 | Chrysler | Neon |
| 1118 | 1999 | Acura | EL |
| 1117 | 1999 | Pontiac | Grand AM |
| 1116 | 1999 | Toyota | Corolla |
| 1115 | 1998 | Nissan | Altima |
| 1114 | 2001 | Hyundai | Accent |
| 1113 | 2004 | Pontiac | Grand AM |
| 1112 | 2002 | Chrysler | Neon |
| 1111 | 2001 | Buick | Century |
| 1110 | 1999 | Toyota | Corolla |
| 1109 | 1994 | Honda | Accord |
| 1108 | 1999 | Saturn | SW |
| 1107 | 2002 | Ford | Windstar |
| 1106 | 2001 | Toyota | Corolla |
| 1105 | 1995 | Geo | Metro |
| 1104 | 1999 | Ford | Contour |
| 1103 | 2003 | Honda | Civic |
| 1102 | 1997 | Acura | CL |
| 1101 | 1992 | Toyota | Celica |
| 1100 | 2000 | Ford | Focus |
| 1099 | 1994 | Plymouth | Sundance |
| 1098 | 2000 | Lincoln | Town Car |
| 1097 | 2004 | Honda | Civic |
| 1096 | 2004 | Hyundai | Accent |
| 1095 | 2002 | Ford | Taurus |
| 1094 | 1998 | Plymouth | Voyager |
| 1093 | 2004 | GMC | Jimmy |
| 1092 | 2000 | Mazda | Protege |
| 1091 | 1999 | Volkswagen | New Beetle |
| 1090 | 1998 | Honda | Civic |
| 1089 | 2004 | Dodge | Caravan |
| 1088 | 1994 | Plymouth | Grand Voyager |
| 1087 | 2000 | Ford | Focus Wagon |
| 1086 | 1999 | Honda | Odyssey |
| 1085 | 1998 | Pontiac | Sunfire |
| 1084 | 1998 | Chevrolet | Cavalier |
| 1083 | 2002 | Honda | Civic |
| 1082 | 2003 | Chrysler | Concorde |
| 1081 | 1997 | Chevrolet | Cavalier |
| 1080 | 1998 | Chevrolet | Cavalier |
| 1079 | 1999 | Pontiac | Grand AM |
| 1078 | 1999 | Mazda | Protege |
| 1077 | 2001 | Ford | Windstar |
| 1076 | 1998 | BMW | 3-Series |
| 1075 | 1998 | Honda | Civic |
| 1074 | 1998 | Honda | Civic |
| 1073 | 1999 | Pontiac | Grand AM |
| 1072 | 1996 | Honda | Civic |
| 1071 | 1999 | Oldsmobile | Intrigue |
| 1070 | 2009 | Pontiac | Vibe |
| 1069 | 2000 | Nissan | Maxima |
| 1068 | 2004 | Buick | Century |
| 1067 | 1998 | Saturn | SC |
| 1066 | 1997 | Honda | Civic |
| 1065 | 2001 | Chevrolet | Venture |
| 1064 | 1999 | Honda | Civic |
| 1063 | 2000 | Nissan | Maxima |
| 1062 | 1998 | Toyota | Corolla |
| 1061 | 2004 | Hyundai | Elantra |
| 1060 | 2000 | Volkswagen | Golf |
| 1059 | 2001 | Hyundai | Sonata |
| 1058 | 1993 | Ford | Taurus Wagon |
| 1034 | 1991 | Acura | Integra |
| 1033 | 2001 | Infiniti | I30 |
| 1032 | 2002 | Buick | Century |
| 1031 | 1995 | GMC | Sierra C/K 1500 |

Count by make: Ford 24, Honda 23, Pontiac 17, Toyota 12, Chevrolet 11, Acura 8, Hyundai 6, Chrysler 6, Mazda 6, GMC 5, Volkswagen 5, Nissan 4, Dodge 4, Oldsmobile 4, Buick 4, Plymouth 4, BMW 3, Kia 2, Audi 2, Mercury 2, Saturn 2, Mitsubishi 1, Suzuki 1, Smart 1, Mercedes-Benz 1, Land Rover 1, Yamaha 1, Geo 1, Lincoln 1, Infiniti 1

Year range: 1988–2014; stock IDs 1031–1564.
