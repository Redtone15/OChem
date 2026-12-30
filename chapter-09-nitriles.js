/* ==========================================================================
   CIE 9701 · AS Organic Chemistry — Supplement: Nitriles, Hydroxynitriles and Amines
   Plain script: pushes one chapter object onto window.OCHEM.chapters.
   ========================================================================== */
(function () {
  'use strict';

  window.OCHEM = window.OCHEM || {};
  window.OCHEM.chapters = window.OCHEM.chapters || [];

  window.OCHEM.chapters.push({
    id: "nitriles",
    number: "S",
    supplement: true,
    title: "Nitriles, Hydroxynitriles and Amines",
    overviews: [
`
<p class="note"><strong>Topics 19.1 and 19.2 coverage.</strong> This chapter covers every AS learning outcome for nitrogen compounds: making primary amines from halogenoalkanes and ammonia (19.1.1), making nitriles from halogenoalkanes and cyanide ions (19.2.1), making hydroxynitriles from aldehydes and ketones (19.2.2), and the hydrolysis of nitriles to carboxylic acids by dilute acid or dilute alkali followed by acidification (19.2.3).</p>

<p>A <span class="term">nitrile</span> contains the <span class="chem">&ndash;C&equiv;N</span> group: a carbon atom triply bonded to nitrogen and singly bonded to the rest of the molecule. Because the nitrogen is more electronegative than carbon, the <span class="chem">C&equiv;N</span> bond is strongly polar, <span class="chem">C<sup>&delta;+</sup>&equiv;N<sup>&delta;&minus;</sup></span>. The nitrile carbon is electron-deficient, so it is attacked by nucleophiles such as water and hydroxide &mdash; that is why nitriles can be hydrolysed. The three atoms in the <span class="chem">R&ndash;C&equiv;N</span> unit lie in a straight line: the group is linear at the nitrile carbon.</p>
`
    ],
    sections: [
      {
        id: "nitrile-group",
        title: "The nitrile group",
        html: `
<p>A <span class="term">nitrile</span> contains the <strong>nitrile group</strong>, <span class="chem">&ndash;C&equiv;N</span>: a carbon atom triply bonded to a nitrogen atom and singly bonded to the rest of the molecule, <span class="chem">R&ndash;C&equiv;N</span>.</p>

<h4>Structure and bonding</h4>
<ul>
  <li><strong>Linear group:</strong> the nitrile carbon is sp hybridised, so the atoms of <span class="chem">R&ndash;C&equiv;N</span> lie in a straight line with a bond angle of 180° at the nitrile carbon.</li>
  <li><strong>Triple bond:</strong> the <span class="chem">C&equiv;N</span> bond is made of one σ bond and two π bonds. It is shorter and stronger than a C&ndash;C single bond.</li>
  <li><strong>Polarity:</strong> nitrogen is more electronegative than carbon, so the bond is strongly polar, <span class="chem">C<sup>&delta;+</sup>&equiv;N<sup>&delta;&minus;</sup></span>. The electron-deficient nitrile carbon is attacked by <strong>nucleophiles</strong> such as water and hydroxide &mdash; the reason nitriles can be hydrolysed.</li>
  <li><strong>General formula:</strong> a saturated acyclic mononitrile is <span class="chem">C<sub>n</sub>H<sub>2n&minus;1</sub>N</span>, counting the nitrile carbon as one of the n carbons. Ethanenitrile is <span class="chem">CH<sub>3</sub>CN</span>; propanenitrile is <span class="chem">CH<sub>3</sub>CH<sub>2</sub>CN</span>.</li>
  <li><strong>Hydroxynitriles</strong> (cyanohydrins) have both <span class="chem">&ndash;OH</span> and <span class="chem">&ndash;CN</span> on the same carbon, <span class="chem">R<sub>2</sub>C(OH)CN</span>. They are made by nucleophilic addition of HCN to an aldehyde or ketone.</li>
</ul>

<div class="note"><p><strong>Exam point.</strong> The nitrile carbon is part of the carbon chain: it is counted as one of the carbons and becomes C1 when the compound is named. The triple bond also makes the <span class="chem">&ndash;C&equiv;N</span> group linear and gives it its polarity.</p></div>
`
      },

      {
        id: "nitrile-naming",
        title: "Naming nitriles",
        html: `
<div class="note"><p><strong>Naming rule.</strong> The suffix is <span class="chem">&ndash;nitrile</span>, added to the stem for the <strong>total</strong> number of carbons <em>including the nitrile carbon</em>: <span class="chem">CH<sub>3</sub>CN</span> is ethanenitrile (two carbons &mdash; the CH<sub>3</sub> carbon and the nitrile carbon). The nitrile carbon is always C1.</p></div>
<ul>
  <li><strong>Count every carbon:</strong> propanenitrile is <span class="chem">CH<sub>3</sub>CH<sub>2</sub>CN</span> (three carbons) and butanenitrile is <span class="chem">CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>CN</span> (four carbons). The <span class="chem">&ndash;CN</span> carbon is written separately at the end of the formula, but it is counted in the name.</li>
  <li><strong>No position number</strong> is needed for a simple nitrile, because the nitrile carbon can only be at the end of a chain: it has a single bond to just one other carbon. Branched chains are still possible &mdash; 2-methylpropanenitrile is <span class="chem">(CH<sub>3</sub>)<sub>2</sub>CHCN</span> &mdash; but the <span class="chem">&ndash;C&equiv;N</span> group itself is always terminal.</li>
  <li><strong>Hydroxynitriles</strong> (cyanohydrins) carry both <span class="chem">&ndash;OH</span> and <span class="chem">&ndash;CN</span> on the same carbon: name the chain as a nitrile and add <em>hydroxy</em> with its position &mdash; <span class="chem">CH<sub>3</sub>CH(OH)CN</span> is 2-hydroxypropanenitrile and <span class="chem">(CH<sub>3</sub>)<sub>2</sub>C(OH)CN</span> is 2-hydroxy-2-methylpropanenitrile.</li>
</ul>
`
      },

      {
        id: "nitrile-properties",
        title: "Physical properties of nitriles",
        html: `
<p>The polar <span class="chem">C&equiv;N</span> bond gives nitriles strong <strong>dipole&ndash;dipole attractions</strong> (ethanenitrile is a polar molecule with a large dipole moment), so their boiling points are much higher than those of the corresponding alkanes. However, there is no hydrogen atom attached directly to nitrogen or oxygen, so pure nitrile molecules cannot hydrogen-bond with each other, and their boiling points stay below those of the corresponding alcohols.</p>

<p class="eq">boiling point: alkane &lt; nitrile &lt; alcohol (for similar carbon numbers)</p>

<p>Small nitriles such as ethanenitrile mix with water in all proportions, because the lone pairs on the nitrile nitrogen can form hydrogen bonds with water molecules. As the alkyl chain lengthens the solubility falls, for the same reason as in the alcohol and carbonyl homologous series.</p>

<div class="tip"><p><strong>Exam tip.</strong> A saturated acyclic nitrile fits the general formula <span class="chem">C<sub>n</sub>H<sub>2n&minus;1</sub>N</span>, so you can use a molecular formula to rule a nitrile in or out. <span class="chem">C<sub>3</sub>H<sub>5</sub>N</span> fits (2n &minus; 1 = 5) and is propanenitrile; <span class="chem">C<sub>3</sub>H<sub>7</sub>N</span> does not fit any nitrile, because 2n &minus; 1 would have to be 7 &mdash; that formula belongs to the amine propylamine. Count the nitrile carbon as part of the chain every time.</p></div>
`
      },

      {
        id: "amine-naming",
        title: "Naming amines",
        html: `
<p>A primary amine is named from the alkyl chain plus the suffix <span class="chem">&ndash;amine</span>, with a number for the position of the <span class="chem">&ndash;NH<sub>2</sub></span> group where one is needed.</p>

<table class="data">
<caption>Naming primary amines</caption>
<thead><tr><th>Formula</th><th>Systematic name</th><th>Common name</th></tr></thead>
<tbody>
<tr><td><span class="chem">CH<sub>3</sub>NH<sub>2</sub></span></td><td><strong>methanamine</strong></td><td>methylamine</td></tr>
<tr><td><span class="chem">CH<sub>3</sub>CH<sub>2</sub>NH<sub>2</sub></span></td><td><strong>ethanamine</strong></td><td>ethylamine</td></tr>
<tr><td><span class="chem">CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>NH<sub>2</sub></span></td><td><strong>propan-1-amine</strong></td><td>propylamine</td></tr>
<tr><td><span class="chem">CH<sub>3</sub>CH(NH<sub>2</sub>)CH<sub>3</sub></span></td><td><strong>propan-2-amine</strong></td><td>isopropylamine</td></tr>
</tbody>
</table>

<ul>
  <li><strong>Suffix <span class="chem">&ndash;amine</span>:</strong> added to the stem for the number of carbons in the chain: methanamine, ethanamine, propan-1-amine.</li>
  <li><strong>Position:</strong> number the chain to give the carbon carrying the <span class="chem">&ndash;NH<sub>2</sub></span> group the lowest possible number. Methanamine and ethanamine need no number because the group can only be on C1; propan-2-amine needs the locant 2.</li>
  <li><strong>Common names:</strong> amines are also named as <em>alkyl</em>amines &mdash; methylamine, ethylamine, propylamine. Both styles are used in 9701: ethylamine and ethanamine name the same compound, <span class="chem">CH<sub>3</sub>CH<sub>2</sub>NH<sub>2</sub></span>.</li>
</ul>

<div class="tip"><p><strong>Exam tip.</strong> Match the ending to the family: <span class="chem">&ndash;amine</span> for an amine (<span class="chem">&ndash;NH<sub>2</sub></span>), <span class="chem">&ndash;nitrile</span> for a nitrile (<span class="chem">&ndash;C&equiv;N</span>) and <span class="chem">&ndash;ol</span> for an alcohol (<span class="chem">&ndash;OH</span>). A primary amine has the formula <span class="chem">R&ndash;NH<sub>2</sub></span>: two hydrogen atoms on the nitrogen.</p></div>
`
      },

      {
        id: "making-nitriles",
        title: "Making nitriles from halogenoalkanes",
        html: `

<p>Cyanide ions are strong nucleophiles. The carbon atom of <span class="chem">CN<sup>&minus;</sup></span> carries the lone pair, and it attacks the electron-deficient carbon of a halogenoalkane in a <strong>nucleophilic substitution</strong>. This is the standard AS route for converting a halogenoalkane into a nitrile.</p>

<h4>The reaction</h4>
<p class="eq">CH<sub>3</sub>CH<sub>2</sub>Br + KCN &rarr; CH<sub>3</sub>CH<sub>2</sub>CN + KBr &nbsp;&nbsp;(bromoethane, 2 C &rarr; propanenitrile, 3 C)</p>
<ul>
  <li><strong>Reagents:</strong> potassium cyanide, <span class="chem">KCN</span> (or sodium cyanide, NaCN), dissolved in <strong>ethanol</strong> &mdash; an ethanolic cyanide solution &mdash; plus the halogenoalkane.</li>
  <li><strong>Conditions:</strong> <strong>heat under reflux</strong>.</li>
  <li><strong>Observation:</strong> no dramatic colour change during reflux. After distillation the nitrile is obtained as a colourless liquid with a characteristic pungent smell; the potassium bromide by-product stays behind in the flask.</li>
  <li><strong>Type of reaction:</strong> nucleophilic substitution. For a primary halogenoalkane it goes by the <span class="term">S<sub>N</sub>2</span> route, as described in the halogenoalkane chapter: the cyanide carbon attacks the <span class="chem">&delta;+</span> carbon from the side opposite the halogen while the C&ndash;Br bond breaks, so the configuration at that carbon inverts.</li>
</ul>

<h4>Two marking points worth learning by heart</h4>
<ul>
  <li><strong>Why ethanol as the solvent?</strong> It dissolves both the ionic cyanide and the organic halogenoalkane. If water were used, the water and hydroxide ions would compete as nucleophiles and some alcohol would form by hydrolysis instead.</li>
  <li><strong>Why cyanide rather than hydroxide?</strong> The point of this reaction is the carbon. The cyanide ion bonds <em>through its carbon atom</em>, so the <span class="chem">&ndash;CN</span> group is grafted onto the chain: the product has <strong>one more carbon</strong> than the halogenoalkane. This is the classic AS chain-extension step.</li>
</ul>

<p>Bromoethane (two carbons) gives propanenitrile (three carbons); 1-bromopropane gives butanenitrile. Compare this with the hydrolysis of the same halogenoalkane, which gives an alcohol with the <em>same</em> number of carbons. Note also that cyanide is a base as well as a nucleophile, so tertiary halogenoalkanes give elimination (an alkene) rather than substitution; primary halogenoalkanes are the best substrates for the nitrile route.</p>

<div class="tip"><p><strong>Examiner-acceptable wording.</strong> &ldquo;Heat the halogenoalkane under reflux with potassium cyanide <em>dissolved in ethanol</em>.&rdquo; The solvent (ethanol) is a marking point; &ldquo;aqueous KCN&rdquo; or just &ldquo;KCN, heat&rdquo; loses the mark. Write the ionic equation if the product is asked for: <span class="chem">R&ndash;Br + CN<sup>&minus;</sup> &rarr; R&ndash;CN + Br<sup>&minus;</sup></span>.</p></div>

<div class="note"><p><strong>Safety.</strong> Cyanide salts are highly toxic and hydrogen cyanide is released if they are acidified. In the lab this reaction is carried out in a fume cupboard, and the mixture is never acidified before work-up.</p></div>

`
      },

      {
        id: "hydroxynitriles",
        title: "Hydroxynitriles from aldehydes and ketones",
        html: `

<p>Aldehydes and ketones undergo <strong>nucleophilic addition</strong> with hydrogen cyanide, and the product is a <span class="term">hydroxynitrile</span> (a cyanohydrin): the carbonyl carbon ends up carrying both an <span class="chem">&ndash;OH</span> group and an <span class="chem">&ndash;CN</span> group. The mechanism is set out in full in the carbonyl chapter of these notes &mdash; two steps: attack by <span class="chem">CN<sup>&minus;</sup></span> on the <span class="chem">&delta;+</span> carbonyl carbon, then protonation of the negatively charged oxygen.</p>

<h4>The reaction</h4>
<p class="eq">CH<sub>3</sub>CHO + HCN &rarr; CH<sub>3</sub>CH(OH)CN &nbsp;(2-hydroxypropanenitrile)<br>
CH<sub>3</sub>COCH<sub>3</sub> + HCN &rarr; (CH<sub>3</sub>)<sub>2</sub>C(OH)CN &nbsp;(2-hydroxy-2-methylpropanenitrile)</p>
<ul>
  <li><strong>Reagents:</strong> hydrogen cyanide, HCN, generated <em>in situ</em> from sodium cyanide or potassium cyanide and dilute sulfuric acid; a small amount of <span class="chem">KCN</span> acts as the <strong>catalyst</strong>, because the cyanide ion is the nucleophile.</li>
  <li><strong>Conditions:</strong> heat gently (around 40&ndash;50&nbsp;&deg;C is typical at laboratory scale), in a fume cupboard. The pH is kept mildly acidic so that some <span class="chem">CN<sup>&minus;</sup></span> is always present.</li>
  <li><strong>Observation:</strong> no distinctive colour change. After work-up the hydroxynitrile is obtained as a colourless liquid or as crystals; HCN is extremely toxic and volatile, so it is never handled in the open.</li>
  <li><strong>Type of reaction:</strong> nucleophilic <em>addition</em> &mdash; nothing leaves the carbonyl carbon; the <span class="chem">C=O</span> &pi; bond breaks and both parts of HCN add across it.</li>
</ul>

<h4>Why the conditions matter</h4>
<p>Hydrogen cyanide is a very weak acid, so a solution of HCN contains only a trace of cyanide ions. Adding a little cyanide salt provides enough <span class="chem">CN<sup>&minus;</sup></span> to attack the carbonyl, and the <span class="chem">H<sup>+</sup></span> needed for the second step comes from the HCN itself. The catalyst is regenerated: that is why the salt is described as a catalyst rather than a reagent, and why the mixture must not be strongly acidified (that would destroy the <span class="chem">CN<sup>&minus;</sup></span> and release poisonous HCN gas).</p>

<h4>Two reasons this reaction is examined</h4>
<ul>
  <li><strong>Chain extension.</strong> As with the halogenoalkane route, the nitrile carbon is a new carbon: ethanal (two carbons) gives 2-hydroxypropanenitrile (three carbons). The hydroxynitrile can then be hydrolysed or reduced, so the carbonyl compound has gained a carbon overall.</li>
  <li><strong>Optical activity (extension).</strong> If the product carbon carries four different groups &mdash; H, OH, CN and one alkyl group, as in <span class="chem">CH<sub>3</sub>CH(OH)CN</span> from ethanal, or CH<sub>3</sub>, C<sub>2</sub>H<sub>5</sub>, OH and CN from butanone &mdash; the product is chiral. The planar carbonyl group is attacked equally from both faces, so a <strong>racemic mixture</strong> forms. Propanone is the exception: its product carbon carries two identical CH<sub>3</sub> groups and is not chiral. At AS, stating that the product is chiral and forms as a racemic mixture is enough.</li>
</ul>

<p>Ketones react more slowly than aldehydes in this addition: two alkyl groups block the approach of the cyanide ion sterically and push electron density onto the carbonyl carbon, making it less <span class="chem">&delta;+</span>.</p>

<div class="tip"><p><strong>Exam tip.</strong> The conditions are quoted as &ldquo;HCN with a little KCN as catalyst, heat&rdquo;. Write the nucleophilic addition mechanism with curly arrows if it is asked: arrow from the <span class="chem">CN<sup>&minus;</sup></span> lone pair to the carbonyl carbon, arrow from the <span class="chem">C=O</span> &pi; bond onto the oxygen, then arrow from <span class="chem">O<sup>&minus;</sup></span> to <span class="chem">H<sup>+</sup></span>.</p></div>

`
      },

      {
        id: "nitrile-acid-hydrolysis",
        title: "Acid hydrolysis of nitriles",
        html: `
<p>The <span class="chem">C&equiv;N</span> bond is polar, so water can add to it. With prolonged heating in dilute acid or dilute alkali the nitrile is hydrolysed all the way to a carboxylic acid (or, in alkali, to the carboxylate salt). The reaction is much slower than the hydrolysis of a halogenoalkane or an ester, so <strong>heat under reflux</strong> is essential.</p>

<h4>(a) Acid hydrolysis</h4>
<p class="eq">R&ndash;C&equiv;N + 2H<sub>2</sub>O + H<sup>+</sup> &rarr; R&ndash;COOH + NH<sub>4</sub><sup>+</sup></p>
<ul>
  <li><strong>Reagents:</strong> a dilute acid &mdash; dilute sulfuric acid, <span class="chem">H<sub>2</sub>SO<sub>4</sub>(aq)</span>, or dilute hydrochloric acid, HCl(aq).</li>
  <li><strong>Conditions:</strong> heat under reflux.</li>
  <li><strong>Observation:</strong> no distinctive colour change during reflux. After work-up the mixture smells of the carboxylic acid (ethanoic acid from ethanenitrile smells of vinegar).</li>
</ul>
<p>The nitrogen ends up as the ammonium ion, <span class="chem">NH<sub>4</sub><sup>+</sup></span>, because the solution is acidic. The reaction passes through a <span class="term">amide</span> intermediate, <span class="chem">R&ndash;CONH<sub>2</sub></span>: first one molecule of water adds across the <span class="chem">C&equiv;N</span> bond, and then a second one hydrolyses the amide further. Under milder conditions the amide is a genuine intermediate and can be isolated, which is good evidence for this two-step pathway.</p>

<figure class="diagram">
  {{svg:nitrile-hydrolysis}}
  <figcaption>Hydrolysis of a nitrile. Hot dilute acid converts R&ndash;CN, via the amide R&ndash;CONH<sub>2</sub>, into the carboxylic acid R&ndash;COOH with ammonium ions. Alkali gives the carboxylate salt and ammonia, and the free acid is only released after acidification.</figcaption>
</figure>
`
      },

      {
        id: "nitrile-alkaline-hydrolysis",
        title: "Alkaline hydrolysis of nitriles",
        html: `
<p class="eq">CH<sub>3</sub>CN + NaOH + H<sub>2</sub>O &rarr; CH<sub>3</sub>COO<sup>&minus;</sup>Na<sup>+</sup> + NH<sub>3</sub></p>
<ul>
  <li><strong>Reagents:</strong> dilute aqueous sodium hydroxide, NaOH(aq) (or potassium hydroxide).</li>
  <li><strong>Conditions:</strong> heat under reflux; then <strong>acidify</strong> the cooled mixture with dilute acid (dilute <span class="chem">H<sub>2</sub>SO<sub>4</sub></span> or HCl) to liberate the carboxylic acid.</li>
  <li><strong>Observation:</strong> ammonia is evolved during reflux &mdash; it turns damp red litmus paper blue and has a sharp smell. On acidification the carboxylic acid is formed; a solid acid (for chains longer than four carbons) may crystallise out.</li>
</ul>
<p>In alkaline solution the product is the <strong>carboxylate salt</strong> (for example sodium ethanoate), not the free acid, so the extra acidification step is compulsory. The amide is again the intermediate.</p>

<div class="tip"><p><strong>Exam tip.</strong> The syllabus phrase is &ldquo;dilute acid or dilute alkali followed by acidification&rdquo;. For the alkali route, forgetting the words <em>followed by acidification</em> is the single most common lost mark, because without it you have made the salt, not the acid.</p></div>

<div class="note"><p><strong>Chain logic.</strong> Combine this with the cyanide substitution and you have a two-step synthesis that lengthens a chain by one carbon and ends in a carboxylic acid: <span class="chem">R&ndash;Br &rarr; R&ndash;CN &rarr; R&ndash;COOH</span>. Bromoethane gives propanoic acid, not ethanoic acid &mdash; the nitrile carbon becomes the acid carbon.</p></div>
`
      },

      {
        id: "amines-from-halogenoalkanes",
        title: "Making primary amines from halogenoalkanes",
        html: `

<p>Ammonia has a lone pair on nitrogen, so it is a nucleophile and substitutes for the halogen in a halogenoalkane. This is the AS route to a primary amine.</p>

<h4>The reaction</h4>
<p class="eq">CH<sub>3</sub>CH<sub>2</sub>Br + 2NH<sub>3</sub> &rarr; CH<sub>3</sub>CH<sub>2</sub>NH<sub>2</sub> + NH<sub>4</sub>Br</p>
<ul>
  <li><strong>Reagents:</strong> ammonia, <span class="chem">NH<sub>3</sub></span>, dissolved in ethanol and used in <strong>excess</strong>, plus the halogenoalkane.</li>
  <li><strong>Conditions:</strong> heat <strong>under pressure</strong> in a sealed tube. Ammonia is a gas, so pressure is needed to keep enough of it dissolved in the reaction mixture at the working temperature.</li>
  <li><strong>Observation:</strong> no colour change during the reaction. After adding base and distilling, the amine is collected as a colourless liquid (or gas, for methylamine and ethylamine) with a fishy smell; its vapour turns damp red litmus paper blue because amines are basic.</li>
  <li><strong>Type of reaction:</strong> nucleophilic substitution. For a primary halogenoalkane the mechanism is <span class="term">S<sub>N</sub>2</span>: ammonia attacks the <span class="chem">&delta;+</span> carbon, the C&ndash;Br bond breaks, and a second ammonia molecule then removes a proton from the positively charged nitrogen.</li>
</ul>

<figure class="diagram">
  {{svg:amine-formation}}
  <figcaption>Formation of ethylamine from bromoethane: ammonia in ethanol, heated under pressure, attacks the halogenoalkane in an S<sub>N</sub>2 substitution. A second ammonia molecule removes the proton. If ammonia is not in excess, the amine product itself attacks more halogenoalkane and further substitution follows.</figcaption>
</figure>

<h4>Why excess ammonia?</h4>
<p>Two molecules of ammonia are consumed for every molecule of amine made: one acts as the nucleophile, the other as the base that removes <span class="chem">H<sup>+</sup></span> (giving <span class="chem">NH<sub>4</sub><sup>+</sup></span>Br<sup>&minus;</sup>). More importantly, the primary amine <em>is itself a nucleophile</em> &mdash; and a better one than ammonia, because the alkyl group pushes electron density onto the nitrogen. If ammonia is not in large excess, the amine product attacks unreacted halogenoalkane and a mixture of products forms:</p>
<p class="eq">(CH<sub>3</sub>CH<sub>2</sub>)<sub>2</sub>NH &nbsp;&rarr;&nbsp; (CH<sub>3</sub>CH<sub>2</sub>)<sub>3</sub>N &nbsp;&rarr;&nbsp; (CH<sub>3</sub>CH<sub>2</sub>)<sub>4</sub>N<sup>+</sup>Br<sup>&minus;</sup></p>
<p>giving first the secondary amine, then the tertiary amine, and finally a quaternary ammonium salt. Using a large excess of ammonia makes it overwhelmingly likely that the halogenoalkane is attacked by an ammonia molecule rather than by an amine molecule, so the <strong>primary amine</strong> is the main product.</p>

<div class="note"><p><strong>Classification.</strong> The 9701 syllabus states that the classification of amines (primary, secondary, tertiary, quaternary) <em>will not be tested at AS Level</em>. You need the preparation and the reason for using excess ammonia. The terms are still worth knowing: in a primary amine the nitrogen is attached to one carbon group (and two hydrogens), in a secondary amine to two, and in a tertiary amine to three.</p></div>

<figure class="diagram">
  {{svg:amine-classification}}
  <figcaption>Amines are classified by how many R groups are bonded directly to the nitrogen atom: one in a primary amine, two in a secondary amine and three in a tertiary amine. Four R groups give the quaternary ammonium ion, R<sub>4</sub>N<sup>+</sup>.</figcaption>
</figure>

<h4>Properties of the primary amines</h4>
<p>Like ammonia, amines are <strong>bases</strong>: the lone pair on nitrogen accepts a proton, so they neutralise acids and form salts. Ethylamine gives the ionic salt ethylammonium chloride with HCl:</p>
<p class="eq">CH<sub>3</sub>CH<sub>2</sub>NH<sub>2</sub> + HCl &rarr; CH<sub>3</sub>CH<sub>2</sub>NH<sub>3</sub><sup>+</sup>Cl<sup>&minus;</sup></p>
<p>Short-chain amines smell of fish and mix with water, because the lone pair on nitrogen forms hydrogen bonds with water molecules. Boiling points are higher than the corresponding alkanes (polar <span class="chem">C&ndash;N</span> bonds give dipole&ndash;dipole attractions, and primary amines also hydrogen-bond with themselves through N&ndash;H) but lower than the corresponding alcohols.</p>

<div class="tip"><p><strong>Exam tip.</strong> Quote the conditions exactly: &ldquo;excess ammonia in ethanol, heat under pressure&rdquo;. Aqueous ammonia invites hydrolysis (the alcohol forms), and omitting the excess loses the mark. Write the overall equation with the ammonium salt by-product, not with free HBr.</p></div>

`
      },

      {
        id: "nitrogen-compound-summary",
        title: "Reaction summary and synthetic routes",
        html: `

<p>Every AS reaction of nitriles and amines in one table. Learn the reagents and conditions together, because the conditions carry as many marks as the reagents.</p>

<table class="data">
  <caption>Table S.1 &middot; Nitrogen compounds: all AS reactions</caption>
  <thead>
    <tr><th scope="col">Conversion</th><th scope="col">Reagents</th><th scope="col">Conditions</th><th scope="col">Observation / note</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Halogenoalkane &rarr; nitrile<br><span class="chem">CH<sub>3</sub>CH<sub>2</sub>Br &rarr; CH<sub>3</sub>CH<sub>2</sub>CN</span></th><td>Potassium cyanide (or sodium cyanide) in ethanol</td><td>Heat under reflux</td><td>No colour change; colourless liquid nitrile after distillation. Nucleophilic substitution; chain grows by one carbon.</td></tr>
    <tr><th scope="row">Aldehyde or ketone &rarr; hydroxynitrile<br><span class="chem">CH<sub>3</sub>CHO &rarr; CH<sub>3</sub>CH(OH)CN</span></th><td>HCN with a little KCN as catalyst</td><td>Heat gently, fume cupboard</td><td>No colour change; colourless liquid or crystals. Nucleophilic addition; racemic mixture if the product carbon has four different groups.</td></tr>
    <tr><th scope="row">Nitrile &rarr; carboxylic acid (acid route)<br><span class="chem">CH<sub>3</sub>CN &rarr; CH<sub>3</sub>COOH</span></th><td>Dilute <span class="chem">H<sub>2</sub>SO<sub>4</sub></span> or dilute HCl</td><td>Heat under reflux</td><td>Amide is the intermediate; ammonium ion is the by-product; vinegar smell for the ethanoic acid product.</td></tr>
    <tr><th scope="row">Nitrile &rarr; carboxylic acid (alkali route)<br><span class="chem">CH<sub>3</sub>CN &rarr; CH<sub>3</sub>COONa &rarr; CH<sub>3</sub>COOH</span></th><td>Dilute NaOH(aq), then dilute acid</td><td>Heat under reflux; then acidify</td><td>Ammonia evolved (damp red litmus turns blue); the free acid only appears after acidification.</td></tr>
    <tr><th scope="row">Halogenoalkane &rarr; primary amine<br><span class="chem">CH<sub>3</sub>CH<sub>2</sub>Br &rarr; CH<sub>3</sub>CH<sub>2</sub>NH<sub>2</sub></span></th><td>Excess ammonia in ethanol</td><td>Heat under pressure</td><td>Fishy-smelling amine; damp red litmus turns blue. Excess NH<sub>3</sub> suppresses secondary and tertiary amine by-products.</td></tr>
    <tr><th scope="row">Nitrile &rarr; primary amine (extension)<br><span class="chem">CH<sub>3</sub>CN + 4[H] &rarr; CH<sub>3</sub>CH<sub>2</sub>NH<sub>2</sub></span></th><td>Hydrogen with a nickel catalyst (or LiAlH<sub>4</sub> in dry ether, or sodium in ethanol)</td><td>Heat (and pressure for H<sub>2</sub>/Ni)</td><td>Full reduction of the <span class="chem">C&equiv;N</span> bond. This is an A Level outcome, but it completes the chain-extension story: R&ndash;CN &rarr; R&ndash;CH<sub>2</sub>NH<sub>2</sub>.</td></tr>
  </tbody>
</table>

<h4>Using nitriles in synthesis</h4>
<p>Nitrile chemistry is examined through short synthetic routes (Topic 21.1). The two ideas that examiners test again and again are <strong>chain extension</strong> and <strong>the fate of the nitrile carbon</strong>:</p>
<ol>
  <li><strong>Adding a carbon.</strong> Substitution with cyanide, or addition of HCN to a carbonyl, puts one extra carbon into the molecule &mdash; the carbon of the <span class="chem">&ndash;CN</span> group itself.</li>
  <li><strong>Converting the nitrile.</strong> The <span class="chem">&ndash;CN</span> group can be hydrolysed to <span class="chem">&ndash;COOH</span> (keeping that extra carbon) or, at A Level, reduced to <span class="chem">&ndash;CH<sub>2</sub>NH<sub>2</sub></span>.</li>
</ol>

<h4>Worked route: from propan-1-ol to butanoic acid</h4>
<ol>
  <li>Propan-1-ol <span class="chem">CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>OH</span> + HBr (or <span class="chem">PBr<sub>3</sub></span>) &rarr; 1-bromopropane <span class="chem">CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>Br</span>. <em>Substitution: the OH group is replaced by bromine.</em></li>
  <li>1-Bromopropane + KCN in ethanol, heat under reflux &rarr; butanenitrile <span class="chem">CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>CN</span>. <em>Substitution with cyanide: one extra carbon.</em></li>
  <li>Butanenitrile + dilute <span class="chem">H<sub>2</sub>SO<sub>4</sub></span>, heat under reflux &rarr; butanoic acid <span class="chem">CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>COOH</span> (plus <span class="chem">NH<sub>4</sub><sup>+</sup></span>). <em>Acid hydrolysis of the nitrile.</em></li>
</ol>
<p>Three carbons went in, four come out: the fourth carbon of butanoic acid is the cyanide carbon. In an exam, quote the reagent and the condition for every step, and name each reaction type if the question asks for it.</p>

<div class="warn"><p><strong>Common mistakes.</strong> (1) Using aqueous instead of ethanolic KCN or NH<sub>3</sub> &mdash; the solvent is a marking point in both reactions. (2) Writing the amine equation without the ammonium salt: two NH<sub>3</sub> molecules are needed. (3) Forgetting &ldquo;then acidify&rdquo; in the alkaline hydrolysis of a nitrile. (4) Counting the nitrile carbon as an extra carbon on top of the chain instead of as part of the chain &mdash; <span class="chem">CH<sub>3</sub>CH<sub>2</sub>CN</span> is propanenitrile, not &ldquo;ethanenitrile with an extra carbon&rdquo;. (5) Saying the HCN reaction is substitution &mdash; it is nucleophilic addition, and nothing leaves.</p></div>

`
      },

      {
        id: "nitrile-determination",
        title: "Identifying nitriles, hydroxynitriles and amines",
        html: `

<p>The <span class="chem">&ndash;C&equiv;N</span> group is recognised from its <strong>infrared absorption</strong> and from its <strong>hydrolysis</strong>. Amines are recognised by their smell and by their basic behaviour.</p>

<table class="data">
<caption>Key observations for nitrogen-containing functional groups</caption>
<thead><tr><th scope="col">Compound</th><th scope="col">Infrared clue</th><th scope="col">Chemical test or reaction</th><th scope="col">Other evidence</th></tr></thead>
<tbody>
<tr><th scope="row">Nitrile, R&ndash;CN</th><td>Sharp, strong absorption at 2200&ndash;2250 cm<sup>&minus;1</sup> (C&equiv;N); no broad O&ndash;H</td><td>Hydrolysis with dilute acid or alkali, heat under reflux, gives a carboxylic acid (or carboxylate) and ammonium ions or ammonia</td><td>Pungent smell; the C&equiv;N group is linear</td></tr>
<tr><th scope="row">Hydroxynitrile, R&ndash;CH(OH)CN</th><td>Broad O&ndash;H absorption at 3200&ndash;3600 cm<sup>&minus;1</sup> and a sharp C&equiv;N absorption at 2200&ndash;2250 cm<sup>&minus;1</sup></td><td>Formed by nucleophilic addition of HCN to an aldehyde or ketone</td><td>Both an alcohol and a nitrile group on the same carbon</td></tr>
<tr><th scope="row">Primary amine, R&ndash;NH<sub>2</sub></th><td>N&ndash;H absorptions at 3300&ndash;3500 cm<sup>&minus;1</sup>; no C&equiv;N absorption</td><td>Fishy smell; vapour turns damp red litmus paper blue</td><td>Basic; dissolves in dilute acid to form a salt</td></tr>
</tbody>
</table>

<h4>Distinguishing the three</h4>
<ul>
  <li><strong>Infrared first:</strong> a sharp peak at 2200&ndash;2250 cm<sup>&minus;1</sup> means a nitrile or a hydroxynitrile. A broad O&ndash;H absorption as well identifies the hydroxynitrile.</li>
  <li><strong>Hydrolysis:</strong> a nitrile gives a carboxylic acid (ethanoic acid from ethanenitrile has the vinegar smell) or a carboxylate salt, with ammonium ions or ammonia as the nitrogen product.</li>
  <li><strong>Litmus test:</strong> a primary amine turns damp red litmus blue; a nitrile does not.</li>
</ul>

<div class="tip"><p><strong>Link to synthesis.</strong> Cyanide substitution lengthens the chain by one carbon, and nitrile hydrolysis keeps that carbon: R&ndash;Br &rarr; R&ndash;CN &rarr; R&ndash;COOH. Counting the nitrile carbon as C1 of the product is the key to naming the acid correctly.</p></div>

`
      }
    ]
  });
})();
