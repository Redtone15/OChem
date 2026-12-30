/* ==========================================================================
   CIE 9701 · AS Organic Chemistry — Chapter 2: Alkanes
   Plain script: pushes one chapter object onto window.OCHEM.chapters.
   ========================================================================== */
(function () {
  'use strict';

  window.OCHEM = window.OCHEM || {};
  window.OCHEM.chapters = window.OCHEM.chapters || [];

  window.OCHEM.chapters.push({
    id: "alkanes",
    number: 2,
    title: "Alkanes",
    sections: [
      {
        id: "alkane-structure",
        title: "Structure and bonding of alkanes",
        html: `
<p><span class="term">Alkanes</span> are saturated hydrocarbons with the general formula <strong>C<sub>n</sub>H<sub>2n+2</sub></strong>. Every carbon–carbon bond is a single bond, so alkanes contain the maximum possible number of hydrogen atoms for a given carbon skeleton. They have no functional group.</p>

<p>The first four members are methane, CH<sub>4</sub>; ethane, C<sub>2</sub>H<sub>6</sub>; propane, C<sub>3</sub>H<sub>8</sub>; and butane, C<sub>4</sub>H<sub>10</sub>. All carbon atoms in an alkane are <strong>sp<sup>3</sup> hybridised</strong>: each carbon is bonded to four other atoms in a <strong>tetrahedral</strong> arrangement with bond angles of about <strong>109.5°</strong>.</p>
`
      },

      {
        id: "alkane-naming",
        title: "Naming alkanes",
        html: `
<p>Alkanes are named from the <strong>stem</strong> for the number of carbon atoms in the longest chain plus the suffix <span class="chem">&ndash;ane</span>. Because alkanes have no functional group, no position number is needed for a straight-chain alkane &mdash; the ending <span class="chem">&ndash;ane</span> alone tells you the compound is a saturated hydrocarbon.</p>

<table class="data">
<caption>Stems and names of the first six straight-chain alkanes</caption>
<thead><tr><th>Number of carbons</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr></thead>
<tbody>
<tr><th scope="row">Stem</th><td>meth-</td><td>eth-</td><td>prop-</td><td>but-</td><td>pent-</td><td>hex-</td></tr>
<tr><th scope="row">Alkane (stem + <span class="chem">&ndash;ane</span>)</th><td>methane<br><span class="chem">CH<sub>4</sub></span></td><td>ethane<br><span class="chem">C<sub>2</sub>H<sub>6</sub></span></td><td>propane<br><span class="chem">C<sub>3</sub>H<sub>8</sub></span></td><td>butane<br><span class="chem">C<sub>4</sub>H<sub>10</sub></span></td><td>pentane<br><span class="chem">C<sub>5</sub>H<sub>12</sub></span></td><td>hexane<br><span class="chem">C<sub>6</sub>H<sub>14</sub></span></td></tr>
</tbody>
</table>

<h4>Branched alkanes</h4>
<ol>
<li>Find the <strong>longest continuous carbon chain</strong>; its length gives the stem, and the ending is still <span class="chem">&ndash;ane</span>.</li>
<li>Name each branch as an <strong>alkyl group</strong>: <span class="chem">CH<sub>3</sub>&ndash;</span> is <strong>methyl</strong> and <span class="chem">CH<sub>3</sub>CH<sub>2</sub>&ndash;</span> is <strong>ethyl</strong>.</li>
<li><strong>Number the chain</strong> from the end that gives the branches the lowest possible numbers.</li>
<li>Write the position number before the branch name. Use <strong>di-</strong> or <strong>tri-</strong> for two or three identical branches, and list different branches <strong>alphabetically</strong> (ethyl before methyl). Use hyphens between numbers and letters and commas between numbers.</li>
</ol>
<ul>
  <li><span class="chem">CH<sub>3</sub>CH(CH<sub>3</sub>)CH<sub>2</sub>CH<sub>3</sub></span> &mdash; <strong>2-methylbutane</strong> (a four-carbon chain with a methyl branch on C2).</li>
  <li><span class="chem">(CH<sub>3</sub>)<sub>4</sub>C</span> &mdash; <strong>2,2-dimethylpropane</strong> (a three-carbon chain with two methyl branches on C2).</li>
  <li><span class="chem">CH<sub>3</sub>CH<sub>2</sub>CH(CH<sub>3</sub>)CH<sub>2</sub>CH<sub>3</sub></span> &mdash; <strong>3-methylpentane</strong>.</li>
  <li><span class="chem">CH<sub>3</sub>CH(CH<sub>3</sub>)CH(CH<sub>2</sub>CH<sub>3</sub>)CH<sub>2</sub>CH<sub>3</sub></span> &mdash; <strong>3-ethyl-2-methylpentane</strong> (ethyl before methyl in alphabetical order).</li>
</ul>

<h4>Cyclic alkanes</h4>
<p>A ring of carbon atoms is named by adding the prefix <strong>cyclo-</strong> before the stem and keeping the <span class="chem">&ndash;ane</span> ending: cyclopropane, C<sub>3</sub>H<sub>6</sub>; cyclobutane, C<sub>4</sub>H<sub>8</sub>; cyclohexane, C<sub>6</sub>H<sub>12</sub>. A cyclic alkane with one ring has the general formula <span class="chem">C<sub>n</sub>H<sub>2n</sub></span>.</p>

<div class="tip"><p><strong>Exam tip.</strong> Read the name in two parts: the <strong>ending</strong> tells you the family (<span class="chem">&ndash;ane</span> = alkane, saturated, no functional group) and the <strong>stem</strong> tells you the number of carbons in the longest chain. If a name ends in <span class="chem">&ndash;ane</span>, the compound contains only C&ndash;C and C&ndash;H single bonds.</p></div>
`
      },

      {
        id: "alkane-properties",
        title: "Physical properties of alkanes",
        html: `
<ul>
<li><strong>Physical state:</strong> methane to butane are gases at room temperature; pentane to roughly heptadecane are liquids; longer-chain alkanes are solids (waxes).</li>
<li><strong>Boiling point:</strong> increases with chain length. Longer chains have more electrons and a larger surface area, so London dispersion forces between molecules are stronger and more energy is needed to separate them.</li>
<li><strong>Branching:</strong> a branched isomer has a lower boiling point than its straight-chain isomer. Its molecules are more compact, have less surface contact and so experience weaker London dispersion forces.</li>
<li><strong>Solubility:</strong> alkanes are non-polar and insoluble in water; they dissolve in non-polar organic solvents such as tetrachloromethane.</li>
<li><strong>Density:</strong> liquid alkanes are less dense than water, so they float on it.</li>
</ul>
`
      },

      {
        id: "alkane-reactivity",
        title: "Why alkanes are unreactive",
        html: `
<p>Alkanes are sometimes called paraffins ("little affinity") because they react only under fairly forcing conditions. The reasons are:</p>
<ul>
<li>The <strong>C–C and C–H bonds are strong</strong>, so a large activation energy is needed to break them.</li>
<li>The C–H bond is essentially <strong>non-polar</strong>: carbon (electronegativity 2.5) and hydrogen (2.1) have similar electronegativities, so there are no significant δ+ or δ− charges.</li>
<li>There are <strong>no lone pairs and no empty orbitals</strong> in the molecule, so alkanes are not attacked by nucleophiles or electrophiles.</li>
<li>They contain no C=C bond, so they do not decolourise bromine water or acidified KMnO<sub>4</sub> under normal conditions.</li>
</ul>

<p>Alkanes therefore do not react with acids, alkalis or oxidising agents at room temperature. They burn in oxygen, undergo free-radical substitution with halogens in UV light, and crack at high temperature in the presence of a catalyst.</p>

<div class="note"><p><strong>Exam point.</strong> When asked why an alkane is unreactive towards a polar reagent, refer to <strong>strong C–H bonds</strong> and the <strong>non-polar / lack of polarity</strong> of the C–H and C–C bonds. Strong bonds alone is not a complete answer.</p></div>
`
      },

      {
        id: "fractional-distillation",
        title: "Fractional distillation of crude oil",
        html: `
<p><strong>Crude oil</strong> is a mixture of hydrocarbons. It is separated into fractions by <strong>fractional distillation</strong>, which separates them by boiling point (and therefore by chain length). Shorter-chain fractions rise to the top of the column where the temperature is lower; longer-chain fractions leave at the bottom. Typical fractions include refinery gas, petrol, naphtha, kerosene, diesel, fuel oil, lubricating oil and bitumen.</p>
<p>The lighter fractions are in high demand as fuels but their supply is limited. Heavier fractions are less useful, so they are converted into shorter chains by <strong>cracking</strong>.</p>
`
      },

      {
        id: "cracking",
        title: "Cracking",
        html: `
<p><span class="term">Cracking</span> is the breaking of long-chain alkane molecules into shorter, more useful molecules. The products are a shorter alkane plus an alkene (or sometimes hydrogen).</p>

<div class="eq">C<sub>16</sub>H<sub>34</sub> → C<sub>8</sub>H<sub>18</sub> + C<sub>8</sub>H<sub>16</sub></div>
<p style="text-align:center"><em>hexadecane → octane + octene</em></p>

<p><strong>Reagents:</strong> no added reagent — the alkane itself is the reactant.<br>
<strong>Conditions:</strong> heat with an <strong>Al<sub>2</sub>O<sub>3</sub></strong> catalyst (catalytic cracking), or a high temperature and pressure without a catalyst (thermal cracking).<br>
<strong>Observation:</strong> the long-chain liquid vaporises and a mixture of gaseous and liquid products is collected. The gas decolourises bromine water, showing that an alkene has formed.</p>

<p>In general: <strong>C<sub>n</sub>H<sub>2n+2</sub> → C<sub>x</sub>H<sub>2x+2</sub> + C<sub>n−x</sub>H<sub>2(n−x)</sub></strong>. The alkane produced is used as fuel; the alkene is a feedstock for addition polymerisation (for example poly(ethene) and poly(propene)). This is how cracking matches the supply of fractions to demand.</p>
`
      },

      {
        id: "hydrogenation",
        title: "Hydrogenation of an alkene",
        html: `
<p>An alkane can be made by adding hydrogen across the C=C bond of an alkene.</p>

<div class="eq">CH<sub>2</sub>=CH<sub>2</sub> + H<sub>2</sub> → CH<sub>3</sub>CH<sub>3</sub></div>

<p><strong>Reagents:</strong> hydrogen, H<sub>2</sub>(g), and the alkene.<br>
<strong>Conditions:</strong> a <strong>platinum or nickel catalyst</strong>, heated.<br>
<strong>Observation:</strong> no colour change is seen (both gases are colourless); the reaction is exothermic and the alkene is converted into the alkane. The process is used industrially to convert unsaturated vegetable oils into harder fats such as margarine.</p>

<table class="data">
<caption>Preparation of alkanes — summary</caption>
<thead><tr><th>Reaction</th><th>Reagents</th><th>Conditions</th><th>Observation</th></tr></thead>
<tbody>
<tr><td>Cracking</td><td>Long-chain alkane</td><td>Heat with Al<sub>2</sub>O<sub>3</sub> catalyst (or high temperature and pressure)</td><td>Gas evolved that decolourises bromine water (alkene); liquid vapourises</td></tr>
<tr><td>Hydrogenation</td><td>Alkene + H<sub>2</sub>(g)</td><td>Pt or Ni catalyst, heat</td><td>No visible change; exothermic; alkene converted to alkane</td></tr>
</tbody>
</table>

<div class="tip"><p><strong>Tip.</strong> In 9701, link "heat with Al<sub>2</sub>O<sub>3</sub>" with the catalytic cracking of a longer-chain alkane. Remember that cracking produces a shorter alkane and an alkene — the alkene is the valuable feedstock for polymers.</p></div>
`
      },

      {
        id: "combustion",
        title: "Combustion of alkanes",
        html: `

<p>Alkanes burn in oxygen to release a large amount of heat energy (an exothermic reaction), which is why they are used as fuels. The products depend on how much oxygen is available.</p>

<h4>Complete combustion</h4>
<p>In a plentiful (excess) supply of oxygen, every carbon atom becomes CO<sub>2</sub> and every hydrogen atom becomes H<sub>2</sub>O:</p>

<div class="eq">CH<sub>4</sub> + 2O<sub>2</sub> → CO<sub>2</sub> + 2H<sub>2</sub>O</div>
<div class="eq">C<sub>3</sub>H<sub>8</sub> + 5O<sub>2</sub> → 3CO<sub>2</sub> + 4H<sub>2</sub>O</div>
<div class="eq">C<sub>n</sub>H<sub>2n+2</sub> + (3n + 1)/2 O<sub>2</sub> → nCO<sub>2</sub> + (n + 1)H<sub>2</sub>O</div>

<p><strong>Reagents:</strong> oxygen, O<sub>2</sub>(g), in excess.<br>
<strong>Conditions:</strong> ignition (heat to start the reaction).<br>
<strong>Observation:</strong> the alkane burns with a clean blue flame; the carbon dioxide produced turns limewater milky; water condenses on a cool surface. Both products are colourless gases (water as a vapour).</p>

<h4>Incomplete combustion</h4>
<p>In a limited supply of oxygen, the carbon is only partly oxidised. The products can be <strong>carbon monoxide</strong>, CO, and/or <strong>carbon</strong> (soot), together with water:</p>

<div class="eq">2CH<sub>4</sub> + 3O<sub>2</sub> → 2CO + 4H<sub>2</sub>O</div>
<div class="eq">CH<sub>4</sub> + O<sub>2</sub> → C + 2H<sub>2</sub>O</div>

<p><strong>Reagents:</strong> oxygen, O<sub>2</sub>(g), in limited supply.<br>
<strong>Conditions:</strong> ignition, restricted air supply.<br>
<strong>Observation:</strong> the flame is yellow and smoky; black soot (carbon) is deposited; carbon monoxide is formed, which is colourless and odourless.</p>

<h4>Carbon monoxide — the silent hazard</h4>
<p>Carbon monoxide is poisonous because it binds strongly to the haemoglobin in red blood cells, forming carboxyhaemoglobin. Haemoglobin can then no longer carry oxygen around the body, leading to oxygen starvation, unconsciousness and death. CO is especially dangerous because it has no colour and no smell. Incomplete combustion of any carbon-containing fuel in a poorly ventilated space can produce it.</p>

<table class="data">
<caption>Complete versus incomplete combustion</caption>
<thead><tr><th></th><th>Complete</th><th>Incomplete</th></tr></thead>
<tbody>
<tr><th scope="row">Oxygen supply</th><td>Excess</td><td>Limited</td></tr>
<tr><th scope="row">Products</th><td>CO<sub>2</sub> and H<sub>2</sub>O</td><td>CO and/or C, with H<sub>2</sub>O</td></tr>
<tr><th scope="row">Flame</th><td>Clean blue</td><td>Yellow, smoky</td></tr>
<tr><th scope="row">Energy released</th><td>More</td><td>Less</td></tr>
</tbody>
</table>

<div class="note"><p><strong>Balance the equation by inspection.</strong> In the incomplete combustion equation for methane with CO, put 2 in front of CH<sub>4</sub> and 2 in front of CO, then balance H and finally O: 2CH<sub>4</sub> + 3O<sub>2</sub> → 2CO + 4H<sub>2</sub>O.</p></div>

`
      },

      {
        id: "environment",
        title: "Emissions and catalytic converters",
        html: `

<p>The combustion of alkanes in the internal combustion engine of a car produces several pollutants, not only carbon dioxide.</p>

<h4>The pollutants and their effects</h4>
<table class="data">
<caption>Pollutants from combustion in a car engine</caption>
<thead><tr><th>Pollutant</th><th>How it is formed</th><th>Environmental or health effect</th></tr></thead>
<tbody>
<tr><th scope="row">Carbon monoxide, CO</th><td>Incomplete combustion of the fuel</td><td>Toxic; binds to haemoglobin and prevents oxygen transport</td></tr>
<tr><th scope="row">Oxides of nitrogen, NO and NO<sub>2</sub></th><td>Nitrogen and oxygen from the air combine at the high temperature inside the engine: N<sub>2</sub> + O<sub>2</sub> → 2NO; 2NO + O<sub>2</sub> → 2NO<sub>2</sub></td><td>Acid rain (NO<sub>2</sub> forms HNO<sub>3</sub>); respiratory irritation; photochemical smog</td></tr>
<tr><th scope="row">Unburnt hydrocarbons</th><td>Fuel that is not completely burned</td><td>Photochemical smog; some are carcinogenic (e.g. benzene); greenhouse effect</td></tr>
<tr><th scope="row">Carbon dioxide, CO<sub>2</sub></th><td>Complete combustion of the fuel</td><td>Greenhouse gas — contributes to global warming</td></tr>
</tbody>
</table>

<p><strong>Acid rain:</strong> nitrogen dioxide dissolves in water and is oxidised to nitric acid:</p>
<div class="eq">4NO<sub>2</sub> + O<sub>2</sub> + 2H<sub>2</sub>O → 4HNO<sub>3</sub></div>
<p>Acid rain damages limestone buildings, acidifies soils and lakes, and harms plants and aquatic life.</p>

<p><strong>Photochemical smog:</strong> sunlight reacts with NO<sub>x</sub> and unburnt hydrocarbons to produce a mixture of irritating and toxic substances (including peroxyacetyl nitrate, PAN), which causes breathing problems and reduces visibility.</p>

<h4>Catalytic converters</h4>
<p>A catalytic converter is fitted to the exhaust system of a car. The exhaust gases pass over a ceramic honeycomb coated with a thin layer of <strong>platinum, palladium and rhodium</strong> catalyst. The catalyst speeds up the oxidation of CO and hydrocarbons and the reduction of NO<sub>x</sub>.</p>

<div class="eq">2CO + O<sub>2</sub> → 2CO<sub>2</sub></div>
<div class="eq">2NO + 2CO → N<sub>2</sub> + 2CO<sub>2</sub></div>
<div class="eq">C<sub>8</sub>H<sub>18</sub> + 12½O<sub>2</sub> → 8CO<sub>2</sub> + 9H<sub>2</sub>O</div>

<p><strong>Reagents:</strong> CO, NO<sub>x</sub> and unburnt hydrocarbons in the exhaust gases, with oxygen.<br>
<strong>Conditions:</strong> hot exhaust gases passing over a platinum/palladium/rhodium catalyst.<br>
<strong>Observation:</strong> the exhaust gases are converted into CO<sub>2</sub>, N<sub>2</sub> and H<sub>2</sub>O; the amount of CO, NO<sub>x</sub> and hydrocarbons in the exhaust is greatly reduced.</p>

<div class="warn"><p><strong>Limitations.</strong> A catalytic converter does not remove CO<sub>2</sub>, which is still a greenhouse gas. It must use unleaded petrol because lead poisons the catalyst. It works best when hot, so most emissions occur during the first few minutes after a cold start.</p></div>

`
      },

      {
        id: "free-radical-substitution",
        title: "Free-radical substitution of alkanes",
        html: `

<p>Alkanes react with halogens in a <strong>substitution</strong> reaction driven by ultraviolet light. One hydrogen atom is replaced by a halogen atom, and hydrogen halide is released. The reaction is called <strong>free-radical substitution</strong>.</p>

<div class="eq">CH<sub>4</sub> + Cl<sub>2</sub> → CH<sub>3</sub>Cl + HCl</div>
<p style="text-align:center"><em>methane + chlorine → chloromethane + hydrogen chloride</em></p>

<div class="eq">CH<sub>3</sub>CH<sub>3</sub> + Cl<sub>2</sub> → CH<sub>3</sub>CH<sub>2</sub>Cl + HCl</div>
<p style="text-align:center"><em>ethane + chlorine → chloroethane + hydrogen chloride</em></p>

<p><strong>Reagents:</strong> chlorine, Cl<sub>2</sub>, or bromine, Br<sub>2</sub>, and an alkane.<br>
<strong>Conditions:</strong> ultraviolet light at room temperature.<br>
<strong>Observation:</strong> the greenish-yellow colour of chlorine (or the orange-brown colour of bromine) fades. Steamy white fumes of HCl form with moist air. Colourless oily droplets of the halogenoalkane condense. In strong sunlight the mixture may react explosively.</p>

<h4>Further substitution</h4>
<p>If chlorine is in excess, substitution continues on the same carbon chain and a mixture of products is formed:</p>
<div class="eq">CH<sub>3</sub>Cl + Cl<sub>2</sub> → CH<sub>2</sub>Cl<sub>2</sub> + HCl</div>
<div class="eq">CH<sub>2</sub>Cl<sub>2</sub> + Cl<sub>2</sub> → CHCl<sub>3</sub> + HCl</div>
<div class="eq">CHCl<sub>3</sub> + Cl<sub>2</sub> → CCl<sub>4</sub> + HCl</div>

<h4>Limitations of the method</h4>
<ul>
<li><strong>Mixture of isomers.</strong> If the alkane has more than two carbon atoms, any of the hydrogen atoms can be replaced. Propane, for example, gives 1-chloropropane and 2-chloropropane. This makes it difficult to obtain a single pure product.</li>
<li><strong>Further substitution</strong> also gives di-, tri- and polychloro compounds, even when only one chlorine per molecule is wanted.</li>
<li>The reaction is difficult to control and can be explosive in strong UV light.</li>
</ul>

<div class="note"><p><strong>Why UV light?</strong> The Cl–Cl bond is relatively weak. A photon of ultraviolet light provides enough energy to break it homolytically into two chlorine radicals. In the dark at room temperature, nothing happens.</p></div>

<table class="data">
<caption>Free-radical substitution — the key facts</caption>
<thead><tr><th>Feature</th><th>Detail</th></tr></thead>
<tbody>
<tr><th scope="row">Reaction type</th><td>Substitution (a hydrogen atom is replaced, not added)</td></tr>
<tr><th scope="row">Reagents</th><td>Cl<sub>2</sub> or Br<sub>2</sub>, with an alkane such as methane or ethane</td></tr>
<tr><th scope="row">Conditions</th><td>UV light at room temperature</td></tr>
<tr><th scope="row">Mechanism</th><td>Free-radical: initiation → propagation → termination</td></tr>
<tr><th scope="row">Observation</th><td>Halogen colour fades; white mist of HCl; oily product droplets</td></tr>
</tbody>
</table>

`
      },

      {
        id: "mechanism",
        title: "The free-radical mechanism",
        html: `

<p>The reaction between methane and chlorine is used to show the three stages of a free-radical substitution mechanism: <strong>initiation</strong>, <strong>propagation</strong> and <strong>termination</strong>. A <span class="term">free radical</span> is a species with an unpaired electron, shown by a dot: Cl•, •CH<sub>3</sub>, Br•. Radicals are very reactive.</p>

<h4>Step 1 — Initiation</h4>
<p>Ultraviolet light supplies the energy to break the Cl–Cl bond <strong>homolytically</strong>: each chlorine atom takes one electron from the bond.</p>
<div class="eq">Cl<sub>2</sub> → 2Cl•</div>
<p>Two chlorine radicals are formed. This step produces radicals where there were none before, so it is the initiation step. In curly-arrow notation, single-headed (fishhook) arrows show the one electron moving to each chlorine atom.</p>

<figure class="diagram">
  {{svg:radical-initiation}}
  <figcaption>Initiation: UV light breaks Cl<sub>2</sub> homolytically into two chlorine radicals.</figcaption>
</figure>

<h4>Step 2 — Propagation</h4>
<p>The chlorine radical attacks a methane molecule and removes a hydrogen atom:</p>
<div class="eq">Cl• + CH<sub>4</sub> → HCl + •CH<sub>3</sub></div>
<p>The methyl radical then attacks a chlorine molecule:</p>
<div class="eq">•CH<sub>3</sub> + Cl<sub>2</sub> → CH<sub>3</sub>Cl + Cl•</div>
<p>Notice that each step uses one radical and produces a new radical. The chlorine radical is regenerated in the second step, so the chain continues. Most of the product is formed in the propagation steps. Adding the two equations gives the overall reaction: CH<sub>4</sub> + Cl<sub>2</sub> → CH<sub>3</sub>Cl + HCl.</p>

<figure class="diagram">
  {{svg:radical-propagation}}
  <figcaption>Propagation: the chlorine radical abstracts H from methane to give •CH<sub>3</sub>; •CH<sub>3</sub> then reacts with Cl<sub>2</sub> to give CH<sub>3</sub>Cl and a new Cl•.</figcaption>
</figure>

<p>For <strong>ethane</strong>, the same propagation steps are:</p>
<div class="eq">CH<sub>3</sub>CH<sub>3</sub> + Cl• → CH<sub>3</sub>CH<sub>2</sub>• + HCl</div>
<div class="eq">CH<sub>3</sub>CH<sub>2</sub>• + Cl<sub>2</sub> → CH<sub>3</sub>CH<sub>2</sub>Cl + Cl•</div>

<h4>Step 3 — Termination</h4>
<p>A chain reaction ends when two radicals combine to form a stable molecule, so no new radical is produced. Any two radicals present can combine:</p>
<div class="eq">Cl• + Cl• → Cl<sub>2</sub></div>
<div class="eq">•CH<sub>3</sub> + Cl• → CH<sub>3</sub>Cl</div>
<div class="eq">•CH<sub>3</sub> + •CH<sub>3</sub> → C<sub>2</sub>H<sub>6</sub></div>
<p>The formation of ethane, C<sub>2</sub>H<sub>6</sub>, in the chlorination of methane is evidence for the methyl radical intermediate. For ethane chlorination, two ethyl radicals combining give butane: CH<sub>3</sub>CH<sub>2</sub>• + CH<sub>3</sub>CH<sub>2</sub>• → C<sub>4</sub>H<sub>10</sub>.</p>

<figure class="diagram">
  {{svg:radical-termination}}
  <figcaption>Termination: two radicals combine to form a stable molecule, removing the chain carriers from the reaction mixture.</figcaption>
</figure>

<h4>Summary of the mechanism</h4>
<table class="data">
<caption>The three stages of free-radical substitution</caption>
<thead><tr><th>Stage</th><th>What happens</th><th>Equation for CH<sub>4</sub> + Cl<sub>2</sub></th></tr></thead>
<tbody>
<tr><th scope="row">Initiation</th><td>A covalent bond is broken homolytically to form two radicals; energy from UV light</td><td>Cl<sub>2</sub> → 2Cl•</td></tr>
<tr><th scope="row">Propagation</th><td>A radical reacts to form a product and a new radical; the chain continues</td><td>Cl• + CH<sub>4</sub> → HCl + •CH<sub>3</sub><br>•CH<sub>3</sub> + Cl<sub>2</sub> → CH<sub>3</sub>Cl + Cl•</td></tr>
<tr><th scope="row">Termination</th><td>Two radicals combine to form a stable molecule; no new radical is produced</td><td>Cl• + Cl• → Cl<sub>2</sub><br>•CH<sub>3</sub> + Cl• → CH<sub>3</sub>Cl<br>•CH<sub>3</sub> + •CH<sub>3</sub> → C<sub>2</sub>H<sub>6</sub></td></tr>
</tbody>
</table>

<div class="tip"><p><strong>Exam technique.</strong> When writing a radical mechanism: show the dot on every radical, use one-headed (fishhook) arrows for homolytic fission, and make sure every propagation step has a radical on both sides of the equation. Do not use full curly arrows for radical steps.</p></div>

`
      },

      {
        id: "summary",
        title: "Alkanes: reaction summary",
        html: `

<table class="data">
<caption>All the alkane reactions you need for 9701</caption>
<thead><tr><th>Reaction</th><th>Reagents</th><th>Conditions</th><th>Observation</th></tr></thead>
<tbody>
<tr><th scope="row">Complete combustion</th><td>O<sub>2</sub> in excess</td><td>Ignition</td><td>Clean blue flame; CO<sub>2</sub> turns limewater milky; water condenses</td></tr>
<tr><th scope="row">Incomplete combustion</th><td>O<sub>2</sub> in limited supply</td><td>Ignition, restricted air</td><td>Yellow smoky flame; soot; CO (colourless, odourless, toxic)</td></tr>
<tr><th scope="row">Free-radical substitution (e.g. ethane)</th><td>Cl<sub>2</sub> or Br<sub>2</sub></td><td>UV light at room temperature</td><td>Halogen colour fades; white mist of HCl; oily halogenoalkane droplets</td></tr>
<tr><th scope="row">Cracking</th><td>Longer-chain alkane (heat with Al<sub>2</sub>O<sub>3</sub>)</td><td>Heat with Al<sub>2</sub>O<sub>3</sub> catalyst; or high temperature and pressure</td><td>Gas evolved that decolourises bromine water (alkene)</td></tr>
<tr><th scope="row">Hydrogenation of an alkene</th><td>Alkene + H<sub>2</sub>(g)</td><td>Pt or Ni catalyst, heat</td><td>No visible change; exothermic; alkane formed</td></tr>
</tbody>
</table>

<h4>Check yourself</h4>
<ol>
<li>Write a balanced equation for the complete combustion of propane.</li>
<li>Why does 2-methylpropane have a lower boiling point than butane?</li>
<li>Write the three propagation equations for the reaction of ethane with bromine.</li>
<li>Explain why chlorination of propane gives a mixture of products.</li>
<li>Name the catalyst used in a catalytic converter and give two reactions that occur inside it.</li>
</ol>

<div class="note"><p><strong>Answers.</strong> 1. C<sub>3</sub>H<sub>8</sub> + 5O<sub>2</sub> → 3CO<sub>2</sub> + 4H<sub>2</sub>O. 2. It is more compact, so molecules have less surface contact and weaker London dispersion forces. 3. Br• + C<sub>2</sub>H<sub>6</sub> → HBr + C<sub>2</sub>H<sub>5</sub>•; C<sub>2</sub>H<sub>5</sub>• + Br<sub>2</sub> → C<sub>2</sub>H<sub>5</sub>Br + Br•; (the Br• is regenerated). 4. Hydrogen atoms in two different environments (on C1 and C2) can be substituted, giving 1-chloropropane and 2-chloropropane; further substitution also occurs. 5. Platinum, palladium or rhodium; 2CO + O<sub>2</sub> → 2CO<sub>2</sub> and 2NO + 2CO → N<sub>2</sub> + 2CO<sub>2</sub>.</p></div>

`
      },

      {
        id: "alkane-tests",
        title: "Bromine water and Baeyer tests",
        html: `
<p>Alkanes have no functional group, so there is no single positive test for an alkane. Identification is by <strong>negative evidence</strong>: an alkane does not decolourise bromine water or acidified KMnO<sub>4</sub>, and it gives none of the tests for alkenes, alcohols, carbonyls or carboxylic acids.</p>

<h4>Distinguishing an alkane from an alkene</h4>
<table class="data">
<caption>Bromine water and Baeyer tests: alkane versus alkene</caption>
<thead><tr><th scope="col">Test</th><th scope="col">Alkane</th><th scope="col">Alkene</th></tr></thead>
<tbody>
<tr><th scope="row">Bromine water, room temperature, dark</th><td>No reaction in the dark; the orange-brown colour remains</td><td>Rapid electrophilic addition; the orange-brown colour is discharged</td></tr>
<tr><th scope="row">Cold, dilute, acidified KMnO<sub>4</sub> (Baeyer test)</th><td>No reaction; the purple colour remains</td><td>Purple colour is discharged; a colourless diol is formed</td></tr>
</tbody>
</table>
`
      },

      {
        id: "alkane-identification",
        title: "Physical clues and exam wording",
        html: `
<ul>
  <li><strong>Solubility:</strong> alkanes are non-polar and insoluble in water; they float on water and dissolve in non-polar organic solvents.</li>
  <li><strong>Combustion:</strong> complete combustion gives a clean blue flame, CO<sub>2</sub> (turns limewater milky) and H<sub>2</sub>O; incomplete combustion gives a yellow smoky flame and soot.</li>
  <li><strong>Infrared spectrum:</strong> no broad O&ndash;H, no C=O and no C&equiv;N absorption; only C&ndash;H and C&ndash;C absorptions are present.</li>
</ul>

<div class="tip"><p><strong>Exam wording.</strong> &ldquo;No visible change&rdquo; is an observation. For an alkane, say that bromine water remains orange-brown in the dark and acidified KMnO<sub>4</sub> remains purple &mdash; then conclude that the alkane is saturated and has no C=C bond.</p></div>
`
      }
    ]
  });
})();
