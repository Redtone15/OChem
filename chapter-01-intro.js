/* ==========================================================================
   CIE 9701 · AS Organic Chemistry — Chapter 1
   Introduction to Organic Chemistry
   Plain script: pushes one chapter object onto window.OCHEM.chapters.
   Covers syllabus Topics 13.1–13.4.
   ========================================================================== */
(function () {
  'use strict';

  window.OCHEM = window.OCHEM || {};
  window.OCHEM.chapters = window.OCHEM.chapters || [];

  window.OCHEM.chapters.push({
    id: 'intro',
    number: 1,
    title: 'Introduction to Organic Chemistry',
    sections: [
      /* ---------------------------------------------------------------- 1.1 */
      {
        id: 'organic-chemistry',
        title: 'Organic chemistry and hydrocarbons',
        html: `
<p><span class="term">Organic chemistry</span> is the study of the compounds of carbon. Carbon forms four strong covalent bonds and can bond to itself to make chains and rings, so there are millions of organic compounds. Simple carbon compounds such as carbon dioxide, carbonates and hydrogencarbonates are usually treated as inorganic.</p>

<p>A <span class="term">hydrocarbon</span> is a compound made up of carbon and hydrogen atoms only. <strong>Alkanes</strong> are simple hydrocarbons: they contain only C–C and C–H single bonds and have no functional group. <strong>Alkenes</strong> contain a C=C double bond and are the second hydrocarbon family in this course.</p>

<h4>Carbon skeletons</h4>
<ul>
<li><strong>Straight-chain (unbranched):</strong> the carbon atoms form one continuous chain, e.g. butane, CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>CH<sub>3</sub>.</li>
<li><strong>Branched:</strong> the chain carries one or more side branches, e.g. 2-methylpropane, CH<sub>3</sub>CH(CH<sub>3</sub>)CH<sub>3</sub>.</li>
<li><strong>Cyclic:</strong> the carbon atoms form a ring, e.g. cyclohexane, C<sub>6</sub>H<sub>12</sub>.</li>
</ul>

<h4>Functional groups</h4>
<p>A <span class="term">functional group</span> is an atom or group of atoms that gives a family of organic compounds its characteristic chemical and physical properties. The functional group is the reactive part of the molecule: alkanes have no functional group, which is why they are relatively unreactive, while alkenes react at their C=C bond.</p>

<table class="data">
<caption>The two hydrocarbon families you meet first</caption>
<thead>
<tr><th>Family</th><th>Bonding</th><th>General formula</th><th>Characteristic reactivity</th></tr>
</thead>
<tbody>
<tr><th scope="row">Alkanes</th><td>Only C–C and C–H single bonds; <strong>saturated</strong></td><td>C<sub>n</sub>H<sub>2n+2</sub></td><td>Unreactive; burn in oxygen; free-radical substitution with halogens in UV light</td></tr>
<tr><th scope="row">Alkenes</th><td>Contains a C=C double bond; <strong>unsaturated</strong></td><td>C<sub>n</sub>H<sub>2n</sub></td><td>Reactive at the C=C bond; electrophilic addition and addition polymerisation</td></tr>
</tbody>
</table>

<h4>Why carbon?</h4>
<ul>
<li>Carbon has four valence electrons, so it forms four covalent bonds.</li>
<li>Carbon atoms bond strongly to each other, giving chains and rings of almost any length.</li>
<li>Carbon can form single, double and triple bonds, so the same atoms can be joined in many different ways.</li>
<li>The shape around carbon can be tetrahedral (sp<sup>3</sup>), trigonal planar (sp<sup>2</sup>) or linear (sp) — see the section on shapes and bonds.</li>
</ul>

<div class="note"><p><strong>Exam point.</strong> Learn the exact wording: a hydrocarbon contains <em>carbon and hydrogen only</em>. A compound such as ethanol, C<sub>2</sub>H<sub>5</sub>OH, is organic but is <em>not</em> a hydrocarbon because it also contains oxygen.</p></div>
`
      },

      /* ---------------------------------------------------------------- 1.2 */
      {
        id: 'formulas',
        title: 'Formulas of organic molecules',
        html: `
<p>You must be able to interpret, use and convert between the different ways of writing an organic formula, and to count atoms from a drawing.</p>

<table class="data">
<caption>Ways of representing an organic molecule (butane is used as the example)</caption>
<thead>
<tr><th>Type of formula</th><th>What it shows</th><th>Example</th></tr>
</thead>
<tbody>
<tr><th scope="row">General formula</th><td>The formula that applies to every member of a homologous series</td><td>C<sub>n</sub>H<sub>2n+2</sub> for alkanes</td></tr>
<tr><th scope="row">Molecular formula</th><td>The actual number of atoms of each element in one molecule</td><td>C<sub>4</sub>H<sub>10</sub></td></tr>
<tr><th scope="row">Empirical formula</th><td>The simplest whole-number ratio of the atoms</td><td>C<sub>2</sub>H<sub>5</sub></td></tr>
<tr><th scope="row">Structural formula</th><td>The order in which the atoms are joined, without showing every bond</td><td>CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>CH<sub>3</sub></td></tr>
<tr><th scope="row">Displayed formula</th><td>Every atom and every covalent bond is shown</td><td>See the diagram below</td></tr>
<tr><th scope="row">Skeletal formula</th><td>The carbon skeleton drawn as lines; C–H bonds and the H atoms attached to carbon are left out</td><td>A zig-zag line of four vertices</td></tr>
<tr><th scope="row">3D displayed formula</th><td>A displayed formula that shows the spatial arrangement using wedge and dashed bonds</td><td>Wedge = towards you, dash = away from you</td></tr>
</tbody>
</table>

<h4>Compare the three ways of drawing ethane</h4>
<p>Switch between the tabs to see the same molecule, ethane (C<sub>2</sub>H<sub>6</sub>), written in each way. Only the <strong>3D displayed formula</strong> shows the shape in space.</p>

<div class="formula-tabs" data-formula-tabs>
  <div class="formula-tablist" role="tablist" aria-label="Ethane written as a displayed, structural or 3D displayed formula">
    <button class="formula-tab" type="button" role="tab" id="formula-tab-displayed" aria-controls="formula-panel-displayed" aria-selected="true" tabindex="0" data-formula-tab="displayed">Displayed formula</button>
    <button class="formula-tab" type="button" role="tab" id="formula-tab-structural" aria-controls="formula-panel-structural" aria-selected="false" tabindex="-1" data-formula-tab="structural">Structural formula</button>
    <button class="formula-tab" type="button" role="tab" id="formula-tab-3d" aria-controls="formula-panel-3d" aria-selected="false" tabindex="-1" data-formula-tab="3d">3D displayed formula</button>
  </div>

  <div class="formula-panel" id="formula-panel-displayed" role="tabpanel" aria-labelledby="formula-tab-displayed" data-formula-panel="displayed">
    <div class="formula-stage">{{svg:formula-ethane-displayed}}</div>
    <div class="formula-info">
      <p><strong class="formula-info-lead">Displayed formula.</strong> Every atom and every covalent bond is drawn. All the bonds are plain lines, so the drawing is flat: it shows what is bonded to what, but not the shape in space.</p>
      <ul class="formula-points">
        <li><strong>Shows:</strong> every atom and every bond — here 6 × C–H and 1 × C–C.</li>
        <li><strong>Use it for:</strong> counting atoms and bonds, and drawing reaction mechanisms.</li>
      </ul>
    </div>
  </div>

  <div class="formula-panel" id="formula-panel-structural" role="tabpanel" aria-labelledby="formula-tab-structural" data-formula-panel="structural" hidden>
    <div class="formula-stage">{{svg:formula-ethane-structural}}</div>
    <div class="formula-info">
      <p><strong class="formula-info-lead">Structural formula.</strong> Shows the order in which the atoms are joined, without drawing every bond. Each CH<sub>3</sub> group is written as one unit, so the individual C–H bonds are not drawn; writing the two groups side by side shows the C–C link.</p>
      <ul class="formula-points">
        <li><strong>Shows:</strong> the carbon skeleton and the groups attached to it.</li>
        <li><strong>Use it for:</strong> naming compounds, spotting isomers and writing equations.</li>
      </ul>
    </div>
  </div>

  <div class="formula-panel" id="formula-panel-3d" role="tabpanel" aria-labelledby="formula-tab-3d" data-formula-panel="3d" hidden>
    <div class="formula-stage">{{svg:formula-ethane-3d}}</div>
    <div class="formula-info">
      <p><strong class="formula-info-lead">3D displayed formula.</strong> A displayed formula that also shows the shape in space. Each carbon is tetrahedral (109.5°): a solid wedge points towards you, a dashed wedge points away from you, and a plain line lies in the plane of the page.</p>
      <ul class="formula-points">
        <li><strong>Shows:</strong> every atom and bond, plus the 3D arrangement around each carbon.</li>
        <li><strong>Use it for:</strong> optical isomerism and any question that asks for the shape in space.</li>
      </ul>
    </div>
  </div>
</div>

<h4>Skeletal formula of ethane</h4>
<p>In a skeletal formula, ethane is simply a single line segment: the two ends represent the two carbon atoms, and their hydrogen atoms are understood.</p>

<h4>Reading a skeletal formula</h4>
<ul>
<li>Each <strong>end</strong> of a line and each <strong>corner/vertex</strong> is a carbon atom unless another atom is written there.</li>
<li>Carbon–hydrogen bonds are not drawn. Add enough hydrogen atoms to give every carbon four bonds in total.</li>
<li>Heteroatoms such as O, N, Cl and Br are shown, together with any H atoms bonded to them (for example –OH, –CHO, –COOH, –NH<sub>2</sub>).</li>
<li>A double bond is drawn as two parallel lines; a triple bond as three.</li>
</ul>

<h4 class="worked-example">Worked example: from a skeletal formula to molecular and empirical formulas</h4>
<p>A skeletal formula shows a five-carbon chain with a methyl branch on carbon 3 and an –OH group on carbon 2. The longest chain has five carbons, plus one methyl branch: <strong>6 C atoms</strong>. It is a saturated alcohol, so the molecular formula is C<sub>6</sub>H<sub>14</sub>O. The highest common factor of 6, 14 and 1 is 1, so the empirical formula is also C<sub>6</sub>H<sub>14</sub>O.</p>
<p>For ethanoic acid, CH<sub>3</sub>COOH, there are 2 C, 4 H and 2 O atoms: molecular formula C<sub>2</sub>H<sub>4</sub>O<sub>2</sub>. Dividing all subscripts by 2 gives the empirical formula CH<sub>2</sub>O.</p>

<h4 class="worked-example">Worked example: from a molecular formula to a structure</h4>
<p>For C<sub>4</sub>H<sub>10</sub>, the carbon skeleton could be a straight chain of four carbons (butane) or a chain of three carbons with a methyl branch (2-methylpropane). Both have the same molecular formula but different structural formulas — they are structural isomers.</p>

<div class="tip"><p><strong>Tip.</strong> When counting H atoms from a skeletal formula, go carbon by carbon: each carbon needs four bonds altogether, so H = 4 − (number of bonds already shown).</p></div>
`
      },

      /* ---------------------------------------------------------------- 1.3 */
      {
        id: 'functional-groups',
        title: 'Functional groups and homologous series',
        html: `
<p>A <span class="term">homologous series</span> is a family of organic compounds that have the same functional group and the same general formula. Members have similar chemical properties, and each member differs from the next by CH<sub>2</sub>.</p>

<h4>Features of a homologous series</h4>
<ul>
<li>All members have the <strong>same functional group</strong>.</li>
<li>They share the <strong>same general formula</strong>.</li>
<li>They have <strong>similar chemical properties</strong> — they take part in the same type of reaction.</li>
<li>Consecutive members differ by <strong>CH<sub>2</sub></strong> (relative molecular mass increases by 14).</li>
<li>They show a <strong>gradual trend in physical properties</strong> (for example, boiling point increases with chain length).</li>
<li>They can usually be made by similar methods.</li>
</ul>

<p>Chemical properties are governed by the functional group; physical properties change gradually as the chain gets longer. Branched isomers have lower boiling points than straight-chain isomers because their molecules cannot pack as closely.</p>

<h4>The functional groups you must know</h4>
<table class="data">
<caption>Functional groups, general formulas and examples (all examples are three-carbon compounds unless stated)</caption>
<thead>
<tr><th>Class</th><th>Functional group</th><th>General formula</th><th>Example</th></tr>
</thead>
<tbody>
<tr><th scope="row">Alkene</th><td>C=C double bond</td><td>C<sub>n</sub>H<sub>2n</sub></td><td>propene, CH<sub>2</sub>=CHCH<sub>3</sub></td></tr>
<tr><th scope="row">Halogenoalkane</th><td>Halogen atom –X (X = F, Cl, Br, I)</td><td>C<sub>n</sub>H<sub>2n+1</sub>X</td><td>1-chloropropane, CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>Cl</td></tr>
<tr><th scope="row">Alcohol</th><td>Hydroxyl –OH</td><td>C<sub>n</sub>H<sub>2n+1</sub>OH</td><td>propan-1-ol, CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>OH</td></tr>
<tr><th scope="row">Aldehyde</th><td>Carbonyl –CHO (the carbonyl carbon is bonded to H)</td><td>C<sub>n</sub>H<sub>2n</sub>O</td><td>propanal, CH<sub>3</sub>CH<sub>2</sub>CHO</td></tr>
<tr><th scope="row">Ketone</th><td>Carbonyl C=O bonded to two carbon atoms</td><td>C<sub>n</sub>H<sub>2n</sub>O</td><td>propanone, CH<sub>3</sub>COCH<sub>3</sub></td></tr>
<tr><th scope="row">Carboxylic acid</th><td>Carboxyl –COOH</td><td>C<sub>n</sub>H<sub>2n</sub>O<sub>2</sub></td><td>propanoic acid, CH<sub>3</sub>CH<sub>2</sub>COOH</td></tr>
<tr><th scope="row">Ester</th><td>Ester linkage –COO–</td><td>C<sub>n</sub>H<sub>2n</sub>O<sub>2</sub></td><td>methyl propanoate, CH<sub>3</sub>CH<sub>2</sub>COOCH<sub>3</sub></td></tr>
<tr><th scope="row">Primary amine</th><td>Amine –NH<sub>2</sub></td><td>C<sub>n</sub>H<sub>2n+3</sub>N</td><td>propylamine, CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>NH<sub>2</sub></td></tr>
<tr><th scope="row">Nitrile</th><td>Nitrile –C≡N</td><td>C<sub>n</sub>H<sub>2n−1</sub>N</td><td>propanenitrile, CH<sub>3</sub>CH<sub>2</sub>CN</td></tr>
</tbody>
</table>

<div class="note"><p><strong>Note.</strong> These general formulas assume one functional group and no other unsaturation. In a nitrile, the carbon of the –CN group is counted in n. In an ester, the two carbon-containing parts come from a carboxylic acid and an alcohol.</p></div>

<h4>Saturated and unsaturated</h4>
<ul>
<li><strong>Saturated</strong> compounds contain only single C–C bonds. They cannot add more atoms across a carbon–carbon bond. Alkanes are saturated.</li>
<li><strong>Unsaturated</strong> compounds contain at least one C=C or C≡C bond. They can undergo addition reactions because the π bond can open. Alkenes are unsaturated.</li>
</ul>

<h4>Physical properties and chain length</h4>
<ul>
<li>Hydrocarbons are non-polar and insoluble in water; they dissolve in organic solvents.</li>
<li>Alkanes and alkenes with short chains are gases at room temperature; longer chains are liquids and then solids.</li>
<li>Small alcohols are completely miscible with water because they form hydrogen bonds with water; solubility falls as the hydrocarbon part gets longer.</li>
</ul>

<div class="tip"><p><strong>Exam tip.</strong> When asked to explain a trend in boiling point, always name the force (London dispersion forces) and explain why it gets stronger: more electrons, larger surface area, stronger attraction between molecules.</p></div>
`
      },

      /* ---------------------------------------------------------------- 1.4 */
      {
        id: 'naming',
        title: 'Naming organic compounds',
        html: `
<p>Systematic (IUPAC) names are built from a stem, a suffix for the main functional group and prefixes for substituents. The syllabus covers aliphatic molecules with up to six carbon atoms (six plus six for esters, and straight chains only for esters and nitriles).</p>

<h4>Step-by-step method</h4>
<ol>
<li>Find the <strong>longest continuous carbon chain</strong> that contains the functional group. Use the stem for the number of carbons in that chain.</li>
<li>Identify the main functional group and its <strong>suffix</strong> (or use a prefix if it is not the main group, e.g. halogenoalkanes).</li>
<li><strong>Number the chain</strong> from the end that gives the main functional group the lowest possible number.</li>
<li>Add prefixes for substituents (fluoro-, chloro-, bromo-, iodo-, methyl-, ethyl-) with their locants. List them <strong>alphabetically</strong>.</li>
<li>Use di-, tri- or tetra- for several identical substituents. These prefixes do not affect alphabetical order.</li>
<li>Use hyphens between numbers and letters, and commas between numbers: <strong>2-bromopropane</strong>, <strong>3-bromo-4-chloro-3-methylhexane</strong>.</li>
</ol>

<table class="data">
<caption>The stems for carbon chains of 1–6 carbons</caption>
<thead><tr><th>Number of carbons</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr></thead>
<tbody><tr><th scope="row">Stem</th><td>meth-</td><td>eth-</td><td>prop-</td><td>but-</td><td>pent-</td><td>hex-</td></tr></tbody>
</table>

<table class="data">
<caption>Suffixes and prefixes for each family of organic compounds</caption>
<thead><tr><th>Class</th><th>Part of the name</th><th>Example</th></tr></thead>
<tbody>
<tr><th scope="row">Alkane</th><td>–ane</td><td>ethane, CH<sub>3</sub>CH<sub>3</sub></td></tr>
<tr><th scope="row">Alkene</th><td>–ene</td><td>but-1-ene, CH<sub>2</sub>=CHCH<sub>2</sub>CH<sub>3</sub></td></tr>
<tr><th scope="row">Halogenoalkane</th><td>prefix: fluoro-, chloro-, bromo-, iodo-</td><td>2-bromopropane, CH<sub>3</sub>CHBrCH<sub>3</sub></td></tr>
<tr><th scope="row">Alcohol</th><td>–ol</td><td>propan-2-ol, CH<sub>3</sub>CH(OH)CH<sub>3</sub></td></tr>
<tr><th scope="row">Aldehyde</th><td>–al</td><td>propanal, CH<sub>3</sub>CH<sub>2</sub>CHO</td></tr>
<tr><th scope="row">Ketone</th><td>–one</td><td>pentan-2-one, CH<sub>3</sub>COCH<sub>2</sub>CH<sub>2</sub>CH<sub>3</sub></td></tr>
<tr><th scope="row">Carboxylic acid</th><td>–oic acid</td><td>butanoic acid, CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>COOH</td></tr>
<tr><th scope="row">Ester</th><td>alkyl …oate</td><td>ethyl ethanoate, CH<sub>3</sub>COOCH<sub>2</sub>CH<sub>3</sub></td></tr>
<tr><th scope="row">Amine</th><td>–amine</td><td>propan-1-amine, CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>NH<sub>2</sub></td></tr>
<tr><th scope="row">Nitrile</th><td>–nitrile</td><td>butanenitrile, CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>CN</td></tr>
</tbody>
</table>

<h4 class="worked-example">Worked examples</h4>
<ul>
<li>CH<sub>3</sub>CH(CH<sub>3</sub>)CH<sub>2</sub>CH<sub>3</sub>: longest chain has 4 carbons → butane; a methyl group is on carbon 2 → <strong>2-methylbutane</strong>.</li>
<li>CH<sub>3</sub>CHBrCH<sub>3</sub>: 3-carbon chain with Br on carbon 2 → <strong>2-bromopropane</strong>.</li>
<li>CH<sub>3</sub>CH<sub>2</sub>CH=CH<sub>2</sub>: number from the end nearest the double bond → <strong>but-1-ene</strong>.</li>
<li>CH<sub>3</sub>CH(OH)CH<sub>2</sub>CH<sub>3</sub>: –OH on carbon 2 of a four-carbon chain → <strong>butan-2-ol</strong>.</li>
<li>CH<sub>3</sub>CH<sub>2</sub>CHO: the –CHO carbon is always C1 → <strong>propanal</strong>.</li>
<li>CH<sub>3</sub>CH<sub>2</sub>COOCH<sub>3</sub>: the alcohol part is a methyl group; the acid part is propanoic acid → <strong>methyl propanoate</strong>.</li>
<li>CH<sub>3</sub>CH<sub>2</sub>CN: the –CN carbon is C1 → <strong>propanenitrile</strong>.</li>
<li>CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>CH<sub>2</sub>NH<sub>2</sub> → <strong>butan-1-amine</strong> (also called butylamine).</li>
</ul>

<h4>A more challenging name</h4>
<p>CH<sub>3</sub>CH<sub>2</sub>C(Br)(CH<sub>3</sub>)CH(Cl)CH<sub>2</sub>CH<sub>3</sub>: the longest chain has 6 carbons → hexane. Numbering from the left gives substituents at positions 3 (bromo and methyl) and 4 (chloro). In alphabetical order: bromo, chloro, methyl → <strong>3-bromo-4-chloro-3-methylhexane</strong>.</p>

<div class="note"><p><strong>Exam traps.</strong> (1) Number from the end that gives the <em>functional group</em> the lowest number, not the substituents. (2) The carbon of –CHO, –COOH and –CN is C1 by definition. (3) An ester is named from the alcohol part first (as an alkyl group) and the acid part second (as –oate). (4) For ketones with five or more carbons the carbonyl position needs a locant: pentan-2-one.</p></div>
`
      },

      /* ---------------------------------------------------------------- 1.5 */
      {
        id: 'shapes-bonds',
        title: 'Shapes, hybridisation and σ/π bonds',
        html: `
<p>Electron pairs around a carbon atom repel each other and stay as far apart as possible. This determines the shape around that carbon and the bond angles. The type of hybridisation of the carbon atom tells you both the shape and the number of σ and π bonds it can form.</p>

<table class="data">
<caption>Hybridisation, shape and bond angle around a carbon atom</caption>
<thead>
<tr><th>Hybridisation</th><th>Electron domains around C</th><th>Shape</th><th>Bond angle</th><th>Example</th></tr>
</thead>
<tbody>
<tr><th scope="row">sp<sup>3</sup></th><td>4</td><td>Tetrahedral</td><td>109.5°</td><td>Methane, CH<sub>4</sub>; ethane, C<sub>2</sub>H<sub>6</sub></td></tr>
<tr><th scope="row">sp<sup>2</sup></th><td>3</td><td>Trigonal planar</td><td>120°</td><td>Ethene, CH<sub>2</sub>=CH<sub>2</sub></td></tr>
<tr><th scope="row">sp</th><td>2</td><td>Linear</td><td>180°</td><td>Ethyne, HC≡CH</td></tr>
</tbody>
</table>

<h4>What the hybridisation means</h4>
<ul>
<li><strong>sp<sup>3</sup>:</strong> one s and three p atomic orbitals mix to give four equivalent sp<sup>3</sup> orbitals pointing to the corners of a tetrahedron. Every carbon in an alkane is sp<sup>3</sup> and has four single bonds.</li>
<li><strong>sp<sup>2</sup>:</strong> one s and two p orbitals mix to give three sp<sup>2</sup> orbitals in one plane at 120°. One p orbital remains unhybridised, perpendicular to that plane. Every carbon of a C=C is sp<sup>2</sup>.</li>
<li><strong>sp:</strong> one s and one p orbital mix to give two sp orbitals at 180°. Two p orbitals remain unhybridised. Each carbon of a C≡C is sp.</li>
</ul>

<h4>σ (sigma) and π (pi) bonds</h4>
<ul>
<li>A <span class="term">σ bond</span> forms by direct, head-on overlap of orbitals along the line joining the two nuclei. The electron density is concentrated between the nuclei, so a σ bond is strong. Single bonds are always σ bonds.</li>
<li>A <span class="term">π bond</span> forms by the sideways overlap of two unhybridised p orbitals. Its electron density lies above and below the plane of the nuclei. The overlap is sideways and less effective, so a π bond is weaker than a σ bond and its electrons are more exposed.</li>
<li>A double bond is <strong>one σ bond + one π bond</strong>. A triple bond is <strong>one σ bond + two π bonds</strong>.</li>
<li>Rotation about a C–C single bond is possible because only a σ bond has to stay intact. Rotation about a C=C is not: the p orbitals would no longer overlap sideways, so the π bond would break. This is the origin of cis–trans isomerism.</li>
</ul>

<figure class="diagram">
  {{svg:sigma-pi-bond}}
  <figcaption>Sigma and pi bonding: a σ framework lies in one plane, while the π electron density is concentrated above and below that plane.</figcaption>
</figure>

<h4>Planar molecules: ethene</h4>
<p>In ethene, each carbon is sp<sup>2</sup>. The two carbons and four hydrogen atoms all lie in the same flat plane — ethene is <span class="term">planar</span>. The H–C–H and H–C=C bond angles are all about 120°. The C=C bond is shorter than a C–C single bond (about 134 pm compared with 154 pm) because the extra π bond draws the nuclei closer.</p>
<p>In ethyne, each carbon is sp and the molecule is linear with a bond angle of 180°. The C≡C bond is shorter still (about 120 pm).</p>

<div class="note"><p><strong>Exam point.</strong> A π bond is formed by sideways overlap of p orbitals, not by hybrid orbital overlap. Always say "sideways overlap of adjacent p orbitals" and "electron density above and below the plane" for the π bond.</p></div>
`
      },

      /* ---------------------------------------------------------------- 1.6 */
      {
        id: 'structural-isomerism',
        title: 'Structural isomerism',
        html: `
<p><span class="term">Structural isomers</span> have the same molecular formula but different structural formulas — the atoms are joined together in a different order. They therefore have different physical properties, and sometimes different chemical properties.</p>

<p>Structural isomerism is divided into three types.</p>

<table class="data">
<caption>The three types of structural isomerism</caption>
<thead><tr><th>Type</th><th>What is different</th><th>Example (same molecular formula)</th></tr></thead>
<tbody>
<tr><th scope="row">Chain isomerism</th><td>The carbon skeleton is different: a straight chain versus a branched chain</td><td>pentane, 2-methylbutane and 2,2-dimethylpropane, all C<sub>5</sub>H<sub>12</sub></td></tr>
<tr><th scope="row">Position isomerism</th><td>The same functional group is in a different position on the chain</td><td>propan-1-ol and propan-2-ol, C<sub>3</sub>H<sub>8</sub>O; but-1-ene and but-2-ene, C<sub>4</sub>H<sub>8</sub></td></tr>
<tr><th scope="row">Functional group isomerism</th><td>The atoms are joined to form different functional groups</td><td>ethanol CH<sub>3</sub>CH<sub>2</sub>OH and methoxymethane CH<sub>3</sub>OCH<sub>3</sub>, C<sub>2</sub>H<sub>6</sub>O; propanal and propanone, C<sub>3</sub>H<sub>6</sub>O</td></tr>
</tbody>
</table>

<h4>Chain isomerism</h4>
<p>The molecular formula C<sub>5</sub>H<sub>12</sub> has three structural isomers:</p>
<ul>
<li><strong>pentane</strong> — an unbranched chain of five carbons;</li>
<li><strong>2-methylbutane</strong> — a four-carbon chain with a methyl branch on carbon 2;</li>
<li><strong>2,2-dimethylpropane</strong> — a central carbon bonded to four methyl groups.</li>
</ul>
<p>As branching increases, the molecules become more compact and have less surface contact, so London dispersion forces are weaker and the boiling point is lower.</p>

<h4>Position isomerism</h4>
<p>Propan-1-ol and propan-2-ol both have the molecular formula C<sub>3</sub>H<sub>8</sub>O and both contain an –OH group, but the –OH is on a different carbon. Similarly, but-1-ene has the double bond between C1 and C2, while but-2-ene has it between C2 and C3.</p>

<h4>Functional group isomerism</h4>
<p>Ethanol (an alcohol) and methoxymethane (an ether) both have the molecular formula C<sub>2</sub>H<sub>6</sub>O but different functional groups. Propanal (an aldehyde) and propanone (a ketone) are both C<sub>3</sub>H<sub>6</sub>O. Propanoic acid and methyl ethanoate are both C<sub>3</sub>H<sub>6</sub>O<sub>2</sub>.</p>

<h4>Deducing the possible isomers</h4>
<ol>
<li>Start with the longest possible carbon chain.</li>
<li>Shorten the chain by one carbon and add a methyl branch; keep moving the branch until you have all the different skeletons.</li>
<li>For each skeleton, move the functional group to every different position.</li>
<li>Finally, check whether a different functional group can be made from the same molecular formula.</li>
</ol>
<p><strong>Example:</strong> C<sub>4</sub>H<sub>9</sub>Br has four structural isomers: 1-bromobutane, 2-bromobutane, 1-bromo-2-methylpropane and 2-bromo-2-methylpropane. (2-bromobutane also has a chiral centre, but that is a pair of <em>stereoisomers</em>, not extra structural isomers.)</p>

<div class="tip"><p><strong>Tip.</strong> Do not count cis–trans or optical isomers when a question asks for <em>structural</em> isomers. Rings can also give extra structural isomers: propene and cyclopropane are both C<sub>3</sub>H<sub>6</sub>.</p></div>
`
      },

      /* ---------------------------------------------------------------- 1.7 */
      {
        id: 'geometric-isomerism',
        title: 'Geometric (cis–trans) isomerism',
        html: `
<p><span class="term">Stereoisomers</span> have the same molecular formula and the same structural formula, but a different arrangement of atoms in space. Stereoisomerism is divided into <strong>geometric (cis–trans) isomerism</strong> and <strong>optical isomerism</strong>.</p>

<h4>Why a C=C can show cis–trans isomerism</h4>
<ul>
<li>There is no free rotation about a C=C double bond. The π bond would have to break for one carbon to rotate relative to the other.</li>
<li>Geometric isomerism therefore occurs in alkenes (and in rings, where rotation is also restricted).</li>
<li>Each carbon of the C=C must be bonded to <strong>two different atoms or groups</strong>. If either carbon carries two identical groups (for example CH<sub>2</sub>=), cis–trans isomerism is not possible.</li>
</ul>

<figure class="diagram">
  {{svg:cis-trans}}
  <figcaption>cis–trans isomerism: identical groups on the same side of the C=C give the cis isomer; on opposite sides they give the trans isomer.</figcaption>
</figure>

<h4>The two isomers</h4>
<ul>
<li><strong>cis</strong>: the two identical groups are on the <em>same</em> side of the double bond.</li>
<li><strong>trans</strong>: the two identical groups are on <em>opposite</em> sides of the double bond.</li>
</ul>
<p>But-2-ene, CH<sub>3</sub>CH=CHCH<sub>3</sub>, has cis and trans isomers. 1,2-dibromoethene, CHBr=CHBr, also has cis and trans isomers. Propene, CH<sub>2</sub>=CHCH<sub>3</sub>, does not: the left-hand carbon is bonded to two identical hydrogen atoms.</p>

<h4>Geometric isomerism in cyclic compounds</h4>
<p>A ring also prevents free rotation. For example, 1,2-dimethylcyclopropane has cis and trans isomers: in the cis isomer the two methyl groups are on the same side of the ring, and in the trans isomer they are on opposite sides.</p>

<h4>Physical properties of cis–trans isomers</h4>
<p>The two isomers have different shapes and therefore different physical properties. The trans isomer is often more symmetrical and packs more closely in the solid, giving a higher melting point. The cis isomer is often polar and can have a higher boiling point. For example, cis-but-2-ene boils at about 3.7 °C and trans-but-2-ene at about 0.9 °C.</p>

<div class="tip"><p><strong>How to answer.</strong> (1) Find the C=C. (2) Check that each double-bonded carbon has two different groups. (3) State that rotation is restricted because of the π bond. (4) Draw and name the cis and trans isomers.</p></div>
`
      },

      /* ---------------------------------------------------------------- 1.8 */
      {
        id: 'optical-isomerism',
        title: 'Optical isomerism and chirality',
        html: `
<p>A <span class="term">chiral centre</span> (chiral carbon) is an sp<sup>3</sup> carbon atom bonded to four different atoms or groups. A molecule containing one chiral centre exists as two <strong>optical isomers</strong>, called <strong>enantiomers</strong>. They are non-superimposable mirror images of each other.</p>

<figure class="diagram">
  {{svg:optical-isomers}}
  <figcaption>Optical isomers are non-superimposable mirror images. A tetrahedral carbon carrying four different groups is a chiral centre.</figcaption>
</figure>

<h4>Identifying a chiral centre</h4>
<ul>
<li>Look for a carbon with <strong>four single bonds</strong> and <strong>four different groups</strong> attached.</li>
<li>A CH<sub>2</sub> or CH<sub>3</sub> carbon cannot be chiral because it has two or three identical hydrogen atoms.</li>
<li>A carbon in a C=C or a carbonyl group is not chiral because it does not have four single bonds.</li>
<li>2-bromobutane, CH<sub>3</sub>CHBrCH<sub>2</sub>CH<sub>3</sub>, is chiral: C2 is bonded to H, CH<sub>3</sub>, CH<sub>2</sub>CH<sub>3</sub> and Br. 2-bromopropane is not: C2 has two identical CH<sub>3</sub> groups.</li>
<li>Other examples: butan-2-ol, 2-aminopropanoic acid (alanine) and 3-methylhexane.</li>
</ul>

<h4>Enantiomers and optical activity</h4>
<ul>
<li>Enantiomers have the same physical and chemical properties in an ordinary environment, but they rotate the plane of <strong>plane-polarised light</strong> by equal amounts in <strong>opposite directions</strong>.</li>
<li>One enantiomer rotates the plane clockwise and the other anticlockwise; they are said to be optically active.</li>
<li>An equimolar mixture of the two enantiomers is a <strong>racemic mixture</strong>. The rotations cancel, so the mixture is optically inactive.</li>
<li>Enantiomers may behave differently in a chiral environment — for example, different taste or biological activity.</li>
</ul>

<h4>More than one chiral centre</h4>
<p>If a molecule contains n chiral centres, there are up to 2<sup>n</sup> optical isomers. For example, a molecule with two chiral centres can have up to four stereoisomers. When you count all stereoisomers, also count any C=C that shows cis–trans isomerism: each independent stereogenic feature can double the number. Some molecules have symmetry that reduces the count (meso compounds); this is not required here.</p>

<div class="note"><p><strong>Common mistake.</strong> Do not confuse optical isomerism with cis–trans isomerism. cis–trans isomers arise from restricted rotation about a C=C; optical isomers arise from a chiral centre and are mirror images. A molecule can show both.</p></div>
`
      },

      /* ---------------------------------------------------------------- 1.9 */
      {
        id: 'fission',
        title: 'Bond fission, radicals, electrophiles and nucleophiles',
        html: `
<p>Covalent bonds can break in two different ways. The way a bond breaks decides the type of mechanism and the species involved.</p>

<h4>Homolytic fission</h4>
<p>The shared pair of electrons is split <strong>equally</strong>: each atom takes one electron. Two <span class="term">free radicals</span> are formed.</p>
<p class="eq">Cl–Cl → Cl• + Cl•</p>
<p>A free radical is an atom or group of atoms with an unpaired electron. Radicals are very reactive. Homolytic fission is shown with single-headed (fishhook) curly arrows, each arrow representing the movement of one electron. It is favoured by UV light or high temperature in the gas phase.</p>

<h4>Heterolytic fission</h4>
<p>The shared pair is split <strong>unequally</strong>: both electrons go to one atom, giving ions.</p>
<p class="eq">CH<sub>3</sub>–Br → CH<sub>3</sub><sup>+</sup> + Br<sup>−</sup></p>
<p>Heterolytic fission is favoured by a polar bond. The bond breaks to give a positive and a negative ion. It is shown with a double-headed curly arrow (a full arrow for a pair of electrons).</p>

<h4>Electrophiles and nucleophiles</h4>
<table class="data">
<caption>Electrophiles and nucleophiles</caption>
<thead><tr><th>Species</th><th>Definition</th><th>Examples</th></tr></thead>
<tbody>
<tr><th scope="row">Electrophile</th><td>An electron-deficient species that can accept a pair of electrons to form a covalent bond</td><td>H<sup>+</sup>, NO<sub>2</sub><sup>+</sup>, the Hδ+ end of HBr, Br<sub>2</sub> (polarised), carbocations</td></tr>
<tr><th scope="row">Nucleophile</th><td>A species with a lone pair of electrons that it can donate to an electron-deficient atom</td><td>OH<sup>−</sup>, CN<sup>−</sup>, NH<sub>3</sub>, H<sub>2</sub>O, Br<sup>−</sup>, the C=C π bond of an alkene</td></tr>
</tbody>
</table>

<p>Alkenes are attacked by electrophiles because their π bond is electron rich. Halogenoalkanes are attacked by nucleophiles because the carbon attached to the halogen is electron deficient (δ+).</p>

<h4>Curly arrows</h4>
<ul>
<li>A curly arrow shows the movement of an <strong>electron pair</strong>.</li>
<li>The tail starts at the source of the electrons: a bond (the line itself) or a lone pair.</li>
<li>The head points to the destination: an atom or the position of a new bond.</li>
<li>Never start a curly arrow at an atom that has no lone pair and no bond electrons available.</li>
</ul>

<h4>The four mechanism types</h4>
<table class="data">
<caption>Mechanism names and where they occur</caption>
<thead><tr><th>Mechanism</th><th>Typical reaction</th><th>Key species</th></tr></thead>
<tbody>
<tr><th scope="row">Free-radical substitution</th><td>Alkane + halogen in UV light</td><td>Free radicals (initiation, propagation, termination)</td></tr>
<tr><th scope="row">Electrophilic addition</th><td>Alkene + HBr or Br<sub>2</sub></td><td>Electrophile attacks the π bond; carbocation or bromonium ion intermediate</td></tr>
<tr><th scope="row">Nucleophilic substitution</th><td>Halogenoalkane + OH<sup>−</sup>, CN<sup>−</sup> or NH<sub>3</sub></td><td>Nucleophile attacks the δ+ carbon; halide leaves</td></tr>
<tr><th scope="row">Nucleophilic addition</th><td>Carbonyl compound + HCN</td><td>CN<sup>−</sup> attacks the δ+ carbonyl carbon</td></tr>
</tbody>
</table>

<div class="note"><p><strong>Remember.</strong> "Electrophile" = electron-loving (accepts an electron pair). "Nucleophile" = nucleus-loving (donates an electron pair to a positive or δ+ centre).</p></div>
`
      },

      /* ---------------------------------------------------------------- 1.10 */
      {
        id: 'reaction-types',
        title: 'Reaction types and organic redox',
        html: `
<p>You need to recognise the type of an organic reaction from the change that happens to the organic molecule.</p>

<table class="data">
<caption>Characteristic organic reaction types with a worked example</caption>
<thead><tr><th>Type</th><th>Definition</th><th>Example, reagents and conditions</th><th>Observation</th></tr></thead>
<tbody>
<tr><th scope="row">Addition</th><td>Two or more reactants form a single product; no atoms are lost</td><td>CH<sub>2</sub>=CH<sub>2</sub> + Br<sub>2</sub> → CH<sub>2</sub>BrCH<sub>2</sub>Br<br>Bromine water, room temperature</td><td>Orange-brown colour of bromine is discharged</td></tr>
<tr><th scope="row">Substitution</th><td>One atom or group is replaced by another atom or group</td><td>CH<sub>4</sub> + Cl<sub>2</sub> → CH<sub>3</sub>Cl + HCl<br>Chlorine, UV light</td><td>Greenish-yellow colour fades; white mist of HCl with moist air</td></tr>
<tr><th scope="row">Elimination</th><td>A small molecule is removed from a larger molecule, forming a double bond</td><td>CH<sub>3</sub>CH<sub>2</sub>Br + NaOH → CH<sub>2</sub>=CH<sub>2</sub> + NaBr + H<sub>2</sub>O<br>NaOH in ethanol, heat</td><td>Colourless gas evolved; decolourises bromine water</td></tr>
<tr><th scope="row">Hydrolysis</th><td>Breakdown of a molecule by water (or by OH<sup>−</sup> from aqueous alkali)</td><td>CH<sub>3</sub>CH<sub>2</sub>Br + NaOH(aq) → CH<sub>3</sub>CH<sub>2</sub>OH + NaBr<br>Aqueous NaOH, heat under reflux</td><td>Oily layer disappears; a single aqueous layer forms</td></tr>
<tr><th scope="row">Condensation</th><td>Two molecules join to give a larger molecule, with the loss of a small molecule</td><td>CH<sub>3</sub>COOH + C<sub>2</sub>H<sub>5</sub>OH ⇌ CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub> + H<sub>2</sub>O<br>Concentrated H<sub>2</sub>SO<sub>4</sub> catalyst, heat</td><td>Sweet, fruity smell; an oily ester layer forms</td></tr>
<tr><th scope="row">Oxidation</th><td>Loss of electrons, gain of oxygen and/or loss of hydrogen</td><td>CH<sub>3</sub>CH<sub>2</sub>OH + [O] → CH<sub>3</sub>CHO + H<sub>2</sub>O<br>Acidified K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub>, heat and distil</td><td>Orange solution turns green</td></tr>
<tr><th scope="row">Reduction</th><td>Gain of electrons, gain of hydrogen and/or loss of oxygen</td><td>CH<sub>3</sub>CHO + 2[H] → CH<sub>3</sub>CH<sub>2</sub>OH<br>NaBH<sub>4</sub> in aqueous ethanol, warm (or LiAlH<sub>4</sub> in dry ether)</td><td>No colour change; the aldehyde is converted into a primary alcohol</td></tr>
</tbody>
</table>

<h4>Organic redox in terms of oxygen and hydrogen</h4>
<p>In organic chemistry it is often simpler to think of oxidation as a <strong>gain of oxygen</strong> and/or a <strong>loss of hydrogen</strong>, and reduction as the opposite: a gain of hydrogen and/or a loss of oxygen.</p>
<p class="eq">CH<sub>3</sub>CH<sub>2</sub>OH → CH<sub>3</sub>CHO → CH<sub>3</sub>COOH</p>
<p>Ethanol loses two hydrogen atoms to become ethanal (oxidation), and ethanal gains an oxygen atom to become ethanoic acid (further oxidation). The overall conversion of ethanol to ethanoic acid is oxidation.</p>
<p>The symbol <strong>[O]</strong> represents one oxygen atom supplied by an oxidising agent, and <strong>[H]</strong> represents one hydrogen atom supplied by a reducing agent. These symbols are acceptable in organic redox equations.</p>

<h4>Typical oxidising and reducing agents</h4>
<ul>
<li><strong>Oxidising agents:</strong> acidified potassium manganate(VII), KMnO<sub>4</sub> (purple → colourless in acid); acidified potassium dichromate(VI), K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub> (orange → green).</li>
<li><strong>Reducing agents:</strong> NaBH<sub>4</sub> (in aqueous ethanol) and LiAlH<sub>4</sub> (in dry ether) for carbonyl compounds; H<sub>2</sub> with a Ni or Pt catalyst for alkenes.</li>
</ul>

<div class="tip"><p><strong>Exam tip.</strong> If a reaction adds atoms across a double bond, it is addition. If an atom or group swaps places, it is substitution. If a small molecule is lost and a double bond appears, it is elimination.</p></div>
`
      }
    ]
  });
})();
