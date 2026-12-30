/* ==========================================================================
   CIE 9701 · AS Organic Chemistry — Chapter 4: Polymerisation
   Plain script: pushes one chapter object onto window.OCHEM.chapters.
   ========================================================================== */
(function () {
  'use strict';

  window.OCHEM = window.OCHEM || {};
  window.OCHEM.chapters = window.OCHEM.chapters || [];

  window.OCHEM.chapters.push({
    id: "polymerisation",
    number: 4,
    title: "Polymerisation",
    sections: [
      {
        id: "what-is-polymerisation",
        title: "What is addition polymerisation?",
        html: `

<p><span class="term">Addition polymerisation</span> is the joining together of many small unsaturated molecules called <strong>monomers</strong> to form one very large molecule called a <strong>polymer</strong>. Each monomer contains a C=C bond. When the π bond opens, the monomer units link together through new carbon–carbon single bonds. No atoms are lost in the process.</p>

<ul>
<li><strong>Monomer:</strong> the small molecule that is polymerised (for example ethene, CH<sub>2</sub>=CH<sub>2</sub>).</li>
<li><strong>Polymer:</strong> the large molecule made from many monomer units (for example poly(ethene)).</li>
<li><strong>Repeat unit:</strong> the smallest group of atoms that repeats regularly along the polymer chain.</li>
<li><strong>n:</strong> the number of repeat units in a polymer chain. It is large — hundreds to many thousands — so a polymer sample contains chains of many different lengths.</li>
</ul>

<h4>The general equation</h4>
<div class="eq">n CH<sub>2</sub>=CH<sub>2</sub> → –(CH<sub>2</sub>–CH<sub>2</sub>)<sub>n</sub>–</div>
<p style="text-align:center"><em>ethene → poly(ethene)</em></p>

<p><strong>Reagents:</strong> the alkene monomer (ethene, CH<sub>2</sub>=CH<sub>2</sub>).<br>
<strong>Conditions:</strong> heat and high pressure, with a catalyst.<br>
<strong>Observation:</strong> the colourless gaseous monomer is converted into a white, waxy solid polymer.</p>

<h4>What happens to the bonding?</h4>
<p>In each monomer, the two carbon atoms are joined by one σ bond and one π bond. During polymerisation the π bond breaks, and each of the two carbons forms a new σ bond to a carbon of a neighbouring monomer. The polymer chain therefore contains only single bonds. The polymer is <strong>saturated</strong> even though the monomer was unsaturated.</p>
<p>All the atoms of the monomer are found in the polymer: there is no small molecule lost. This is why addition polymerisation has a very high atom economy. The empirical formula of the polymer is the same as that of the monomer.</p>

<figure class="diagram">
  {{svg:addition-polymerisation}}
  <figcaption>Addition polymerisation: the C=C π bonds open and the monomer units join end to end into a long saturated chain.</figcaption>
</figure>

<div class="note"><p><strong>Key contrast.</strong> In addition polymerisation, no by-product is formed. The π bond of the monomer is simply replaced by two new σ bonds in the chain. (Condensation polymerisation, met later, loses a small molecule such as water.)</p></div>

`
      },

      {
        id: "polymer-naming",
        title: "Naming addition polymers",
        html: `
<p>An addition polymer is named by writing <strong>poly</strong> in front of the name of its monomer, with the monomer name in brackets: the monomer <em>ethene</em> gives <strong>poly(ethene)</strong>. The brackets keep the prefix separate from the monomer name, so any substituent prefix stays inside them: chloroethene gives <strong>poly(chloroethene)</strong>, not &ldquo;polychloroethene&rdquo; as separate words.</p>

<table class="data">
<caption>Monomer names and polymer names</caption>
<thead><tr><th>Monomer</th><th>Polymer</th><th>Repeat unit</th></tr></thead>
<tbody>
<tr><td>ethene, <span class="chem">CH<sub>2</sub>=CH<sub>2</sub></span></td><td><strong>poly(ethene)</strong></td><td><span class="chem">&ndash;CH<sub>2</sub>&ndash;CH<sub>2</sub>&ndash;</span></td></tr>
<tr><td>propene, <span class="chem">CH<sub>2</sub>=CHCH<sub>3</sub></span></td><td><strong>poly(propene)</strong></td><td><span class="chem">&ndash;CH<sub>2</sub>&ndash;CH(CH<sub>3</sub>)&ndash;</span></td></tr>
<tr><td>chloroethene, <span class="chem">CH<sub>2</sub>=CHCl</span></td><td><strong>poly(chloroethene)</strong> (PVC)</td><td><span class="chem">&ndash;CH<sub>2</sub>&ndash;CHCl&ndash;</span></td></tr>
<tr><td>tetrafluoroethene, <span class="chem">CF<sub>2</sub>=CF<sub>2</sub></span></td><td><strong>poly(tetrafluoroethene)</strong> (PTFE)</td><td><span class="chem">&ndash;CF<sub>2</sub>&ndash;CF<sub>2</sub>&ndash;</span></td></tr>
<tr><td>phenylethene (styrene), <span class="chem">C<sub>6</sub>H<sub>5</sub>CH=CH<sub>2</sub></span></td><td><strong>poly(phenylethene)</strong> (polystyrene)</td><td><span class="chem">&ndash;CH<sub>2</sub>&ndash;CH(C<sub>6</sub>H<sub>5</sub>)&ndash;</span></td></tr>
</tbody>
</table>

<ul>
  <li><strong>Ending:</strong> the monomer name ends in <span class="chem">&ndash;ene</span>. In the polymer the C=C has opened into single bonds, but the name is simply poly + (monomer name), so the written ending stays <span class="chem">&ndash;ene</span>.</li>
  <li><strong>Repeat unit:</strong> the part of the chain inside the square brackets. The subscript <em>n</em> counts how many monomer units are joined together.</li>
  <li><strong>From polymer name to monomer:</strong> remove the brackets and <em>poly</em>, and put back the C=C between the two carbon atoms that carried the open bonds. Poly(chloroethene) comes from chloroethene, <span class="chem">CH<sub>2</sub>=CHCl</span>.</li>
</ul>

<div class="tip"><p><strong>Exam tip.</strong> Write the bracketed form: poly(ethene), poly(chloroethene). The repeat unit must show two open bonds passing through the brackets, and every atom of the monomer must be present &mdash; nothing is added or lost in addition polymerisation.</p></div>
`
      },

      {
        id: "polyethene",
        title: "Poly(ethene)",
        html: `

<p>Poly(ethene) is the simplest addition polymer. It is made from ethene:</p>

<div class="eq">n CH<sub>2</sub>=CH<sub>2</sub> → –(CH<sub>2</sub>–CH<sub>2</sub>)<sub>n</sub>–</div>

<p><strong>Monomer:</strong> ethene, CH<sub>2</sub>=CH<sub>2</sub>.<br>
<strong>Reagents:</strong> ethene gas.<br>
<strong>Conditions:</strong> high temperature and high pressure, with a catalyst (for example a Ziegler–Natta catalyst).<br>
<strong>Observation:</strong> the colourless gas is converted into a white, waxy solid that is tough and flexible.</p>

<h4>Structure of the polymer chain</h4>
<p>The repeat unit is –CH<sub>2</sub>–CH<sub>2</sub>–. The chain is a long alkane: it is saturated, non-polar and chemically unreactive. It does not decolourise bromine water.</p>

<h4>Two forms of poly(ethene)</h4>
<ul>
<li><strong>Low-density poly(ethene), LDPE:</strong> made at high temperature and high pressure. The chains are branched, so they cannot pack closely. It is flexible and is used for carrier bags, plastic film and squeeze bottles.</li>
<li><strong>High-density poly(ethene), HDPE:</strong> made at lower temperature and pressure with a Ziegler–Natta catalyst. The chains are more linear and pack closely. It is rigid and is used for bottles, pipes, crates and containers.</li>
</ul>

<p>The difference between LDPE and HDPE is a good example of how the arrangement of polymer chains affects the properties of a material: linear chains pack better and give a harder, denser plastic.</p>

<h4>Uses of poly(ethene)</h4>
<ul>
<li>Plastic bags and packaging film</li>
<li>Bottles and containers</li>
<li>Pipes and cable insulation</li>
<li>Water tanks and toys</li>
</ul>

<div class="tip"><p><strong>Exam tip.</strong> When you write the equation, include the <em>n</em> on both sides and show the repeat unit in brackets with a subscript n. The two open bonds through the brackets show that the chain continues.</p></div>

`
      },

      {
        id: "pvc",
        title: "Poly(chloroethene) — PVC",
        html: `

<p>Poly(chloroethene) is commonly called <strong>PVC</strong> (polyvinyl chloride). It is made from chloroethene, CH<sub>2</sub>=CHCl:</p>

<div class="eq">n CH<sub>2</sub>=CHCl → –(CH<sub>2</sub>–CHCl)<sub>n</sub>–</div>

<p><strong>Monomer:</strong> chloroethene (vinyl chloride), CH<sub>2</sub>=CHCl.<br>
<strong>Reagents:</strong> chloroethene gas.<br>
<strong>Conditions:</strong> heat and pressure, with a catalyst.<br>
<strong>Observation:</strong> the colourless gas is converted into a white solid polymer.</p>

<p>The repeat unit is –CH<sub>2</sub>–CHCl–: the chlorine atom is a substituent on one of the two carbon atoms of the repeat unit. The carbon backbone is saturated.</p>

<h4>Uses of PVC</h4>
<ul>
<li>Rigid PVC: pipes, gutters, window frames, doors and electrical conduit.</li>
<li>Plasticised PVC (with added plasticisers): cable insulation, flooring, raincoats and upholstery.</li>
<li>Because PVC is resistant to water and rot, it is widely used for outdoor and plumbing applications.</li>
</ul>

<div class="warn"><p><strong>Environmental note.</strong> PVC contains chlorine. When it is burned, hydrogen chloride, HCl, is released — a corrosive, toxic gas that contributes to acid rain. Burning PVC can also produce very toxic chlorinated compounds. This makes the disposal of PVC more difficult than that of poly(ethene).</p></div>

<table class="data">
<caption>Poly(ethene) and PVC compared</caption>
<thead><tr><th></th><th>Poly(ethene)</th><th>PVC</th></tr></thead>
<tbody>
<tr><th scope="row">Monomer</th><td>ethene, CH<sub>2</sub>=CH<sub>2</sub></td><td>chloroethene, CH<sub>2</sub>=CHCl</td></tr>
<tr><th scope="row">Repeat unit</th><td>–CH<sub>2</sub>–CH<sub>2</sub>–</td><td>–CH<sub>2</sub>–CHCl–</td></tr>
<tr><th scope="row">Properties</th><td>Flexible (LDPE) or rigid (HDPE); waxy; non-polar</td><td>Rigid unless plasticised; polar C–Cl bond</td></tr>
<tr><th scope="row">Uses</th><td>Bags, bottles, film, pipes</td><td>Pipes, window frames, cable insulation, flooring</td></tr>
<tr><th scope="row">Combustion product</th><td>CO<sub>2</sub>, H<sub>2</sub>O (and CO if incomplete)</td><td>Also HCl from the chlorine content</td></tr>
</tbody>
</table>

`
      },

      {
        id: "other-polymers",
        title: "Other addition polymers",
        html: `

<p>The same principle applies to any alkene monomer. The table below gives some important examples.</p>

<table class="data">
<caption>Addition polymers from substituted alkenes</caption>
<thead><tr><th>Monomer</th><th>Polymer</th><th>Repeat unit</th><th>Typical uses</th></tr></thead>
<tbody>
<tr><th scope="row">Ethene, CH<sub>2</sub>=CH<sub>2</sub></th><td>Poly(ethene)</td><td>–CH<sub>2</sub>–CH<sub>2</sub>–</td><td>Bags, bottles, film, pipes</td></tr>
<tr><th scope="row">Propene, CH<sub>2</sub>=CHCH<sub>3</sub></th><td>Poly(propene)</td><td>–CH<sub>2</sub>–CH(CH<sub>3</sub>)–</td><td>Ropes, containers, carpets, car parts</td></tr>
<tr><th scope="row">Chloroethene, CH<sub>2</sub>=CHCl</th><td>Poly(chloroethene), PVC</td><td>–CH<sub>2</sub>–CHCl–</td><td>Pipes, window frames, cable insulation</td></tr>
<tr><th scope="row">Tetrafluoroethene, CF<sub>2</sub>=CF<sub>2</sub></th><td>Poly(tetrafluoroethene), PTFE</td><td>–CF<sub>2</sub>–CF<sub>2</sub>–</td><td>Non-stick coatings, waterproof clothing, seals</td></tr>
<tr><th scope="row">Phenylethene (styrene), C<sub>6</sub>H<sub>5</sub>CH=CH<sub>2</sub></th><td>Polystyrene</td><td>–CH<sub>2</sub>–CH(C<sub>6</sub>H<sub>5</sub>)–</td><td>Packaging, foam cups, insulation</td></tr>
<tr><th scope="row">Methyl 2-methylprop-2-enoate</th><td>Perspex (PMMA)</td><td>–CH<sub>2</sub>–C(CH<sub>3</sub>)(COOCH<sub>3</sub>)–</td><td>Transparent sheets, lenses, signs</td></tr>
</tbody>
</table>

<p>Notice that the polymer chain is always built from a <strong>two-carbon repeat unit</strong>, because the monomer is an alkene. All the atoms of the monomer — including substituents such as –CH<sub>3</sub>, –Cl, –F or a benzene ring — stay attached to the chain.</p>

<div class="note"><p><strong>Exam scope.</strong> The syllabus requires poly(ethene) and poly(chloroethene) (PVC) in detail. The other polymers are useful examples of how to apply the same repeat-unit rules to a substituted alkene.</p></div>

`
      },

      {
        id: "repeat-units-from-monomer",
        title: "From monomer to repeat unit",
        html: `
<ol>
<li>Write the monomer and identify the C=C bond.</li>
<li>Change the C=C double bond to a C–C single bond.</li>
<li>Extend a bond outwards from each of the two carbons that formed the double bond. These are the two open bonds that pass through the brackets.</li>
<li>Put square brackets round the unit and write a subscript <strong>n</strong> after the closing bracket.</li>
<li>Keep every substituent attached to its original carbon. Do not add or remove any atoms.</li>
</ol>

<p><strong>Ethene:</strong> CH<sub>2</sub>=CH<sub>2</sub> → –(CH<sub>2</sub>–CH<sub>2</sub>)<sub>n</sub>–</p>
<p><strong>Propene:</strong> CH<sub>2</sub>=CHCH<sub>3</sub> → –(CH<sub>2</sub>–CH(CH<sub>3</sub>))<sub>n</sub>–</p>
<p><strong>Chloroethene:</strong> CH<sub>2</sub>=CHCl → –(CH<sub>2</sub>–CHCl)<sub>n</sub>–</p>

<p>Draw the repeat unit as a two-carbon fragment in square brackets, with the two bonds extending through the brackets. The open bonds show that the chain continues in both directions.</p>
`
      },

      {
        id: "repeat-units-from-polymer",
        title: "From polymer to monomer",
        html: `
<h4>From polymer to monomer</h4>
<ol>
<li>Find the repeating unit inside the brackets.</li>
<li>Ignore the brackets and the open bonds; they represent links to neighbouring units.</li>
<li>Put a <strong>C=C double bond</strong> between the two carbons that had the open bonds.</li>
<li>Check that the monomer has a C=C bond and that all its atoms are accounted for.</li>
</ol>

<table class="data">
<caption>Polymer repeat unit → monomer</caption>
<thead><tr><th>Repeat unit</th><th>Monomer</th><th>Monomer name</th></tr></thead>
<tbody>
<tr><td>–CH<sub>2</sub>–CH<sub>2</sub>–</td><td>CH<sub>2</sub>=CH<sub>2</sub></td><td>ethene</td></tr>
<tr><td>–CH<sub>2</sub>–CH(CH<sub>3</sub>)–</td><td>CH<sub>2</sub>=CHCH<sub>3</sub></td><td>propene</td></tr>
<tr><td>–CH<sub>2</sub>–CHCl–</td><td>CH<sub>2</sub>=CHCl</td><td>chloroethene</td></tr>
<tr><td>–CF<sub>2</sub>–CF<sub>2</sub>–</td><td>CF<sub>2</sub>=CF<sub>2</sub></td><td>tetrafluoroethene</td></tr>
<tr><td>–CH<sub>2</sub>–CH(C<sub>6</sub>H<sub>5</sub>)–</td><td>CH<sub>2</sub>=CHC<sub>6</sub>H<sub>5</sub></td><td>phenylethene (styrene)</td></tr>
<tr><td>–CH<sub>2</sub>–C(CH<sub>3</sub>)<sub>2</sub>–</td><td>CH<sub>2</sub>=C(CH<sub>3</sub>)<sub>2</sub></td><td>2-methylpropene</td></tr>
</tbody>
</table>

<h4 class="worked-example">Worked examples</h4>
<p><strong>1.</strong> Identify the monomer that forms the polymer –(CH<sub>2</sub>–CH(CH<sub>2</sub>CH<sub>3</sub>))<sub>n</sub>–.</p>
<p>The repeat unit has two backbone carbons; the substituent on the second carbon is CH<sub>2</sub>CH<sub>3</sub>. Replacing the open bonds with a C=C gives CH<sub>2</sub>=CHCH<sub>2</sub>CH<sub>3</sub> — <strong>but-1-ene</strong>. The polymer is poly(but-1-ene).</p>

<p><strong>2.</strong> Write the repeat unit of the polymer formed from 2-methylpropene, CH<sub>2</sub>=C(CH<sub>3</sub>)<sub>2</sub>.</p>
<p>Change the C=C to a single bond and add the open bonds: –(CH<sub>2</sub>–C(CH<sub>3</sub>)<sub>2</sub>)<sub>n</sub>–. The carbon that was doubly bonded is now bonded to two methyl groups, and the other carbon is a CH<sub>2</sub> group.</p>

<p><strong>3.</strong> A polymer has the structure –(CH<sub>2</sub>–CH(Cl))–(CH<sub>2</sub>–CHCl)–(CH<sub>2</sub>–CHCl)–. Identify the monomer.</p>
<p>Look at one repeat unit, –CH<sub>2</sub>–CHCl–, and restore the C=C: CH<sub>2</sub>=CHCl, chloroethene. The polymer is PVC.</p>

<div class="tip"><p><strong>Common mistakes.</strong> (1) Do not put the <em>n</em> inside the bracket. (2) Do not forget the two open bonds through the brackets. (3) Do not change the number of hydrogen atoms: addition polymerisation loses nothing. (4) A substituent that was on the C=C carbon stays on that carbon in the repeat unit.</p></div>
`
      },

      {
        id: "disposal",
        title: "Disposal of polymers and the environment",
        html: `

<p>Poly(alkenes) are widely used because they are cheap, strong, lightweight, waterproof and unreactive. The very properties that make them useful also make them difficult to dispose of.</p>

<h4>Why poly(alkenes) are non-biodegradable</h4>
<ul>
<li>They are made of long, non-polar hydrocarbon chains held together by strong C–C and C–H bonds.</li>
<li>They contain no functional groups that can be hydrolysed (no ester, amide or –OH groups), and they are insoluble in water.</li>
<li>Micro-organisms do not have enzymes that can break these bonds, so the plastics are not broken down by bacteria or fungi.</li>
</ul>
<p>As a result, discarded plastic persists in the environment for many decades. Landfill sites fill up, plastic litter spoils the landscape, and plastic waste in the oceans harms marine life — animals can become entangled in it or mistake it for food.</p>

<h4>Problems with burning</h4>
<ul>
<li><strong>Complete combustion</strong> produces carbon dioxide and water. Carbon dioxide is a greenhouse gas, so burning plastics contributes to global warming.</li>
<li><strong>Incomplete combustion</strong> produces carbon monoxide (toxic) and carbon (soot and smoke).</li>
<li><strong>PVC contains chlorine.</strong> Burning it releases hydrogen chloride, HCl — a toxic, corrosive gas that can cause acid rain. Burning PVC can also form very toxic chlorinated organic compounds.</li>
<li>Burning waste plastics may also produce oxides of nitrogen at high temperatures.</li>
</ul>

<h4>Recycling and alternatives</h4>
<table class="data">
<caption>Ways of dealing with plastic waste</caption>
<thead><tr><th>Method</th><th>What is done</th><th>Advantages</th><th>Problems</th></tr></thead>
<tbody>
<tr><th scope="row">Recycling</th><td>Sort, clean and melt the plastic to make new products</td><td>Saves raw materials (oil); reduces landfill and CO<sub>2</sub></td><td>Sorting mixed plastics is difficult; contaminated plastic is hard to recycle; repeated recycling lowers quality</td></tr>
<tr><th scope="row">Energy recovery (incineration)</th><td>Burn the plastic and use the heat to generate electricity</td><td>Recovers some of the energy content; reduces landfill volume</td><td>Produces CO<sub>2</sub> and, if incomplete, CO and soot; PVC gives HCl; needs gas cleaning</td></tr>
<tr><th scope="row">Landfill</th><td>Bury the plastic</td><td>Simple and initially cheap</td><td>Occupies land; plastic does not decompose; can pollute soil and water</td></tr>
<tr><th scope="row">Biodegradable polymers</th><td>Use polymers that are broken down by microorganisms (e.g. polylactic acid, starch-based plastics)</td><td>Reduce persistence of waste</td><td>May need composting conditions; often more expensive; some are not fully biodegradable</td></tr>
</tbody>
</table>

<h4>What can be done?</h4>
<ul>
<li><strong>Reduce, reuse, recycle:</strong> use less plastic, reuse containers, and recycle where facilities exist.</li>
<li><strong>Design for recycling:</strong> use a single polymer type and avoid mixed materials that are hard to separate.</li>
<li><strong>Develop alternatives:</strong> biodegradable polymers and plastics made from renewable resources.</li>
<li><strong>Energy recovery:</strong> incinerate with modern scrubbing equipment, so that HCl and other acidic gases are removed.</li>
</ul>

<div class="note"><p><strong>Exam point.</strong> "Non-biodegradable" means that micro-organisms cannot break the polymer down. Always link this to the <strong>strong C–C and C–H bonds</strong> and the <strong>lack of hydrolysable functional groups</strong> in the hydrocarbon chain.</p></div>

`
      },

      {
        id: "summary",
        title: "Polymerisation: summary and check",
        html: `

<table class="data">
<caption>Addition polymerisation at a glance</caption>
<thead><tr><th>Monomer</th><th>Polymer</th><th>Repeat unit</th><th>Reaction conditions</th><th>Observation</th></tr></thead>
<tbody>
<tr><td>Ethene, CH<sub>2</sub>=CH<sub>2</sub></td><td>Poly(ethene)</td><td>–CH<sub>2</sub>–CH<sub>2</sub>–</td><td>Heat, high pressure, catalyst</td><td>Colourless gas → white waxy solid</td></tr>
<tr><td>Propene, CH<sub>2</sub>=CHCH<sub>3</sub></td><td>Poly(propene)</td><td>–CH<sub>2</sub>–CH(CH<sub>3</sub>)–</td><td>Heat, high pressure, catalyst</td><td>Colourless gas → white solid</td></tr>
<tr><td>Chloroethene, CH<sub>2</sub>=CHCl</td><td>PVC</td><td>–CH<sub>2</sub>–CHCl–</td><td>Heat, pressure, catalyst</td><td>Colourless gas → white solid</td></tr>
<tr><td>Tetrafluoroethene, CF<sub>2</sub>=CF<sub>2</sub></td><td>PTFE</td><td>–CF<sub>2</sub>–CF<sub>2</sub>–</td><td>Heat, pressure, catalyst</td><td>Gas → white solid</td></tr>
</tbody>
</table>

<h4>Check yourself</h4>
<ol>
<li>Draw the repeat unit of poly(chloroethene).</li>
<li>Identify the monomer of the polymer –(CH<sub>2</sub>–CH(CH<sub>3</sub>))<sub>n</sub>–.</li>
<li>Explain why poly(ethene) does not decolourise bromine water.</li>
<li>Give two reasons why poly(alkenes) are difficult to dispose of.</li>
<li>Name the toxic gas produced when PVC burns.</li>
</ol>

<div class="note"><p><strong>Answers.</strong> 1. –(CH<sub>2</sub>–CHCl)<sub>n</sub>– with the two open bonds through the brackets. 2. Propene, CH<sub>2</sub>=CHCH<sub>3</sub>. 3. The polymer chain is saturated — the C=C bonds were opened during polymerisation — so it has no π bond for bromine to add to. 4. It is non-biodegradable (strong C–C and C–H bonds, no hydrolysable groups); burning it produces CO<sub>2</sub>, and incomplete burning gives CO and soot. 5. Hydrogen chloride, HCl.</p></div>

`
      }
    ]
  });
})();
