/* ==========================================================================
   CIE 9701 · AS Organic Chemistry — Chapter 6: Alcohols
   Plain script: pushes one chapter object onto window.OCHEM.chapters.
   ========================================================================== */
(function () {
  'use strict';

  window.OCHEM = window.OCHEM || {};
  window.OCHEM.chapters = window.OCHEM.chapters || [];

  window.OCHEM.chapters.push({
    id: "alcohols",
    number: 6,
    title: "Alcohols",
    overviews: [
`
<p class="note"><strong>Topic 16.1 coverage.</strong> This chapter covers the whole alcohols topic: how alcohols are made (16.1.1), their reactions &mdash; combustion, substitution to halogenoalkanes, reaction with sodium, oxidation, dehydration and esterification (16.1.2), the classification of alcohols and their distinguishing reactions (16.1.3), the iodoform test for the CH<sub>3</sub>CH(OH)&ndash; group (16.1.4), and the acidity of alcohols compared with water (16.1.5).</p>

<p>An <span class="term">alcohol</span> contains a hydroxyl group, <span class="chem">&ndash;OH</span>, bonded to a saturated carbon atom. Saturated monohydric alcohols have the general formula <span class="chem">C<sub>n</sub>H<sub>2n+1</sub>OH</span>. The O&ndash;H bond is strongly polar (<span class="chem">O<sup>&delta;&minus;</sup>&ndash;H<sup>&delta;+</sup></span>), and it is this bond that gives alcohols their hydrogen bonding and their weak acidity.</p>
`,
`
<p>Six AS routes lead to alcohols. Three add an OH group to a carbon framework that is already there (hydration of an alkene, formation of a diol, hydrolysis of a halogenoalkane); three reduce or hydrolyse a functional group that already contains the carbon skeleton (reduction of a carbonyl compound, reduction of a carboxylic acid, hydrolysis of an ester). Learn the reagents and conditions for each one, because exam questions ask for the route as well as the product.</p>

<table class="data">
  <caption>Table 6.1 &middot; Making alcohols: six AS routes</caption>
  <thead>
    <tr><th scope="col">Route</th><th scope="col">Reagents</th><th scope="col">Conditions</th><th scope="col">Observation</th><th scope="col">Example</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Hydration of an alkene</th><td>Alkene and steam, with concentrated H<sub>3</sub>PO<sub>4</sub> as catalyst</td><td>About 300&nbsp;&deg;C and 60&ndash;70&nbsp;atm</td><td>The gases react; on cooling a liquid mixture of ethanol and water condenses, and ethanol is separated by fractional distillation</td><td><span class="chem">CH<sub>2</sub>=CH<sub>2</sub> + H<sub>2</sub>O(g) &rarr; CH<sub>3</sub>CH<sub>2</sub>OH</span></td></tr>
    <tr><th scope="row">Oxidation of an alkene to a diol</th><td>Alkene and cold, dilute, acidified KMnO<sub>4</sub></td><td>Cold (0&ndash;5&nbsp;&deg;C), shake</td><td>Purple manganate(VII) is decolourised; a colourless diol is formed</td><td><span class="chem">CH<sub>2</sub>=CH<sub>2</sub> + [O] + H<sub>2</sub>O &rarr; HOCH<sub>2</sub>CH<sub>2</sub>OH</span></td></tr>
    <tr><th scope="row">Hydrolysis of a halogenoalkane</th><td>Halogenoalkane and aqueous NaOH (or KOH)</td><td>Heat under reflux</td><td>The two-layer mixture becomes one aqueous layer; on distillation the alcohol is collected</td><td><span class="chem">CH<sub>3</sub>CH<sub>2</sub>Br + NaOH &rarr; CH<sub>3</sub>CH<sub>2</sub>OH + NaBr</span></td></tr>
    <tr><th scope="row">Reduction of an aldehyde or ketone</th><td>NaBH<sub>4</sub> in aqueous ethanol, or LiAlH<sub>4</sub> in dry ether</td><td>Warm (NaBH<sub>4</sub>); room temperature then add water or dilute acid (LiAlH<sub>4</sub>)</td><td>No colour change; the alcohol is isolated after work-up</td><td><span class="chem">CH<sub>3</sub>CHO + 2[H] &rarr; CH<sub>3</sub>CH<sub>2</sub>OH</span></td></tr>
    <tr><th scope="row">Reduction of a carboxylic acid</th><td>LiAlH<sub>4</sub> in dry ether</td><td>Room temperature in dry apparatus, then add dilute acid</td><td>Effervescence on adding the dilute acid; a primary alcohol is isolated after work-up</td><td><span class="chem">CH<sub>3</sub>COOH + 4[H] &rarr; CH<sub>3</sub>CH<sub>2</sub>OH + H<sub>2</sub>O</span></td></tr>
    <tr><th scope="row">Hydrolysis of an ester</th><td>Ester and dilute NaOH(aq) (or dilute H<sub>2</sub>SO<sub>4</sub>)</td><td>Heat under reflux</td><td>The oily ester layer disappears; the alcohol is obtained on distillation</td><td><span class="chem">CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub> + NaOH &rarr; CH<sub>3</sub>COONa + C<sub>2</sub>H<sub>5</sub>OH</span></td></tr>
  </tbody>
</table>
`
    ],
    sections: [
      {
        id: "alcohol-group",
        title: "The alcohol group and classification",
        html: `
<p><span class="term">Alcohols</span> contain the <strong>hydroxyl group</strong>, <span class="chem">&ndash;OH</span>, attached to a saturated carbon atom. A saturated alcohol with one OH group has the general formula <span class="chem">C<sub>n</sub>H<sub>2n+1</sub>OH</span> (also written <span class="chem">C<sub>n</sub>H<sub>2n+2</sub>O</span>). The O&ndash;H bond is polar and the oxygen atom carries two lone pairs, which is why alcohols can hydrogen-bond with each other and with water.</p>

<h4>Primary, secondary and tertiary alcohols</h4>
<p>Alcohols are classified by the number of carbon atoms attached to the <strong>carbon that carries the OH group</strong> (the carbinol carbon):</p>
<ul>
  <li><strong>Primary (1&deg;):</strong> one carbon attached to the carbinol carbon: <span class="chem">RCH<sub>2</sub>OH</span>. Examples: methanol <span class="chem">CH<sub>3</sub>OH</span>, ethanol <span class="chem">CH<sub>3</sub>CH<sub>2</sub>OH</span>, propan-1-ol <span class="chem">CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>OH</span>.</li>
  <li><strong>Secondary (2&deg;):</strong> two carbons attached: <span class="chem">R<sub>2</sub>CHOH</span>. Examples: propan-2-ol <span class="chem">CH<sub>3</sub>CH(OH)CH<sub>3</sub></span>, butan-2-ol.</li>
  <li><strong>Tertiary (3&deg;):</strong> three carbons attached: <span class="chem">R<sub>3</sub>COH</span>. Example: 2-methylpropan-2-ol <span class="chem">(CH<sub>3</sub>)<sub>3</sub>COH</span>.</li>
</ul>
<p>A molecule can contain more than one OH group: ethane-1,2-diol, <span class="chem">HOCH<sub>2</sub>CH<sub>2</sub>OH</span> (made from ethene with cold dilute KMnO<sub>4</sub>), and propane-1,2,3-triol (glycerol), <span class="chem">HOCH<sub>2</sub>CH(OH)CH<sub>2</sub>OH</span>. Each OH group is classified separately: in propane-1,2,3-triol the middle OH is secondary and the two end OH groups are primary.</p>

<figure class="diagram">
  {{svg:alcohol-classification}}
  <figcaption>The three classes of alcohol, decided by how many R groups are bonded directly to the carbinol carbon (the carbon carrying the &ndash;OH group).</figcaption>
</figure>
`
      },

      {
        id: "alcohol-naming",
        title: "Naming alcohols",
        html: `
<div class="note"><p><strong>Naming rule.</strong> The suffix is <span class="chem">&ndash;ol</span>: change the <span class="chem">&ndash;ane</span> ending of the alkane to <span class="chem">&ndash;ol</span> (ethane &rarr; ethanol) and number the longest chain so that the carbon carrying the OH group gets the lowest possible number.</p></div>
<ul>
  <li><strong>One OH group:</strong> methanol (<span class="chem">CH<sub>3</sub>OH</span>) and ethanol (<span class="chem">CH<sub>3</sub>CH<sub>2</sub>OH</span>) need no number because the OH must be on C1; for longer chains the position goes before the suffix: propan-1-ol (<span class="chem">CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>OH</span>), propan-2-ol (<span class="chem">CH<sub>3</sub>CH(OH)CH<sub>3</sub></span>), butan-2-ol.</li>
  <li><strong>Two or more OH groups:</strong> the suffix is <span class="chem">&ndash;diol</span> or <span class="chem">&ndash;triol</span>, and a number is needed for each OH group: ethane-1,2-diol (<span class="chem">HOCH<sub>2</sub>CH<sub>2</sub>OH</span>); propane-1,2,3-triol (<span class="chem">HOCH<sub>2</sub>CH(OH)CH<sub>2</sub>OH</span>).</li>
  <li><strong>Branches:</strong> are named as prefixes: 2-methylpropan-2-ol is <span class="chem">(CH<sub>3</sub>)<sub>3</sub>COH</span> &mdash; the longest chain containing the OH carbon has three carbons, and there is a methyl group on C2.</li>
</ul>
`
      },

      {
        id: "alcohol-properties",
        title: "Physical properties of alcohols",
        html: `
<p>The OH group makes alcohol molecules hydrogen-bond with each other. The O&ndash;H bond is polar: the oxygen is <span class="chem">&delta;&minus;</span> and the hydrogen <span class="chem">&delta;+</span>, so the hydrogen of one molecule is attracted to the lone pair on the oxygen of another. Breaking these hydrogen bonds requires a lot of energy, so alcohols have much higher boiling points than alkanes of similar relative molecular mass (ethanol, <em>M</em><sub>r</sub> = 46, boils at 78&nbsp;&deg;C; ethane, <em>M</em><sub>r</sub> = 30, boils at &minus;89&nbsp;&deg;C) and higher boiling points than isomeric ethers, which cannot hydrogen-bond with each other (dimethyl ether boils at &minus;24&nbsp;&deg;C). Boiling points rise with chain length as the dispersion forces increase.</p>
<p>Alcohols also form hydrogen bonds with water, through the lone pairs on the OH oxygen acting as acceptors and the O&ndash;H hydrogen acting as a donor. Methanol, ethanol and propan-1-ol mix with water in all proportions; as the alkyl chain grows the non-polar hydrocarbon part becomes more important and the solubility falls (butan-1-ol is only moderately soluble). Alcohols with longer chains behave more like alkanes: they are less soluble in water and their boiling points are dominated by dispersion forces.</p>
`
      },

      {
        id: "alcohol-acidity",
        title: "Acidity of alcohols compared with water",
        html: `
<p>Alcohols are very weak acids. They do not turn litmus red, and they do not react with aqueous sodium hydroxide or sodium carbonate &mdash; so they are <strong>neutral</strong>, not acidic in the everyday sense. They do react with sodium metal:</p>
<p class="eq">2CH<sub>3</sub>CH<sub>2</sub>OH + 2Na &rarr; 2CH<sub>3</sub>CH<sub>2</sub>ONa + H<sub>2</sub></p>
<p>The reaction is similar to that of water with sodium, but noticeably less vigorous: sodium reacts with ethanol with a steady effervescence, whereas with water it reacts violently. This is direct evidence that <strong>ethanol is a weaker acid than water</strong>. The products are sodium ethoxide (a white solid left on evaporation) and hydrogen gas; the colourless gas burns with a pop with a lighted splint.</p>
<p>Why is an alcohol weaker than water? In the alcohol the OH group is attached to an alkyl group. Alkyl groups are electron-donating: they push electron density towards the oxygen through the sigma bonds (a <strong>positive inductive effect</strong>). This does two things: it makes the O&ndash;H bond less polar, so the hydrogen is less readily released as H<sup>+</sup>, and it pushes electron density onto the negatively charged oxygen of the alkoxide ion, <span class="chem">RO<sup>&minus;</sup></span>, making that ion less stable than the hydroxide ion, <span class="chem">OH<sup>&minus;</sup></span>. Both effects shift the acid-dissociation equilibrium to the left compared with water. The larger the alkyl group, the stronger the effect: acidity decreases in the order methanol &gt; ethanol &gt; propan-2-ol &gt; 2-methylpropan-2-ol.</p>
<p class="eq">ROH + H<sub>2</sub>O &hArr; RO<sup>&minus;</sup> + H<sub>3</sub>O<sup>+</sup> &nbsp;&nbsp;(lies well to the left: the acid-dissociation constant of ethanol is about 10<sup>&minus;16</sup>, compared with about 10<sup>&minus;5</sup> for ethanoic acid)</p>
<p>Because the alkoxide ion is the conjugate base of a very weak acid, alkoxides are <strong>strong bases</strong>; sodium ethoxide is used as a base and nucleophile in organic synthesis. The OH hydrogen is the acidic hydrogen: sodium replaces the H of the OH group, not the hydrogen atoms on the carbon chain.</p>

<div class="tip"><p><strong>Exam tip.</strong> When asked to explain why an alcohol is a weaker acid than water, give both halves of the argument: (1) the alkyl group is electron-donating (positive inductive effect), which makes the O&ndash;H bond less polar and the alkoxide ion less stable; (2) the equilibrium for ionisation therefore lies further to the left. &ldquo;Alcohols are neutral&rdquo; on its own earns no mark.</p></div>
`
      },

      {
        id: "alcohol-from-alkene-hydration",
        title: "Hydration of an alkene",
        html: `
<p class="eq">CH<sub>2</sub>=CH<sub>2</sub>(g) + H<sub>2</sub>O(g) &rarr; CH<sub>3</sub>CH<sub>2</sub>OH(g)</p>
<ul>
  <li><strong>Reagents:</strong> ethene and steam, passed over a catalyst of concentrated phosphoric acid, H<sub>3</sub>PO<sub>4</sub>, supported on a solid.</li>
  <li><strong>Conditions:</strong> about 300&nbsp;&deg;C and 60&ndash;70&nbsp;atm.</li>
  <li><strong>Observation:</strong> the colourless gases react; on cooling, a liquid mixture of ethanol and water condenses. Ethanol is separated from the water by fractional distillation (it is the lower-boiling component, 78&nbsp;&deg;C).</li>
  <li><strong>Type:</strong> electrophilic addition of water across the C=C bond. The product is the alcohol with the same carbon skeleton as the alkene.</li>
</ul>
`
      },

      {
        id: "alcohol-from-alkene-diol",
        title: "Oxidation of an alkene to a diol",
        html: `
<p class="eq">CH<sub>2</sub>=CH<sub>2</sub> + [O] + H<sub>2</sub>O &rarr; HOCH<sub>2</sub>CH<sub>2</sub>OH &nbsp;(ethane-1,2-diol)</p>
<ul>
  <li><strong>Reagents:</strong> cold, dilute, acidified potassium manganate(VII), KMnO<sub>4</sub>(aq) / H<sub>2</sub>SO<sub>4</sub>.</li>
  <li><strong>Conditions:</strong> cold (about 0&ndash;5&nbsp;&deg;C); shake the alkene with the reagent.</li>
  <li><strong>Observation:</strong> the purple colour of the manganate(VII) is decolourised. (In neutral or alkaline solution a brown precipitate of MnO<sub>2</sub> also forms.)</li>
  <li><strong>Type:</strong> oxidation. One oxygen atom from the oxidant and one from water add across the double bond to give two OH groups, one on each carbon. If the alkene is unsymmetrical, both carbons still receive an OH group.</li>
</ul>
<p>Do not confuse this with hot, concentrated acidified KMnO<sub>4</sub>, which cleaves the C=C bond completely and gives carbonyl compounds or carboxylic acids (see the carbonyl chapter).</p>
`
      },

      {
        id: "alcohol-from-halogenoalkane",
        title: "Hydrolysis of a halogenoalkane",
        html: `
<p class="eq">CH<sub>3</sub>CH<sub>2</sub>Br + NaOH &rarr; CH<sub>3</sub>CH<sub>2</sub>OH + NaBr</p>
<ul>
  <li><strong>Reagents:</strong> the halogenoalkane and <strong>aqueous</strong> sodium hydroxide, NaOH(aq) (or KOH(aq)).</li>
  <li><strong>Conditions:</strong> heat under reflux.</li>
  <li><strong>Observation:</strong> the two-layer mixture becomes a single aqueous layer; on distillation the alcohol is collected. The hydroxide ion is the nucleophile.</li>
  <li><strong>Type:</strong> nucleophilic substitution. A primary halogenoalkane reacts by the S<sub>N</sub>2 route.</li>
</ul>
<p>The solvent matters: <strong>aqueous</strong> NaOH gives substitution (the alcohol), while <strong>ethanolic</strong> NaOH gives elimination (the alkene). Always state which one you mean.</p>
`
      },

      {
        id: "alcohol-from-carbonyl",
        title: "Reduction of an aldehyde or ketone",
        html: `
<p class="eq">CH<sub>3</sub>CHO + 2[H] &rarr; CH<sub>3</sub>CH<sub>2</sub>OH<br>CH<sub>3</sub>COCH<sub>3</sub> + 2[H] &rarr; CH<sub>3</sub>CH(OH)CH<sub>3</sub></p>
<ul>
  <li><strong>Reagents:</strong> sodium tetrahydridoborate, NaBH<sub>4</sub>, in aqueous ethanol (warm), or lithium tetrahydridoaluminate, LiAlH<sub>4</sub>, in dry ether (room temperature, then add water or dilute acid).</li>
  <li><strong>Observation:</strong> no distinctive colour change; after work-up the alcohol is isolated.</li>
  <li><strong>Product:</strong> an aldehyde gives a <strong>primary</strong> alcohol; a ketone gives a <strong>secondary</strong> alcohol. The C=O double bond becomes a C&ndash;OH single bond.</li>
</ul>
`
      },

      {
        id: "alcohol-from-carboxylic-acid",
        title: "Reduction of a carboxylic acid",
        html: `
<p class="eq">CH<sub>3</sub>COOH + 4[H] &rarr; CH<sub>3</sub>CH<sub>2</sub>OH + H<sub>2</sub>O</p>
<ul>
  <li><strong>Reagents:</strong> lithium tetrahydridoaluminate, LiAlH<sub>4</sub>, in dry ether. Sodium tetrahydridoborate, NaBH<sub>4</sub>, is not strong enough to reduce a carboxylic acid.</li>
  <li><strong>Conditions:</strong> room temperature in dry apparatus (LiAlH<sub>4</sub> reacts violently with water); then add water or dilute acid to hydrolyse the intermediate and release the alcohol.</li>
  <li><strong>Observation:</strong> effervescence when the dilute acid or water is added; after work-up the primary alcohol is obtained.</li>
  <li><strong>Product:</strong> the &ndash;COOH carbon becomes a &ndash;CH<sub>2</sub>OH group: ethanoic acid gives ethanol. The carbon chain is unchanged.</li>
</ul>
`
      },

      {
        id: "alcohol-from-ester",
        title: "Hydrolysis of an ester",
        html: `
<p class="eq">CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub> + NaOH &rarr; CH<sub>3</sub>COONa + C<sub>2</sub>H<sub>5</sub>OH<br>CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub> + H<sub>2</sub>O &hArr; CH<sub>3</sub>COOH + C<sub>2</sub>H<sub>5</sub>OH</p>
<ul>
  <li><strong>Reagents:</strong> dilute sodium hydroxide solution (alkaline hydrolysis) or dilute sulfuric acid (acid hydrolysis).</li>
  <li><strong>Conditions:</strong> heat under reflux.</li>
  <li><strong>Observation:</strong> the oily ester layer disappears; the alcohol is obtained by distillation. Alkaline hydrolysis is irreversible and gives the carboxylate salt; acid hydrolysis is reversible and gives the carboxylic acid.</li>
  <li><strong>Both routes produce the alcohol</strong> &mdash; ethanol from ethyl ethanoate. Hydrolysis is the reverse of esterification (see the last section of this chapter).</li>
</ul>

<div class="note"><p><strong>Additional route: fermentation.</strong> Glucose from plants is converted to ethanol by yeast:</p>
<p class="eq">C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> &rarr; 2C<sub>2</sub>H<sub>5</sub>OH + 2CO<sub>2</sub></p>
<p><strong>Conditions:</strong> yeast, a warm temperature of about 30&ndash;40&nbsp;&deg;C, and the absence of air (anaerobic). <strong>Observation:</strong> the mixture effervesces as carbon dioxide escapes and becomes cloudy; the ethanol is separated from the dilute aqueous mixture by fractional distillation. Fermentation is not one of the six routes listed in 16.1, but it is a common context for questions on ethanol production.</p></div>

<div class="tip"><p><strong>Exam tip.</strong> Match the reagent to the starting material. For an alkene use steam with H<sub>3</sub>PO<sub>4</sub>; for a halogenoalkane use NaOH(aq) and heat under reflux; for a carbonyl compound use NaBH<sub>4</sub> or LiAlH<sub>4</sub>; for a carboxylic acid use LiAlH<sub>4</sub> in dry ether only. &ldquo;Reduce with hydrogen and nickel&rdquo; is not the AS answer for a carbonyl compound.</p></div>
`
      },

      {
        id: "oxidation-of-alcohols",
        title: "Oxidation of alcohols: primary, secondary and tertiary",
        html: `

<p>Oxidation of an alcohol removes the hydrogen atom of the OH group together with a hydrogen atom from the carbinol carbon, creating a <span class="chem">C=O</span> bond. The product therefore depends on <strong>how many hydrogen atoms the carbinol carbon carries</strong>:</p>
<ul>
  <li><strong>Primary alcohol, RCH<sub>2</sub>OH:</strong> the carbinol carbon has two hydrogens, so it can be oxidised twice &mdash; first to the aldehyde, RCHO, then to the carboxylic acid, RCOOH.</li>
  <li><strong>Secondary alcohol, R<sub>2</sub>CHOH:</strong> the carbinol carbon has one hydrogen, so it is oxidised once, to a ketone, R<sub>2</sub>C=O. The ketone cannot be oxidised further under these conditions.</li>
  <li><strong>Tertiary alcohol, R<sub>3</sub>COH:</strong> the carbinol carbon has no hydrogen, so no oxidation can occur. The orange oxidising mixture stays orange.</li>
</ul>

<h4>The oxidising agents</h4>
<p>Both oxidising agents are used in acidified solution:</p>
<ul>
  <li><strong>Acidified potassium dichromate(VI):</strong> <span class="chem">K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub>(aq) / H<sub>2</sub>SO<sub>4</sub></span>. The orange dichromate ion, <span class="chem">Cr<sub>2</sub>O<sub>7</sub><sup>2&minus;</sup></span>, is reduced to green <span class="chem">Cr<sup>3+</sup></span> ions: <strong>orange &rarr; green</strong>.</li>
  <li><strong>Acidified potassium manganate(VII):</strong> <span class="chem">KMnO<sub>4</sub>(aq) / H<sub>2</sub>SO<sub>4</sub></span>. The purple manganate(VII) ion is reduced to colourless Mn<sup>2+</sup> ions: <strong>purple &rarr; colourless</strong>.</li>
</ul>
<p>In both cases the alcohol is oxidised, so the colour change of the reagent is the visible sign that oxidation has taken place. The conditions &mdash; warm, then either distil or reflux &mdash; decide which product is obtained from a primary alcohol.</p>

<table class="data">
  <caption>Table 6.2 &middot; Oxidation of primary, secondary and tertiary alcohols compared</caption>
  <thead>
    <tr><th scope="col">Type of alcohol</th><th scope="col">Example</th><th scope="col">Product on oxidation</th><th scope="col">Reagents and conditions</th><th scope="col">Observation</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Primary alcohol, limited oxidation</th><td>Ethanol, <span class="chem">CH<sub>3</sub>CH<sub>2</sub>OH</span></td><td>Ethanal, <span class="chem">CH<sub>3</sub>CHO</span> (an aldehyde)</td><td>Acidified K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub>, warm gently, and <strong>distil the product as it forms</strong></td><td>Orange &rarr; green; a colourless, volatile liquid with a sharp, fruity smell distils over</td></tr>
    <tr><th scope="row">Primary alcohol, excess oxidant</th><td>Ethanol, <span class="chem">CH<sub>3</sub>CH<sub>2</sub>OH</span></td><td>Ethanoic acid, <span class="chem">CH<sub>3</sub>COOH</span> (a carboxylic acid)</td><td>Acidified K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub> in excess, <strong>heat under reflux</strong></td><td>Orange &rarr; green; the sharp, vinegar-like smell of the acid</td></tr>
    <tr><th scope="row">Secondary alcohol</th><td>Propan-2-ol, <span class="chem">CH<sub>3</sub>CH(OH)CH<sub>3</sub></span></td><td>Propanone, <span class="chem">CH<sub>3</sub>COCH<sub>3</sub></span> (a ketone)</td><td>Acidified K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub>, <strong>heat under reflux</strong></td><td>Orange &rarr; green; a colourless liquid with a sweet smell</td></tr>
    <tr><th scope="row">Tertiary alcohol</th><td>2-methylpropan-2-ol, <span class="chem">(CH<sub>3</sub>)<sub>3</sub>COH</span></td><td><strong>No reaction</strong></td><td>Acidified K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub>, warm</td><td>The orange colour remains; no green colour appears</td></tr>
  </tbody>
</table>

<h4>Equations</h4>
<p class="eq">Primary, first step: &nbsp; CH<sub>3</sub>CH<sub>2</sub>OH + [O] &rarr; CH<sub>3</sub>CHO + H<sub>2</sub>O<br>
Primary, second step: &nbsp; CH<sub>3</sub>CHO + [O] &rarr; CH<sub>3</sub>COOH<br>
Primary, overall with excess oxidant: &nbsp; CH<sub>3</sub>CH<sub>2</sub>OH + 2[O] &rarr; CH<sub>3</sub>COOH + H<sub>2</sub>O<br>
Secondary: &nbsp; CH<sub>3</sub>CH(OH)CH<sub>3</sub> + [O] &rarr; CH<sub>3</sub>COCH<sub>3</sub> + H<sub>2</sub>O</p>
<p>Here [O] represents the oxygen supplied by the oxidising agent; the reagent itself (dichromate or manganate) is reduced in the process, which is why its colour changes.</p>

<figure class="diagram">
  {{svg:alcohol-oxidation}}
  <figcaption>Oxidation of alcohols with acidified dichromate. A primary alcohol gives an aldehyde when the product is distilled off as it forms, and a carboxylic acid when the mixture is heated under reflux with excess oxidant. A secondary alcohol gives a ketone; a tertiary alcohol has no hydrogen on the carbinol carbon and is not oxidised. The orange dichromate ion is reduced to green Cr<sup>3+</sup>.</figcaption>
</figure>

<h4>Distillation or reflux?</h4>
<ul>
  <li><strong>Distillation</strong> removes the product from the reaction mixture as soon as it is formed. It is used to stop the oxidation of a primary alcohol at the <strong>aldehyde</strong> stage. Ethanal boils at 21&nbsp;&deg;C, far below the boiling point of ethanol (78&nbsp;&deg;C) and of the aqueous oxidising mixture, so it leaves the flask first and is not oxidised further.</li>
  <li><strong>Reflux</strong> boils the mixture, condenses the vapour and returns it to the flask, so the reaction is kept hot for a long time. It is used when the aldehyde is to be oxidised on to the <strong>carboxylic acid</strong>, and for the oxidation of a secondary alcohol to a <strong>ketone</strong>.</li>
</ul>
<p>If a primary alcohol is refluxed with the oxidising mixture, the aldehyde is not removed and is oxidised on to the acid; you cannot stop at the aldehyde under reflux.</p>

<h4>Using oxidation to distinguish the three classes</h4>
<p>Warm each alcohol with a little acidified potassium dichromate(VI):</p>
<ul>
  <li><strong>Primary and secondary alcohols</strong> reduce the orange dichromate to green Cr<sup>3+</sup>: the mixture turns green.</li>
  <li><strong>Tertiary alcohols</strong> do not react: the mixture stays orange.</li>
</ul>
<p>Oxidation alone does not distinguish a primary from a secondary alcohol &mdash; both turn orange to green. To tell those two apart, oxidise the alcohol and test the product: an aldehyde (from a primary alcohol) reduces Fehling&rsquo;s solution to a red-brown precipitate and gives a silver mirror with Tollens&rsquo; reagent, while a ketone (from a secondary alcohol) gives no reaction with either. Both products give an orange precipitate with 2,4-DNPH. These tests are described in the carbonyl chapter.</p>

<div class="warn"><p><strong>Common mistakes.</strong> (1) Refluxing a primary alcohol with acidified dichromate and calling the product an aldehyde &mdash; under reflux the product is the carboxylic acid. (2) Saying a tertiary alcohol gives a ketone &mdash; it has no H on the carbinol carbon and gives no reaction. (3) Writing &ldquo;dichromate turns green&rdquo; without stating the starting colour (orange) and the change. (4) Using acidified K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub> without saying &ldquo;acidified&rdquo; &mdash; the condition is a marking point.</p></div>

<div class="tip"><p><strong>Exam tip.</strong> A safe answer for the distinguishing test is: &ldquo;Warm with acidified potassium dichromate(VI). The primary and secondary alcohols turn the solution from orange to green; the tertiary alcohol leaves it orange.&rdquo; If the question asks you to identify a primary alcohol, add the distillation step and name the aldehyde.</p></div>

`
      },

      {
        id: "iodoform-test",
        title: "The iodoform test for the CH3CH(OH)- group",
        html: `

<p>The iodoform test detects an alcohol that contains a <span class="term">CH<sub>3</sub>CH(OH)&ndash;</span> group &mdash; a methyl group attached to the carbon that carries the OH group. It is the alcohol version of the test for a CH<sub>3</sub>CO&ndash; group in an aldehyde or ketone.</p>

<ul>
  <li><strong>Reagents:</strong> iodine dissolved in aqueous sodium hydroxide, <span class="chem">I<sub>2</sub>(aq) + NaOH(aq)</span> (alkaline iodine solution).</li>
  <li><strong>Conditions:</strong> warm gently.</li>
  <li><strong>Observation:</strong> the brown colour of the iodine fades, and a <strong>yellow precipitate of triiodomethane</strong>, <span class="chem">CHI<sub>3</sub></span> (iodoform), forms. It has a characteristic antiseptic smell.</li>
</ul>

<h4>Which alcohols are positive?</h4>
<ul>
  <li><strong>Positive:</strong> ethanol, CH<sub>3</sub>CH<sub>2</sub>OH; propan-2-ol, CH<sub>3</sub>CH(OH)CH<sub>3</sub>; butan-2-ol, CH<sub>3</sub>CH(OH)CH<sub>2</sub>CH<sub>3</sub>; and any secondary alcohol of the form CH<sub>3</sub>CH(OH)R. In each case the carbinol carbon carries a CH<sub>3</sub> group, an H atom and the OH group.</li>
  <li><strong>Negative:</strong> methanol, CH<sub>3</sub>OH; propan-1-ol, CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>OH; pentan-3-ol, CH<sub>3</sub>CH<sub>2</sub>CH(OH)CH<sub>2</sub>CH<sub>3</sub>; 2-methylpropan-2-ol (a tertiary alcohol); and any alcohol without the CH<sub>3</sub>CH(OH)&ndash; group.</li>
</ul>

<h4>Why does ethanol give a positive result?</h4>
<p>In alkaline solution, iodine first oxidises the alcohol to the carbonyl compound: ethanol is oxidised to ethanal, CH<sub>3</sub>CHO, and a secondary alcohol CH<sub>3</sub>CH(OH)R is oxidised to the methyl ketone CH<sub>3</sub>COR. These methyl carbonyl compounds then react with the alkaline iodine in the iodoform reaction proper, giving CHI<sub>3</sub> and the carboxylate ion of the remaining chain. This is why a CH<sub>3</sub>CH(OH)&ndash; alcohol and a CH<sub>3</sub>CO&ndash; carbonyl compound both give the same yellow precipitate.</p>

<h4>Equations</h4>
<p class="eq">Ethanol: &nbsp; CH<sub>3</sub>CH<sub>2</sub>OH + 4I<sub>2</sub> + 6NaOH &rarr; CHI<sub>3</sub> + HCOONa + 5NaI + 5H<sub>2</sub>O<br>
Propan-2-ol: &nbsp; CH<sub>3</sub>CH(OH)CH<sub>3</sub> + 4I<sub>2</sub> + 6NaOH &rarr; CHI<sub>3</sub> + CH<sub>3</sub>COONa + 5NaI + 5H<sub>2</sub>O</p>
<p>In the ethanol case the remaining carbon becomes the methanoate ion, HCOO<sup>&minus;</sup>; in the propan-2-ol case the remaining two carbons become the ethanoate ion, CH<sub>3</sub>COO<sup>&minus;</sup>. The triiodomethane carbon is the carbon of the original CH<sub>3</sub> group.</p>

<figure class="diagram">
  {{svg:iodoform}}
  <figcaption>The iodoform test. Warming an alcohol that contains the CH<sub>3</sub>CH(OH)&ndash; group with iodine in aqueous sodium hydroxide gives a yellow precipitate of triiodomethane, CHI<sub>3</sub>. The alcohol is oxidised to a methyl carbonyl compound first; ethanal and methyl ketones also respond.</figcaption>
</figure>

<div class="warn"><p><strong>Common mistakes.</strong> (1) Calling the test positive for &ldquo;all alcohols&rdquo; &mdash; methanol, propan-1-ol and tertiary alcohols are negative. (2) Forgetting that the test is positive for the CH<sub>3</sub>CO&ndash; group of ethanal and methyl ketones as well, so a positive result does not by itself prove that the compound is an alcohol. (3) Describing the precipitate as &ldquo;yellow&rdquo; without naming triiodomethane (CHI<sub>3</sub>). (4) Forgetting to say that the mixture is warmed.</p></div>

<div class="tip"><p><strong>Exam tip.</strong> The syllabus wording is &ldquo;reaction with alkaline I<sub>2</sub>(aq) to form a yellow precipitate of tri-iodomethane and an ion RCO<sub>2</sub><sup>&minus;</sup>&rdquo;. Quote the reagent as iodine in aqueous sodium hydroxide, the condition &ldquo;warm&rdquo;, and the observation &ldquo;yellow precipitate with an antiseptic smell&rdquo;.</p></div>

`
      },

      {
        id: "alcohol-reaction-hx",
        title: "Reaction with hydrogen halides (HX)",
        html: `
<p>The C&ndash;O bond is strong, and the OH<sup>&minus;</sup> ion is a poor leaving group, so an alcohol does not undergo substitution readily on its own. To replace the OH group by a halogen, the oxygen is first protonated (with HX or concentrated sulfuric acid) or converted into a good leaving group (with PCl<sub>3</sub>, PCl<sub>5</sub> or SOCl<sub>2</sub>). In every case the C&ndash;O bond breaks and a new C&ndash;X bond forms: the reaction is a <strong>substitution</strong>.</p>

<h4>(a) Reaction with hydrogen halides, HX(g)</h4>
<p class="eq">CH<sub>3</sub>CH<sub>2</sub>OH + HBr &rarr; CH<sub>3</sub>CH<sub>2</sub>Br + H<sub>2</sub>O</p>
<ul>
  <li><strong>Reagents:</strong> concentrated hydrobromic acid, or HBr gas. HBr can be generated in the flask from sodium bromide and concentrated sulfuric acid. HCl(g) reacts only slowly with primary and secondary alcohols and needs a catalyst of anhydrous zinc chloride; HI is the most reactive hydrogen halide.</li>
  <li><strong>Conditions:</strong> heat under reflux.</li>
  <li><strong>Observation:</strong> steamy fumes; colourless oily droplets of the bromoalkane form as a separate, dense layer. The product is distilled off and collected.</li>
  <li><strong>Type:</strong> nucleophilic substitution. The acid protonates the OH group to &ndash;OH<sub>2</sub><sup>+</sup>, which leaves as water; the halide ion then attacks the carbon. Tertiary alcohols react fastest (through a carbocation, S<sub>N</sub>1); primary alcohols react more slowly by S<sub>N</sub>2.</li>
</ul>

<h4>(b) Reaction with KCl and concentrated H<sub>2</sub>SO<sub>4</sub> or H<sub>3</sub>PO<sub>4</sub></h4>
<p class="eq">KCl + H<sub>2</sub>SO<sub>4</sub> &rarr; KHSO<sub>4</sub> + HCl &nbsp;&nbsp;&nbsp; then &nbsp;&nbsp; CH<sub>3</sub>CH<sub>2</sub>OH + HCl &rarr; CH<sub>3</sub>CH<sub>2</sub>Cl + H<sub>2</sub>O</p>
<ul>
  <li><strong>Reagents:</strong> solid potassium chloride and concentrated sulfuric acid (or concentrated phosphoric acid).</li>
  <li><strong>Conditions:</strong> heat.</li>
  <li><strong>Observation:</strong> steamy fumes of hydrogen chloride; a colourless oily layer of the chloroalkane forms.</li>
  <li><strong>Type:</strong> substitution. The concentrated acid generates hydrogen chloride gas in the flask, and this reacts with the alcohol. This is the syllabus route &ldquo;KCl and concentrated H<sub>2</sub>SO<sub>4</sub> or concentrated H<sub>3</sub>PO<sub>4</sub>&rdquo;.</li>
</ul>
`
      },

      {
        id: "alcohol-reaction-pcl3",
        title: "Reaction with PCl3",
        html: `
<p class="eq">3CH<sub>3</sub>CH<sub>2</sub>OH + PCl<sub>3</sub> &rarr; 3CH<sub>3</sub>CH<sub>2</sub>Cl + H<sub>3</sub>PO<sub>3</sub></p>
<ul>
  <li><strong>Reagents:</strong> phosphorus(III) chloride, PCl<sub>3</sub>.</li>
  <li><strong>Conditions:</strong> warm.</li>
  <li><strong>Observation:</strong> pungent, steamy fumes; colourless oily droplets of the chloroalkane.</li>
  <li><strong>Type:</strong> substitution. PCl<sub>3</sub> reacts with the OH group to form a good leaving group, which is then displaced by chloride.</li>
</ul>
`
      },

      {
        id: "alcohol-reaction-pcl5",
        title: "Reaction with PCl5",
        html: `
<p class="eq">CH<sub>3</sub>CH<sub>2</sub>OH + PCl<sub>5</sub> &rarr; CH<sub>3</sub>CH<sub>2</sub>Cl + POCl<sub>3</sub> + HCl</p>
<ul>
  <li><strong>Reagents:</strong> phosphorus(V) chloride, PCl<sub>5</sub>, a solid.</li>
  <li><strong>Conditions:</strong> room temperature; the reaction is vigorous.</li>
  <li><strong>Observation:</strong> white misty fumes of hydrogen chloride; the solid disappears as it reacts.</li>
</ul>
`
      },

      {
        id: "alcohol-reaction-socl2",
        title: "Reaction with SOCl2",
        html: `
<p class="eq">CH<sub>3</sub>CH<sub>2</sub>OH + SOCl<sub>2</sub> &rarr; CH<sub>3</sub>CH<sub>2</sub>Cl + SO<sub>2</sub> + HCl</p>
<ul>
  <li><strong>Reagents:</strong> thionyl chloride, SOCl<sub>2</sub>.</li>
  <li><strong>Conditions:</strong> room temperature.</li>
  <li><strong>Observation:</strong> colourless sulfur dioxide gas (a choking smell) and white fumes of hydrogen chloride.</li>
  <li><strong>Advantage:</strong> both by-products are gases, so they escape from the mixture and leave a pure chloroalkane &mdash; there is no other liquid product to separate.</li>
</ul>
`
      },

      {
        id: "alcohol-reaction-sodium",
        title: "Reaction with sodium",
        html: `
<p class="eq">2CH<sub>3</sub>CH<sub>2</sub>OH + 2Na &rarr; 2CH<sub>3</sub>CH<sub>2</sub>ONa + H<sub>2</sub></p>
<ul>
  <li><strong>Reagents:</strong> sodium metal and the alcohol.</li>
  <li><strong>Conditions:</strong> room temperature.</li>
  <li><strong>Observation:</strong> a steady effervescence as a colourless gas is evolved (the gas burns with a pop with a lighted splint); the sodium disappears and a white solid, sodium ethoxide, is left on evaporation.</li>
  <li><strong>Type:</strong> redox. The sodium is oxidised to Na<sup>+</sup> and the O&ndash;H hydrogen is reduced to H<sub>2</sub>; the OH hydrogen is replaced by sodium. This is the reaction that shows the weak acidity of the alcohol.</li>
</ul>
`
      },

      {
        id: "alcohol-dehydration",
        title: "Dehydration to an alkene",
        html: `
<p class="eq">CH<sub>3</sub>CH<sub>2</sub>OH &rarr; CH<sub>2</sub>=CH<sub>2</sub> + H<sub>2</sub>O</p>
<ul>
  <li><strong>Reagents:</strong> concentrated sulfuric acid or concentrated phosphoric acid as catalyst, or heated aluminium oxide, Al<sub>2</sub>O<sub>3</sub>.</li>
  <li><strong>Conditions:</strong> heat. With concentrated H<sub>2</sub>SO<sub>4</sub>, about 170&nbsp;&deg;C; with Al<sub>2</sub>O<sub>3</sub>, about 300&nbsp;&deg;C.</li>
  <li><strong>Observation:</strong> a colourless gas is evolved and collected over water; it decolourises bromine water and acidified KMnO<sub>4</sub> (it is ethene).</li>
  <li><strong>Type:</strong> elimination (dehydration). The OH group and a hydrogen atom from the adjacent carbon are removed as water, leaving a C=C bond. With concentrated H<sub>2</sub>SO<sub>4</sub> at the lower temperature of about 140&nbsp;&deg;C the main product is the ether, ethoxyethane, formed by condensation of two alcohol molecules.</li>
</ul>
`
      },

      {
        id: "alcohol-combustion",
        title: "Combustion of alcohols",
        html: `
<p class="eq">CH<sub>3</sub>CH<sub>2</sub>OH + 3O<sub>2</sub> &rarr; 2CO<sub>2</sub> + 3H<sub>2</sub>O</p>
<ul>
  <li><strong>Conditions:</strong> ignite in a plentiful supply of air (oxygen).</li>
  <li><strong>Observation:</strong> the alcohol burns with a pale blue flame; water condenses on a cool glass surface, and the carbon dioxide turns limewater milky.</li>
  <li>In a limited supply of oxygen the combustion is incomplete and carbon monoxide (poisonous) or carbon (soot) is formed.</li>
</ul>

<div class="tip"><p><strong>Exam tip.</strong> When choosing a reagent to convert an alcohol into a halogenoalkane, the safest syllabus answers are &ldquo;HBr, heat under reflux&rdquo; or &ldquo;PCl<sub>5</sub>, room temperature&rdquo; or &ldquo;SOCl<sub>2</sub>, room temperature&rdquo;. Always name the organic product and state what is seen. For the dehydration, quote the catalyst (concentrated H<sub>2</sub>SO<sub>4</sub>, or Al<sub>2</sub>O<sub>3</sub>) and a temperature.</p></div>
`
      },

      {
        id: "esterification-of-alcohols",
        title: "Esterification: alcohols with carboxylic acids",
        html: `

<p>Alcohols react with carboxylic acids to form <span class="term">esters</span>. The reaction is a <strong>condensation</strong>: two molecules join together with the loss of a small molecule, here water. It is also called esterification.</p>

<p class="eq">CH<sub>3</sub>COOH + CH<sub>3</sub>CH<sub>2</sub>OH &hArr; CH<sub>3</sub>COOCH<sub>2</sub>CH<sub>3</sub> + H<sub>2</sub>O</p>

<ul>
  <li><strong>Reagents:</strong> a carboxylic acid and an alcohol, with concentrated sulfuric acid as the catalyst.</li>
  <li><strong>Conditions:</strong> heat under reflux.</li>
  <li><strong>Observation:</strong> a sweet, fruity smell develops. When the mixture is poured into water, the ester separates as an oily layer on top (ethyl ethanoate is less dense than water and only slightly soluble); the unreacted acid and alcohol dissolve in the water.</li>
  <li><strong>Type:</strong> condensation (esterification). It is reversible and reaches equilibrium. Concentrated H<sub>2</sub>SO<sub>4</sub> also acts as a dehydrating agent, removing water and shifting the equilibrium to the right.</li>
</ul>

<h4>Naming esters</h4>
<p>The name has two parts: the <em>alkyl</em> group from the alcohol, followed by the <em>alkanoate</em> from the acid. Ethanol with ethanoic acid gives <strong>ethyl ethanoate</strong>. Methanol with ethanoic acid gives methyl ethanoate; propan-1-ol with ethanoic acid gives propyl ethanoate; methanol with butanoic acid gives methyl butanoate. In the formula the ester group is <span class="chem">&ndash;COO&ndash;</span>: the carbon of the COO comes from the acid, and the oxygen bonded to the alkyl group comes from the alcohol.</p>

<h4>Where the oxygen atoms come from</h4>
<p>Mechanism outline: the lone pair on the alcohol oxygen attacks the <span class="chem">&delta;+</span> carbonyl carbon of the acid, forming a tetrahedral intermediate. A proton transfer and the loss of a water molecule (the OH from the acid and the H from the alcohol) then give the ester. The acid catalyst protonates the carbonyl oxygen, making the carbonyl carbon more electrophilic. The key tracer result is that <strong>the oxygen of the alcohol ends up in the ester</strong>; the acid loses its OH group as part of the water.</p>

<figure class="diagram">
  {{svg:esterification}}
  <figcaption>Esterification: ethanoic acid and ethanol, with concentrated sulfuric acid as catalyst and heat, join to give ethyl ethanoate and water. The alcohol oxygen attacks the carbonyl carbon and stays in the ester; the acid&rsquo;s OH leaves as water. The reaction is reversible.</figcaption>
</figure>

<h4>Improving the yield</h4>
<p>Because the reaction is reversible, the yield of ester is increased by using an excess of one reactant (usually the cheaper alcohol), by removing the water as it forms (concentrated sulfuric acid acts as a dehydrating agent), or by distilling off the ester (ethyl ethanoate boils at 77&nbsp;&deg;C, lower than either reactant).</p>

<h4>Uses of esters</h4>
<p>Esters are volatile, pleasant-smelling liquids. They are used as flavourings and fragrances, as solvents (ethyl ethanoate is a common solvent for paints and nail varnish), and as plasticisers. Fats and vegetable oils are esters of the triol propane-1,2,3-triol with long-chain carboxylic acids. The reverse reaction, hydrolysis of an ester, is described with the carboxylic acids and derivatives in the next chapter.</p>

<div class="tip"><p><strong>Exam tip.</strong> Write the equation with an equilibrium arrow (&hArr;) and put &ldquo;concentrated H<sub>2</sub>SO<sub>4</sub>&rdquo; above the arrow with &ldquo;heat&rdquo;. The acid is a catalyst, not a reactant, so it must not appear in the balanced equation. Forgetting the water molecule on the right-hand side is a common error.</p></div>

<div class="warn"><p><strong>Common mistakes.</strong> (1) Calling the concentrated sulfuric acid a reactant &mdash; it is a catalyst (and a dehydrating agent). (2) Using dilute acid instead of concentrated acid: the reaction would not go and the ester would hydrolyse back. (3) Naming the ester the wrong way round: the first part of the name comes from the <em>alcohol</em>, not the acid.</p></div>

`
      },

      {
        id: "alcohols-summary",
        title: "Reaction summary and exam traps",
        html: `

<p>Every AS reaction of an alcohol in one table. Learn the reagents and conditions together with the observation, because the conditions carry as many marks as the products.</p>

<table class="data">
  <caption>Table 6.3 &middot; Reactions of alcohols at a glance</caption>
  <thead>
    <tr><th scope="col">Reaction</th><th scope="col">Reagents and conditions</th><th scope="col">Product</th><th scope="col">Observation</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Combustion</th><td>Excess oxygen (air); ignite</td><td>Carbon dioxide and water</td><td>Pale blue flame; limewater turns milky; water condenses on a cool surface</td></tr>
    <tr><th scope="row">With sodium</th><td>Sodium metal; room temperature</td><td>Sodium alkoxide and hydrogen</td><td>Steady effervescence; colourless gas pops with a lighted splint; white solid on evaporation</td></tr>
    <tr><th scope="row">With HBr</th><td>Concentrated HBr, or NaBr and concentrated H<sub>2</sub>SO<sub>4</sub>; heat under reflux</td><td>Bromoalkane and water</td><td>Steamy fumes; dense oily droplets</td></tr>
    <tr><th scope="row">With PCl<sub>5</sub></th><td>PCl<sub>5</sub>(s); room temperature</td><td>Chloroalkane, POCl<sub>3</sub> and HCl</td><td>White misty fumes</td></tr>
    <tr><th scope="row">With SOCl<sub>2</sub></th><td>SOCl<sub>2</sub>; room temperature</td><td>Chloroalkane, SO<sub>2</sub> and HCl</td><td>Colourless choking gas and white fumes; pure product</td></tr>
    <tr><th scope="row">Oxidation of a primary alcohol, distilling the product</th><td>Acidified K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub>; warm gently and distil</td><td>Aldehyde</td><td>Orange &rarr; green; volatile liquid with a sharp, fruity smell</td></tr>
    <tr><th scope="row">Oxidation of a primary alcohol, excess oxidant</th><td>Acidified K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub> in excess; heat under reflux</td><td>Carboxylic acid</td><td>Orange &rarr; green; vinegar smell</td></tr>
    <tr><th scope="row">Oxidation of a secondary alcohol</th><td>Acidified K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub>; heat under reflux</td><td>Ketone</td><td>Orange &rarr; green; sweet smell</td></tr>
    <tr><th scope="row">Oxidation of a tertiary alcohol</th><td>Acidified K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub>; warm</td><td>No reaction</td><td>The orange colour remains</td></tr>
    <tr><th scope="row">Dehydration</th><td>Concentrated H<sub>2</sub>SO<sub>4</sub>, about 170&nbsp;&deg;C (or Al<sub>2</sub>O<sub>3</sub>, about 300&nbsp;&deg;C)</td><td>Alkene and water</td><td>Colourless gas; decolourises bromine water and acidified KMnO<sub>4</sub></td></tr>
    <tr><th scope="row">Esterification</th><td>Carboxylic acid and alcohol; concentrated H<sub>2</sub>SO<sub>4</sub> catalyst; heat under reflux</td><td>Ester and water</td><td>Sweet, fruity smell; oily layer on pouring into water</td></tr>
    <tr><th scope="row">Iodoform test</th><td>I<sub>2</sub>(aq) and NaOH(aq); warm gently</td><td>CHI<sub>3</sub> (only for CH<sub>3</sub>CH(OH)&ndash; alcohols)</td><td>Yellow precipitate with an antiseptic smell</td></tr>
  </tbody>
</table>

<h4>The contrasts examiners test</h4>
<ul>
  <li><strong>Aqueous or ethanolic NaOH?</strong> Aqueous NaOH with a halogenoalkane gives the <em>alcohol</em> (substitution); ethanolic NaOH gives the <em>alkene</em> (elimination).</li>
  <li><strong>Distil or reflux?</strong> Distilling a primary alcohol oxidation gives the <em>aldehyde</em>; refluxing with excess oxidant gives the <em>carboxylic acid</em>. A secondary alcohol gives a <em>ketone</em> under reflux; a tertiary alcohol does not react.</li>
  <li><strong>Which oxidising agent?</strong> Acidified K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub> gives orange &rarr; green; acidified KMnO<sub>4</sub> gives purple &rarr; colourless. Both must be <em>acidified</em>.</li>
  <li><strong>Which reducing agent?</strong> NaBH<sub>4</sub> reduces aldehydes and ketones only. LiAlH<sub>4</sub> reduces aldehydes, ketones and also carboxylic acids (to primary alcohols) &mdash; in dry ether.</li>
  <li><strong>Na or NaOH?</strong> Sodium metal reacts with the O&ndash;H hydrogen, releasing H<sub>2</sub> and forming the alkoxide. Aqueous NaOH does not react with an alcohol &mdash; alcohols are too weakly acidic to be neutralised by hydroxide.</li>
</ul>

<h4>Quick check</h4>
<div class="tip"><p><strong>Question 1.</strong> An alcohol X has the molecular formula C<sub>4</sub>H<sub>10</sub>O. It is oxidised by acidified potassium dichromate(VI) under reflux to a compound Y that gives no reaction with Fehling&rsquo;s solution. X gives a yellow precipitate with alkaline iodine solution. Identify X and Y.</p>
<p><strong>Answer.</strong> X is <strong>butan-2-ol</strong>, CH<sub>3</sub>CH(OH)CH<sub>2</sub>CH<sub>3</sub>; Y is <strong>butanone</strong>, CH<sub>3</sub>COCH<sub>2</sub>CH<sub>3</sub>. X is a secondary alcohol (it is oxidised to a ketone, which does not reduce Fehling&rsquo;s solution) and it contains the CH<sub>3</sub>CH(OH)&ndash; group (positive iodoform test). Butan-1-ol would give an aldehyde (Fehling&rsquo;s positive) and would be iodoform-negative; 2-methylpropan-2-ol would not be oxidised at all.</p></div>

<div class="tip"><p><strong>Question 2.</strong> Name the organic product, the reagent and the condition for (a) ethanol heated under reflux with excess acidified K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub>; (b) ethanol heated with concentrated H<sub>2</sub>SO<sub>4</sub> at 170&nbsp;&deg;C; (c) propan-2-ol warmed with acidified K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub>.</p>
<p><strong>Answer.</strong> (a) Ethanoic acid; acidified potassium dichromate(VI), heat under reflux. (b) Ethene; concentrated sulfuric acid catalyst, about 170&nbsp;&deg;C (elimination). (c) Propanone; acidified potassium dichromate(VI), warm &mdash; the orange solution turns green.</p></div>

<div class="warn"><p><strong>Common mistakes to avoid in the exam.</strong> (1) Naming an aldehyde as the product of a primary alcohol oxidation carried out under reflux. (2) Saying &ldquo;tertiary alcohols are oxidised to ketones&rdquo;. (3) Forgetting &ldquo;acidified&rdquo; before K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub> or KMnO<sub>4</sub>. (4) Writing the esterification without water, or including H<sub>2</sub>SO<sub>4</sub> as a reactant. (5) Quoting &ldquo;NaOH&rdquo; for halogenoalkane hydrolysis without saying &ldquo;aqueous&rdquo;. (6) Saying the iodoform test is positive for every alcohol &mdash; only CH<sub>3</sub>CH(OH)&ndash; alcohols (and the related methyl carbonyl compounds) respond.</p></div>

`
      }
    ]
  });
})();
