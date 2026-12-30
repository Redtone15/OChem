/* ==========================================================================
   CIE 9701 · AS Organic Chemistry — Chapter 3: Alkenes
   Plain script: pushes one chapter object onto window.OCHEM.chapters.
   ========================================================================== */
(function () {
  'use strict';

  window.OCHEM = window.OCHEM || {};
  window.OCHEM.chapters = window.OCHEM.chapters || [];

  window.OCHEM.chapters.push({
    id: "alkenes",
    number: 3,
    title: "Alkenes",
    overviews: [
`
<p>The characteristic reaction of alkenes is <span class="term">electrophilic addition</span>. The π bond breaks and each carbon of the C=C forms a new σ bond to one of the atoms of the adding reagent. In general:</p>

<div class="eq">C=C + X–Y → X–C–C–Y</div>

<p>The reaction is called <em>electrophilic</em> because the electron-rich alkene attacks an electron-deficient species (an electrophile). It is called <em>addition</em> because two molecules combine to form a single product — nothing is lost.</p>

<table class="data">
<caption>Electrophilic additions of alkenes: reagents, conditions and observations</caption>
<thead><tr><th>Reaction</th><th>Reagents</th><th>Conditions</th><th>Observation</th><th>Product</th></tr></thead>
<tbody>
<tr><th scope="row">Addition of hydrogen (hydrogenation)</th><td>H<sub>2</sub>(g) and a Ni or Pt catalyst</td><td>Heat</td><td>No visible colour change; exothermic; the alkene is converted to an alkane</td><td>Alkane: CH<sub>2</sub>=CH<sub>2</sub> + H<sub>2</sub> → CH<sub>3</sub>CH<sub>3</sub></td></tr>
<tr><th scope="row">Addition of steam (hydration)</th><td>H<sub>2</sub>O(g) and an H<sub>3</sub>PO<sub>4</sub> catalyst</td><td>300 °C and 60–70 atm</td><td>No colour change; the gaseous reactants give a liquid alcohol on cooling</td><td>Alcohol: CH<sub>2</sub>=CH<sub>2</sub> + H<sub>2</sub>O(g) → CH<sub>3</sub>CH<sub>2</sub>OH</td></tr>
<tr><th scope="row">Addition of a hydrogen halide</th><td>HX(g), e.g. HBr, HCl or HI</td><td>Room temperature</td><td>Colourless gas; product is a colourless liquid halogenoalkane; HBr gives white fumes with moist air</td><td>Halogenoalkane: CH<sub>3</sub>CH=CH<sub>2</sub> + HBr → CH<sub>3</sub>CHBrCH<sub>3</sub> (major)</td></tr>
<tr><th scope="row">Addition of a halogen</th><td>X<sub>2</sub>, e.g. Br<sub>2</sub> in an inert solvent or bromine water</td><td>Room temperature; dark</td><td>Orange-brown colour of bromine is discharged rapidly</td><td>Dihalogenoalkane: CH<sub>2</sub>=CH<sub>2</sub> + Br<sub>2</sub> → CH<sub>2</sub>BrCH<sub>2</sub>Br</td></tr>
</tbody>
</table>
`
    ],
    sections: [
      {
        id: "alkene-structure",
        title: "Structure and bonding of alkenes",
        html: `
<p><span class="term">Alkenes</span> are unsaturated hydrocarbons that contain at least one carbon–carbon double bond, C=C. For a molecule with one C=C and no ring, the general formula is <strong>C<sub>n</sub>H<sub>2n</sub></strong>. Ethene, C<sub>2</sub>H<sub>4</sub>, is the simplest alkene; propene is C<sub>3</sub>H<sub>6</sub>.</p>

<h4>Bonding at the C=C</h4>
<ul>
<li>Each carbon of the double bond is <strong>sp<sup>2</sup> hybridised</strong> and bonded to three atoms. The arrangement around each carbon is <strong>trigonal planar</strong> with bond angles of about <strong>120°</strong>.</li>
<li>The double bond is made up of <strong>one σ bond and one π bond</strong>. The σ bond is formed by head-on overlap of sp<sup>2</sup> orbitals; the π bond is formed by the sideways overlap of the unhybridised 2p orbitals.</li>
<li>The π electron density lies above and below the plane of the atoms. The six atoms of ethene all lie in the same flat plane: ethene is <strong>planar</strong>.</li>
<li>There is <strong>no rotation</strong> about a C=C bond. Rotating would twist the p orbitals out of line and break the π bond.</li>
</ul>
`
      },

      {
        id: "alkene-naming",
        title: "Naming alkenes",
        html: `
<p>Alkenes are named like alkanes, but the ending changes from <span class="chem">&ndash;ane</span> to <span class="chem">&ndash;ene</span> to show the C=C double bond: ethene, propene, but-1-ene. The double bond takes priority for numbering: number the chain from the end nearer the C=C so that the two double-bonded carbons get the lowest possible numbers.</p>

<table class="data">
<caption>Naming straight-chain alkenes</caption>
<thead><tr><th>Formula</th><th>Name</th><th>Why this name</th></tr></thead>
<tbody>
<tr><td><span class="chem">CH<sub>2</sub>=CH<sub>2</sub></span></td><td><strong>ethene</strong></td><td>Two carbons; the C=C can only be between C1 and C2, so no number is needed.</td></tr>
<tr><td><span class="chem">CH<sub>3</sub>CH=CH<sub>2</sub></span></td><td><strong>propene</strong></td><td>Three carbons; the double bond can only be at the end, so no number is needed.</td></tr>
<tr><td><span class="chem">CH<sub>2</sub>=CHCH<sub>2</sub>CH<sub>3</sub></span></td><td><strong>but-1-ene</strong></td><td>Four carbons; the C=C starts at C1 (number from the left).</td></tr>
<tr><td><span class="chem">CH<sub>3</sub>CH=CHCH<sub>3</sub></span></td><td><strong>but-2-ene</strong></td><td>Four carbons; the C=C starts at C2 (numbering from either end gives 2).</td></tr>
<tr><td><span class="chem">CH<sub>2</sub>=CHCH<sub>2</sub>CH<sub>2</sub>CH<sub>3</sub></span></td><td><strong>pent-1-ene</strong></td><td>Five carbons; the C=C starts at C1.</td></tr>
</tbody>
</table>

<h4>Rules for naming alkenes</h4>
<ul>
  <li><strong>Position number:</strong> the number goes immediately before <span class="chem">&ndash;ene</span> &mdash; write <strong>but-1-ene</strong>, not &ldquo;1-butene&rdquo;. The C=C gets the lowest possible locant, even if that means a branch gets a higher one: <span class="chem">CH<sub>2</sub>=CHCH(CH<sub>3</sub>)CH<sub>3</sub></span> is <strong>3-methylbut-1-ene</strong> (double bond at C1, not C2).</li>
  <li><strong>Branches:</strong> name them as prefixes with their positions after the double bond has been numbered: <span class="chem">(CH<sub>3</sub>)<sub>2</sub>C=CH<sub>2</sub></span> is <strong>2-methylpropene</strong>; <span class="chem">(CH<sub>3</sub>)<sub>2</sub>C=CHCH<sub>3</sub></span> is <strong>2-methylbut-2-ene</strong>.</li>
  <li><strong>Two double bonds:</strong> keep the <em>a</em> of the stem and use <span class="chem">&ndash;diene</span>, with a locant for each double bond: <span class="chem">CH<sub>2</sub>=CHCH=CH<sub>2</sub></span> is <strong>buta-1,3-diene</strong>.</li>
  <li><strong>Ring alkenes:</strong> a ring containing a C=C is named as a <strong>cyclo</strong>alkene, with the two carbons of the double bond numbered C1 and C2: cyclohexene, <span class="chem">C<sub>6</sub>H<sub>10</sub></span>.</li>
  <li><strong>cis and trans:</strong> when each carbon of the C=C carries two different groups, put <em>cis-</em> or <em>trans-</em> in front of the name: cis-but-2-ene and trans-but-2-ene.</li>
</ul>

<div class="tip"><p><strong>From name to structure.</strong> Decode the name in three steps: the <strong>stem</strong> gives the length of the chain, <span class="chem">&ndash;ene</span> gives the C=C, and the <strong>number</strong> before <span class="chem">&ndash;ene</span> tells you which carbon the double bond starts at. For hex-2-ene, draw a six-carbon chain and place the double bond between C2 and C3.</p></div>
`
      },

      {
        id: "alkene-reactivity",
        title: "Why alkenes are reactive",
        html: `
<p>The π bond is weaker than the σ bond and its electrons are exposed above and below the molecular plane. The C=C bond is therefore an <strong>electron-rich region</strong>, which attracts electron-deficient species called electrophiles. Most reactions of alkenes are <strong>electrophilic additions</strong> in which the π bond is opened and two new σ bonds are formed.</p>

<p>By contrast, the C–C single bond in an alkane is a σ bond only. Alkanes have no π electron density and are not attacked by electrophiles.</p>
`
      },

      {
        id: "alkene-properties",
        title: "Physical properties of alkenes",
        html: `
<ul>
<li>Alkenes are non-polar, so they are insoluble in water but soluble in organic solvents.</li>
<li>They have low boiling points that increase with chain length as London dispersion forces become stronger.</li>
<li>cis and trans isomers have different shapes and therefore different physical properties (see the next section).</li>
</ul>

<div class="note"><p><strong>Key contrast.</strong> Alkanes are saturated (only single bonds) and do not decolourise bromine water in the dark. Alkenes are unsaturated (contain a C=C bond) and decolourise bromine water rapidly in the dark.</p></div>
`
      },

      {
        id: "alkene-structural-isomerism",
        title: "Structural isomerism of alkenes",
        html: `
<p>Alkenes show the same three types of structural isomerism as other organic families, plus geometric (cis–trans) isomerism.</p>

<h4>Structural isomerism</h4>
<ul>
<li><strong>Chain isomerism:</strong> different carbon skeletons. For example, C<sub>4</sub>H<sub>8</sub> can be but-1-ene (straight chain) or 2-methylpropene (branched).</li>
<li><strong>Position isomerism:</strong> the C=C is in a different position. But-1-ene, CH<sub>2</sub>=CHCH<sub>2</sub>CH<sub>3</sub>, and but-2-ene, CH<sub>3</sub>CH=CHCH<sub>3</sub>, are position isomers.</li>
<li><strong>Functional group isomerism:</strong> the same molecular formula can form a different functional group. For example, propene, CH<sub>3</sub>CH=CH<sub>2</sub>, and cyclopropane, C<sub>3</sub>H<sub>6</sub>, are isomers (ring-chain isomerism).</li>
</ul>
`
      },

      {
        id: "alkene-geometric-isomerism",
        title: "Geometric (cis–trans) isomerism in alkenes",
        html: `
<h4>Geometric (cis–trans) isomerism</h4>
<p>Geometric isomerism arises from the restricted rotation about the C=C bond. It is possible only when <strong>each carbon of the double bond is bonded to two different atoms or groups</strong>.</p>
<ul>
<li><strong>cis:</strong> the two identical groups are on the <em>same</em> side of the double bond.</li>
<li><strong>trans:</strong> the two identical groups are on <em>opposite</em> sides of the double bond.</li>
</ul>
<p>But-2-ene, CH<sub>3</sub>CH=CHCH<sub>3</sub>, shows cis–trans isomerism. But-1-ene does not: its terminal carbon is bonded to two identical hydrogen atoms. Propene does not show cis–trans isomerism for the same reason.</p>

<figure class="diagram">
  {{svg:cis-trans}}
  <figcaption>cis and trans isomers: the same groups lie on the same side in the cis isomer and on opposite sides in the trans isomer.</figcaption>
</figure>

<h4>Cyclic compounds</h4>
<p>Rings also restrict rotation. For example, 1,2-dimethylcyclopropane has cis and trans isomers: in the cis isomer the two methyl groups are on the same side of the ring, and in the trans isomer they are on opposite sides. You should be able to recognise cis–trans isomerism in cyclic compounds from a displayed or skeletal formula.</p>

<h4>Physical properties of cis and trans isomers</h4>
<p>The trans isomer is usually more symmetrical and packs more closely in the solid, so it often has a higher melting point. The cis isomer is often polar and may have a higher boiling point. For example, cis-but-2-ene boils at about 3.7 °C and trans-but-2-ene at about 0.9 °C. The two isomers also have different shapes and different interactions with biological molecules.</p>

<div class="tip"><p><strong>Exam technique.</strong> To decide whether an alkene shows cis–trans isomerism, locate the C=C, then check each double-bonded carbon separately. If either carbon carries two identical groups, answer "no". Otherwise draw the cis and trans arrangements.</p></div>
`
      },

      {
        id: "alkene-elimination",
        title: "Elimination of HX from a halogenoalkane",
        html: `
<p>You need three routes to alkenes: elimination of a hydrogen halide from a halogenoalkane, dehydration of an alcohol, and cracking of a longer-chain alkane.</p>

<h4>1. Elimination of HX from a halogenoalkane</h4>
<div class="eq">CH<sub>3</sub>CH<sub>2</sub>Br + NaOH → CH<sub>2</sub>=CH<sub>2</sub> + NaBr + H<sub>2</sub>O</div>
<p><strong>Reagents:</strong> sodium hydroxide dissolved in <strong>ethanol</strong> (ethanolic NaOH); the halogenoalkane.<br>
<strong>Conditions:</strong> heat, usually under reflux.<br>
<strong>Observation:</strong> a colourless gas is evolved; it decolourises bromine water (it is ethene).</p>
<p>The hydroxide ion acts as a <strong>base</strong>: it removes a hydrogen atom from the carbon next to the carbon bearing the halogen, the C–Br bond breaks and a C=C bond forms. The reaction is an <strong>elimination</strong> of hydrogen bromide (dehydrohalogenation).</p>

<div class="warn"><p><strong>Solvent matters!</strong> With <em>ethanolic</em> NaOH, elimination dominates and an alkene is formed. With <em>aqueous</em> NaOH, nucleophilic substitution dominates and an alcohol is formed. Always quote the solvent in your answer.</p></div>
`
      },

      {
        id: "alkene-dehydration",
        title: "Dehydration of an alcohol",
        html: `
<div class="eq">CH<sub>3</sub>CH<sub>2</sub>OH → CH<sub>2</sub>=CH<sub>2</sub> + H<sub>2</sub>O</div>
<p><strong>Reagents:</strong> ethanol; concentrated sulfuric acid, concentrated phosphoric acid, or aluminium oxide.<br>
<strong>Conditions:</strong> heat. With concentrated H<sub>2</sub>SO<sub>4</sub>, heat to about 170 °C; with Al<sub>2</sub>O<sub>3</sub> catalyst, heat to about 300 °C.<br>
<strong>Observation:</strong> a colourless gas is evolved and collected over water; it decolourises bromine water.</p>
<p>This is an <strong>elimination</strong> reaction: H and OH are removed from adjacent carbon atoms, forming water and leaving a C=C bond. It is called <strong>dehydration</strong> because a molecule of water is lost.</p>
`
      },

      {
        id: "alkene-cracking",
        title: "Cracking of a longer-chain alkane",
        html: `
<div class="eq">C<sub>10</sub>H<sub>22</sub> → C<sub>5</sub>H<sub>12</sub> + C<sub>5</sub>H<sub>10</sub></div>
<p><strong>Reagents:</strong> a longer-chain alkane.<br>
<strong>Conditions:</strong> heat with an Al<sub>2</sub>O<sub>3</sub> catalyst (catalytic cracking), or high temperature and pressure.<br>
<strong>Observation:</strong> a mixture of gases and liquids is formed; the gaseous alkene decolourises bromine water.</p>

<table class="data">
<caption>Preparing alkenes — summary of reagents, conditions and observations</caption>
<thead><tr><th>Route</th><th>Reagents</th><th>Conditions</th><th>Observation</th><th>Example product</th></tr></thead>
<tbody>
<tr><th scope="row">Elimination of HX</th><td>Halogenoalkane + NaOH in ethanol</td><td>Heat (reflux)</td><td>Colourless gas evolved; decolourises bromine water</td><td>CH<sub>3</sub>CH<sub>2</sub>Br → CH<sub>2</sub>=CH<sub>2</sub></td></tr>
<tr><th scope="row">Dehydration of an alcohol</th><td>Alcohol + concentrated H<sub>2</sub>SO<sub>4</sub> (or Al<sub>2</sub>O<sub>3</sub>)</td><td>Heat (170 °C with H<sub>2</sub>SO<sub>4</sub>; 300 °C with Al<sub>2</sub>O<sub>3</sub>)</td><td>Colourless gas evolved; decolourises bromine water</td><td>CH<sub>3</sub>CH<sub>2</sub>OH → CH<sub>2</sub>=CH<sub>2</sub></td></tr>
<tr><th scope="row">Cracking</th><td>Longer-chain alkane + Al<sub>2</sub>O<sub>3</sub></td><td>Heat; or high temperature and pressure</td><td>Gas evolved; decolourises bromine water</td><td>C<sub>10</sub>H<sub>22</sub> → C<sub>5</sub>H<sub>12</sub> + C<sub>5</sub>H<sub>10</sub></td></tr>
</tbody>
</table>

<div class="note"><p><strong>Distinguish the reactions.</strong> Both the halogenoalkane and the alcohol route are <em>eliminations</em>: a small molecule (HX or H<sub>2</sub>O) is removed from one reactant. Cracking breaks a long carbon chain into two smaller molecules.</p></div>
`
      },

      {
        id: "alkene-addition-hydrogen",
        title: "Addition of hydrogen (hydrogenation)",
        html: `
<div class="eq">CH<sub>2</sub>=CH<sub>2</sub> + H<sub>2</sub> → CH<sub>3</sub>CH<sub>3</sub></div>
<p>This reaction is the basis of the industrial hardening of unsaturated vegetable oils to make margarine: the double bonds in the oil are partly hydrogenated, making the product more solid.</p>
`
      },

      {
        id: "alkene-addition-steam",
        title: "Addition of steam (hydration)",
        html: `
<div class="eq">CH<sub>2</sub>=CH<sub>2</sub> + H<sub>2</sub>O(g) → CH<sub>3</sub>CH<sub>2</sub>OH</div>
<p>With propene, two products are possible:</p>
<div class="eq">CH<sub>3</sub>CH=CH<sub>2</sub> + H<sub>2</sub>O(g) → CH<sub>3</sub>CH(OH)CH<sub>3</sub> (propan-2-ol, major) + CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>OH (propan-1-ol, minor)</div>
<p>This is the industrial route to ethanol and propan-2-ol. It is an electrophilic addition of H<sub>2</sub>O, catalysed by phosphoric acid.</p>
`
      },

      {
        id: "alkene-addition-hx",
        title: "Addition of hydrogen halides (HX)",
        html: `
<div class="eq">CH<sub>3</sub>CH=CH<sub>2</sub> + HBr → CH<sub>3</sub>CHBrCH<sub>3</sub> (major) + CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>Br (minor)</div>
<p>Ethene reacts with HBr to give bromoethane:</p>
<div class="eq">CH<sub>2</sub>=CH<sub>2</sub> + HBr → CH<sub>3</sub>CH<sub>2</sub>Br</div>
<p>When the alkene is unsymmetrical, two products are possible. The <strong>major product</strong> is predicted by Markovnikov's rule (see the next section).</p>
`
      },

      {
        id: "alkene-addition-halogens",
        title: "Addition of halogens",
        html: `
<div class="eq">CH<sub>2</sub>=CH<sub>2</sub> + Br<sub>2</sub> → CH<sub>2</sub>BrCH<sub>2</sub>Br</div>
<p>The product is 1,2-dibromoethane. The reaction happens rapidly at room temperature in the dark, and it is the basis of the bromine water test for a C=C bond.</p>

<div class="note"><p><strong>All four reactions are additions.</strong> The π bond is lost and two new σ bonds are formed; no other product is produced. For ethene there is only one possible product. For an unsymmetrical alkene such as propene, one product is major and the other is minor.</p></div>
`
      },

      {
        id: "alkene-mechanism-hbr",
        title: "Mechanism: HBr with propene",
        html: `
<p>You must be able to describe the mechanism of electrophilic addition using two examples: <strong>hydrogen bromide with propene</strong> and <strong>bromine with ethene</strong>. Curly arrows show the movement of electron pairs.</p>

<h4>HBr + propene</h4>
<p><strong>Step 1.</strong> The electron-rich π bond attacks the partially positive hydrogen atom of HBr (the electrophile). The H–Br bond breaks heterolytically, and a carbocation intermediate is formed.</p>
<div class="eq">CH<sub>3</sub>CH=CH<sub>2</sub> + Hδ+–Brδ− → CH<sub>3</sub>C<sup>+</sup>HCH<sub>3</sub> + Br<sup>−</sup></div>
<p>The curly arrow starts at the C=C bond and points to the hydrogen atom; a second arrow goes from the H–Br bond to Br. The positive charge sits on the middle carbon, giving a <strong>secondary carbocation</strong>.</p>

<p><strong>Step 2.</strong> The bromide ion, acting as a nucleophile, uses its lone pair to attack the positively charged carbon. A new C–Br bond forms.</p>
<div class="eq">CH<sub>3</sub>C<sup>+</sup>HCH<sub>3</sub> + Br<sup>−</sup> → CH<sub>3</sub>CHBrCH<sub>3</sub></div>
<p>The product is <strong>2-bromopropane</strong>. A small amount of 1-bromopropane is also formed by attack at the end carbon, but the secondary carbocation is more stable, so 2-bromopropane is the major product.</p>

<figure class="diagram">
  {{svg:electrophilic-addition-hbr}}
  <figcaption>Electrophilic addition of HBr to propene: the π bond attacks Hδ+, a secondary carbocation forms, then Br− attacks to give 2-bromopropane.</figcaption>
</figure>
`
      },

      {
        id: "alkene-mechanism-br2",
        title: "Mechanism: Br2 with ethene",
        html: `
<h4>Br<sub>2</sub> + ethene</h4>
<p><strong>Step 1.</strong> As a bromine molecule approaches the π electron cloud, its electron distribution becomes polarised: one bromine becomes δ+ and the other δ−. The π bond attacks the Brδ+ atom, and a cyclic <strong>bromonium ion</strong> intermediate forms while a bromide ion is released.</p>
<p><strong>Step 2.</strong> The bromide ion attacks one of the carbons of the bromonium ion from the side opposite the bromine atom. The three-membered ring opens and a new C–Br bond forms.</p>
<div class="eq">CH<sub>2</sub>=CH<sub>2</sub> + Br<sub>2</sub> → CH<sub>2</sub>BrCH<sub>2</sub>Br</div>
<p>The product is <strong>1,2-dibromoethane</strong>. Both carbons end up bonded to one bromine atom; the two bromine atoms add from opposite faces of the double bond (anti addition).</p>

<figure class="diagram">
  {{svg:electrophilic-addition-br2}}
  <figcaption>Electrophilic addition of bromine to ethene: polarisation of Br<sub>2</sub> gives a bromonium ion, then Br<sup>−</sup> attacks from the opposite face to give 1,2-dibromoethane.</figcaption>
</figure>

<h4>Curly-arrow checklist</h4>
<ul>
<li>Start the arrow at the source of the electron pair: the <strong>C=C bond</strong> (for the first step) or a <strong>lone pair on Br<sup>−</sup></strong> (for the second step).</li>
<li>Point the arrow at the atom that is being attacked: Hδ+ in HBr, or the positively charged carbon of the carbocation.</li>
<li>Show the heterolytic breaking of the H–Br bond: an arrow from the bond to Br.</li>
<li>Show the charge on the carbocation intermediate and on the bromide ion.</li>
<li>Do not forget the lone pair and the negative charge on the halide ion.</li>
</ul>

<div class="tip"><p><strong>Marks are for the mechanism, not just the product.</strong> In an exam, draw the carbocation (or bromonium ion) intermediate, label the curly arrows, and state which species is the electrophile and which is the nucleophile.</p></div>
`
      },

      {
        id: "markovnikov",
        title: "Carbocation stability and Markovnikov's rule",
        html: `

<p>When an unsymmetrical alkene such as propene reacts with a hydrogen halide, two products are possible. The major product is predicted by <span class="term">Markovnikov's rule</span>:</p>

<div class="note"><p><strong>Markovnikov's rule.</strong> In the electrophilic addition of HX to an unsymmetrical alkene, the hydrogen atom adds to the carbon atom that is already bonded to more hydrogen atoms. The halogen adds to the other carbon atom.</p></div>

<p>Another way to say it: "the rich get richer". For propene, CH<sub>3</sub>CH=CH<sub>2</sub>, the hydrogen adds to C1 (the end carbon with two H atoms) to give 2-bromopropane as the major product.</p>

<h4>The reason: carbocation stability</h4>
<p>The reaction goes through a carbocation intermediate. The more stable the carbocation, the lower the activation energy needed to form it, and the more likely that pathway is. The order of stability is:</p>

<div class="eq">tertiary carbocation &gt; secondary carbocation &gt; primary carbocation &gt; methyl carbocation</div>

<p><strong>Why?</strong> Alkyl groups are electron-donating by the <strong>positive inductive effect</strong>. They push electron density towards the positively charged carbon through the σ bonds, spreading the positive charge over a larger area and stabilising the ion. The more alkyl groups attached to the C<sup>+</sup>, the more stable the carbocation.</p>

<ul>
<li>A <strong>tertiary</strong> carbocation has three alkyl groups attached to C<sup>+</sup>: R<sub>3</sub>C<sup>+</sup>.</li>
<li>A <strong>secondary</strong> carbocation has two alkyl groups: R<sub>2</sub>CH<sup>+</sup>.</li>
<li>A <strong>primary</strong> carbocation has one alkyl group: RCH<sub>2</sub><sup>+</sup>.</li>
<li>The <strong>methyl</strong> carbocation, CH<sub>3</sub><sup>+</sup>, has none and is the least stable.</li>
</ul>

<figure class="diagram">
  {{svg:carbocation-stability}}
  <figcaption>Carbocation stability increases from primary to secondary to tertiary because of the electron-donating positive inductive effect of alkyl groups.</figcaption>
</figure>

<h4>Applying the rule to propene + HBr</h4>
<table class="data">
<caption>Which carbocation forms from propene?</caption>
<thead><tr><th>Addition</th><th>Carbocation formed</th><th>Type</th><th>Product</th><th>Amount</th></tr></thead>
<tbody>
<tr><td>H adds to C1 (CH<sub>2</sub> end)</td><td>CH<sub>3</sub>C<sup>+</sup>HCH<sub>3</sub></td><td>Secondary</td><td>2-bromopropane</td><td>Major</td></tr>
<tr><td>H adds to C2 (CH end)</td><td>CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub><sup>+</sup></td><td>Primary</td><td>1-bromopropane</td><td>Minor</td></tr>
</tbody>
</table>

<p>Because the secondary carbocation is more stable, the pathway leading to 2-bromopropane has a lower activation energy, so 2-bromopropane is the major product.</p>

<h4>Further examples</h4>
<ul>
<li>2-methylpropene + HBr → <strong>2-bromo-2-methylpropane</strong> (via a tertiary carbocation).</li>
<li>But-1-ene + HBr → <strong>2-bromobutane</strong> (secondary carbocation) as the major product.</li>
<li>Propene + steam (H<sub>3</sub>PO<sub>4</sub>) → <strong>propan-2-ol</strong> as the major product, because the same secondary carbocation is involved.</li>
</ul>

<div class="tip"><p><strong>Exam tip.</strong> State the rule, identify the two possible carbocations, compare their stability using the positive inductive effect, then name the major product. Never just quote "Markovnikov's rule" without explaining it.</p></div>

`
      },

      {
        id: "oxidation",
        title: "Oxidation of alkenes",
        html: `

<p>Alkenes are oxidised by acidified potassium manganate(VII), KMnO<sub>4</sub>. The product depends on the conditions: cold dilute KMnO<sub>4</sub> gives a diol, while hot concentrated KMnO<sub>4</sub> cleaves the C=C bond completely.</p>

<h4>Cold, dilute, acidified KMnO<sub>4</sub> — a diol</h4>
<div class="eq">CH<sub>2</sub>=CH<sub>2</sub> + [O] + H<sub>2</sub>O → HOCH<sub>2</sub>CH<sub>2</sub>OH</div>
<p><strong>Reagents:</strong> cold, dilute, acidified KMnO<sub>4</sub> (with dilute H<sub>2</sub>SO<sub>4</sub>).<br>
<strong>Conditions:</strong> room temperature, shake gently.<br>
<strong>Observation:</strong> the purple colour of KMnO<sub>4</sub> is discharged (decolourised).</p>
<p>The product is a <strong>diol</strong> (two –OH groups on adjacent carbon atoms). For ethene the product is ethane-1,2-diol. This reaction is the <strong>Baeyer test</strong> for a C=C bond: the purple colour disappears.</p>

<h4>Hot, concentrated, acidified KMnO<sub>4</sub> — cleavage</h4>
<p>Under vigorous conditions the C=C bond is completely broken. The product formed from each carbon depends on how many hydrogen atoms that carbon carries:</p>

<table class="data">
<caption>Products from the oxidative cleavage of a C=C bond</caption>
<thead><tr><th>Groups attached to the alkene carbon</th><th>Product from that carbon</th><th>Example</th></tr></thead>
<tbody>
<tr><th scope="row">Two alkyl groups (no H)</th><td>Ketone</td><td>(CH<sub>3</sub>)<sub>2</sub>C= → (CH<sub>3</sub>)<sub>2</sub>C=O (propanone)</td></tr>
<tr><th scope="row">One H and one alkyl group</th><td>Aldehyde, which is oxidised further to a carboxylic acid</td><td>CH<sub>3</sub>CH= → CH<sub>3</sub>COOH (ethanoic acid)</td></tr>
<tr><th scope="row">Two H atoms</th><td>Carbon dioxide and water</td><td>CH<sub>2</sub>= → CO<sub>2</sub> + H<sub>2</sub>O</td></tr>
</tbody>
</table>

<p><strong>Reagents:</strong> hot, concentrated, acidified KMnO<sub>4</sub>.<br>
<strong>Conditions:</strong> heat.<br>
<strong>Observation:</strong> the purple colour fades; if a terminal =CH<sub>2</sub> group is present, colourless CO<sub>2</sub> gas is given off and turns limewater milky.</p>

<h4 class="worked-example">Worked examples</h4>
<ul>
<li>CH<sub>3</sub>CH=CH<sub>2</sub> → CH<sub>3</sub>COOH + CO<sub>2</sub> (ethanoic acid and carbon dioxide).</li>
<li>CH<sub>3</sub>CH=CHCH<sub>3</sub> → 2CH<sub>3</sub>COOH (two molecules of ethanoic acid).</li>
<li>(CH<sub>3</sub>)<sub>2</sub>C=CHCH<sub>3</sub> → (CH<sub>3</sub>)<sub>2</sub>C=O + CH<sub>3</sub>COOH (propanone and ethanoic acid).</li>
</ul>

<h4>Finding the position of the double bond</h4>
<p>Oxidative cleavage is used to locate the C=C in an unknown alkene: identify the products, then join the carbonyl carbon atoms back together with a C=C bond.</p>
<p><strong class="worked-example-label">Worked example:</strong> an alkene of molecular formula C<sub>5</sub>H<sub>10</sub> gives ethanoic acid and propanone on hot concentrated oxidation. The two fragments are CH<sub>3</sub>COOH and (CH<sub>3</sub>)<sub>2</sub>C=O. Joining the carbonyl carbons gives (CH<sub>3</sub>)<sub>2</sub>C=CHCH<sub>3</sub>, which is <strong>2-methylbut-2-ene</strong>.</p>

<div class="note"><p><strong>Remember the difference.</strong> Cold dilute KMnO<sub>4</sub> → diol (the C–C bond stays intact). Hot concentrated KMnO<sub>4</sub> → cleavage products (ketone, carboxylic acid or CO<sub>2</sub>).</p></div>

`
      },

      {
        id: "bromine-test",
        title: "The bromine water test",
        html: `

<p>Aqueous bromine (<strong>bromine water</strong>) is used to show the presence of a C=C bond. Bromine water is orange-brown.</p>

<h4>Procedure and result</h4>
<p>Add bromine water to the sample and shake at room temperature in the dark. An alkene reacts rapidly by electrophilic addition and the orange-brown colour is <strong>discharged</strong> (decolourised). An alkane does not react in the dark, so the colour remains.</p>

<div class="eq">CH<sub>2</sub>=CH<sub>2</sub> + Br<sub>2</sub> → CH<sub>2</sub>BrCH<sub>2</sub>Br</div>

<p><strong>Reagents:</strong> bromine water, Br<sub>2</sub>(aq), and the alkene.<br>
<strong>Conditions:</strong> room temperature, no catalyst or UV light needed; shake.<br>
<strong>Observation:</strong> the orange-brown colour is discharged rapidly; the product is colourless.</p>

<h4>Why it works</h4>
<p>The reaction is electrophilic addition of bromine across the C=C bond, giving a dibromoalkane. The π bond is broken, so the unsaturated molecule loses the orange-brown bromine. Alkanes have no π bond and cannot react this way in the dark.</p>

<h4>Bromine water versus acidified KMnO<sub>4</sub></h4>
<table class="data">
<caption>Two tests for a C=C bond</caption>
<thead><tr><th>Test</th><th>Reagent</th><th>Positive result for an alkene</th><th>Reaction type</th></tr></thead>
<tbody>
<tr><th scope="row">Bromine water test</th><td>Orange-brown Br<sub>2</sub>(aq), room temperature</td><td>Orange-brown colour is discharged</td><td>Electrophilic addition</td></tr>
<tr><th scope="row">Baeyer test</th><td>Purple, cold, dilute, acidified KMnO<sub>4</sub></td><td>Purple colour is discharged; a diol forms</td><td>Oxidation</td></tr>
</tbody>
</table>

<div class="note"><p><strong>Exam point.</strong> Bromine water decolourisation is a test for a C=C bond, not for a specific alkene. The reaction needs no UV light and is much faster than the free-radical substitution of an alkane.</p></div>

`
      },

      {
        id: "polymerisation",
        title: "Addition polymerisation: a first look",
        html: `

<p>Alkenes can join together in a chain to form a polymer. In <strong>addition polymerisation</strong>, the π bond of each monomer opens and the monomers link together without the loss of any atoms.</p>

<div class="eq">n CH<sub>2</sub>=CH<sub>2</sub> → –(CH<sub>2</sub>–CH<sub>2</sub>)<sub>n</sub>–</div>
<p style="text-align:center"><em>ethene → poly(ethene)</em></p>

<p><strong>Reagents:</strong> the alkene monomer (ethene, CH<sub>2</sub>=CH<sub>2</sub>).<br>
<strong>Conditions:</strong> heat and high pressure with a catalyst (for ethene, a Ziegler–Natta catalyst is used).<br>
<strong>Observation:</strong> the colourless gaseous monomer is converted into a white, waxy solid polymer.</p>

<div class="eq">n CH<sub>2</sub>=CHCH<sub>3</sub> → –(CH<sub>2</sub>–CH(CH<sub>3</sub>))<sub>n</sub>–</div>
<p style="text-align:center"><em>propene → poly(propene)</em></p>

<p>Poly(ethene) is used for bags, bottles and plastic film. Poly(propene) is used for ropes, containers and carpets. The full rules for drawing repeat units and identifying monomers are given in <strong>Chapter 4: Polymerisation</strong>.</p>

<div class="note"><p><strong>Link the topics.</strong> The C=C bond that makes an alkene react with bromine and with HBr is the same bond that opens during addition polymerisation. Addition polymerisation is therefore another addition reaction of alkenes.</p></div>

`
      },

      {
        id: "summary",
        title: "Alkenes: reaction summary and check",
        html: `

<table class="data">
<caption>All the alkene reactions you need for 9701</caption>
<thead><tr><th>Reaction</th><th>Reagents</th><th>Conditions</th><th>Observation</th></tr></thead>
<tbody>
<tr><th scope="row">Hydrogenation</th><td>H<sub>2</sub>(g), Ni or Pt catalyst</td><td>Heat</td><td>No visible change; exothermic; alkane formed</td></tr>
<tr><th scope="row">Hydration</th><td>H<sub>2</sub>O(g), H<sub>3</sub>PO<sub>4</sub> catalyst</td><td>300 °C, 60–70 atm</td><td>No colour change; liquid alcohol forms on cooling</td></tr>
<tr><th scope="row">Addition of HX</th><td>HX(g), e.g. HBr</td><td>Room temperature</td><td>Colourless product; white fumes with moist air</td></tr>
<tr><th scope="row">Addition of halogen</th><td>Br<sub>2</sub> (bromine water)</td><td>Room temperature, dark</td><td>Orange-brown colour discharged</td></tr>
<tr><th scope="row">Cold dilute oxidation</th><td>Cold dilute acidified KMnO<sub>4</sub></td><td>Room temperature</td><td>Purple colour discharged; diol formed</td></tr>
<tr><th scope="row">Hot concentrated oxidation</th><td>Hot concentrated acidified KMnO<sub>4</sub></td><td>Heat</td><td>Purple colour fades; C=C cleaved; CO<sub>2</sub> if terminal =CH<sub>2</sub></td></tr>
<tr><th scope="row">Addition polymerisation</th><td>Alkene monomer, catalyst</td><td>Heat, high pressure</td><td>Gas converted to a white solid polymer</td></tr>
</tbody>
</table>

<h4>Check yourself</h4>
<ol>
<li>Write the equation for the reaction of propene with steam and name the major product.</li>
<li>Explain why propene reacts with HBr to give 2-bromopropane as the major product.</li>
<li>What is observed when ethene is bubbled through bromine water?</li>
<li>Name the product of reacting but-2-ene with cold dilute acidified KMnO<sub>4</sub>.</li>
<li>An alkene C<sub>5</sub>H<sub>10</sub> gives propanone and ethanoic acid on hot concentrated oxidation. Identify the alkene.</li>
</ol>

<div class="note"><p><strong>Answers.</strong> 1. CH<sub>3</sub>CH=CH<sub>2</sub> + H<sub>2</sub>O(g) → CH<sub>3</sub>CH(OH)CH<sub>3</sub>; propan-2-ol. 2. H adds to the terminal carbon to give the more stable secondary carbocation CH<sub>3</sub>C<sup>+</sup>HCH<sub>3</sub>; the positive inductive effect of two alkyl groups stabilises it more than the primary carbocation. 3. The orange-brown colour is discharged rapidly (addition of bromine). 4. Butane-2,3-diol. 5. 2-methylbut-2-ene, (CH<sub>3</sub>)<sub>2</sub>C=CHCH<sub>3</sub>.</p></div>

`
      }
    ]
  });
})();
