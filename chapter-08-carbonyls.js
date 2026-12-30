/* ==========================================================================
   CIE 9701 · AS Organic Chemistry — Chapter 8: Carbonyl Compounds: Aldehydes and Ketones
   Plain script: pushes one chapter object onto window.OCHEM.chapters.
   ========================================================================== */
(function () {
  'use strict';

  window.OCHEM = window.OCHEM || {};
  window.OCHEM.chapters = window.OCHEM.chapters || [];

  window.OCHEM.chapters.push({
    id: "carbonyls",
    number: 8,
    title: "Carbonyl Compounds: Aldehydes and Ketones",
    overviews: [
`
<p class="note"><strong>Topic 17.1 coverage.</strong> This chapter covers every learning outcome for aldehydes and ketones: preparation by oxidation of alcohols <em>and</em> distillation (17.1.1), reduction with NaBH<sub>4</sub> or LiAlH<sub>4</sub> and addition of HCN/KCN with heat (17.1.2), the nucleophilic addition mechanism (17.1.3), the 2,4-DNPH test (17.1.4), Fehling&rsquo;s, Tollens&rsquo; and ease of oxidation to tell aldehydes from ketones (17.1.5), and the iodoform test for a CH<sub>3</sub>CO&ndash; group (17.1.6).</p>

<p>Both aldehydes and ketones contain the <span class="term">carbonyl group</span>, a carbon&ndash;oxygen double bond, <span class="chem">C<sup>&delta;+</sup>=O<sup>&delta;&minus;</sup></span>. The oxygen is more electronegative than carbon, so the bond is strongly polar and the carbonyl carbon is electron-deficient &mdash; it is the site of attack by nucleophiles.</p>

<table class="data">
  <caption>Table 8.1 &middot; Aldehydes versus ketones</caption>
  <thead>
    <tr><th scope="col">Feature</th><th scope="col">Aldehyde</th><th scope="col">Ketone</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Group on the carbonyl carbon</th><td>One hydrogen atom and one alkyl (or aryl) group: <span class="chem">R&ndash;CHO</span></td><td>Two alkyl (or aryl) groups: <span class="chem">R&ndash;CO&ndash;R</span></td></tr>
    <tr><th scope="row">General formula</th><td><span class="chem">C<sub>n</sub>H<sub>2n</sub>O</span> (saturated aldehydes and ketones are isomers)</td><td><span class="chem">C<sub>n</sub>H<sub>2n</sub>O</span> (same general formula as aldehydes)</td></tr>
    <tr><th scope="row">Position of the carbonyl</th><td>Always at the end of the chain &mdash; the carbonyl carbon is C1</td><td>Inside the chain &mdash; the carbonyl carbon is in the middle of the chain</td></tr>
    <tr><th scope="row">Suffix</th><td><span class="chem">-al</span></td><td><span class="chem">-one</span></td></tr>
    <tr><th scope="row">Examples</th><td>Methanal <span class="chem">HCHO</span>, ethanal <span class="chem">CH<sub>3</sub>CHO</span>, propanal <span class="chem">CH<sub>3</sub>CH<sub>2</sub>CHO</span></td><td>Propanone <span class="chem">CH<sub>3</sub>COCH<sub>3</sub></span>, butanone <span class="chem">CH<sub>3</sub>COCH<sub>2</sub>CH<sub>3</sub></span>, pentan-2-one</td></tr>
    <tr><th scope="row">Ease of oxidation</th><td>Easily oxidised to a carboxylic acid</td><td>Resistant to mild oxidising agents (strong oxidation can cleave the molecule)</td></tr>
  </tbody>
</table>
`,
`
<p>No single test identifies a carbonyl compound on its own. The four tests below are used together: 2,4-DNPH confirms a carbonyl group is present, Fehling&rsquo;s and Tollens&rsquo; reagents distinguish an aldehyde from a ketone, and the iodoform test detects a particular structural feature (CH<sub>3</sub>CO&ndash;). The comparison table is the one to learn by heart.</p>

<table class="data">
  <caption>Table 8.2 &middot; Carbonyl tests compared: 2,4-DNPH, Fehling&rsquo;s, Tollens&rsquo; and iodoform</caption>
  <thead>
    <tr><th scope="col">Test</th><th scope="col">Reagent</th><th scope="col">Conditions</th><th scope="col">Positive result / observation</th><th scope="col">What it shows</th></tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">2,4-DNPH test</th>
      <td>2,4-dinitrophenylhydrazine dissolved in dilute sulfuric acid (Brady&rsquo;s reagent)</td>
      <td>Room temperature; add a few drops and shake</td>
      <td>Orange (orange-red) <strong>precipitate</strong> (a yellow-orange solid derivative)</td>
      <td>Confirms a <strong>carbonyl group</strong> in an aldehyde or ketone. No precipitate with alcohols, carboxylic acids, esters or ethers. The solid can be recrystallised and its melting point used to identify the specific carbonyl compound.</td>
    </tr>
    <tr>
      <th scope="row">Fehling&rsquo;s test</th>
      <td>Fehling&rsquo;s solution: aqueous copper(II) sulfate mixed with alkaline potassium sodium tartrate (a complex of Cu<sup>2+</sup>)</td>
      <td>Warm the mixture (water bath)</td>
      <td>Blue solution &rarr; a <strong>red-brown (brick-red) precipitate of Cu<sub>2</sub>O</strong></td>
      <td><strong>Aldehyde positive</strong>; the aldehyde is oxidised to a carboxylate ion and Cu<sup>2+</sup> is reduced to Cu<sup>+</sup> (Cu<sub>2</sub>O). Ketones give <strong>no reaction</strong> (the solution stays blue). Fehling&rsquo;s does not react with aromatic aldehydes such as benzaldehyde.</td>
    </tr>
    <tr>
      <th scope="row">Tollens&rsquo; test</th>
      <td>Tollens&rsquo; reagent: ammoniacal silver nitrate, [Ag(NH<sub>3</sub>)<sub>2</sub>]<sup>+</sup>, freshly prepared</td>
      <td>Warm in a clean water bath; use a clean test tube</td>
      <td>A <strong>silver mirror</strong> or grey-black precipitate of silver metal</td>
      <td><strong>Aldehyde positive</strong>; Ag<sup>+</sup> is reduced to Ag and the aldehyde is oxidised to a carboxylate ion. Ketones give <strong>no reaction</strong> (no silver mirror).</td>
    </tr>
    <tr>
      <th scope="row">Iodoform test</th>
      <td>Aqueous iodine in aqueous sodium hydroxide: I<sub>2</sub>(aq) + NaOH(aq) (alkaline iodine solution)</td>
      <td>Warm gently</td>
      <td>A <strong>yellow precipitate of triiodomethane</strong>, CHI<sub>3</sub> (iodoform), with a characteristic antiseptic smell</td>
      <td>Presence of a <strong>CH<sub>3</sub>CO&ndash; group</strong> (ethanal or a methyl ketone such as propanone), or of a CH<sub>3</sub>CH(OH)&ndash; group (ethanol, secondary alcohols with that group). Does <em>not</em> distinguish aldehyde from ketone by itself.</td>
    </tr>
  </tbody>
</table>
`
    ],
    sections: [
      {
        id: "carbonyl-group",
        title: "The carbonyl group",
        html: `
<p><span class="term">Aldehydes</span> and <span class="term">ketones</span> both contain the <strong>carbonyl group</strong>, a carbon&ndash;oxygen double bond, <span class="chem">C=O</span>. Saturated, acyclic aldehydes and ketones are isomers with the general formula <span class="chem">C<sub>n</sub>H<sub>2n</sub>O</span>.</p>

<h4>Aldehyde versus ketone</h4>
<ul>
  <li><strong>Aldehyde:</strong> the carbonyl carbon is bonded to at least one hydrogen atom, <span class="chem">R&ndash;CHO</span>, so the carbonyl group is at the <em>end</em> of the chain. Methanal is <span class="chem">HCHO</span>; ethanal is <span class="chem">CH<sub>3</sub>CHO</span>.</li>
  <li><strong>Ketone:</strong> the carbonyl carbon is bonded to two carbon atoms, <span class="chem">R&ndash;CO&ndash;R&prime;</span>, so the carbonyl group is <em>inside</em> the chain. Propanone is <span class="chem">CH<sub>3</sub>COCH<sub>3</sub></span>.</li>
</ul>

<h4>Bonding and polarity</h4>
<ul>
  <li>The carbonyl carbon is <strong>sp<sup>2</sup> hybridised</strong> and bonded to three atoms, so the carbonyl group is <strong>trigonal planar</strong> with bond angles of about <strong>120°</strong>.</li>
  <li>The <span class="chem">C=O</span> double bond is one σ bond plus one π bond. Oxygen is more electronegative than carbon, so the bond is strongly polar: <span class="chem">C<sup>&delta;+</sup>=O<sup>&delta;&minus;</sup></span>.</li>
  <li>The electron-deficient carbonyl carbon is the site of attack by <strong>nucleophiles</strong>, which is why aldehydes and ketones undergo nucleophilic addition (for example with HCN, NaBH<sub>4</sub> or LiAlH<sub>4</sub>).</li>
</ul>

<div class="note"><p><strong>Exam point.</strong> Aldehydes and ketones have the same functional group; the difference is what is attached to the carbonyl carbon &mdash; one H and one alkyl group in an aldehyde, two alkyl groups in a ketone. Propanal and propanone are functional-group isomers, both <span class="chem">C<sub>3</sub>H<sub>6</sub>O</span>.</p></div>
`
      },

      {
        id: "carbonyl-naming",
        title: "Naming aldehydes and ketones",
        html: `
<div class="note"><p><strong>Naming rule.</strong> Aldehydes end in <span class="chem">&ndash;al</span>; ketones end in <span class="chem">&ndash;one</span>. Both replace the <span class="chem">&ndash;ane</span> ending of the alkane name: propane gives propanal (an aldehyde) or propanone (a ketone).</p></div>

<table class="data">
<caption>Suffixes, position and examples for aldehydes and ketones</caption>
<thead><tr><th>Class</th><th>Suffix</th><th>Position of the C=O</th><th>Examples</th></tr></thead>
<tbody>
<tr><th scope="row">Aldehyde</th><td><span class="chem">&ndash;al</span></td><td>At the end of the chain; the carbonyl carbon is always C1, so no number is needed.</td><td>methanal, <span class="chem">HCHO</span>; ethanal, <span class="chem">CH<sub>3</sub>CHO</span>; propanal, <span class="chem">CH<sub>3</sub>CH<sub>2</sub>CHO</span></td></tr>
<tr><th scope="row">Ketone</th><td><span class="chem">&ndash;one</span></td><td>Inside the chain; number to give the C=O the lowest locant, written before the suffix.</td><td>propanone, <span class="chem">CH<sub>3</sub>COCH<sub>3</sub></span>; butanone, <span class="chem">CH<sub>3</sub>COCH<sub>2</sub>CH<sub>3</sub></span>; pentan-2-one, <span class="chem">CH<sub>3</sub>COCH<sub>2</sub>CH<sub>2</sub>CH<sub>3</sub></span></td></tr>
</tbody>
</table>

<ul>
  <li><strong>Aldehydes:</strong> find the longest carbon chain that contains the carbonyl carbon. That chain includes C1; no number is needed because the <span class="chem">&ndash;CHO</span> carbon is always C1. Ethanal has two carbons; propanal has three; 2-methylpropanal has a branched chain.</li>
  <li><strong>Ketones:</strong> the suffix is <span class="chem">&ndash;one</span>. Number the chain from the end nearer the carbonyl carbon. Propanone is symmetrical; pentan-2-one and pentan-3-one are position isomers. For a five-carbon ketone the carbonyl position must be stated because the chain is long enough for two different positions.</li>
  <li>In cyclic ketones the carbonyl carbon is numbered C1; the cyclo prefix comes before the stem (e.g. cyclohexanone).</li>
</ul>
`
      },

      {
        id: "carbonyl-properties",
        title: "Physical properties of carbonyl compounds",
        html: `
<p>Aldehydes and ketones have no hydrogen atom attached directly to an oxygen, so their molecules cannot hydrogen-bond with each other. They do have a polar <span class="chem">C=O</span> bond, so <strong>dipole&ndash;dipole attractions</strong> between molecules make their boiling points higher than those of the corresponding alkanes, but lower than those of the corresponding alcohols (which form hydrogen bonds).</p>

<p class="eq">boiling point: alkane &lt; carbonyl compound &lt; alcohol</p>

<p>Small aldehydes and ketones are freely soluble in water because they form hydrogen bonds with water molecules through the lone pairs on the carbonyl oxygen. Solubility falls as the hydrocarbon chain lengthens: the non-polar part grows, the energy gained from hydrogen bonding stays roughly the same, and dispersion forces between the organic molecules compete with solute&ndash;water attractions. Methanal, ethanal, propanal and propanone are all miscible with water in all proportions.</p>

<div class="tip"><p><strong>Exam tip.</strong> A molecule with the formula <span class="chem">C<sub>3</sub>H<sub>6</sub>O</span> could be propanal (an aldehyde) or propanone (a ketone): they are <em>functional-group isomers</em>. You cannot tell them apart from the formula alone; use the tests in this chapter.</p></div>
`
      },

      {
        id: "carbonyl-from-primary-alcohol",
        title: "Oxidation of a primary alcohol to an aldehyde",
        html: `
<p>Primary and secondary alcohols can be oxidised to carbonyl compounds. The key practical point is that the product must not be left in contact with the oxidising mixture longer than necessary, or it will be oxidised further (aldehydes easily become carboxylic acids).</p>

<h4>(a) Oxidation of a primary alcohol to an aldehyde</h4>
<p class="eq">2 RCH<sub>2</sub>OH + [O] &rarr; 2 RCHO + H<sub>2</sub>O &nbsp;&nbsp;(e.g. CH<sub>3</sub>CH<sub>2</sub>OH + [O] &rarr; CH<sub>3</sub>CHO + H<sub>2</sub>O)</p>
<ul>
  <li><strong>Reagents:</strong> acidified potassium dichromate(VI), <span class="chem">K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub>(aq) / H<sub>2</sub>SO<sub>4</sub></span>, or acidified potassium manganate(VII), <span class="chem">KMnO<sub>4</sub>(aq) / H<sub>2</sub>SO<sub>4</sub></span>.</li>
  <li><strong>Conditions:</strong> warm gently and <strong>distil off the aldehyde as soon as it forms</strong>. The boiling point of the aldehyde (around 21&nbsp;&deg;C for ethanal) is lower than that of the alcohol, so it leaves the flask before it is oxidised again.</li>
  <li><strong>Observation:</strong> the orange dichromate(VI) solution turns green (Cr<sub>2</sub>O<sub>7</sub><sup>2&minus;</sup> is reduced to Cr<sup>3+</sup>); a colourless, volatile liquid with a sharp, fruity smell distils over. With acidified KMnO<sub>4</sub> the purple solution turns colourless.</li>
  <li><strong>Note:</strong> if the mixture is <em>refluxed</em> instead of distilled, the aldehyde is oxidised all the way to the carboxylic acid, RCOOH.</li>
</ul>
`
      },

      {
        id: "carbonyl-from-secondary-alcohol",
        title: "Oxidation of a secondary alcohol to a ketone",
        html: `
<p class="eq">RCH(OH)R&prime; + [O] &rarr; RCOR&prime; + H<sub>2</sub>O &nbsp;&nbsp;(e.g. CH<sub>3</sub>CH(OH)CH<sub>3</sub> + [O] &rarr; CH<sub>3</sub>COCH<sub>3</sub> + H<sub>2</sub>O)</p>
<ul>
  <li><strong>Reagents:</strong> acidified potassium dichromate(VI), <span class="chem">K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub>(aq) / H<sub>2</sub>SO<sub>4</sub></span>, or acidified potassium manganate(VII).</li>
  <li><strong>Conditions:</strong> warm under reflux (the ketone is not easily oxidised further, so it can be distilled off after reflux).</li>
  <li><strong>Observation:</strong> orange &rarr; green (dichromate); purple &rarr; colourless (manganate). The ketone is a colourless liquid with a sweet smell (propanone is a common solvent).</li>
  <li>Tertiary alcohols have no hydrogen on the carbinol carbon and <strong>do not react</strong> with these oxidising agents; the orange solution stays orange.</li>
</ul>
`
      },

      {
        id: "carbonyl-from-alkene",
        title: "Oxidative cleavage of alkenes",
        html: `
<p class="eq">RCH=CHR&prime; + hot conc. acidified KMnO<sub>4</sub> &rarr; RCHO + R&prime;CHO (the C=C bond is broken)</p>
<ul>
  <li><strong>Reagents:</strong> hot, concentrated, acidified <span class="chem">KMnO<sub>4</sub></span>.</li>
  <li><strong>Conditions:</strong> heat.</li>
  <li><strong>Observation:</strong> purple manganate(VII) decolourises; the product depends on the groups on each alkene carbon: a carbon with one H gives an aldehyde, a carbon with two H gives methanoic acid/CO<sub>2</sub>, a carbon with no H gives a ketone.</li>
</ul>

<div class="tip"><p><strong>Exam tip.</strong> <em>Distillation</em> = aldehyde from a primary alcohol. <em>Reflux</em> = carboxylic acid from a primary alcohol; ketone from a secondary alcohol. Always name the oxidising agent <em>and</em> state acidified.</p></div>
`
      },

      {
        id: "carbonyl-reduction-nabh4",
        title: "Reduction with NaBH4",
        html: `
<p>Reduction of a carbonyl compound converts the <span class="chem">C=O</span> bond into a <span class="chem">C&ndash;OH</span> bond. The carbonyl oxygen gains hydrogen; the carbon is reduced. The product is an alcohol.</p>

<h4>(a) Reduction with sodium tetrahydridoborate, NaBH<sub>4</sub></h4>
<p class="eq">CH<sub>3</sub>CHO + 2[H] &rarr; CH<sub>3</sub>CH<sub>2</sub>OH<br>CH<sub>3</sub>COCH<sub>3</sub> + 2[H] &rarr; CH<sub>3</sub>CH(OH)CH<sub>3</sub></p>
<ul>
  <li><strong>Reagents:</strong> sodium tetrahydridoborate (sodium borohydride), <span class="chem">NaBH<sub>4</sub></span>, in aqueous ethanol (warm).</li>
  <li><strong>Conditions:</strong> warm the mixture.</li>
  <li><strong>Observation:</strong> no distinctive colour change during the reduction; the aldehyde&rsquo;s positive Fehling&rsquo;s/Tollens&rsquo; test disappears. After acidification and distillation the alcohol is obtained.</li>
  <li><strong>Products:</strong> an aldehyde gives a <strong>primary</strong> alcohol; a ketone gives a <strong>secondary</strong> alcohol. NaBH<sub>4</sub> reduces only aldehydes and ketones, not carboxylic acids or esters.</li>
</ul>
`
      },

      {
        id: "carbonyl-reduction-lialh4",
        title: "Reduction with LiAlH4",
        html: `
<p class="eq">RCHO + 2[H] &rarr; RCH<sub>2</sub>OH &nbsp;&nbsp;&nbsp; RCOR&prime; + 2[H] &rarr; RCH(OH)R&prime;</p>
<ul>
  <li><strong>Reagents:</strong> lithium tetrahydridoaluminate (lithium aluminium hydride), <span class="chem">LiAlH<sub>4</sub></span>, dissolved in dry ether.</li>
  <li><strong>Conditions:</strong> room temperature, with exclusion of moisture (dry apparatus); then add water or dilute acid to hydrolyse the intermediate.</li>
  <li><strong>Observation:</strong> effervescence of hydrogen may be seen; no colour change identifies the product. After careful addition of water and work-up the alcohol is isolated.</li>
  <li><strong>Products:</strong> aldehyde &rarr; primary alcohol; ketone &rarr; secondary alcohol. LiAlH<sub>4</sub> is the stronger reducing agent and will also reduce a carboxylic acid to a primary alcohol.</li>
</ul>

<div class="note"><p><strong>Why &ldquo;2[H]&rdquo;?</strong> The C=O double bond is reduced to a C&ndash;OH single bond. The reducing agent supplies two hydrogen atoms per molecule: one becomes part of the O&ndash;H bond, the other adds to the carbonyl carbon. Do not write H<sub>2</sub> gas as the reducing agent in these equations.</p></div>
`
      },

      {
        id: "nucleophilic-addition-hcn",
        title: "Nucleophilic addition of hydrogen cyanide",
        html: `

<p>Hydrogen cyanide adds across the polar <span class="chem">C=O</span> bond of an aldehyde or ketone to form a <span class="term">hydroxynitrile</span> (also called a <em>cyanohydrin</em>), which contains both an &ndash;OH group and a &ndash;C&equiv;N group on the same carbon. The carbonyl carbon becomes tetrahedral. This is an <strong>addition</strong> reaction: the two parts of HCN add to the two ends of the double bond.</p>

<h4>Reagents and conditions</h4>
<ul>
  <li><strong>Reagents:</strong> hydrogen cyanide, HCN, prepared in situ from an aqueous solution of sodium cyanide or potassium cyanide (<span class="chem">NaCN</span> or <span class="chem">KCN</span>) with dilute sulfuric acid (<span class="chem">H<sub>2</sub>SO<sub>4</sub></span>). A little KCN acts as the catalyst; the cyanide ion, <span class="chem">CN<sup>&minus;</sup></span>, is the nucleophile.</li>
  <li><strong>Conditions:</strong> warm / heat gently (typically around 40&ndash;50&nbsp;&deg;C at laboratory scale), in a well-ventilated fume cupboard.</li>
  <li><strong>Observation:</strong> no distinctive colour change; a colourless liquid or crystalline hydroxynitrile forms after work-up. HCN is extremely toxic and volatile, so it is never handled outside a fume cupboard.</li>
</ul>

<h4>Equations</h4>
<p class="eq">Ethanal + HCN: &nbsp; CH<sub>3</sub>CHO + HCN &rarr; CH<sub>3</sub>CH(OH)CN &nbsp;(2-hydroxypropanenitrile)<br>
Propanone + HCN: &nbsp; CH<sub>3</sub>COCH<sub>3</sub> + HCN &rarr; (CH<sub>3</sub>)<sub>2</sub>C(OH)CN &nbsp;(2-hydroxy-2-methylpropanenitrile)</p>

<h4>Mechanism (two steps)</h4>
<figure class="diagram">{{svg:nucleophilic-addition-hcn}}<figcaption>Nucleophilic addition of HCN to a carbonyl compound: CN<sup>&minus;</sup> attacks the &delta;+ carbon, the C=O &pi; bond moves onto oxygen, and the resulting alkoxide is protonated to give a 2-hydroxynitrile.</figcaption></figure>
<ol>
  <li><strong>Nucleophilic attack.</strong> The cyanide ion has a lone pair on carbon and is attracted to the partially positive carbonyl carbon. The lone pair forms a new C&ndash;C bond while the <span class="chem">C=O</span> &pi; bond breaks: the electrons move onto oxygen, giving a negatively charged intermediate, an alkoxide ion, <span class="chem">&ndash;CH(O<sup>&minus;</sup>)&ndash;CN</span>. The &pi; bond, not the sigma bond, breaks open at this stage.</li>
  <li><strong>Protonation.</strong> A hydrogen ion (from HCN or the dilute acid) protonates the negatively charged oxygen to give the &ndash;OH group of the hydroxynitrile. The overall reaction is addition of HCN across C=O.</li>
</ol>

<h4>Points examiners reward</h4>
<ul>
  <li>Draw <strong>curly arrows</strong>: one from the CN<sup>&minus;</sup> lone pair to the carbonyl carbon; one from the C=O &pi; bond to the oxygen.</li>
  <li>Label the intermediate with its negative charge on oxygen and the lone pair; show the second arrow from O<sup>&minus;</sup> to H<sup>+</sup>.</li>
  <li>Carbonyl compounds with HCN also have an optical-isomerism extension: if the product carbon is attached to four different groups (as in the product from ethanal), the hydroxynitrile forms as a <strong>racemic mixture</strong> because the planar carbonyl can be attacked from either face. At AS, stating the product is chiral and forms as a racemic mixture is enough.</li>
  <li>Ketones react more slowly than aldehydes: two alkyl groups sterically hinder the approaching CN<sup>&minus;</sup> and their positive inductive effect makes the carbonyl carbon less electron-deficient.</li>
</ul>

<div class="tip"><p><strong>Nucleophile vs electrophile.</strong> CN<sup>&minus;</sup> is the nucleophile (lone pair donor); the polar C=O carbon is the electrophile (electron-pair acceptor). The mechanism is nucleophilic <em>addition</em>, not substitution: nothing leaves the carbonyl carbon.</p></div>

`
      },

      {
        id: "test-24-dnph",
        title: "2,4-DNPH test",
        html: `
<p>2,4-dinitrophenylhydrazine reacts with the carbonyl group in a condensation reaction: the C=O oxygen is replaced by =N&ndash;NH&ndash;C<sub>6</sub>H<sub>3</sub>(NO<sub>2</sub>)<sub>2</sub>, and water is eliminated. The product is a hydrazone, which is a solid with a sharp melting point. Filter the orange precipitate, recrystallise it from an alcohol and measure its melting point; compare it with data for known aldehydes and ketones. You cannot identify an unknown carbonyl just by the colour of the precipitate &mdash; the melting point of the derivative does the job.</p>
<p class="eq">R<sub>2</sub>C=O + H<sub>2</sub>N&ndash;NH&ndash;C<sub>6</sub>H<sub>3</sub>(NO<sub>2</sub>)<sub>2</sub> &rarr; R<sub>2</sub>C=N&ndash;NH&ndash;C<sub>6</sub>H<sub>3</sub>(NO<sub>2</sub>)<sub>2</sub> + H<sub>2</sub>O</p>
`
      },

      {
        id: "test-fehling-tollens",
        title: "Fehling's and Tollens' tests",
        html: `
<p>Both tests depend on the aldehyde being easily oxidised. In Fehling&rsquo;s, copper(II) ions (blue) are reduced to copper(I) oxide (red-brown precipitate); the aldehyde is oxidised to a carboxylate ion (in alkaline solution) while the ketone remains unchanged.</p>
<p class="eq">CH<sub>3</sub>CHO + 2Cu<sup>2+</sup> + 5OH<sup>&minus;</sup> &rarr; CH<sub>3</sub>COO<sup>&minus;</sup> + Cu<sub>2</sub>O(s) + 3H<sub>2</sub>O<br>
CH<sub>3</sub>CHO + 2[Ag(NH<sub>3</sub>)<sub>2</sub>]OH &rarr; CH<sub>3</sub>COONH<sub>4</sub> + 2Ag(s) + 3NH<sub>3</sub> + H<sub>2</sub>O</p>
<ul>
  <li><strong>Fehling&rsquo;s observation:</strong> blue solution &rarr; red-brown precipitate of Cu<sub>2</sub>O on warming.</li>
  <li><strong>Tollens&rsquo; observation:</strong> a silver mirror or grey-black silver precipitate; the test tube must be clean, and Tollens&rsquo; reagent is freshly prepared because it decomposes on standing.</li>
  <li><strong>Ketone observation:</strong> no reaction in either test &mdash; no red precipitate, no silver mirror.</li>
  <li><strong>Oxidation with acidified K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub> / acidified KMnO<sub>4</sub></strong> can also be used: an aldehyde gives orange &rarr; green (dichromate) or purple &rarr; colourless (manganate) and is oxidised to a carboxylic acid; a ketone does not decolourise the reagent. This is the &ldquo;ease of oxidation&rdquo; distinction in the syllabus.</li>
</ul>
`
      },

      {
        id: "test-iodoform-carbonyl",
        title: "Iodoform test for the CH3CO– group",
        html: `
<figure class="diagram">{{svg:iodoform}}<figcaption>The iodoform test: a compound containing CH<sub>3</sub>CH(OH)&ndash; or CH<sub>3</sub>CO&ndash; reacts with I<sub>2</sub> in NaOH to give a pale yellow precipitate of CHI<sub>3</sub>.</figcaption></figure>
<ul>
  <li><strong>Reagents:</strong> iodine and aqueous sodium hydroxide (alkaline iodine solution, I<sub>2</sub>/NaOH(aq)).</li>
  <li><strong>Conditions:</strong> warm gently.</li>
  <li><strong>Observation:</strong> a yellow precipitate of CHI<sub>3</sub> (triiodomethane) with a characteristic antiseptic smell; the solution may first turn pale yellow/brown then colourless as I<sub>2</sub> is used up.</li>
  <li><strong>Substrate:</strong> ethanal (CH<sub>3</sub>CHO) and methyl ketones RCOCH<sub>3</sub> (e.g. propanone, CH<sub>3</sub>COCH<sub>3</sub>) contain a CH<sub>3</sub>CO&ndash; group and give a positive iodoform test. Methanal, aldehydes without a CH<sub>3</sub>CO&ndash; group (e.g. propanal) and ketones without a CH<sub>3</sub>CO&ndash; group (e.g. pentan-3-one, CH<sub>3</sub>CH<sub>2</sub>COCH<sub>2</sub>CH<sub>3</sub>) are negative. Note that butan-2-one, CH<sub>3</sub>COCH<sub>2</sub>CH<sub>3</sub>, is a methyl ketone and is positive.</li>
  <li><strong>Alcohols:</strong> ethanol and secondary alcohols of the form CH<sub>3</sub>CH(OH)R are also positive, because the alkaline iodine oxidises the alcohol to the CH<sub>3</sub>CO&ndash; carbonyl compound first. This is why the iodoform test alone does not tell you whether the unknown is an aldehyde, a ketone or an alcohol.</li>
</ul>
<p class="eq">CH<sub>3</sub>CHO + 3I<sub>2</sub> + 4NaOH &rarr; CHI<sub>3</sub>(s) + HCOONa + 3NaI + 3H<sub>2</sub>O<br>
CH<sub>3</sub>COCH<sub>3</sub> + 3I<sub>2</sub> + 4NaOH &rarr; CHI<sub>3</sub>(s) + CH<sub>3</sub>COONa + 3NaI + 3H<sub>2</sub>O</p>

<div class="warn"><p><strong>Common mistakes.</strong> (1) Saying 2,4-DNPH distinguishes aldehydes from ketones &mdash; it does not; both give an orange precipitate. (2) Saying Fehling&rsquo;s gives a &ldquo;red precipitate of copper&rdquo; &mdash; it is copper(I) oxide, Cu<sub>2</sub>O. (3) Saying a ketone gives a silver mirror &mdash; only an aldehyde has a hydrogen on the carbonyl carbon that can be removed in oxidation. (4) Forgetting the conditions: Fehling&rsquo;s and Tollens&rsquo; must be warmed; 2,4-DNPH works at room temperature.</p></div>
`
      },

      {
        id: "identifying-an-unknown",
        title: "Putting the tests together: distinguishing unknown compounds",
        html: `

<p>Exam questions usually give a set of results for an unknown and ask you to identify it. Work through the evidence in this order:</p>
<ol>
  <li><strong>2,4-DNPH:</strong> orange precipitate? The compound is an aldehyde or ketone (a carbonyl compound). No precipitate? Rule carbonyls out and check for an alcohol or carboxylic acid.</li>
  <li><strong>Fehling&rsquo;s / Tollens&rsquo;:</strong> red-brown precipitate or silver mirror? The compound is an aldehyde. Both negative? It is a ketone (unless it is an aromatic aldehyde, which does not respond to Fehling&rsquo;s).</li>
  <li><strong>Iodoform:</strong> yellow precipitate? The carbonyl compound has a CH<sub>3</sub>CO&ndash; group: ethanal if it is an aldehyde, or a methyl ketone such as propanone.</li>
  <li><strong>Boiling point / melting point of the 2,4-DNPH derivative:</strong> compare with data to confirm which member of the homologous series you have.</li>
</ol>

<table class="data">
  <caption>Table 8.3 &middot; Predicted test results for three isomers and two related compounds</caption>
  <thead>
    <tr><th scope="col">Compound</th><th scope="col">2,4-DNPH</th><th scope="col">Fehling&rsquo;s (warm)</th><th scope="col">Tollens&rsquo; (warm)</th><th scope="col">Iodoform</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Propanal (CH<sub>3</sub>CH<sub>2</sub>CHO)</th><td>Orange precipitate</td><td>Red-brown precipitate</td><td>Silver mirror</td><td>No yellow precipitate</td></tr>
    <tr><th scope="row">Propanone (CH<sub>3</sub>COCH<sub>3</sub>)</th><td>Orange precipitate</td><td>No reaction (stays blue)</td><td>No reaction</td><td>Yellow precipitate</td></tr>
    <tr><th scope="row">Ethanal (CH<sub>3</sub>CHO)</th><td>Orange precipitate</td><td>Red-brown precipitate</td><td>Silver mirror</td><td>Yellow precipitate</td></tr>
    <tr><th scope="row">Propan-2-ol (CH<sub>3</sub>CH(OH)CH<sub>3</sub>)</th><td>No precipitate</td><td>No reaction with Fehling&rsquo;s or Tollens&rsquo; (neither test oxidises an alcohol directly)</td><td>No reaction</td><td>Yellow precipitate (oxidised to propanone first)</td></tr>
    <tr><th scope="row">Propanal vs propanone: one-line answer</th><td colspan="4">Propanal gives a red-brown precipitate with Fehling&rsquo;s and a silver mirror with Tollens&rsquo;, because it is easily oxidised; propanone gives no reaction with either because a ketone cannot be oxidised under these mild conditions. Propanone is the only one of the pair that gives a yellow precipitate with alkaline iodine.</td></tr>
  </tbody>
</table>

<h4>Talking point: why is an aldehyde easier to oxidise than a ketone?</h4>
<p>An aldehyde has a hydrogen atom attached to the carbonyl carbon. Oxidation inserts an oxygen atom (as &ndash;OH) and removes that hydrogen, giving a carboxylic acid, RCOOH. A ketone has two carbon groups on the carbonyl carbon and no hydrogen to remove; it cannot be oxidised to a carboxylic acid without breaking a carbon&ndash;carbon bond.</p>
<p class="eq">CH<sub>3</sub>CHO + [O] &rarr; CH<sub>3</sub>COOH &nbsp;&nbsp;(orange Cr<sub>2</sub>O<sub>7</sub><sup>2&minus;</sup> &rarr; green Cr<sup>3+</sup>)</p>

<div class="note"><p><strong>Quick identification summary.</strong> Orange precipitate with 2,4-DNPH = carbonyl. Red-brown precipitate with Fehling&rsquo;s or a silver mirror with Tollens&rsquo; = aldehyde. Yellow precipitate with alkaline iodine = CH<sub>3</sub>CO&ndash; or CH<sub>3</sub>CH(OH)&ndash;. Always quote the reagent, the condition (especially &ldquo;warm&rdquo;) and what is seen.</p></div>

`
      }
    ]
  });
})();
