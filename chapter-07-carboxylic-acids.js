/* ==========================================================================
   CIE 9701 · AS Organic Chemistry — Chapter 7: Carboxylic Acids and Esters
   Plain script: pushes one chapter object onto window.OCHEM.chapters.
   ========================================================================== */
(function () {
  'use strict';

  window.OCHEM = window.OCHEM || {};
  window.OCHEM.chapters = window.OCHEM.chapters || [];

  window.OCHEM.chapters.push({
    id: "carboxylic-acids",
    number: 7,
    title: "Carboxylic Acids and Esters",
    overviews: [
`
<p class="note"><strong>Topics 18.1 and 18.2 coverage.</strong> This chapter covers the whole AS carboxylic acids and esters topic: how carboxylic acids are produced &mdash; oxidation of primary alcohols and aldehydes (18.1.1a), hydrolysis of nitriles (18.1.1b) and hydrolysis of esters (18.1.1c); their reactions with reactive metals, alkalis, carbonates, alcohols and LiAlH<sub>4</sub> (18.1.2); esterification with alcohols and concentrated H<sub>2</sub>SO<sub>4</sub> as catalyst (18.2.1); and the hydrolysis of esters by dilute acid and by dilute alkali with heat (18.2.2).</p>

<p>A <span class="term">carboxylic acid</span> contains the carboxyl group, <span class="chem">&ndash;COOH</span>: a carbonyl group (<span class="chem">C=O</span>) with a hydroxyl group (<span class="chem">&ndash;OH</span>) attached to the <em>same</em> carbon atom. The two groups act together, not separately &mdash; a carboxylic acid is not simply &ldquo;an alcohol plus a carbonyl compound&rdquo;. The carboxyl carbon is the carbon of the C=O group, and it is numbered C1 of the chain.</p>

<p>Saturated monocarboxylic acids have the general formula <span class="chem">C<sub>n</sub>H<sub>2n+1</sub>COOH</span> (or <span class="chem">C<sub>n</sub>H<sub>2n</sub>O<sub>2</sub></span> counting the carboxyl carbon as part of the n). The carboxyl group is strongly polar: the oxygen of the C=O is <span class="chem">&delta;&minus;</span>, the carboxyl carbon is <span class="chem">&delta;+</span>, and the O&ndash;H hydrogen is strongly <span class="chem">&delta;+</span>. This polarity is the key to both the physical properties and the acidity.</p>
`
    ],
    sections: [
      {
        id: "carboxyl-group",
        title: "The carboxyl group",
        html: `
<p>A <span class="term">carboxylic acid</span> contains the <strong>carboxyl group</strong>, <span class="chem">&ndash;COOH</span>: a carbonyl group (<span class="chem">C=O</span>) and a hydroxyl group (<span class="chem">&ndash;OH</span>) attached to the <em>same</em> carbon atom. The two groups act together, not separately, so a carboxylic acid is not simply &ldquo;an alcohol plus a carbonyl compound&rdquo;.</p>

<h4>Structure and bonding</h4>
<ul>
  <li><strong>The carboxyl carbon:</strong> it is bonded to one oxygen by a double bond, to a second oxygen by a single bond (this oxygen carries the H of the OH group), and to one alkyl group or hydrogen atom: <span class="chem">R&ndash;COOH</span>.</li>
  <li><strong>Shape:</strong> the carboxyl carbon is sp<sup>2</sup> hybridised, so the group around it is trigonal planar with bond angles of about 120°.</li>
  <li><strong>Polarity:</strong> the <span class="chem">C=O</span> bond is polar (<span class="chem">C<sup>&delta;+</sup>=O<sup>&delta;&minus;</sup></span>) and the <span class="chem">O&ndash;H</span> bond is strongly polar (<span class="chem">O<sup>&delta;&minus;</sup>&ndash;H<sup>&delta;+</sup></span>). The O&ndash;H hydrogen is the acidic hydrogen.</li>
  <li><strong>General formula:</strong> a saturated monocarboxylic acid is <span class="chem">C<sub>n</sub>H<sub>2n+1</sub>COOH</span> (or <span class="chem">C<sub>n</sub>H<sub>2n</sub>O<sub>2</sub></span> when the carboxyl carbon is counted as one of the n carbons). The simplest is methanoic acid, <span class="chem">HCOOH</span>.</li>
</ul>

<div class="note"><p><strong>Exam point.</strong> In a carboxylic acid the C=O and the O&ndash;H are on the <em>same</em> carbon. That is what makes the O&ndash;H hydrogen acidic: the carboxylate ion left behind, <span class="chem">RCOO<sup>&minus;</sup></span>, has its negative charge delocalised over both oxygen atoms.</p></div>
`
      },

      {
        id: "carboxyl-naming",
        title: "Naming carboxylic acids",
        html: `
<div class="note"><p><strong>Naming rule.</strong> The suffix is <span class="chem">&ndash;oic acid</span>: change the <span class="chem">&ndash;ane</span> ending of the alkane to <span class="chem">&ndash;oic acid</span> (ethane &rarr; ethanoic acid). The carboxyl carbon is always C1, so the <span class="chem">&ndash;COOH</span> group itself needs no position number.</p></div>
<ul>
  <li><strong>Stem + <span class="chem">&ndash;oic acid</span>:</strong> count the carbons <em>including the carboxyl carbon</em>: methanoic acid, <span class="chem">HCOOH</span>; ethanoic acid, <span class="chem">CH<sub>3</sub>COOH</span>; propanoic acid, <span class="chem">CH<sub>3</sub>CH<sub>2</sub>COOH</span>; butanoic acid, <span class="chem">CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>COOH</span>.</li>
  <li><strong>Numbering:</strong> the carboxyl carbon is always C1, so no position number is needed for the <span class="chem">&ndash;COOH</span> group itself. Number substituents from that end: 2-methylpropanoic acid is <span class="chem">(CH<sub>3</sub>)<sub>2</sub>CHCOOH</span>.</li>
  <li><strong>Two carboxyl groups:</strong> a dioic acid &mdash; ethanedioic acid, <span class="chem">HOOC&ndash;COOH</span>; propane-1,3-dioic acid, <span class="chem">HOOC&ndash;CH<sub>2</sub>&ndash;COOH</span>. The two ends are numbered from the carboxyl carbons.</li>
  <li><strong>Common names</strong> you may see: formic acid (methanoic), acetic acid (ethanoic), propionic acid (propanoic), butyric acid (butanoic). In exams, use the systematic names.</li>
</ul>
`
      },

      {
        id: "ester-naming",
        title: "Naming esters",
        html: `
<p>Esters are named from the two molecules that make them: the name has an <strong>alkyl</strong> group (from the alcohol) followed by the <strong>acid part</strong> (from the carboxylic acid). The acid loses the <span class="chem">&ndash;oic acid</span> ending and takes <span class="chem">&ndash;oate</span>; the alcohol becomes an alkyl prefix such as <span class="chem">methyl</span>, <span class="chem">ethyl</span> or <span class="chem">propyl</span>.</p>

<table class="data">
<caption>Building an ester name from an alcohol and a carboxylic acid</caption>
<thead><tr><th>Alcohol part (alkyl prefix)</th><th>Acid part (stem + &ndash;oate)</th><th>Ester name and formula</th></tr></thead>
<tbody>
<tr><td>methanol &rarr; methyl</td><td>methanoic acid &rarr; methanoate</td><td><strong>methyl methanoate</strong>, <span class="chem">HCOOCH<sub>3</sub></span></td></tr>
<tr><td>ethanol &rarr; ethyl</td><td>ethanoic acid &rarr; ethanoate</td><td><strong>ethyl ethanoate</strong>, <span class="chem">CH<sub>3</sub>COOCH<sub>2</sub>CH<sub>3</sub></span></td></tr>
<tr><td>methanol &rarr; methyl</td><td>ethanoic acid &rarr; ethanoate</td><td><strong>methyl ethanoate</strong>, <span class="chem">CH<sub>3</sub>COOCH<sub>3</sub></span></td></tr>
<tr><td>propan-1-ol &rarr; propyl</td><td>ethanoic acid &rarr; ethanoate</td><td><strong>propyl ethanoate</strong>, <span class="chem">CH<sub>3</sub>COOCH<sub>2</sub>CH<sub>2</sub>CH<sub>3</sub></span></td></tr>
<tr><td>ethanol &rarr; ethyl</td><td>butanoic acid &rarr; butanoate</td><td><strong>ethyl butanoate</strong>, <span class="chem">CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>COOCH<sub>2</sub>CH<sub>3</sub></span></td></tr>
</tbody>
</table>

<ul>
  <li><strong>First word = alcohol part.</strong> The alkyl group is attached to the <em>single-bonded</em> oxygen of the <span class="chem">&ndash;COO&ndash;</span> linkage: &ldquo;ethyl&rdquo; means the alcohol was ethanol.</li>
  <li><strong>Second word = acid part.</strong> This contains the carbonyl carbon: &ldquo;ethanoate&rdquo; means the acid was ethanoic acid. Split the name at the space to identify the two starting materials.</li>
  <li><strong>Decoding example:</strong> <strong>ethyl propanoate</strong>, <span class="chem">CH<sub>3</sub>CH<sub>2</sub>COOCH<sub>2</sub>CH<sub>3</sub></span>, is made from ethanol (the ethyl group) and propanoic acid (the propanoate part).</li>
</ul>

<div class="tip"><p><strong>Exam tip.</strong> Naming the ester the wrong way round is a common mistake: the first part of the name comes from the <em>alcohol</em>, not the acid. &ldquo;Ethyl ethanoate&rdquo; is ethanol + ethanoic acid; &ldquo;methyl propanoate&rdquo; is methanol + propanoic acid.</p></div>
`
      },

      {
        id: "carboxyl-properties",
        title: "Physical properties of carboxylic acids",
        html: `
<p>Carboxylic acid molecules are held together by <strong>hydrogen bonds</strong>. The O&ndash;H bond is strongly polar and the lone pairs on the carbonyl oxygen are good hydrogen-bond acceptors, so pairs of molecules can associate through <em>two</em> hydrogen bonds, forming a cyclic <span class="term">dimer</span>:</p>
<p class="eq">2 RCOOH &hArr; (RCOOH)<sub>2</sub> &nbsp;&nbsp;(a dimer joined by two O&ndash;H&hellip;O hydrogen bonds)</p>
<p>This double hydrogen bonding makes carboxylic acids boil at higher temperatures than alcohols of similar relative molecular mass (ethanoic acid, <em>M</em><sub>r</sub> = 60, boils at 118&nbsp;&deg;C; propan-1-ol, <em>M</em><sub>r</sub> = 60, boils at 97&nbsp;&deg;C) and much higher than the corresponding alkanes. Boiling points increase with chain length as the dispersion forces grow.</p>
<p>The first four carboxylic acids (methanoic, ethanoic, propanoic and butanoic) are miscible with water in all proportions, because the &ndash;COOH group forms strong hydrogen bonds with water. Solubility falls as the hydrocarbon chain lengthens: from about five carbons the non-polar part dominates and the acids are only slightly soluble (pentanoic acid is still fairly soluble, but hexanoic acid and above are sparingly soluble).</p>
<p>Pure ethanoic acid freezes at 16.6&nbsp;&deg;C, so on a cold day it can be seen as colourless ice-like crystals &mdash; which is why its old name is &ldquo;glacial acetic acid&rdquo;. It has a sharp, vinegar-like smell; dilute ethanoic acid is the acid in vinegar.</p>
`
      },

      {
        id: "carboxyl-acidity",
        title: "Acidity of carboxylic acids",
        html: `
<p>Carboxylic acids are <strong>weak acids</strong>, but they are much stronger acids than alcohols. They ionise only partially in water:</p>
<p class="eq">CH<sub>3</sub>COOH + H<sub>2</sub>O &hArr; CH<sub>3</sub>COO<sup>&minus;</sup> + H<sub>3</sub>O<sup>+</sup></p>
<p>They turn blue litmus red and react with carbonates and hydrogencarbonates, releasing carbon dioxide &mdash; a clear sign of an acidic compound. Typical acid-dissociation constants are about 10<sup>&minus;5</sup> (ethanoic acid, <em>K</em><sub>a</sub> = 1.8 &times; 10<sup>&minus;5</sup> mol dm<sup>&minus;3</sup>); in a 0.1 mol dm<sup>&minus;3</sup> solution only about 1 % of the acid molecules are ionised, so the pH is around 3, not 1.</p>
<p>Why is a carboxylic acid so much more acidic than an alcohol? The carboxylate ion, <span class="chem">RCOO<sup>&minus;</sup></span>, is stabilised by <strong>delocalisation of the negative charge over both oxygen atoms</strong>: each C&ndash;O bond has partial double-bond character, and the two oxygens are equivalent. In an alkoxide ion, <span class="chem">RO<sup>&minus;</sup></span>, the negative charge sits on a single oxygen atom and is destabilised by the electron-donating alkyl group. A more stable conjugate base means the acid ionises more readily, so the carboxylic acid is the stronger acid. (The carbonyl group also withdraws electron density from the O&ndash;H bond, making its hydrogen more positive.)</p>
<p>That is also why carboxylic acids, unlike alcohols, are neutralised by aqueous sodium hydroxide and react with sodium carbonate: they are acidic enough for these reactions to go to completion.</p>

<div class="tip"><p><strong>Exam tip.</strong> The two oxygens of the carboxylate ion are equivalent by delocalisation: draw the ion with a negative charge on one oxygen and a C=O bond, and remember the other resonance form is equally valid. If asked why ethanoic acid is a stronger acid than ethanol, mention the stabilised (delocalised) carboxylate ion and the electron-donating alkyl group of the alkoxide. Do not say &ldquo;carboxylic acids are strong acids&rdquo; &mdash; they are weak.</p></div>
`
      },

      {
        id: "acid-from-oxidation",
        title: "Oxidation of a primary alcohol or aldehyde",
        html: `
<p>Carboxylic acids are made by oxidation of a primary alcohol or an aldehyde, by hydrolysis of a nitrile, or by hydrolysis of an ester. The first route uses the carbon skeleton that is already there; the nitrile route builds in one extra carbon; the ester route recovers the acid from an ester.</p>

<h4>(a) Oxidation of a primary alcohol or an aldehyde</h4>
<p class="eq">CH<sub>3</sub>CH<sub>2</sub>OH + 2[O] &rarr; CH<sub>3</sub>COOH + H<sub>2</sub>O<br>CH<sub>3</sub>CHO + [O] &rarr; CH<sub>3</sub>COOH</p>
<ul>
  <li><strong>Reagents:</strong> acidified potassium dichromate(VI), <span class="chem">K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub>(aq) / H<sub>2</sub>SO<sub>4</sub></span>, or acidified potassium manganate(VII), <span class="chem">KMnO<sub>4</sub>(aq) / H<sub>2</sub>SO<sub>4</sub></span>, in excess.</li>
  <li><strong>Conditions:</strong> <strong>heat under reflux</strong>. The aldehyde must not be distilled off; it stays in the flask and is oxidised on to the acid. Reflux is also used for a secondary alcohol to ketone, but only a primary alcohol or an aldehyde can give a carboxylic acid.</li>
  <li><strong>Observation:</strong> the orange dichromate solution turns green (Cr<sub>2</sub>O<sub>7</sub><sup>2&minus;</sup> &rarr; Cr<sup>3+</sup>), or the purple manganate(VII) turns colourless (Mn<sup>2+</sup>); the product has a sharp vinegar-like smell.</li>
  <li><strong>Type:</strong> oxidation. The alcohol is first oxidised to the aldehyde, which is then oxidised to the acid.</li>
</ul>
<p>This is the standard laboratory preparation of ethanoic acid from ethanol. Compare with the aldehyde preparation in the alcohol chapter: <em>distillation</em> stops the oxidation at the aldehyde, <em>reflux</em> carries it on to the acid.</p>
`
      },

      {
        id: "acid-from-nitrile",
        title: "Hydrolysis of a nitrile",
        html: `
<p class="eq">CH<sub>3</sub>CN + 2H<sub>2</sub>O + H<sup>+</sup> &rarr; CH<sub>3</sub>COOH + NH<sub>4</sub><sup>+</sup><br>CH<sub>3</sub>CN + NaOH + H<sub>2</sub>O &rarr; CH<sub>3</sub>COONa + NH<sub>3</sub> &nbsp;&nbsp;then&nbsp;&nbsp; CH<sub>3</sub>COONa + HCl &rarr; CH<sub>3</sub>COOH + NaCl</p>
<ul>
  <li><strong>Reagents:</strong> dilute sulfuric acid or dilute hydrochloric acid (acid route); or dilute aqueous sodium hydroxide followed by acidification (alkali route).</li>
  <li><strong>Conditions:</strong> heat under reflux. In the alkali route, acidify the cooled mixture afterwards with dilute acid.</li>
  <li><strong>Observation:</strong> no colour change during the reflux; ammonia is given off in the alkaline route (it turns damp red litmus blue). After acidification, the carboxylic acid is obtained (the vinegar smell of ethanoic acid).</li>
  <li><strong>Type:</strong> hydrolysis. The nitrile passes through an amide intermediate, <span class="chem">R&ndash;CONH<sub>2</sub></span>, which is hydrolysed further.</li>
  <li><strong>Carbon count:</strong> the nitrile carbon becomes the carboxyl carbon, so the acid has the same number of carbons as the nitrile. Since the nitrile itself was made by cyanide substitution on a halogenoalkane (which added one carbon), this route gives a chain-extension synthesis: <span class="chem">R&ndash;Br &rarr; R&ndash;CN &rarr; R&ndash;COOH</span>.</li>
</ul>
<p>The full mechanism and the behaviour of the amide intermediate are covered in the nitriles chapter.</p>
`
      },

      {
        id: "acid-from-ester",
        title: "Hydrolysis of an ester",
        html: `
<p class="eq">CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub> + H<sub>2</sub>O &hArr; CH<sub>3</sub>COOH + C<sub>2</sub>H<sub>5</sub>OH<br>CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub> + NaOH &rarr; CH<sub>3</sub>COONa + C<sub>2</sub>H<sub>5</sub>OH &nbsp;&nbsp;then&nbsp;&nbsp; CH<sub>3</sub>COONa + HCl &rarr; CH<sub>3</sub>COOH + NaCl</p>
<ul>
  <li><strong>Reagents:</strong> dilute sulfuric acid or dilute hydrochloric acid (acid hydrolysis), or dilute aqueous sodium hydroxide (alkaline hydrolysis), plus the ester.</li>
  <li><strong>Conditions:</strong> heat under reflux; in the alkaline route, acidify the cooled mixture afterwards to liberate the free acid.</li>
  <li><strong>Observation:</strong> the oily ester layer disappears as hydrolysis proceeds. Acid hydrolysis is reversible and reaches equilibrium; alkaline hydrolysis is irreversible and gives the carboxylate salt.</li>
  <li><strong>Type:</strong> hydrolysis (the reverse of esterification). The alcohol is released at the same time and can be distilled off.</li>
</ul>

<table class="data">
  <caption>Table 7.1 &middot; Three routes to carboxylic acids compared</caption>
  <thead>
    <tr><th scope="col">Route</th><th scope="col">Starting compound</th><th scope="col">Reagents and conditions</th><th scope="col">Observation</th><th scope="col">Carbon count</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Oxidation</th><td>Primary alcohol or aldehyde</td><td>Acidified K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub> or KMnO<sub>4</sub> in excess; heat under reflux</td><td>Orange &rarr; green (dichromate) or purple &rarr; colourless (manganate); vinegar smell</td><td>Unchanged</td></tr>
    <tr><th scope="row">Nitrile hydrolysis</th><td>Nitrile (made from a halogenoalkane + KCN in ethanol, heat under reflux)</td><td>Dilute acid, heat under reflux; or dilute NaOH, heat under reflux, then acidify</td><td>No colour change; NH<sub>3</sub> evolved in alkali; vinegar smell after acidification</td><td>Same as the nitrile (one more than the original halogenoalkane)</td></tr>
    <tr><th scope="row">Ester hydrolysis</th><td>Ester</td><td>Dilute acid, heat under reflux (reversible); or dilute NaOH, heat under reflux, then acidify</td><td>Oily ester layer disappears; alcohol is released</td><td>Same as the acid part of the ester</td></tr>
  </tbody>
</table>

<div class="tip"><p><strong>Exam tip.</strong> For the oxidation route always write &ldquo;acidified K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub>, heat under reflux&rdquo; and state the colour change. For the nitrile or ester route in alkali, the words &ldquo;then acidify&rdquo; are essential: the product before acidification is the carboxylate salt, not the acid.</p></div>
`
      },

      {
        id: "acid-with-metals",
        title: "Reaction with reactive metals",
        html: `
<p>The &ndash;COOH group is a proton donor. In each of the reactions below a carboxylate salt is formed; the acid is neutralised. The reactions are easy to observe because a gas is evolved (metals and carbonates) or because the acid dissolves in the alkali.</p>

<h4>(a) With a reactive metal</h4>
<p class="eq">2CH<sub>3</sub>COOH + Mg &rarr; (CH<sub>3</sub>COO)<sub>2</sub>Mg + H<sub>2</sub><br>2CH<sub>3</sub>COOH + Zn &rarr; (CH<sub>3</sub>COO)<sub>2</sub>Zn + H<sub>2</sub></p>
<ul>
  <li><strong>Reagents:</strong> a reactive metal &mdash; magnesium, zinc, calcium or sodium &mdash; added to the carboxylic acid (as the pure acid or a solution).</li>
  <li><strong>Conditions:</strong> room temperature; warm gently if the metal is slow to react.</li>
  <li><strong>Observation:</strong> effervescence of a colourless gas (hydrogen); the metal dissolves and a salt is left on evaporation. The gas burns with a pop with a lighted splint.</li>
  <li><strong>Type:</strong> redox. The metal is oxidised to a cation and H<sup>+</sup> is reduced to H<sub>2</sub>. This is the reaction that confirms the acidic hydrogen of the &ndash;COOH group; the salt is the metal carboxylate, e.g. sodium ethanoate.</li>
</ul>
`
      },

      {
        id: "acid-with-alkali",
        title: "Neutralisation with alkalis",
        html: `
<p class="eq">CH<sub>3</sub>COOH + NaOH &rarr; CH<sub>3</sub>COONa + H<sub>2</sub>O<br>2CH<sub>3</sub>COOH + Ca(OH)<sub>2</sub> &rarr; (CH<sub>3</sub>COO)<sub>2</sub>Ca + 2H<sub>2</sub>O</p>
<ul>
  <li><strong>Reagents:</strong> aqueous sodium hydroxide, NaOH(aq), or any alkali such as potassium hydroxide, or a carbonate/hydroxide of calcium.</li>
  <li><strong>Conditions:</strong> room temperature; add the acid until the alkali is neutralised (use an indicator).</li>
  <li><strong>Observation:</strong> no gas is evolved; the solution warms slightly; on evaporation the carboxylate salt crystallises. The ionic equation is simply <span class="chem">H<sup>+</sup> + OH<sup>&minus;</sup> &rarr; H<sub>2</sub>O</span>.</li>
  <li><strong>Type:</strong> neutralisation (acid&ndash;base). The salt is more soluble in water than the acid because it is ionic.</li>
</ul>
`
      },

      {
        id: "acid-with-carbonates",
        title: "Reaction with carbonates and hydrogencarbonates",
        html: `
<p class="eq">2CH<sub>3</sub>COOH + Na<sub>2</sub>CO<sub>3</sub> &rarr; 2CH<sub>3</sub>COONa + H<sub>2</sub>O + CO<sub>2</sub><br>CH<sub>3</sub>COOH + NaHCO<sub>3</sub> &rarr; CH<sub>3</sub>COONa + H<sub>2</sub>O + CO<sub>2</sub></p>
<ul>
  <li><strong>Reagents:</strong> sodium carbonate, Na<sub>2</sub>CO<sub>3</sub>(aq), or sodium hydrogencarbonate, NaHCO<sub>3</sub>(aq).</li>
  <li><strong>Conditions:</strong> room temperature; add the acid to the carbonate solution (or the solid carbonate to the acid).</li>
  <li><strong>Observation:</strong> rapid effervescence of a colourless gas; the gas turns limewater milky (carbon dioxide). This is the standard test for a carboxylic acid.</li>
  <li><strong>Type:</strong> acid&ndash;base reaction; the carbonate ion is a base. The reaction also distinguishes a carboxylic acid from an alcohol: alcohols do not react with carbonates.</li>
</ul>
`
      },

      {
        id: "acid-with-ammonia",
        title: "Reaction with ammonia",
        html: `
<p class="eq">CH<sub>3</sub>COOH + NH<sub>3</sub> &rarr; CH<sub>3</sub>COONH<sub>4</sub></p>
<p>The product is the ammonium salt, ammonium ethanoate, formed by transfer of a proton to the ammonia molecule. The salt is ionic and soluble in water. On strong heating it loses water to give the amide (an A Level extension): <span class="chem">CH<sub>3</sub>COONH<sub>4</sub> &rarr; CH<sub>3</sub>CONH<sub>2</sub> + H<sub>2</sub>O</span>.</p>
`
      },

      {
        id: "acid-alcohol-carbonyl-comparison",
        title: "Acid, alcohol or carbonyl? Comparing reactivity",
        html: `
<table class="data">
  <caption>Table 7.2 &middot; Distinguishing a carboxylic acid from an alcohol and a carbonyl compound</caption>
  <thead>
    <tr><th scope="col">Test</th><th scope="col">Carboxylic acid</th><th scope="col">Alcohol</th><th scope="col">Aldehyde / ketone</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Blue litmus paper</th><td>Turns red</td><td>No change (neutral)</td><td>No change</td></tr>
    <tr><th scope="row">Sodium carbonate or hydrogencarbonate solution</th><td>Effervescence; CO<sub>2</sub> turns limewater milky</td><td>No reaction</td><td>No reaction</td></tr>
    <tr><th scope="row">Sodium metal</th><td>Effervescence of H<sub>2</sub></td><td>Effervescence of H<sub>2</sub></td><td>No reaction</td></tr>
    <tr><th scope="row">Acidified K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub>, warm</th><td>No change (already fully oxidised)</td><td>Orange &rarr; green (primary or secondary)</td><td>Orange &rarr; green only for an aldehyde</td></tr>
    <tr><th scope="row">2,4-DNPH</th><td>No precipitate</td><td>No precipitate</td><td>Orange precipitate</td></tr>
  </tbody>
</table>
<p>Only the carboxylic acid turns litmus red and gives carbon dioxide with a carbonate. The alcohol and the acid both give hydrogen with sodium, so that test alone does not distinguish them.</p>

<div class="warn"><p><strong>Common mistakes.</strong> (1) Writing the reaction with a carbonate and omitting carbon dioxide or water. (2) Saying that carboxylic acids react with sodium hydroxide to give an alcohol &mdash; the product is the sodium carboxylate salt and water. (3) Saying &ldquo;carboxylic acids are strong acids&rdquo; or giving a pH of 1 for a 0.1 mol dm<sup>&minus;3</sup> solution &mdash; they are weak and the pH is around 3. (4) Using the reaction with sodium metal to tell an acid from an alcohol &mdash; both effervesce.</p></div>
`
      },

      {
        id: "esterification",
        title: "Esterification: forming esters from acids and alcohols",
        html: `

<p>Carboxylic acids react with alcohols to form <span class="term">esters</span> and water. This is a <strong>condensation</strong> reaction (esterification): two molecules join and a small molecule is eliminated. Esters contain the <span class="chem">&ndash;COO&ndash;</span> group, which is the acid part and the alcohol part joined together.</p>

<p class="eq">CH<sub>3</sub>COOH + CH<sub>3</sub>CH<sub>2</sub>OH &hArr; CH<sub>3</sub>COOCH<sub>2</sub>CH<sub>3</sub> + H<sub>2</sub>O<br><em>ethanoic acid + ethanol &rArr; ethyl ethanoate + water</em></p>

<h4>Reagents and conditions</h4>
<ul>
  <li><strong>Reagents:</strong> a carboxylic acid and an alcohol, with concentrated sulfuric acid, H<sub>2</sub>SO<sub>4</sub>, as the catalyst.</li>
  <li><strong>Conditions:</strong> heat under reflux.</li>
  <li><strong>Observation:</strong> a sweet, fruity smell develops. When the reaction mixture is poured into water, the ester separates as an oily layer on top; the unreacted acid and alcohol dissolve in the water. (Ethyl ethanoate is less dense than water and only slightly soluble in it.)</li>
  <li><strong>Type:</strong> condensation / esterification. The reaction is reversible: it reaches an equilibrium, so the yield is less than 100 %.</li>
</ul>

<h4>Naming the ester</h4>
<p>The ester takes its name from the two reactants: the alcohol gives the alkyl prefix and the acid gives the <span class="chem">&ndash;oate</span> ending (ethanoic acid &rarr; ethanoate). Ethanol + ethanoic acid therefore gives <strong>ethyl ethanoate</strong>, <span class="chem">CH<sub>3</sub>COOCH<sub>2</sub>CH<sub>3</sub></span>. The full rules and worked examples are in <em>Naming esters</em> under Properties.</p>

<h4>Where the atoms go</h4>
<p>In the condensation the acid loses its &ndash;OH group and the alcohol loses the H of its &ndash;OH group; together they form water. The oxygen atom that remains in the ester, linking the carbonyl carbon to the alkyl group, is the oxygen of the <em>alcohol</em>. The carbonyl oxygen of the ester comes from the acid. This can be shown with an isotopically labelled alcohol (e.g. CH<sub>3</sub>CH<sub>2</sub><sup>18</sup>OH): the <sup>18</sup>O is found in the ester.</p>
<p>Mechanism outline: the lone pair on the alcohol oxygen attacks the <span class="chem">&delta;+</span> carbonyl carbon of the acid, giving a tetrahedral intermediate. Proton transfers and the loss of water (the acid&rsquo;s OH and the alcohol&rsquo;s H) then give the ester. The concentrated sulfuric acid protonates the carbonyl oxygen, making the carbonyl carbon more electrophilic, and it also acts as a dehydrating agent.</p>

<figure class="diagram">
  {{svg:esterification}}
  <figcaption>Esterification: ethanoic acid and ethanol, with concentrated sulfuric acid as catalyst and heat under reflux, join to give ethyl ethanoate and water. The alcohol oxygen attacks the carbonyl carbon and stays in the ester; the acid&rsquo;s OH leaves as part of the water. The reaction is reversible.</figcaption>
</figure>

<h4>Improving the yield</h4>
<p>Because the reaction is reversible, the position of equilibrium can be shifted to the right by:</p>
<ul>
  <li>using an excess of one reactant, usually the cheaper alcohol;</li>
  <li>removing water as it forms &mdash; concentrated sulfuric acid acts as a dehydrating agent;</li>
  <li>distilling off the ester as it is formed (ethyl ethanoate boils at 77&nbsp;&deg;C, below the boiling points of ethanol, 78&nbsp;&deg;C, and ethanoic acid, 118&nbsp;&deg;C).</li>
</ul>

<h4>Uses of esters</h4>
<p>Esters are volatile, pleasant-smelling liquids. They are used as flavourings and fragrances (ethyl ethanoate smells of pear drops; other esters smell of banana, pineapple or rum), as solvents (ethyl ethanoate dissolves paints, glues and nail varnish), and as plasticisers that make polymers such as PVC more flexible. Fats and vegetable oils are esters of the triol propane-1,2,3-triol with long-chain carboxylic acids.</p>

<div class="tip"><p><strong>Exam tip.</strong> Write the equation with an equilibrium arrow (&hArr;). Put &ldquo;concentrated H<sub>2</sub>SO<sub>4</sub>&rdquo; above the arrow and &ldquo;heat&rdquo; below it. The acid is a catalyst and must not appear in the balanced equation; the water molecule must. If the question asks for the observation, say &ldquo;sweet, fruity smell&rdquo; and &ldquo;oily layer on pouring into water&rdquo;.</p></div>

<div class="warn"><p><strong>Common mistakes.</strong> (1) Calling concentrated sulfuric acid a reactant. (2) Using dilute acid &mdash; the reaction is too slow and the ester would hydrolyse back. (3) Naming the ester the wrong way round: the first part comes from the alcohol. (4) Forgetting that the reaction is reversible and writing a single arrow.</p></div>

`
      },

      {
        id: "ester-hydrolysis",
        title: "Hydrolysis of esters: acid versus alkali",
        html: `

<p>Hydrolysis is the reverse of esterification: a molecule of water splits the ester back into a carboxylic acid and an alcohol. The two sets of conditions give different products, and this contrast is a favourite exam question.</p>

<h4>(a) Acid hydrolysis</h4>
<p class="eq">CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub> + H<sub>2</sub>O &hArr; CH<sub>3</sub>COOH + C<sub>2</sub>H<sub>5</sub>OH</p>
<ul>
  <li><strong>Reagents:</strong> dilute sulfuric acid, H<sub>2</sub>SO<sub>4</sub>(aq), or dilute hydrochloric acid, HCl(aq) &mdash; as a catalyst and source of water.</li>
  <li><strong>Conditions:</strong> heat under reflux.</li>
  <li><strong>Observation:</strong> the oily ester layer slowly disappears as the mixture becomes a single phase; after reflux the mixture smells of the carboxylic acid (and of the alcohol).</li>
  <li><strong>Products:</strong> the carboxylic acid and the alcohol. The reaction is <strong>reversible</strong> and reaches an equilibrium, so hydrolysis is not complete.</li>
  <li><strong>Type:</strong> hydrolysis (nucleophilic substitution at the acyl carbon). The C&ndash;O bond of the alcohol part is not broken: the alcohol oxygen stays with the alcohol.</li>
</ul>

<h4>(b) Alkaline hydrolysis</h4>
<p class="eq">CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub> + NaOH &rarr; CH<sub>3</sub>COONa + C<sub>2</sub>H<sub>5</sub>OH</p>
<ul>
  <li><strong>Reagents:</strong> dilute aqueous sodium hydroxide, NaOH(aq) (or potassium hydroxide).</li>
  <li><strong>Conditions:</strong> heat under reflux.</li>
  <li><strong>Observation:</strong> the oily ester layer disappears. After reflux the mixture contains the sodium carboxylate salt and the alcohol; the alcohol can be distilled off. Acidifying the residue gives the carboxylic acid (a solid may precipitate if the acid is not very soluble).</li>
  <li><strong>Products:</strong> the sodium carboxylate salt and the alcohol. The reaction is <strong>irreversible</strong> &mdash; the carboxylic acid is immediately deprotonated by the hydroxide (an acid&ndash;base reaction), which pulls the equilibrium over to the right, so hydrolysis goes to completion.</li>
  <li><strong>Type:</strong> hydrolysis followed by neutralisation. Because it goes to completion, alkaline hydrolysis is used to hydrolyse fats and oils on an industrial scale (this is called saponification when it makes soap).</li>
</ul>

<figure class="diagram">
  {{svg:ester-hydrolysis}}
  <figcaption>Hydrolysis of ethyl ethanoate. Acid hydrolysis (dilute H<sub>2</sub>SO<sub>4</sub>, heat under reflux) is reversible and gives ethanoic acid plus ethanol. Alkaline hydrolysis (NaOH(aq), heat under reflux) is irreversible and gives sodium ethanoate plus ethanol; acidifying afterwards regenerates ethanoic acid.</figcaption>
</figure>

<h4>Why the products differ</h4>
<p>In acid solution the carboxylic acid produced is not deprotonated (the solution is already acidic), so the reaction stays reversible. In alkaline solution the carboxylic acid is deprotonated at once to the carboxylate ion, which does not react back with the alcohol; the equilibrium is pulled to the right and the hydrolysis is complete. To obtain the free carboxylic acid from the alkaline hydrolysis you must add a dilute acid afterwards:</p>
<p class="eq">CH<sub>3</sub>COO<sup>&minus;</sup> + H<sup>+</sup> &rarr; CH<sub>3</sub>COOH</p>

<table class="data">
  <caption>Table 7.3 &middot; Acid hydrolysis versus alkaline hydrolysis of an ester</caption>
  <thead>
    <tr><th scope="col">Feature</th><th scope="col">Acid hydrolysis</th><th scope="col">Alkaline hydrolysis</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Reagent</th><td>Dilute H<sub>2</sub>SO<sub>4</sub> or dilute HCl</td><td>Dilute NaOH(aq) or KOH(aq)</td></tr>
    <tr><th scope="row">Conditions</th><td>Heat under reflux</td><td>Heat under reflux</td></tr>
    <tr><th scope="row">Products</th><td>Carboxylic acid + alcohol</td><td>Carboxylate salt + alcohol</td></tr>
    <tr><th scope="row">Reversibility</th><td>Reversible (equilibrium)</td><td>Irreversible (goes to completion)</td></tr>
    <tr><th scope="row">To obtain the free acid</th><td>Already present</td><td>Acidify the product mixture with dilute acid</td></tr>
    <tr><th scope="row">Fate of the alcohol part</th><td>The alcohol is released unchanged (the C&ndash;O bond is not broken)</td><td>The alcohol is released unchanged</td></tr>
  </tbody>
</table>

<div class="warn"><p><strong>Common mistakes.</strong> (1) Saying alkaline hydrolysis gives the carboxylic acid directly &mdash; it gives the <em>salt</em>; acidification is needed to release the acid. (2) Calling both hydrolyses reversible &mdash; the alkaline one is effectively irreversible. (3) Using dilute acid for the alkaline route &mdash; use dilute <em>aqueous sodium hydroxide</em>. (4) Forgetting the heat under reflux. (5) Writing the ester as though the C&ndash;O bond next to the alkyl group breaks &mdash; the acyl C&ndash;O bond breaks and the alcohol is released with its oxygen intact.</p></div>

<div class="tip"><p><strong>Exam tip.</strong> A neat one-line comparison: &ldquo;Acid hydrolysis gives the carboxylic acid and the alcohol and is reversible; alkaline hydrolysis gives the carboxylate salt and the alcohol and is irreversible because the acid is neutralised as it forms.&rdquo; If asked how to get the free acid from the alkaline product, say &ldquo;add dilute acid (acidify) after reflux&rdquo;.</p></div>

`
      },

      {
        id: "acid-reduction-lialh4",
        title: "Reduction with LiAlH4",
        html: `
<p>Carboxylic acids can be reduced to primary alcohols by lithium tetrahydridoaluminate, LiAlH<sub>4</sub>. This is the strongest reducing agent met at AS and the only one of the two common ones that reduces a carboxylic acid.</p>

<h4>Reduction of a carboxylic acid to a primary alcohol</h4>
<p class="eq">CH<sub>3</sub>COOH + 4[H] &rarr; CH<sub>3</sub>CH<sub>2</sub>OH + H<sub>2</sub>O</p>
<ul>
  <li><strong>Reagents:</strong> lithium tetrahydridoaluminate, LiAlH<sub>4</sub> (lithium aluminium hydride), dissolved in dry ether.</li>
  <li><strong>Conditions:</strong> room temperature in dry apparatus (LiAlH<sub>4</sub> reacts violently with water); then add water or dilute acid to hydrolyse the intermediate and release the alcohol.</li>
  <li><strong>Observation:</strong> no colour change during the reduction itself; effervescence may be seen when water or dilute acid is added. After work-up the primary alcohol is obtained (ethanoic acid &rarr; ethanol).</li>
  <li><strong>Type:</strong> reduction. The carbonyl group is reduced to a &ndash;CH<sub>2</sub>OH group; the carbon chain is unchanged.</li>
  <li><strong>NaBH<sub>4</sub> is not strong enough</strong> to reduce a carboxylic acid &mdash; it reduces only aldehydes and ketones. If the question mentions NaBH<sub>4</sub> with a carboxylic acid, the answer is &ldquo;no reaction&rdquo;.</li>
</ul>
<p>LiAlH<sub>4</sub> also reduces aldehydes and ketones to alcohols (an aldehyde to a primary alcohol, a ketone to a secondary alcohol). With dry ether as the solvent and the exclusion of moisture, the whole reduction goes through an aluminium alkoxide intermediate, which is hydrolysed when dilute acid is added at the end.</p>
`
      },

      {
        id: "acid-interconversions",
        title: "The oxidation ladder and synthesis map",
        html: `
<h4>The oxidation state ladder</h4>
<p>For a primary alcohol with the same carbon skeleton, the oxidation levels are:</p>
<p class="eq">RCH<sub>2</sub>OH &nbsp;&rarr;&nbsp; RCHO &nbsp;&rarr;&nbsp; RCOOH &nbsp;&rarr;&nbsp; RCOOR&prime;<br><em>alcohol &rarr; aldehyde &rarr; carboxylic acid &rarr; ester</em></p>
<ul>
  <li>Oxidation of a primary alcohol with acidified K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub> and <strong>distillation</strong> stops at the aldehyde.</li>
  <li>The same oxidation with <strong>reflux</strong> and excess oxidant carries on to the carboxylic acid.</li>
  <li>Esterification joins the acid with an alcohol to give an ester (not an oxidation).</li>
  <li>Reduction with LiAlH<sub>4</sub> takes the acid back to the primary alcohol; NaBH<sub>4</sub> takes an aldehyde back to the primary alcohol but cannot reduce the acid.</li>
</ul>

<table class="data">
  <caption>Table 7.4 &middot; Carboxylic acids and esters: reactions at a glance</caption>
  <thead>
    <tr><th scope="col">Reaction</th><th scope="col">Reagents and conditions</th><th scope="col">Products</th><th scope="col">Observation</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">With a reactive metal</th><td>Mg, Zn or Ca; room temperature</td><td>Metal carboxylate + H<sub>2</sub></td><td>Effervescence; gas pops with a lighted splint</td></tr>
    <tr><th scope="row">With an alkali</th><td>NaOH(aq); room temperature</td><td>Sodium carboxylate + H<sub>2</sub>O</td><td>No gas; solution warms; salt on evaporation</td></tr>
    <tr><th scope="row">With a carbonate</th><td>Na<sub>2</sub>CO<sub>3</sub>(aq) or NaHCO<sub>3</sub>(aq); room temperature</td><td>Carboxylate + H<sub>2</sub>O + CO<sub>2</sub></td><td>Effervescence; limewater turns milky</td></tr>
    <tr><th scope="row">Esterification</th><td>An alcohol and concentrated H<sub>2</sub>SO<sub>4</sub> catalyst; heat under reflux</td><td>Ester + H<sub>2</sub>O</td><td>Sweet fruity smell; oily layer on pouring into water</td></tr>
    <tr><th scope="row">Reduction</th><td>LiAlH<sub>4</sub> in dry ether; room temperature, then dilute acid</td><td>Primary alcohol</td><td>Effervescence on work-up; alcohol isolated</td></tr>
    <tr><th scope="row">Ester hydrolysis, acid</th><td>Dilute H<sub>2</sub>SO<sub>4</sub>; heat under reflux</td><td>Carboxylic acid + alcohol</td><td>Oily layer disappears; reversible</td></tr>
    <tr><th scope="row">Ester hydrolysis, alkali</th><td>Dilute NaOH(aq); heat under reflux; then acidify</td><td>Carboxylate salt + alcohol (free acid after acidification)</td><td>Oily layer disappears; irreversible</td></tr>
  </tbody>
</table>

<h4>Worked synthesis: from ethanol to ethyl ethanoate (two steps)</h4>
<ol>
  <li><strong>Oxidation.</strong> Ethanol, CH<sub>3</sub>CH<sub>2</sub>OH, + excess acidified K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub>, heat under reflux &rarr; ethanoic acid, CH<sub>3</sub>COOH. The orange solution turns green.</li>
  <li><strong>Esterification.</strong> Ethanoic acid + ethanol, concentrated H<sub>2</sub>SO<sub>4</sub> catalyst, heat under reflux &rarr; ethyl ethanoate, CH<sub>3</sub>COOCH<sub>2</sub>CH<sub>3</sub> + H<sub>2</sub>O. A sweet fruity smell; an oily layer separates on pouring into water.</li>
</ol>
<p>Notice that step 2 uses a molecule of the same alcohol that was oxidised in step 1; only half of the ethanol need be oxidised. For each step, state the reagent, the condition and the observation, and name the type of reaction (oxidation; esterification/condensation).</p>

<div class="tip"><p><strong>Exam tip.</strong> When a question says &ldquo;deduce the structure of the ester formed&rdquo;, split the ester name at the <span class="chem">&ndash;COO&ndash;</span> group: the carbonyl side comes from the acid, the single-bonded oxygen side from the alcohol. For ethyl propanoate, CH<sub>3</sub>CH<sub>2</sub>COOCH<sub>2</sub>CH<sub>3</sub>, the acid is propanoic acid and the alcohol is ethanol.</p></div>
`
      },

      {
        id: "acids-and-esters-summary",
        title: "Summary, exam traps and quick-check questions",
        html: `

<p>Use this final section to check that you can link the reactions together. The recurring exam themes are: the reagents and conditions for each conversion, the difference between distillation and reflux, the difference between acid and alkaline hydrolysis, and the carbon count through each route.</p>

<h4>The reaction web for a carboxylic acid</h4>
<ul>
  <li><strong>Make it:</strong> oxidise a primary alcohol or an aldehyde with acidified K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub> (or KMnO<sub>4</sub>), heat under reflux; or hydrolyse a nitrile with dilute acid, heat under reflux; or hydrolyse an ester with dilute acid, heat under reflux.</li>
  <li><strong>As an acid:</strong> with Mg or Zn &rarr; salt + H<sub>2</sub>; with NaOH &rarr; salt + H<sub>2</sub>O; with Na<sub>2</sub>CO<sub>3</sub> &rarr; salt + H<sub>2</sub>O + CO<sub>2</sub>.</li>
  <li><strong>To an ester:</strong> with an alcohol and concentrated H<sub>2</sub>SO<sub>4</sub> catalyst, heat under reflux (reversible).</li>
  <li><strong>To a primary alcohol:</strong> reduce with LiAlH<sub>4</sub> in dry ether, then add dilute acid.</li>
</ul>
<p>An ester, in turn, can be hydrolysed by dilute acid (reversible: acid + alcohol) or by dilute alkali with heat (irreversible: carboxylate salt + alcohol; acidify afterwards for the acid).</p>

<h4>Ten traps that cost marks</h4>
<ol>
  <li><strong>Distil or reflux.</strong> Oxidation of a primary alcohol: distil for the aldehyde, reflux for the acid. A secondary alcohol oxidises to a ketone under reflux; a tertiary alcohol does not oxidise.</li>
  <li><strong>&ldquo;Acidified&rdquo; is a marking point.</strong> Always write acidified K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub> (or acidified KMnO<sub>4</sub>), not just the formula.</li>
  <li><strong>Carboxylic acid or carboxylate?</strong> Alkaline hydrolysis of a nitrile or ester gives the salt. To get the free acid you must acidify afterwards.</li>
  <li><strong>Weak acid.</strong> Carboxylic acids are weak acids (partial ionisation, pH around 3 for 0.1 mol dm<sup>&minus;3</sup> ethanoic acid), but they are stronger acids than alcohols because the carboxylate ion is stabilised by delocalisation of the negative charge over two oxygens.</li>
  <li><strong>Carbonate test.</strong> Effervescence with sodium carbonate or hydrogencarbonate, and the gas turns limewater milky, shows a carboxylic acid. Alcohols do not give this test.</li>
  <li><strong>Sodium metal.</strong> Both an alcohol and a carboxylic acid effervesce with sodium, so this test does not distinguish them.</li>
  <li><strong>Esterification.</strong> Concentrated H<sub>2</sub>SO<sub>4</sub> is a catalyst; the reaction is reversible; water must appear in the equation; the acid part gives the &ldquo;-oate&rdquo; and the alcohol gives the alkyl prefix.</li>
  <li><strong>Reducing agents.</strong> LiAlH<sub>4</sub> in dry ether reduces a carboxylic acid to a primary alcohol; NaBH<sub>4</sub> does not. Both reduce aldehydes and ketones.</li>
  <li><strong>Hydrolysis direction.</strong> Acid hydrolysis of an ester is reversible; alkaline hydrolysis goes to completion because the acid is neutralised as it forms.</li>
  <li><strong>Carbon count.</strong> Oxidation, esterification and ester hydrolysis keep the number of carbons; nitrile hydrolysis keeps the nitrile carbon, which is one more than the starting halogenoalkane.</li>
</ol>

<div class="tip"><p><strong>Quick check 1.</strong> Compound A, C<sub>3</sub>H<sub>6</sub>O<sub>2</sub>, turns blue litmus red and gives effervescence with sodium carbonate. It reacts with ethanol in the presence of concentrated sulfuric acid to give a sweet-smelling liquid B. Identify A and B, and name the reaction type.</p>
<p><strong>Answer.</strong> A is <strong>propanoic acid</strong>, CH<sub>3</sub>CH<sub>2</sub>COOH (the acid test and the molecular formula fit). B is <strong>ethyl propanoate</strong>, CH<sub>3</sub>CH<sub>2</sub>COOCH<sub>2</sub>CH<sub>3</sub>. The reaction is esterification (condensation), catalysed by concentrated H<sub>2</sub>SO<sub>4</sub>, heat under reflux.</p></div>

<div class="tip"><p><strong>Quick check 2.</strong> Starting from 1-bromopropane, describe a two-step synthesis of butanoic acid. For each step give the reagent, the condition and the type of reaction.</p>
<p><strong>Answer.</strong> Step 1: 1-bromopropane + potassium cyanide in ethanol, heat under reflux &rarr; butanenitrile (nucleophilic substitution; the carbon chain is extended by one carbon). Step 2: butanenitrile + dilute sulfuric acid, heat under reflux &rarr; butanoic acid (plus ammonium ions); hydrolysis of the nitrile, via the amide. Alternatively, hydrolyse with dilute sodium hydroxide, heat under reflux, then acidify with dilute acid.</p></div>

<div class="tip"><p><strong>Quick check 3.</strong> Ethyl ethanoate is heated under reflux with (a) dilute sulfuric acid and (b) dilute sodium hydroxide solution. Name the organic products in each case and say whether the reaction is reversible.</p>
<p><strong>Answer.</strong> (a) Ethanoic acid and ethanol; reversible. (b) Sodium ethanoate and ethanol; irreversible. Acidifying the product of (b) converts sodium ethanoate to ethanoic acid.</p></div>

<div class="tip"><p><strong>Quick check 4.</strong> Why is ethanoic acid a stronger acid than ethanol, even though both contain an O&ndash;H bond?</p>
<p><strong>Answer.</strong> When ethanoic acid loses H<sup>+</sup>, the negative charge of the carboxylate ion is delocalised over both oxygen atoms, which stabilises the ion. When ethanol loses H<sup>+</sup>, the charge is localised on one oxygen and is destabilised by the electron-donating ethyl group. A more stable conjugate base means a stronger acid.</p></div>

<div class="warn"><p><strong>Final common mistakes.</strong> Saying a carboxylic acid gives a silver mirror or a red precipitate with Fehling&rsquo;s (it does not &mdash; those are aldehyde tests); confusing the products of acid and alkaline hydrolysis; forgetting &ldquo;then acidify&rdquo;; omitting the water in an esterification equation; writing &ldquo;LiAlH<sub>4</sub> in water&rdquo; (it reacts violently with water &mdash; use dry ether); and saying a tertiary alcohol can be oxidised to a ketone.</p></div>

`
      },

      {
        id: "acid-tests",
        title: "Tests for a carboxylic acid",
        html: `
<p>A carboxylic acid is recognised by its <strong>acidic reactions</strong>, not by a single colour test. The carbonate test is the most useful because alcohols, aldehydes, ketones and esters do not give it.</p>

<table class="data">
<caption>Tests for the &ndash;COOH group</caption>
<thead><tr><th scope="col">Test</th><th scope="col">Method</th><th scope="col">Positive result</th><th scope="col">What it shows</th></tr></thead>
<tbody>
<tr><th scope="row">Blue litmus</th><td>Dip litmus paper into the sample or its solution</td><td>Blue litmus turns red</td><td>Confirms an acidic compound, but is not specific to carboxylic acids</td></tr>
<tr><th scope="row">Sodium carbonate or sodium hydrogencarbonate</th><td>Add Na<sub>2</sub>CO<sub>3</sub>(aq) or NaHCO<sub>3</sub>(aq)</td><td>Effervescence; the gas turns limewater milky (CO<sub>2</sub>)</td><td><strong>Confirms a carboxylic acid.</strong> Alcohols, aldehydes, ketones and esters do not react</td></tr>
<tr><th scope="row">Reactive metal</th><td>Add Mg, Zn or Na</td><td>Effervescence; the gas pops with a lighted splint (H<sub>2</sub>)</td><td>Confirms an acidic O&ndash;H, but alcohols also react, so it does not distinguish them</td></tr>
<tr><th scope="row">Esterification</th><td>Warm with an alcohol and concentrated H<sub>2</sub>SO<sub>4</sub> catalyst</td><td>Sweet, fruity smell</td><td>Confirms the acid reacts with an alcohol to form an ester</td></tr>
</tbody>
</table>
`
      },

      {
        id: "acid-test-interpretation",
        title: "Using the tests together",
        html: `
<ul>
  <li><strong>Effervescence with Na<sub>2</sub>CO<sub>3</sub> or NaHCO<sub>3</sub>, and limewater turning milky</strong>, is the key evidence for a carboxylic acid.</li>
  <li><strong>No effervescence</strong> with a carbonate rules out a carboxylic acid, even if the compound turns blue litmus red.</li>
  <li>An <strong>ester</strong> gives no effervescence with a carbonate; it is identified by its sweet smell and by hydrolysis to a carboxylic acid and an alcohol.</li>
</ul>

<div class="warn"><p><strong>Common mistake.</strong> Sodium metal effervesces with both ethanol and ethanoic acid, so it does not distinguish them. Use sodium carbonate or sodium hydrogencarbonate: only the carboxylic acid gives carbon dioxide.</p></div>
`
      }
    ]
  });
})();
