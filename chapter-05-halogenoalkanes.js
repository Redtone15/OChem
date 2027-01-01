/* ==========================================================================
   CIE 9701 · AS Organic Chemistry — Chapter 5: Halogenoalkanes
   Plain script: pushes one chapter object onto window.OCHEM.chapters.
   ========================================================================== */
(function () {
  'use strict';

  window.OCHEM = window.OCHEM || {};
  window.OCHEM.chapters = window.OCHEM.chapters || [];

  window.OCHEM.chapters.push({
    id: "halogenoalkanes",
    number: 5,
    title: "Halogenoalkanes",
    overviews: [
`

<p>A <span class="term">halogenoalkane</span> is an alkane in which one or more hydrogen atoms have been replaced by a halogen atom: <span class="chem">R&ndash;X</span>, where X is F, Cl, Br or I. The functional group is the carbon&ndash;halogen bond, <span class="chem">C&ndash;X</span>. The general formula of a saturated monohalogenoalkane is <span class="chem">C<sub>n</sub>H<sub>2n+1</sub>X</span>.</p>
`
    ],
    sections: [
      {
        id: "halogenoalkane-group",
        title: "The halogenoalkane group and the polar C–X bond",
        html: `
<p>Halogens are more electronegative than carbon, so the shared electron pair is pulled towards the halogen atom. The bond is polar: <span class="chem">C<sup>&delta;+</sup>&ndash;X<sup>&delta;&minus;</sup></span>. The electron-deficient carbon is attacked by <strong>nucleophiles</strong> (species with a lone pair), and the halogen is called a <strong>leaving group</strong> because it departs as the halide ion <span class="chem">X<sup>&minus;</sup></span> when the bond breaks. This is why the characteristic reaction of a halogenoalkane is <strong>nucleophilic substitution</strong>.</p>
`
      },

      {
        id: "halogenoalkane-naming",
        title: "Naming halogenoalkanes",
        html: `
<div class="note"><p><strong>Naming rule.</strong> Halogenoalkanes are named as <strong>alkanes with a halogen prefix</strong> &mdash; there is no suffix for the halogen, so the ending stays <span class="chem">&ndash;ane</span>. Build the name as halogen prefix + stem + <span class="chem">&ndash;ane</span>: <span class="chem">CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>Cl</span> is chloro- + prop- + &ndash;ane = <strong>1-chloropropane</strong>.</p></div>
<p>The prefixes are <span class="chem">fluoro-</span>, <span class="chem">chloro-</span>, <span class="chem">bromo-</span> or <span class="chem">iodo-</span>. Number the chain so that the halogen atoms get the lowest possible numbers, and list the prefixes alphabetically (bromo before chloro before iodo).</p>
<ul>
  <li><span class="chem">CH<sub>3</sub>CH<sub>2</sub>Br</span> &mdash; bromoethane</li>
  <li><span class="chem">CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>Cl</span> &mdash; 1-chloropropane</li>
  <li><span class="chem">CH<sub>3</sub>CHBrCH<sub>3</sub></span> &mdash; 2-bromopropane</li>
  <li><span class="chem">CH<sub>2</sub>ClCH<sub>2</sub>Br</span> &mdash; 1-bromo-2-chloroethane</li>
  <li><span class="chem">CH<sub>3</sub>CH<sub>2</sub>C(Br)(CH<sub>3</sub>)CH(Cl)CH<sub>2</sub>CH<sub>3</sub></span> &mdash; 3-bromo-4-chloro-3-methylhexane</li>
</ul>
`
      },

      {
        id: "halogenoalkane-classification",
        title: "Classification of halogenoalkanes",
        html: `
<h4>Primary, secondary and tertiary</h4>
<ul>
  <li><strong>Primary (1&deg;):</strong> the carbon bonded to the halogen is joined to <em>one</em> other carbon atom. Example: 1-bromopropane, <span class="chem">CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>Br</span>; chloromethane, CH<sub>3</sub>Cl, is also classed as primary (the carbon is bonded to no other carbon).</li>
  <li><strong>Secondary (2&deg;):</strong> the carbon bonded to the halogen is joined to <em>two</em> other carbon atoms. Example: 2-bromopropane, <span class="chem">CH<sub>3</sub>CHBrCH<sub>3</sub></span>; 2-chlorobutane.</li>
  <li><strong>Tertiary (3&deg;):</strong> the carbon bonded to the halogen is joined to <em>three</em> other carbon atoms. Example: 2-bromo-2-methylpropane, <span class="chem">(CH<sub>3</sub>)<sub>3</sub>CBr</span>.</li>
</ul>
<p>The classification looks only at the carbon that carries the halogen. If a molecule contains more than one halogen atom, each one can be classified separately.</p>
`
      },

      {
        id: "halogenoalkane-properties",
        title: "Physical properties and bond strength",
        html: `
<h4>Physical properties</h4>
<ul>
  <li>Halogenoalkanes are colourless (the alkyl chlorides, bromides and iodides are mostly liquids or low-melting solids; chloromethane, bromomethane and chloroethane are gases). Many have a sweet smell.</li>
  <li>They are <strong>insoluble in water</strong> (the molecule is largely non-polar, and they cannot form hydrogen bonds with water) but dissolve readily in organic solvents. They are denser than water.</li>
  <li>Boiling points are <strong>higher than those of the corresponding alkanes</strong> because the polar C&ndash;X bond gives dipole&ndash;dipole attractions, and the molecules contain more electrons so London dispersion forces are also stronger.</li>
  <li>Down the group (F &rarr; Cl &rarr; Br &rarr; I) the boiling point <strong>increases</strong>: the molecules have more electrons and become larger, so London dispersion forces get stronger. For example, iodomethane is a liquid at room temperature while chloromethane is a gas.</li>
</ul>

<h4>Bond strength and reactivity</h4>
<p>Going down Group 7 the C&ndash;X bond becomes <strong>longer and weaker</strong>: the halogen atom is larger, so the overlap with the carbon orbital is less effective. The approximate bond enthalpies are:</p>
<table class="data">
  <caption>Table 5.1 &middot; Carbon&ndash;halogen bond strengths and reactivity</caption>
  <thead>
    <tr><th scope="col">Bond</th><th scope="col">Approximate bond enthalpy / kJ mol<sup>&minus;1</sup></th><th scope="col">Reactivity of the halogenoalkane</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">C&ndash;F</th><td>467</td><td>Least reactive &mdash; essentially unreactive</td></tr>
    <tr><th scope="row">C&ndash;Cl</th><td>346</td><td>Reacts slowly</td></tr>
    <tr><th scope="row">C&ndash;Br</th><td>290</td><td>Reacts readily</td></tr>
    <tr><th scope="row">C&ndash;I</th><td>228</td><td>Most reactive</td></tr>
  </tbody>
</table>
<p>Reactivity therefore <strong>increases down the group</strong>: iodo &gt; bromo &gt; chloro &gt; fluoro. The C&ndash;F bond is the strongest and the C&ndash;I bond the weakest, so the iodide releases its halide ion most easily in a nucleophilic substitution. The polarity of the bond is greatest for C&ndash;F, but bond strength outweighs polarity: the ease of breaking the C&ndash;X bond controls the rate.</p>

<div class="tip"><p><strong>Exam tip.</strong> Justify &ldquo;reactivity increases down the group&rdquo; by the <strong>decrease in C&ndash;X bond enthalpy</strong> (longer, weaker bonds) &mdash; not by polarity or the number of electrons.</p></div>
`
      },

      {
        id: "halogenoalkane-from-alkane",
        title: "From an alkane: free-radical substitution",
        html: `
<div class="eq">C<sub>2</sub>H<sub>6</sub> + Cl<sub>2</sub> &rarr; C<sub>2</sub>H<sub>5</sub>Cl + HCl</div>
<ul>
  <li><strong>Reagents:</strong> chlorine or bromine, Cl<sub>2</sub> or Br<sub>2</sub>, with the alkane (ethane is the example).</li>
  <li><strong>Conditions:</strong> ultraviolet light at room temperature.</li>
  <li><strong>Observation:</strong> the colour of the halogen fades; a white mist of hydrogen halide forms; colourless oily droplets of the halogenoalkane condense.</li>
  <li><strong>Limitation:</strong> with an alkane longer than ethane, hydrogen atoms in different positions can be replaced, so a <strong>mixture of isomers</strong> forms, and further substitution gives di- and polyhalogeno compounds. For example, ethane with chlorine gives chloroethane, then 1,1-dichloroethane and 1,2-dichloroethane, and so on. The reaction is difficult to stop at a single product.</li>
</ul>
`
      },

      {
        id: "halogenoalkane-from-alkene",
        title: "From an alkene: electrophilic addition",
        html: `
<div class="eq">CH<sub>2</sub>=CH<sub>2</sub> + Br<sub>2</sub> &rarr; CH<sub>2</sub>BrCH<sub>2</sub>Br<br>
CH<sub>3</sub>CH=CH<sub>2</sub> + HBr &rarr; CH<sub>3</sub>CHBrCH<sub>3</sub> (major) + CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>Br (minor)</div>
<ul>
  <li><strong>Reagents:</strong> the halogen, X<sub>2</sub>, or the hydrogen halide gas, HX(g), with the alkene.</li>
  <li><strong>Conditions:</strong> room temperature. The reaction with X<sub>2</sub> needs no catalyst and no light (it is carried out in the dark in an inert solvent); HX(g) adds at room temperature.</li>
  <li><strong>Observation:</strong> with bromine the orange-brown colour is discharged and a colourless liquid forms; with HX(g) the colourless gas is absorbed and white fumes of HX appear with moist air.</li>
  <li><strong>Note:</strong> addition of HX to an unsymmetrical alkene gives the Markovnikov product as the major product (see the alkene chapter). Only one product is formed from a given alkene with X<sub>2</sub> if the alkene is symmetrical (ethene &rarr; 1,2-dibromoethane).</li>
</ul>
`
      },

      {
        id: "halogenoalkane-from-alcohol",
        title: "From an alcohol: substitution of the OH group",
        html: `
<p>An alcohol reacts with a hydrogen halide or with a halogenating agent; the &ndash;OH group is replaced by a halogen atom. The equations and observations are:</p>
<div class="eq">CH<sub>3</sub>CH<sub>2</sub>OH + HBr &rarr; CH<sub>3</sub>CH<sub>2</sub>Br + H<sub>2</sub>O</div>
<ul>
  <li><strong>Reagents:</strong> concentrated hydrobromic acid (HBr) or hydrogen bromide gas; or KCl/KBr plus concentrated sulfuric acid, which produces HCl/HBr in situ; or PCl<sub>3</sub>, PCl<sub>5</sub> or SOCl<sub>2</sub>.</li>
  <li><strong>Conditions:</strong> HBr &mdash; heat under reflux; PCl<sub>3</sub> &mdash; heat; PCl<sub>5</sub> &mdash; room temperature; SOCl<sub>2</sub> &mdash; room temperature.</li>
  <li><strong>Observation:</strong> steamy (white) fumes of hydrogen halide; the oily halogenoalkane layer forms and is separated by distillation. With PCl<sub>5</sub> the reaction is vigorous; with SOCl<sub>2</sub> the fumes contain SO<sub>2</sub> as well as HCl.</li>
</ul>
<p><strong>Why thionyl chloride is often preferred:</strong> both by-products, SO<sub>2</sub> and HCl, are gases and escape, leaving a pure liquid chloroalkane without the need for distillation from an acidic mixture.</p>

<div class="tip"><p><strong>Exam tip.</strong> When asked how to make a halogenoalkane from an alcohol, quote one complete set: &ldquo;heat the alcohol under reflux with concentrated HBr&rdquo; (or &ldquo;with PCl<sub>5</sub> at room temperature&rdquo;). Note that &ldquo;KBr + concentrated H<sub>2</sub>SO<sub>4</sub>&rdquo; is a valid alternative because it makes HBr <em>in situ</em>.</p></div>
`
      },

      {
        id: "halogenoalkane-hydrolysis",
        title: "Hydrolysis with aqueous sodium hydroxide",
        html: `
<p>The characteristic reaction of a halogenoalkane is <span class="term">nucleophilic substitution</span>. A nucleophile, Nu<sup>&minus;</sup>, uses its lone pair to attack the partially positive carbon; the C&ndash;Nu bond forms as the C&ndash;X bond breaks heterolytically and the halide ion leaves:</p>
<div class="eq">R&ndash;X + Nu<sup>&minus;</sup> &rarr; R&ndash;Nu + X<sup>&minus;</sup></div>
<p>The halogen is replaced by another group &mdash; this is substitution, not addition: one group leaves as another arrives. The reaction works best in a polar solvent that dissolves both the ionic reagent and the halogenoalkane.</p>

<h4>(a) Hydrolysis with aqueous sodium hydroxide: an alcohol</h4>
<div class="eq">CH<sub>3</sub>CH<sub>2</sub>Br + NaOH(aq) &rarr; CH<sub>3</sub>CH<sub>2</sub>OH + NaBr</div>
<ul>
  <li><strong>Reagents:</strong> aqueous sodium hydroxide, NaOH(aq) (or KOH(aq)); the halogenoalkane.</li>
  <li><strong>Conditions:</strong> heat under reflux.</li>
  <li><strong>Observation:</strong> the oily bromoethane layer disappears and a single aqueous layer is formed; on distillation a colourless liquid alcohol with a characteristic smell is collected.</li>
  <li><strong>Nucleophile:</strong> OH<sup>&minus;</sup>. The reaction is also called <strong>hydrolysis</strong> (literally, breaking down with water).</li>
  <li><strong>Reflux:</strong> heating under reflux lets the mixture boil for a long time without loss of the volatile organic compound: the vapour condenses back into the flask.</li>
</ul>
<p>Water itself can act as a nucleophile, but the reaction is much slower: a neutral water molecule is a weaker nucleophile than the negatively charged hydroxide ion.</p>
`
      },

      {
        id: "halogenoalkane-cyanide",
        title: "Reaction with cyanide: chain extension",
        html: `
<div class="eq">CH<sub>3</sub>CH<sub>2</sub>Br + KCN &rarr; CH<sub>3</sub>CH<sub>2</sub>CN + KBr</div>
<ul>
  <li><strong>Reagents:</strong> potassium cyanide (or sodium cyanide) <strong>dissolved in ethanol</strong> &mdash; an ethanolic cyanide solution &mdash; with the halogenoalkane.</li>
  <li><strong>Conditions:</strong> heat under reflux.</li>
  <li><strong>Observation:</strong> no distinctive colour change; after work-up a colourless liquid nitrile with a pungent smell is obtained (distillation leaves the KBr behind).</li>
  <li><strong>Nucleophile:</strong> CN<sup>&minus;</sup>, which bonds to the carbon through its carbon atom.</li>
  <li><strong>Chain extension:</strong> bromoethane (2 C) gives propanenitrile (3 C). The nitrile can then be hydrolysed to a carboxylic acid or reduced to an amine, so this is a useful way to add one carbon to a chain.</li>
</ul>
<p>Full detail of the nitrile product and its further reactions is in the chapter on nitriles and amines.</p>
`
      },

      {
        id: "halogenoalkane-ammonia",
        title: "Reaction with ammonia: making a primary amine",
        html: `
<div class="eq">CH<sub>3</sub>CH<sub>2</sub>Br + 2NH<sub>3</sub> &rarr; CH<sub>3</sub>CH<sub>2</sub>NH<sub>2</sub> + NH<sub>4</sub>Br</div>
<ul>
  <li><strong>Reagents:</strong> <strong>excess</strong> ammonia, NH<sub>3</sub>, dissolved in ethanol; the halogenoalkane.</li>
  <li><strong>Conditions:</strong> heat under pressure (in a sealed tube).</li>
  <li><strong>Observation:</strong> no colour change during the reaction; after adding alkali and distilling, a colourless liquid (or gas) with a fishy smell is collected; its vapour turns damp red litmus paper blue (it is basic).</li>
  <li><strong>Nucleophile:</strong> NH<sub>3</sub>. A second ammonia molecule removes H<sup>+</sup> from the positively charged nitrogen, giving the ammonium salt NH<sub>4</sub>Br.</li>
  <li><strong>Why excess ammonia?</strong> the primary amine formed is itself a nucleophile that can attack more halogenoalkane, giving secondary and tertiary amines and ammonium salts. A large excess of ammonia makes ammonia overwhelmingly the most likely nucleophile, so the primary amine is the main product.</li>
</ul>
`
      },

      {
        id: "halogenoalkane-halide-test",
        title: "Identifying the halogen: silver nitrate test",
        html: `
<p>When a halogenoalkane is warmed with <strong>aqueous silver nitrate in ethanol</strong>, the halogen is hydrolysed to a halide ion, which reacts with Ag<sup>+</sup> to give a precipitate of the silver halide. The <strong>colour</strong> of the precipitate identifies the halogen and the <strong>rate</strong> at which it forms indicates how readily the C&ndash;X bond breaks.</p>
<div class="eq">CH<sub>3</sub>CH<sub>2</sub>Br + H<sub>2</sub>O &rarr; CH<sub>3</sub>CH<sub>2</sub>OH + HBr &nbsp;&nbsp;(hydrolysis)<br>
Ag<sup>+</sup> + Br<sup>&minus;</sup> &rarr; AgBr(s)</div>
<ul>
  <li><strong>Reagents:</strong> aqueous silver nitrate in ethanol (AgNO<sub>3</sub> in ethanol), with the halogenoalkane.</li>
  <li><strong>Conditions:</strong> warm in a water bath; the ethanol dissolves the halogenoalkane and the water provides the nucleophile.</li>
  <li><strong>Observation:</strong> a precipitate appears &mdash; <strong>white</strong> for chlorine (AgCl), <strong>cream / pale yellow</strong> for bromine (AgBr), <strong>yellow</strong> for iodine (AgI). Bromoethane gives a cream precipitate.</li>
  <li><strong>Rate:</strong> the precipitate forms fastest with an iodoalkane and slowest with a chloroalkane; a fluoroalkane gives no precipitate (the C&ndash;F bond is too strong to break).</li>
</ul>

<table class="data">
  <caption>Table 5.2 &middot; The silver nitrate test: halogen, precipitate and rate</caption>
  <thead>
    <tr><th scope="col">Halogen in the compound</th><th scope="col">Halide ion released</th><th scope="col">Silver halide precipitate</th><th scope="col">Colour</th><th scope="col">Rate of precipitate formation</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Chlorine (chloroalkane)</th><td>Cl<sup>&minus;</sup></td><td>AgCl</td><td>White</td><td>Slowest (C&ndash;Cl is strongest of the three)</td></tr>
    <tr><th scope="row">Bromine (bromoalkane)</th><td>Br<sup>&minus;</sup></td><td>AgBr</td><td>Cream / pale yellow</td><td>Moderate</td></tr>
    <tr><th scope="row">Iodine (iodoalkane)</th><td>I<sup>&minus;</sup></td><td>AgI</td><td>Yellow</td><td>Fastest (C&ndash;I is weakest)</td></tr>
    <tr><th scope="row">Fluorine (fluoroalkane)</th><td>F<sup>&minus;</sup> (not released)</td><td>None</td><td>No precipitate</td><td>C&ndash;F is too strong</td></tr>
  </tbody>
</table>

<div class="warn"><p><strong>Why not add NaOH first?</strong> The reaction must be carried out in neutral solution because hydroxide ions react with silver ions to give a brown precipitate of silver oxide, Ag<sub>2</sub>O, which would mask the silver halide. After a separate alkaline hydrolysis, the mixture would have to be <em>acidified with dilute nitric acid</em> before AgNO<sub>3</sub> is added.</p></div>

`
      },

      {
        id: "sn2-mechanism",
        title: "The SN2 mechanism",
        html: `
<p>There are two mechanisms of nucleophilic substitution: <span class="term">S<sub>N</sub>2</span> (bimolecular) and <span class="term">S<sub>N</sub>1</span> (unimolecular). Which one operates depends mainly on how many alkyl groups surround the carbon bearing the halogen.</p>

<h4>The S<sub>N</sub>2 mechanism &mdash; one step, bimolecular</h4>
<p>The nucleophile attacks the <span class="chem">&delta;+</span> carbon from the <strong>side opposite the halogen</strong> (back-side attack). As the new bond forms, the C&ndash;X bond breaks; the halogen departs with the electron pair as X<sup>&minus;</sup>. There is a single <strong>transition state</strong> in which the carbon is partially bonded both to the incoming nucleophile and to the departing halide &mdash; it is roughly five-coordinate and trigonal bipyramidal. There is <strong>no intermediate</strong> and no carbocation.</p>
<div class="eq">OH<sup>&minus;</sup> + CH<sub>3</sub>CH<sub>2</sub>Br &rarr; [HO&middot;&middot;&middot;CH<sub>2</sub>&middot;&middot;&middot;Br]<sup>&Dagger;</sup> &rarr; CH<sub>3</sub>CH<sub>2</sub>OH + Br<sup>&minus;</sup></div>
<ul>
  <li><strong>Rate equation:</strong> rate = k[halogenoalkane][nucleophile] &mdash; <strong>second order</strong> overall, because both species take part in the single rate-determining step.</li>
  <li><strong>Stereochemistry:</strong> attack from the opposite side can <strong>invert</strong> the arrangement at the carbon. If the carbon was chiral, the product has the inverted configuration (Walden inversion).</li>
  <li><strong>Favoured by:</strong> a <strong>primary</strong> halogenoalkane (little steric hindrance around the carbon), a strong nucleophile, and a polar aprotic solvent.</li>
</ul>

<figure class="diagram">
  {{svg:sn2}}
  <figcaption>S<sub>N</sub>2 mechanism: hydroxide attacks the carbon from the side opposite the halogen, through a single five-coordinate transition state, giving inversion of configuration.</figcaption>
</figure>
`
      },

      {
        id: "sn1-mechanism",
        title: "The SN1 mechanism",
        html: `
<h4>The S<sub>N</sub>1 mechanism &mdash; two steps, unimolecular</h4>
<p><strong>Step 1 (slow, rate-determining):</strong> the C&ndash;X bond breaks heterolytically on its own accord. The pair of electrons stays with the halogen, giving a halide ion and a <strong>carbocation</strong> intermediate.</p>
<div class="eq">(CH<sub>3</sub>)<sub>3</sub>CBr &rarr; (CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup> + Br<sup>&minus;</sup> &nbsp;(slow)</div>
<p><strong>Step 2 (fast):</strong> the nucleophile attacks the positively charged carbon with its lone pair, forming the new bond.</p>
<div class="eq">(CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup> + OH<sup>&minus;</sup> &rarr; (CH<sub>3</sub>)<sub>3</sub>COH &nbsp;(fast)</div>
<ul>
  <li><strong>Rate equation:</strong> rate = k[halogenoalkane] &mdash; <strong>first order</strong>, because only the halogenoalkane is involved in the slow step. The nucleophile does not appear in the rate equation.</li>
  <li><strong>The carbocation is planar:</strong> the three groups lie at about 120&deg; in a plane, with an empty p orbital perpendicular to it. The nucleophile can attack from either face, so if the product carbon is chiral a <strong>racemic mixture</strong> (50 : 50) forms and the product is optically inactive.</li>
  <li><strong>Favoured by:</strong> a <strong>tertiary</strong> halogenoalkane (a stable carbocation forms), a weak nucleophile, and a polar protic solvent (water, ethanol) that stabilises the developing ions.</li>
</ul>

<figure class="diagram">
  {{svg:sn1}}
  <figcaption>S<sub>N</sub>1 mechanism: slow heterolytic fission of the C&ndash;X bond gives a planar carbocation, which is then attacked from either face to give a racemic mixture.</figcaption>
</figure>

<h4>Why alkyl groups stabilise carbocations: the positive inductive effect</h4>
<p>An alkyl group is electron-donating: it pushes electron density towards the positively charged carbon through the &sigma; bonds. This <strong>positive inductive effect</strong> spreads the positive charge over more atoms and lowers the energy of the ion. The more alkyl groups on the C<sup>+</sup>, the more stable the carbocation:</p>
<div class="eq">tertiary carbocation &gt; secondary carbocation &gt; primary carbocation &gt; CH<sub>3</sub><sup>+</sup></div>
<p>That is why a tertiary halogenoalkane can break its C&ndash;X bond to form a carbocation, while a primary halogenoalkane cannot: a primary carbocation has only one alkyl group and is much less stable, so the energy needed to form it is too high. A primary halogenoalkane therefore reacts by S<sub>N</sub>2 instead.</p>

<figure class="diagram">
  {{svg:carbocation-stability}}
  <figcaption>Carbocation stability: the positive inductive effect of alkyl groups stabilises tertiary carbocations more than secondary or primary ones.</figcaption>
</figure>
`
      },

      {
        id: "sn1-sn2-comparison",
        title: "SN1 versus SN2: which and why",
        html: `
<h4>S<sub>N</sub>1 versus S<sub>N</sub>2 compared</h4>
<table class="data">
  <caption>Table 5.3 &middot; S<sub>N</sub>1 and S<sub>N</sub>2 mechanisms compared</caption>
  <thead>
    <tr><th scope="col">Feature</th><th scope="col">S<sub>N</sub>1</th><th scope="col">S<sub>N</sub>2</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Name and meaning</th><td>Substitution, Nucleophilic, Unimolecular (rate depends on one species)</td><td>Substitution, Nucleophilic, Bimolecular (rate depends on two species)</td></tr>
    <tr><th scope="row">Number of steps</th><td>Two</td><td>One</td></tr>
    <tr><th scope="row">Rate-determining step</th><td>The slow first step: heterolytic breaking of the C&ndash;X bond</td><td>The single step: the attack of the nucleophile as the C&ndash;X bond breaks</td></tr>
    <tr><th scope="row">Intermediate</th><td>A carbocation, R<sub>3</sub>C<sup>+</sup> (and a halide ion)</td><td>None &mdash; only a five-coordinate transition state</td></tr>
    <tr><th scope="row">Rate equation</th><td>rate = k[halogenoalkane] &mdash; first order</td><td>rate = k[halogenoalkane][nucleophile] &mdash; second order</td></tr>
    <tr><th scope="row">Favoured halogenoalkane</th><td>Tertiary (also secondary by a mixture)</td><td>Primary (also secondary by a mixture)</td></tr>
    <tr><th scope="row">Reason</th><td>The tertiary carbocation is stable: the positive inductive effect of three alkyl groups stabilises the charge</td><td>The primary carbon has little steric hindrance, so the nucleophile can attack it from the back side</td></tr>
    <tr><th scope="row">Stereochemistry</th><td>Planar carbocation is attacked from either face &rarr; racemic mixture when the product is chiral</td><td>Back-side attack &rarr; inversion of configuration at a chiral carbon (Walden inversion)</td></tr>
    <tr><th scope="row">Nucleophile and solvent</th><td>Weak nucleophile is sufficient; polar protic solvent (water, ethanol)</td><td>Strong nucleophile; polar aprotic solvent</td></tr>
    <tr><th scope="row">Example</th><td>(CH<sub>3</sub>)<sub>3</sub>CBr + OH<sup>&minus;</sup> &rarr; (CH<sub>3</sub>)<sub>3</sub>COH + Br<sup>&minus;</sup></td><td>CH<sub>3</sub>CH<sub>2</sub>Br + OH<sup>&minus;</sup> &rarr; CH<sub>3</sub>CH<sub>2</sub>OH + Br<sup>&minus;</sup></td></tr>
  </tbody>
</table>

<div class="tip"><p><strong>Exam technique.</strong> For an S<sub>N</sub>1 or S<sub>N</sub>2 mechanism you must show: (1) curly arrows from the nucleophile lone pair to the &delta;+ carbon and from the C&ndash;X bond to the halogen; (2) all charges and lone pairs; (3) for S<sub>N</sub>1, the carbocation intermediate with its positive charge and planar shape. State which step is slow for S<sub>N</sub>1.</p></div>
`
      },

      {
        id: "elimination",
        title: "Elimination: making an alkene with ethanolic sodium hydroxide",
        html: `

<p>A halogenoalkane that is heated with <strong>sodium hydroxide dissolved in ethanol</strong> undergoes <span class="term">elimination</span> rather than substitution: hydrogen bromide is removed from the molecule and a C=C double bond is formed.</p>

<div class="eq">CH<sub>3</sub>CH<sub>2</sub>Br + NaOH (in ethanol) &rarr; CH<sub>2</sub>=CH<sub>2</sub> + NaBr + H<sub>2</sub>O</div>

<ul>
  <li><strong>Reagents:</strong> sodium hydroxide dissolved in <strong>ethanol</strong> (ethanolic NaOH); the halogenoalkane (bromoethane is the example).</li>
  <li><strong>Conditions:</strong> heat under reflux (a strong heat is needed).</li>
  <li><strong>Observation:</strong> a colourless gas is evolved; it <strong>decolourises bromine water</strong> and burns with a bright, smoky flame &mdash; ethene. A white precipitate of NaBr may appear on cooling.</li>
  <li><strong>Reaction type:</strong> elimination (specifically, dehydrohalogenation: the removal of HX). A small molecule, HBr, is removed from one larger reactant, leaving a double bond.</li>
  <li><strong>Role of the hydroxide ion:</strong> here OH<sup>&minus;</sup> acts as a <strong>base</strong>, not as a nucleophile. It removes a hydrogen atom (as H<sup>+</sup>) from the carbon <em>next to</em> the one that carries the halogen (the &beta;-carbon).</li>
</ul>

<h4>The mechanism: E2 elimination</h4>
<p>Elimination is a concerted, one-step process. The hydroxide ion removes the &beta;-hydrogen; the electrons of the C&ndash;H bond form the &pi; bond of the C=C; and the bromide ion leaves at the same time.</p>
<div class="eq">OH<sup>&minus;</sup> + H&ndash;CH<sub>2</sub>&ndash;CH<sub>2</sub>&ndash;Br &rarr; CH<sub>2</sub>=CH<sub>2</sub> + H<sub>2</sub>O + Br<sup>&minus;</sup></div>
<ul>
  <li>A curly arrow from the lone pair of OH<sup>&minus;</sup> to the &beta;-H;</li>
  <li>a curly arrow from the C&ndash;H bond to the C&ndash;C region to make the &pi; bond;</li>
  <li>a curly arrow from the C&ndash;Br bond to the bromine atom.</li>
</ul>

<figure class="diagram">
  {{svg:elimination}}
  <figcaption>E2 elimination: hydroxide in ethanol removes a &beta;-hydrogen from bromoethane while bromide leaves, forming ethene, water and bromide.</figcaption>
</figure>

<h4>Substitution or elimination? The solvent decides</h4>
<table class="data">
  <caption>Table 5.4 &middot; The solvent decides: aqueous NaOH gives substitution, ethanolic NaOH gives elimination</caption>
  <thead>
    <tr><th scope="col">Reagent</th><th scope="col">Conditions</th><th scope="col">Role of OH<sup>&minus;</sup></th><th scope="col">Reaction</th><th scope="col">Product and observation</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">NaOH(aq) &mdash; aqueous</th><td>Heat under reflux</td><td>Nucleophile</td><td>Substitution (hydrolysis)</td><td>Ethanol; oily layer disappears, single layer forms</td></tr>
    <tr><th scope="row">NaOH in ethanol &mdash; ethanolic</th><td>Heat under reflux</td><td>Base</td><td>Elimination</td><td>Ethene; colourless gas that decolourises bromine water</td></tr>
  </tbody>
</table>

<p><strong>Why does the solvent matter?</strong> In water the hydroxide ion is well solvated and behaves mainly as a nucleophile, attacking the &delta;+ carbon. In ethanol the medium is less polar towards ions; OH<sup>&minus;</sup> behaves mainly as a base and abstracts the &beta;-hydrogen. Elimination is also favoured by <strong>good leaving groups</strong> and by heating. Always quote the solvent when you name the reagent: &ldquo;NaOH in ethanol&rdquo; or &ldquo;NaOH(aq)&rdquo; is a marking point.</p>

<h4>Elimination from an unsymmetrical halogenoalkane (extension)</h4>
<p>If the carbon next to the C&ndash;X carbon carries hydrogen atoms on either side, more than one alkene can be produced. For example, 2-bromobutane with ethanolic NaOH can give but-2-ene or but-1-ene. The alkene that carries more alkyl groups on the C=C is usually the major product (Saytzeff's rule).</p>

<div class="warn"><p><strong>Common mistakes.</strong> (1) Writing NaOH(aq) for the elimination &mdash; it gives the alcohol, not the alkene. (2) Saying OH<sup>&minus;</sup> is acting as a nucleophile in elimination &mdash; it is a base. (3) Forgetting the water and sodium bromide products: the equation balances only with NaBr and H<sub>2</sub>O included. (4) Drawing the mechanism with the H removed from the carbon that carries the halogen &mdash; it must be removed from the adjacent (&beta;) carbon.</p></div>

`
      },

      {
        id: "halogenoalkane-reactivity",
        title: "Reactivity and the rate of hydrolysis",
        html: `
<p>The rate at which a halogenoalkane is hydrolysed (for example in the silver nitrate test) depends on two factors.</p>

<p><strong>1. The halogen present:</strong> the C&ndash;X bond gets weaker and longer down the group, so the rate of hydrolysis increases: iodo &gt; bromo &gt; chloro &gt; fluoro. The weaker the C&ndash;X bond, the more easily it breaks and the quicker the halide ion is released. Fluoroalkanes are essentially inert because the C&ndash;F bond is so strong.</p>

<p><strong>2. The class of halogenoalkane:</strong> for a given halogen, the rate of hydrolysis increases primary &lt; secondary &lt; tertiary. This is because the mechanism changes: primary halogenoalkanes react by S<sub>N</sub>2 (requires the nucleophile to attack), while tertiary halogenoalkanes react by S<sub>N</sub>1 through a stable carbocation. The tertiary carbocation is stabilised by the positive inductive effect of three alkyl groups, so its formation is fast.</p>

`
      },


      {
        id: "halogenoalkane-summary",
        title: "Halogenoalkane reactions: summary and check",
        html: `

<table class="data">
  <caption>Table 5.5 &middot; All the halogenoalkane reactions for 9701</caption>
  <thead>
    <tr><th scope="col">Reaction</th><th scope="col">Reagents</th><th scope="col">Conditions</th><th scope="col">Observation</th><th scope="col">Product</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Hydrolysis (nucleophilic substitution)</th><td>NaOH(aq)</td><td>Heat under reflux</td><td>Oily layer disappears; a single layer forms</td><td>Alcohol</td></tr>
    <tr><th scope="row">With cyanide (substitution)</th><td>KCN or NaCN dissolved in ethanol</td><td>Heat under reflux</td><td>No visible change; colourless pungent liquid after distillation</td><td>Nitrile (chain lengthened by one carbon)</td></tr>
    <tr><th scope="row">With ammonia (substitution)</th><td>Excess NH<sub>3</sub> in ethanol</td><td>Heat under pressure in a sealed tube</td><td>Fishy-smelling product; vapour turns damp red litmus blue</td><td>Primary amine</td></tr>
    <tr><th scope="row">Hydrolysis with water</th><td>Water; AgNO<sub>3</sub> in ethanol for the test</td><td>Warm in a water bath</td><td>AgCl white, AgBr cream, AgI yellow; I fastest, Cl slowest</td><td>Alcohol + silver halide precipitate</td></tr>
    <tr><th scope="row">Elimination</th><td>NaOH dissolved in ethanol</td><td>Heat under reflux</td><td>Colourless gas evolved; decolourises bromine water</td><td>Alkene + NaBr + H<sub>2</sub>O</td></tr>
  </tbody>
</table>

<h4>Check yourself</h4>
<ol>
  <li>Classify each halogenoalkane as primary, secondary or tertiary: (a) 1-bromopropane, (b) 2-bromo-2-methylpropane, (c) 2-chlorobutane.</li>
  <li>Name the reagent and condition needed to convert bromoethane into ethene, and state the observation.</li>
  <li>Give one reason why reactivity towards nucleophilic substitution increases from chloroethane to iodoethane.</li>
  <li>Give one reason why tertiary halogenoalkanes prefer the S<sub>N</sub>1 mechanism while primary halogenoalkanes prefer S<sub>N</sub>2.</li>
  <li>A halogenoalkane gives a yellow precipitate when warmed with aqueous silver nitrate in ethanol. Which halogen is present?</li>
  <li>Write the rate equation of the S<sub>N</sub>1 mechanism and identify the rate-determining step.</li>
</ol>

<div class="note"><p><strong>Answers.</strong> 1. (a) primary; (b) tertiary; (c) secondary. 2. Sodium hydroxide dissolved in ethanol, heated under reflux; a colourless gas is evolved which decolourises bromine water. 3. The C&ndash;I bond is longer and weaker than the C&ndash;Cl bond (bond enthalpies about 228 compared with 346 kJ mol<sup>&minus;1</sup>), so it breaks more easily. 4. A tertiary carbocation is stabilised by the positive inductive effect of three alkyl groups so the S<sub>N</sub>1 slow step is feasible; a primary carbon has little steric hindrance, allowing back-side attack in the one-step S<sub>N</sub>2 mechanism (and a primary carbocation would be too unstable). 5. Iodine. 6. rate = k[halogenoalkane]; the slow step is the heterolytic breaking of the C&ndash;X bond to form the carbocation.</p></div>

`
      }
    ]
  });
})();
