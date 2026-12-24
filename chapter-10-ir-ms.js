/* chapter-10-ir-ms.js — CIE 9701 Organic Chemistry revision notes
 * Chapter 10: Infrared and mass spectrometry (Topics 22.1 and 22.2)
 * Plain script. Pushes one chapter onto window.OCHEM.chapters.
 */
(function () {
  'use strict';

  window.OCHEM = window.OCHEM || {};
  window.OCHEM.chapters = window.OCHEM.chapters || [];

  window.OCHEM.chapters.push({
    id: 'ir-ms',
    number: 10,
    title: 'Infrared & Mass Spectrometry',
    sections: [

      /* ------------------------------------------------------------------ */
      {
        id: 'ir-basics',
        title: 'How infrared spectroscopy identifies functional groups',
        html: `
<p class="note"><strong>Topics 22.1 and 22.2 coverage.</strong> This chapter covers the whole of the analytical techniques topic: analysing an infrared spectrum to identify functional groups (22.1.1); analysing mass spectra in terms of m/e values and isotopic abundances (22.2.1); calculating relative atomic mass from isotopic abundances or from a mass spectrum (22.2.2); deducing the molecular mass from the molecular ion peak (22.2.3); suggesting the identity of molecules formed by simple fragmentation (22.2.4); deducing the number of carbon atoms from the [M + 1]<sup>+</sup> peak (22.2.5); and detecting bromine and chlorine from the [M + 2]<sup>+</sup> peak (22.2.6).</p>

<p>Infrared (IR) spectroscopy is used to identify <strong>functional groups</strong>. A covalent bond is not rigid: it behaves like a spring and vibrates at a frequency that depends on the masses of the two atoms and on the strength of the bond. When infrared radiation of exactly that frequency passes through the sample, the bond absorbs it and the vibration becomes more energetic.</p>

<h4>What an infrared spectrum looks like</h4>
<ul>
  <li>The <strong>x-axis is wavenumber</strong>, measured in cm<sup>&minus;1</sup>. It is plotted from about 4000 cm<sup>&minus;1</sup> on the left down to about 500 cm<sup>&minus;1</sup> on the right, so the numbers <em>decrease</em> to the right.</li>
  <li>The <strong>y-axis is percentage transmittance</strong>, from 0 % at the bottom to 100 % at the top. A bond that absorbs infrared radiation lets less radiation through, so an absorption appears as a <strong>trough</strong> pointing downwards.</li>
  <li>An absorption is described by its <strong>position</strong> (wavenumber), its <strong>shape</strong> (broad or sharp) and its <strong>intensity</strong> (strong or weak). All three carry information, and examiners award marks for the shape as well as the position.</li>
</ul>

<h4>The two regions of the spectrum</h4>
<ul>
  <li><strong>4000&ndash;1500 cm<sup>&minus;1</sup> &mdash; the functional group region.</strong> A small number of well-known absorptions appear here (O&ndash;H, N&ndash;H, C&ndash;H, C&equiv;N, C=O, C=C). This is the region you read to identify which functional group is present.</li>
  <li><strong>1500&ndash;500 cm<sup>&minus;1</sup> &mdash; the fingerprint region.</strong> A complex pattern of many overlapping absorptions, characteristic of the whole molecule. It is used to confirm identity by matching the spectrum against a database, in the same way that a fingerprint identifies a person.</li>
</ul>

<h4>Why only some vibrations absorb infrared radiation</h4>
<p>A bond absorbs infrared radiation only if the vibration produces a <strong>change in the dipole moment</strong> of the molecule. A completely symmetrical vibration of a completely symmetrical bond &mdash; for example the C=C stretch in ethene &mdash; produces no change in dipole moment and is therefore very weak or absent. This is why the absence of a C=C absorption does not prove that a C=C bond is missing; the C=C absorption is often weak in any case.</p>

<h4>What the technique is used for</h4>
<ul>
  <li>Identifying the functional groups in an unknown organic compound.</li>
  <li>Confirming that a particular functional group is present (or, from the <em>absence</em> of its absorption, that it is not).</li>
  <li>Following the progress of a reaction, for example watching the broad O&ndash;H absorption of an alcohol disappear and the sharp C=O absorption of a carbonyl compound appear.</li>
  <li>Checking the purity of a sample: an impure sample shows extra absorptions that are not in the reference spectrum.</li>
  <li>Identifying gases, such as carbon monoxide and carbon dioxide, in the atmosphere or in breath.</li>
</ul>

<div class="tip"><p><strong>Exam tip.</strong> Quote the wavenumber from the spectrum, then name the bond and the functional group. &ldquo;A broad absorption at about 3350 cm<sup>&minus;1</sup> shows an O&ndash;H bond, so the compound is an alcohol&rdquo; scores; &ldquo;the spectrum shows an alcohol&rdquo; does not.</p></div>
`
      },

      /* ------------------------------------------------------------------ */
      {
        id: 'ir-absorption-table',
        title: 'Characteristic infrared absorption frequencies',
        html: `
<p>These are the bonds and ranges given in the Data section of the syllabus. Learn the ranges together with their shapes: shape is often the quickest way to tell an alcohol from a carboxylic acid, and both contain an O&ndash;H bond.</p>

<table class="data">
  <caption>Table 10.1 &middot; Characteristic infrared absorption frequencies for selected bonds</caption>
  <thead>
    <tr><th scope="col">Bond</th><th scope="col">Functional groups containing the bond</th><th scope="col">Range / cm<sup>&minus;1</sup></th><th scope="col">Appearance</th><th scope="col">How to use it</th></tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">O&ndash;H (alcohol)</th>
      <td>Hydroxy group: alcohols</td>
      <td>3200&ndash;3600</td>
      <td><strong>Broad</strong>, strong</td>
      <td>A broad hump centred in this range, together with a sharp C&ndash;O absorption at 1040&ndash;1300, identifies an alcohol. Hydrogen bonding varies in strength from molecule to molecule, so the O&ndash;H bonds absorb over a range of frequencies &mdash; hence the breadth.</td>
    </tr>
    <tr>
      <th scope="row">O&ndash;H (carboxylic acid)</th>
      <td>Carboxyl group: carboxylic acids</td>
      <td>2500&ndash;3000</td>
      <td><strong>Very broad</strong> and strong</td>
      <td>The absorption is so broad that it overlaps the C&ndash;H stretch and often extends from about 2500 to 3300 cm<sup>&minus;1</sup>. A very wide hump here is the signature of a carboxylic acid, confirmed by a strong C=O absorption at 1670&ndash;1740.</td>
    </tr>
    <tr>
      <th scope="row">N&ndash;H</th>
      <td>Amine, amide</td>
      <td>3300&ndash;3500</td>
      <td>Medium, <strong>sharper than O&ndash;H</strong></td>
      <td>A primary amine, R&ndash;NH<sub>2</sub>, has two N&ndash;H bonds and often shows two sharp absorptions here. The absorption is narrower than an O&ndash;H absorption because N&ndash;H hydrogen bonds are weaker than O&ndash;H hydrogen bonds.</td>
    </tr>
    <tr>
      <th scope="row">C&ndash;H</th>
      <td>Alkane (and every organic compound with C&ndash;H bonds)</td>
      <td>2850&ndash;2950</td>
      <td>Sharp, medium</td>
      <td>Present in almost every organic compound, so it is <em>not</em> diagnostic on its own. It is a useful reminder that the sample is an organic compound.</td>
    </tr>
    <tr>
      <th scope="row">C&equiv;N</th>
      <td>Nitrile</td>
      <td>2200&ndash;2250</td>
      <td>Sharp, medium</td>
      <td>Very few other absorptions occur in this region, so a sharp peak at about 2250 cm<sup>&minus;1</sup> is strong evidence of a nitrile, R&ndash;C&equiv;N. It is often small, so look carefully.</td>
    </tr>
    <tr>
      <th scope="row">C=O (carbonyl, carboxyl)</th>
      <td>Aldehydes, ketones, carboxylic acids</td>
      <td>1670&ndash;1740</td>
      <td><strong>Sharp</strong>, strong</td>
      <td>The strongest absorption in most carbonyl compounds. The carbonyl bond is polar and its vibration is well defined, so the absorption is sharp and intense. An aldehyde or ketone also shows C&ndash;H at 2850&ndash;2950 but no broad O&ndash;H; a carboxylic acid shows both the C=O and the very broad acid O&ndash;H.</td>
    </tr>
    <tr>
      <th scope="row">C=O (ester)</th>
      <td>Ester</td>
      <td>1710&ndash;1750</td>
      <td>Sharp, strong</td>
      <td>An ester shows a strong C=O absorption towards the top of the carbonyl range, plus a strong C&ndash;O absorption at 1040&ndash;1300, and <em>no</em> broad O&ndash;H. That absence is what separates an ester from a carboxylic acid.</td>
    </tr>
    <tr>
      <th scope="row">C=O (amide)</th>
      <td>Amide</td>
      <td>1640&ndash;1690</td>
      <td>Sharp, strong</td>
      <td>Amides absorb at a slightly lower wavenumber than ketones because the nitrogen lone pair is delocalised into the carbonyl group. An amide also shows an N&ndash;H absorption at 3300&ndash;3500.</td>
    </tr>
    <tr>
      <th scope="row">C=C</th>
      <td>Alkene, aromatic compound</td>
      <td>1500&ndash;1680</td>
      <td>Sharp, often <strong>weak</strong></td>
      <td>Frequently weak, and absent altogether when the vibration is symmetrical (for example ethene). An aromatic ring also shows C&ndash;H absorptions just above 3000 cm<sup>&minus;1</sup> and a complicated fingerprint region.</td>
    </tr>
    <tr>
      <th scope="row">C&ndash;O</th>
      <td>Alcohol, ester</td>
      <td>1040&ndash;1300</td>
      <td>Sharp, strong</td>
      <td>Confirms that an oxygen atom is single-bonded into the carbon chain. It is the absorption that distinguishes an alcohol or an ether from a carbonyl compound.</td>
    </tr>
  </tbody>
</table>

<h4>Broad versus sharp &mdash; and why it matters</h4>
<p>Hydrogen bonding spreads an absorption over a range of frequencies, because the molecules in a sample are hydrogen-bonded to different extents, so the O&ndash;H and N&ndash;H bonds are not all identical. The result is a <strong>broad</strong> absorption. Bonds that do not take part in hydrogen bonding &mdash; C=O, C&equiv;N, C&ndash;O, C=C, C&ndash;H &mdash; vibrate at a well-defined frequency and give <strong>sharp</strong> absorptions.</p>

<p>Shape is therefore a chemical clue, not a cosmetic detail:</p>
<ul>
  <li><strong>Broad at 3200&ndash;3600 cm<sup>&minus;1</sup>:</strong> an alcohol.</li>
  <li><strong>Very broad hump spreading over 2500&ndash;3000 cm<sup>&minus;1</sup>, overlapping the C&ndash;H absorption:</strong> a carboxylic acid.</li>
  <li><strong>Sharp and strong at 1670&ndash;1740 cm<sup>&minus;1</sup>:</strong> a C=O bond. Sharp and weak at 2200&ndash;2250 cm<sup>&minus;1</sup>: a C&equiv;N bond.</li>
  <li><strong>Sharp, medium absorption at 3300&ndash;3500 cm<sup>&minus;1</sup> without a broad O&ndash;H:</strong> an N&ndash;H bond, so an amine or an amide.</li>
</ul>

<p>The precise position inside a range also carries information about the rest of the molecule (extension): conjugation lowers the C=O wavenumber, and hydrogen bonding lowers it further, while ring strain raises it. At AS you only need the ranges in the table and their shapes.</p>

<div class="warn"><p><strong>Common mistakes.</strong> (1) Reporting the C&ndash;H absorption at about 2900 cm<sup>&minus;1</sup> as the proof of a functional group &mdash; almost everything organic has it. (2) Reading the broad O&ndash;H of an alcohol as the very broad acid O&ndash;H &mdash; check the width and the exact centre, and look for the C=O. (3) Confusing the C&equiv;N absorption at about 2250 cm<sup>&minus;1</sup> with a C=C absorption, which is at 1500&ndash;1680 cm<sup>&minus;1</sup>. (4) Forgetting that the x-axis runs <em>downwards</em> to the right, so a peak drawn to the left of another is at a <em>higher</em> wavenumber.</p></div>
`
      },

      /* ------------------------------------------------------------------ */
      {
        id: 'ir-reading-spectra',
        title: 'Reading an infrared spectrum: worked examples',
        html: `
<p>Work through a spectrum in a fixed order. Read the high-wavenumber region first (is there an O&ndash;H or an N&ndash;H?), then the 2200&ndash;2250 region (is there a C&equiv;N?), then the carbonyl region (is there a C=O?), and finally the C&ndash;O region. Then decide which functional group the combination fits.</p>

<table class="data">
  <caption>Table 10.2 &middot; A decision path for an infrared spectrum</caption>
  <thead>
    <tr><th scope="col">Step</th><th scope="col">Look for</th><th scope="col">If present</th><th scope="col">If absent</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">1</th><td>Broad absorption at 3200&ndash;3600 cm<sup>&minus;1</sup></td><td>An O&ndash;H group: an alcohol</td><td>Rule out an alcohol</td></tr>
    <tr><th scope="row">2</th><td>Very broad absorption at 2500&ndash;3000 cm<sup>&minus;1</sup> overlapping the C&ndash;H region</td><td>Carboxylic acid O&ndash;H</td><td>Rule out a carboxylic acid</td></tr>
    <tr><th scope="row">3</th><td>Sharp absorption at 2200&ndash;2250 cm<sup>&minus;1</sup></td><td>A C&equiv;N bond: a nitrile</td><td>Rule out a nitrile</td></tr>
    <tr><th scope="row">4</th><td>Sharp, strong absorption at 1670&ndash;1740 cm<sup>&minus;1</sup></td><td>A C=O bond: aldehyde, ketone, carboxylic acid or ester (choose using steps 1, 2 and 6)</td><td>Rule out a carbonyl compound</td></tr>
    <tr><th scope="row">5</th><td>Sharp absorption at 3300&ndash;3500 cm<sup>&minus;1</sup> with no broad O&ndash;H</td><td>An N&ndash;H bond: a primary amine or an amide</td><td>Rule out an amine or an amide</td></tr>
    <tr><th scope="row">6</th><td>Sharp absorption at 1040&ndash;1300 cm<sup>&minus;1</sup></td><td>A C&ndash;O bond: an alcohol or an ester</td><td>No single-bonded oxygen in the functional group</td></tr>
  </tbody>
</table>

<h4>Worked example 1 &mdash; an alcohol</h4>
<p><strong>Spectrum:</strong> a broad, strong absorption at about 3350 cm<sup>&minus;1</sup>; a sharp absorption at about 2900 cm<sup>&minus;1</sup>; a sharp, strong absorption at about 1050 cm<sup>&minus;1</sup>; nothing at 1710 cm<sup>&minus;1</sup>.</p>
<p><strong>Reasoning:</strong> the broad absorption at 3200&ndash;3600 cm<sup>&minus;1</sup> is an O&ndash;H bond; the absorption at 2900 cm<sup>&minus;1</sup> is C&ndash;H (not diagnostic by itself); the absorption at 1050 cm<sup>&minus;1</sup> is C&ndash;O. There is no C=O absorption. The combination O&ndash;H, C&ndash;O and no C=O means an <strong>alcohol</strong>. The spectrum could be ethanol, CH<sub>3</sub>CH<sub>2</sub>OH.</p>

<h4>Worked example 2 &mdash; a carboxylic acid</h4>
<p><strong>Spectrum:</strong> a very broad absorption spreading from about 2500 to 3300 cm<sup>&minus;1</sup> and covering the C&ndash;H absorption; a sharp, strong absorption at about 1710 cm<sup>&minus;1</sup>; a sharp C&ndash;O absorption at about 1250 cm<sup>&minus;1</sup>.</p>
<p><strong>Reasoning:</strong> the very wide hump at 2500&ndash;3000 cm<sup>&minus;1</sup> is the O&ndash;H of a carboxyl group. The sharp absorption at 1710 cm<sup>&minus;1</sup> is a C=O bond. The combination of both is a <strong>carboxylic acid</strong>, such as ethanoic acid, CH<sub>3</sub>COOH.</p>

<h4>Worked example 3 &mdash; an ester</h4>
<p><strong>Spectrum:</strong> a sharp, strong absorption at about 1740 cm<sup>&minus;1</sup>; a sharp, strong absorption at about 1200 cm<sup>&minus;1</sup>; a C&ndash;H absorption at about 2950 cm<sup>&minus;1</sup>; <em>no</em> broad absorption around 3300 cm<sup>&minus;1</sup>.</p>
<p><strong>Reasoning:</strong> the C=O absorption alone would fit an aldehyde, ketone, acid or ester. There is no broad O&ndash;H, so it is not a carboxylic acid; the strong C&ndash;O absorption at 1200 cm<sup>&minus;1</sup> confirms an ester. The spectrum could be ethyl ethanoate, CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub>.</p>

<h4>Worked example 4 &mdash; a ketone</h4>
<p><strong>Spectrum:</strong> a sharp, strong absorption at about 1715 cm<sup>&minus;1</sup>; a sharp C&ndash;H absorption at about 2950 cm<sup>&minus;1</sup>; no broad O&ndash;H and no C&equiv;N.</p>
<p><strong>Reasoning:</strong> the absorption at 1670&ndash;1740 cm<sup>&minus;1</sup> is a C=O bond; with no O&ndash;H absorption, the compound is a <strong>ketone</strong> (or an aldehyde &mdash; IR alone does not usually separate these without the aldehydic C&ndash;H absorption just below 3000 cm<sup>&minus;1</sup>). An example is propanone, CH<sub>3</sub>COCH<sub>3</sub>.</p>

<h4>Worked example 5 &mdash; a nitrile and an amine</h4>
<ul>
  <li>A sharp absorption at about 2250 cm<sup>&minus;1</sup>, together with C&ndash;H at 2900 cm<sup>&minus;1</sup> and no C=O, indicates a <strong>nitrile</strong>, such as ethanenitrile, CH<sub>3</sub>CN.</li>
  <li>Sharp absorptions at about 3300 and 3450 cm<sup>&minus;1</sup> (the two N&ndash;H bonds of a primary amine), C&ndash;H at 2900 cm<sup>&minus;1</sup>, and no C=O or C&ndash;O absorption indicate a <strong>primary amine</strong>, such as ethylamine, CH<sub>3</sub>CH<sub>2</sub>NH<sub>2</sub>.</li>
  <li>If an amide is present, the N&ndash;H absorption at 3300&ndash;3500 cm<sup>&minus;1</sup> appears together with a C=O absorption at 1640&ndash;1690 cm<sup>&minus;1</sup>.</li>
</ul>

<h4>Put it in one sentence</h4>
<p>The exam answer always has the same shape: <strong>wavenumber &rarr; bond &rarr; functional group</strong>. For example: &ldquo;A sharp, strong absorption at 1715 cm<sup>&minus;1</sup> is due to a C=O bond; since there is no broad O&ndash;H absorption, the compound contains a carbonyl group but is not a carboxylic acid.&rdquo;</p>

<div class="tip"><p><strong>Exam tip.</strong> Do not list every absorption in the spectrum. Pick the two or three that identify the functional group, and make the link from wavenumber to bond to functional group explicit.</p></div>
`
      },

      /* ------------------------------------------------------------------ */
      {
        id: 'ms-basics',
        title: 'Mass spectrometry: the molecular ion and fragmentation',
        html: `
<p><strong>Mass spectrometry</strong> gives the relative molecular mass of a compound and information about its structure from the way its ions fragment.</p>

<h4>What happens in the mass spectrometer</h4>
<ol>
  <li>The sample is <strong>vaporised</strong> and passed into the ionisation chamber.</li>
  <li>It is bombarded with high-energy electrons. Enough energy is supplied to knock one electron out of a molecule, forming a positive ion: <span class="chem">M(g) + e<sup>&minus;</sup> &rarr; M<sup>+</sup>(g) + 2e<sup>&minus;</sup></span>. This ion is the <strong>molecular ion</strong>, written M<sup>+</sup> (more precisely M<sup>+&bull;</sup>, a radical cation).</li>
  <li>The ions are accelerated by an electric field and pass through a magnetic field. The magnetic field deflects them along a curved path; at a given field, the amount of deflection depends on the mass-to-charge ratio, <strong>m/z</strong> (also written m/e).</li>
  <li>Ions of different m/z reach the detector at different field settings; the detector records their relative abundance.</li>
</ol>
<p>The syllabus requires you to <em>analyse</em> mass spectra, not to describe the workings of the instrument; the outline above helps you remember where the peaks come from.</p>

<h4>Reading a mass spectrum</h4>
<ul>
  <li>The <strong>x-axis is m/z</strong> (mass-to-charge ratio), increasing from left to right. The <strong>y-axis is relative abundance</strong>, with the tallest peak set at 100 %.</li>
  <li>The <strong>base peak</strong> is the tallest peak in the spectrum. It is the most abundant ion, but it is <em>not necessarily</em> the molecular ion.</li>
  <li>The <strong>molecular ion peak, M<sup>+</sup></strong>, is the peak at m/z equal to the relative molecular mass of the compound. For ethanol, C<sub>2</sub>H<sub>6</sub>O, Mr = 46, so M<sup>+</sup> is at m/z = 46.</li>
  <li>An ion of charge +1 has m/z equal to its mass number. Almost all organic ions in a mass spectrum carry a single positive charge, so the m/z value is the mass of the ion.</li>
</ul>

<h4>Why there are many peaks: fragmentation</h4>
<p>A molecular ion has internal energy from the electron bombardment and can break apart. It splits into a <strong>fragment ion</strong> and a neutral radical. Only charged fragments are accelerated and detected, so only they give peaks.</p>
<div class="eq">CH<sub>3</sub>CH<sub>2</sub>OH<sup>+&bull;</sup> &rarr; CH<sub>3</sub>CH<sub>2</sub><sup>+</sup> + &bull;OH &nbsp;&nbsp;(m/z 45 &rarr; m/z 29)</div>
<div class="eq">CH<sub>3</sub>CH<sub>2</sub>OH<sup>+&bull;</sup> &rarr; CH<sub>2</sub>OH<sup>+</sup> + &bull;CH<sub>3</sub> &nbsp;&nbsp;(m/z 46 &rarr; m/z 31)</div>
<p>Every peak in the spectrum can be accounted for as some fragment or rearrangement ion. The molecular ion may be very small (or may not be observed at all) if the molecule fragments easily.</p>

<table class="data">
  <caption>Table 10.3 &middot; Common fragment ions to recognise</caption>
  <thead>
    <tr><th scope="col">m/z</th><th scope="col">Fragment ion</th><th scope="col">Typical origin</th></tr>
  </thead>
  <tbody>
    <tr><td>15</td><td>CH<sub>3</sub><sup>+</sup></td><td>Methyl group cleaved from a carbon chain</td></tr>
    <tr><td>29</td><td>C<sub>2</sub>H<sub>5</sub><sup>+</sup> or CHO<sup>+</sup></td><td>Ethyl group, or an aldehyde losing an H atom</td></tr>
    <tr><td>31</td><td>CH<sub>2</sub>OH<sup>+</sup></td><td>Primary alcohol, from the loss of a methyl group (M &minus; 15)</td></tr>
    <tr><td>43</td><td>C<sub>3</sub>H<sub>7</sub><sup>+</sup> or CH<sub>3</sub>CO<sup>+</sup></td><td>Propyl group, or a methyl ketone losing a methyl group</td></tr>
    <tr><td>45</td><td>CH<sub>3</sub>CH<sub>2</sub>O<sup>+</sup> or COOH<sup>+</sup></td><td>Alcohol losing an H atom, or a carboxylic acid losing OH</td></tr>
    <tr><td>57</td><td>C<sub>4</sub>H<sub>9</sub><sup>+</sup></td><td>Butyl group</td></tr>
    <tr><td>77</td><td>C<sub>6</sub>H<sub>5</sub><sup>+</sup></td><td>Phenyl group from an aromatic compound</td></tr>
  </tbody>
</table>

<h4>Deducing what a fragment is</h4>
<p>Work by mass balance. If the molecular ion is at m/z = M and a fragment peak is at m/z = F, the neutral fragment lost has mass M &minus; F. For example:</p>
<ul>
  <li>A peak at <strong>M &minus; 15</strong> means the loss of a methyl radical, CH<sub>3</sub>&bull; (mass 15).</li>
  <li>A peak at <strong>M &minus; 17</strong> means the loss of an OH radical, &bull;OH (mass 17) &mdash; typical of an alcohol.</li>
  <li>A peak at <strong>M &minus; 45</strong> from an alcohol means loss of CH<sub>3</sub>CH<sub>2</sub>O&bull; (45), leaving CH<sub>2</sub>OH<sup>+</sup> at m/z 31.</li>
  <li>A peak at m/z 43 in a methyl ketone may be CH<sub>3</sub>CO<sup>+</sup>; the same m/z in an alkane may be C<sub>3</sub>H<sub>7</sub><sup>+</sup>. The m/z value alone does not identify a fragment uniquely &mdash; use the molecular ion and the rest of the spectrum.</li>
</ul>

<h4>Isotopic abundances and relative atomic mass</h4>
<p>Natural elements are mixtures of isotopes. A mass spectrum shows a peak for each isotope, at a position equal to its relative isotopic mass and with a height that measures its <strong>relative abundance</strong>. The relative atomic mass is the weighted average:</p>
<div class="eq">A<sub>r</sub> = (abundance of isotope 1 &times; mass of isotope 1 + abundance of isotope 2 &times; mass of isotope 2 + &hellip;) &divide; 100</div>
<p><strong>Worked example:</strong> chlorine consists of <sup>35</sup>Cl (relative isotopic mass 35) and <sup>37</sup>Cl (relative isotopic mass 37) in the ratio 75 % : 25 %.</p>
<div class="eq">A<sub>r</sub>(Cl) = (75 &times; 35 + 25 &times; 37) &divide; 100 = 35.5</div>
<p><strong>Another example:</strong> gallium has <sup>69</sup>Ga (60.1 %) and <sup>71</sup>Ga (39.9 %): A<sub>r</sub> = (60.1 &times; 69 + 39.9 &times; 71) &divide; 100 = 69.8.</p>
<p>For an organic compound, the main peak of each cluster of peaks is due to the most abundant isotope of every element. Its m/z value is the relative molecular mass quoted to the nearest whole number.</p>

<div class="note"><p><strong>Key definition.</strong> The molecular ion peak is the peak with an m/z value equal to the relative molecular mass (Mr) of the compound; it is formed by removing one electron from the molecule. The base peak is simply the tallest peak in the spectrum and is usually a fragment ion.</p></div>
`
      },

      /* ------------------------------------------------------------------ */
      {
        id: 'ms-isotopes',
        title: 'The [M + 1] and [M + 2] peaks: carbon count and halogens',
        html: `
<p>Carbon is a mixture of <sup>12</sup>C (about 98.9 %) and <sup>13</sup>C (about 1.1 %). A molecule that contains one <sup>13</sup>C atom in place of a <sup>12</sup>C atom is one mass unit heavier: it appears as the <strong>[M + 1]<sup>+</sup> peak</strong>. The more carbon atoms a molecule contains, the more likely it is to contain a <sup>13</sup>C atom, so the relative size of the [M + 1] peak tells you how many carbon atoms there are.</p>

<h4>Deducing the number of carbon atoms</h4>
<p>The ratio of the [M + 1] peak to the M peak is about 1.1 % for each carbon atom in the molecule. This gives the syllabus formula:</p>
<div class="eq">n = 100 &times; abundance of [M + 1]<sup>+</sup> ion &divide; (1.1 &times; abundance of M<sup>+</sup> ion)</div>
<p>where n is the number of carbon atoms and the two abundances are measured on the same scale (for example, both as percentages of the base peak).</p>

<h4>Worked examples</h4>
<ul>
  <li><strong>Example 1.</strong> The molecular ion of a compound is at m/z 86 with relative abundance 100 %, and the [M + 1] peak is at m/z 87 with relative abundance 5.5 %.<br>
  n = 100 &times; 5.5 &divide; (1.1 &times; 100) = 5.0 &rarr; the compound contains <strong>5 carbon atoms</strong>.</li>
  <li><strong>Example 2.</strong> Ethanol, C<sub>2</sub>H<sub>6</sub>O, has M<sup>+</sup> at m/z 46 and [M + 1]<sup>+</sup> at m/z 47 with an abundance of about 2.2 % of the M peak. n = 2.2 &divide; 1.1 = <strong>2</strong>. (Matches C<sub>2</sub>H<sub>6</sub>O.)</li>
  <li><strong>Example 3.</strong> A molecular ion at m/z 100 has an [M + 1] peak of relative abundance 4.4 % when M is 100 %. n = 4.4 &divide; 1.1 = <strong>4 carbon atoms</strong>.</li>
</ul>

<p>Small contributions to the [M + 1] peak can come from <sup>2</sup>H, <sup>15</sup>N and <sup>17</sup>O, but these are very much smaller than the <sup>13</sup>C contribution and are neglected at AS: the formula assumes that the [M + 1] peak is due to <sup>13</sup>C. If the compound contains nitrogen (one N atom contributes about 0.37 % to [M + 1]), the calculation gives a slight overestimate, so round the answer obtained to the nearest whole number of carbons.</p>

<h4>The [M + 2] peak and the halogens</h4>
<p>Bromine and chlorine each have two isotopes whose masses differ by 2 units. A compound containing one of these atoms therefore shows a peak two mass units above the molecular ion: the <strong>[M + 2] peak</strong>. The relative heights of M and [M + 2] reveal which halogen is present.</p>

<table class="data">
  <caption>Table 10.4 &middot; Isotope patterns for chlorine and bromine</caption>
  <thead>
    <tr><th scope="col">Halogen atom(s)</th><th scope="col">Natural isotopes and abundance</th><th scope="col">M : [M + 2] height ratio</th><th scope="col">What the pattern shows</th></tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">One chlorine atom</th>
      <td><sup>35</sup>Cl 75 %, <sup>37</sup>Cl 25 %</td>
      <td><strong>3 : 1</strong></td>
      <td>The [M + 2] peak is about one third as tall as the M peak. The spectrum has a doublet of peaks two units apart in a 3 : 1 ratio.</td>
    </tr>
    <tr>
      <th scope="row">One bromine atom</th>
      <td><sup>79</sup>Br about 50.7 %, <sup>81</sup>Br about 49.3 %</td>
      <td><strong>1 : 1</strong></td>
      <td>The [M + 2] peak is about as tall as the M peak: two peaks of equal height, two units apart. This almost-equal doublet is the fingerprint of a single bromine atom.</td>
    </tr>
    <tr>
      <th scope="row">Two chlorine atoms</th>
      <td>(<sup>35</sup>Cl + <sup>37</sup>Cl combinations)</td>
      <td>M : M+2 : M+4 = <strong>9 : 6 : 1</strong></td>
      <td>Three peaks spaced by 2 units; the middle peak is smaller than M but much larger than M + 4.</td>
    </tr>
    <tr>
      <th scope="row">Two bromine atoms</th>
      <td>(<sup>79</sup>Br + <sup>81</sup>Br combinations)</td>
      <td>M : M+2 : M+4 = <strong>1 : 2 : 1</strong></td>
      <td>Three peaks spaced by 2 units; the middle peak (M + 2) is the tallest of the group.</td>
    </tr>
  </tbody>
</table>

<figure class="diagram">
  {{svg:ms-bromine-pattern}}
  <figcaption>Isotope pattern in a mass spectrum: a bromine atom gives M and [M + 2] peaks of equal height (about 1 : 1) because <sup>79</sup>Br and <sup>81</sup>Br are nearly equally abundant. A chlorine atom gives M and [M + 2] peaks in about a 3 : 1 ratio from <sup>35</sup>Cl and <sup>37</sup>Cl.</figcaption>
</figure>

<h4>Worked examples with halogen-containing compounds</h4>
<ul>
  <li><strong>Bromoethane, C<sub>2</sub>H<sub>5</sub>Br.</strong> With <sup>79</sup>Br, M<sup>+</sup> = 2(12) + 5(1) + 79 = 108; with <sup>81</sup>Br, [M + 2]<sup>+</sup> = 110. The two peaks at m/z 108 and 110 have <strong>about equal height</strong>. (The small peaks at 109 and 111 are the [M + 1] peaks from <sup>13</sup>C and are much less intense.)</li>
  <li><strong>Chloroethane, C<sub>2</sub>H<sub>5</sub>Cl.</strong> With <sup>35</sup>Cl, M = 64; with <sup>37</sup>Cl, [M + 2] = 66. The peak at m/z 66 is about <strong>one third</strong> as tall as the peak at m/z 64.</li>
  <li>If the isotope pattern shows M, M + 2 and M + 4 in about a 1 : 2 : 1 ratio, the compound contains <strong>two bromine atoms</strong>; about 9 : 6 : 1 indicates <strong>two chlorine atoms</strong>.</li>
</ul>

<div class="warn"><p><strong>Common mistakes.</strong> (1) Treating the [M + 2] peak of a bromo compound as a small ordinary isotope peak &mdash; it is as tall as M, which is the exam observation to quote. (2) Confusing Br and Cl: <strong>Br</strong> is the roughly <strong>1 : 1</strong> doublet, <strong>Cl</strong> is the roughly <strong>3 : 1</strong> doublet. (3) Using the distance between the peaks to identify the element: the spacing is 2 units in both cases; it is the <em>heights</em> that identify the halogen. (4) Neglecting [M + 2] contributions from two <sup>13</sup>C atoms or from <sup>18</sup>O (about 0.2 %) &mdash; these are tiny compared with the pattern of a halogen, but remember an [M + 2] of ordinary size can arise from oxygen-18 or two <sup>13</sup>C atoms in a compound that contains no halogen.</p></div>
`
      },

      /* ------------------------------------------------------------------ */
      {
        id: 'ir-ms-summary',
        title: 'Putting IR and MS together: summary and check',
        html: `
<p>Infrared spectroscopy and mass spectrometry complement each other. Mass spectrometry gives the <strong>relative molecular mass</strong> (and sometimes the halogen and carbon count); infrared spectroscopy shows which <strong>functional group</strong> the molecule contains. Exam questions usually give both spectra and ask you to identify the compound.</p>

<h4>A combined identification</h4>
<p><strong>Compound X</strong> has the molecular ion at m/z 88. Its infrared spectrum shows a sharp, strong absorption at 1715 cm<sup>&minus;1</sup>, a sharp C&ndash;O absorption at about 1200 cm<sup>&minus;1</sup>, a C&ndash;H absorption at 2900 cm<sup>&minus;1</sup> and no broad absorption near 3300 cm<sup>&minus;1</sup>. Its [M + 1] peak has a relative abundance of 4.4 % (M = 100 %).</p>
<ul>
  <li>From the [M + 1] peak: n = 100 &times; 4.4 &divide; (1.1 &times; 100) = 4 carbon atoms.</li>
  <li>Mr = 88. Four carbons contribute 4 &times; 12 = 48; the rest is 88 &minus; 48 = 40. Forty mass units corresponds to 8 H (8) + 2 O (32) &mdash; C<sub>4</sub>H<sub>8</sub>O<sub>2</sub>.</li>
  <li>IR: a C=O absorption with no broad O&ndash;H and a strong C&ndash;O absorption means an <strong>ester</strong>.</li>
  <li>With four carbons, the ester is <strong>ethyl ethanoate</strong>, CH<sub>3</sub>COOCH<sub>2</sub>CH<sub>3</sub>.</li>
</ul>

<p><strong>Compound Y</strong> has M at m/z 46 and an [M + 1] peak of about 2.2 %. Its IR spectrum has a broad absorption at 3350 cm<sup>&minus;1</sup> and a C&ndash;O absorption at 1050 cm<sup>&minus;1</sup>.</p>
<ul>
  <li>[M + 1] = 2.2 % gives n = 2.2 &divide; 1.1 = 2 carbons.</li>
  <li>Mr 46; 2 C = 24, leaving 22 = 6 H (6) + 1 O (16) &mdash; C<sub>2</sub>H<sub>6</sub>O.</li>
  <li>IR: broad O&ndash;H and C&ndash;O without C=O means an alcohol. Y is <strong>ethanol</strong>, CH<sub>3</sub>CH<sub>2</sub>OH.</li>
  <li>In the mass spectrum of ethanol, useful fragments include m/z 45 (loss of H&bull;), m/z 31 (CH<sub>2</sub>OH<sup>+</sup>, loss of CH<sub>3</sub>&bull;) and m/z 29 (C<sub>2</sub>H<sub>5</sub><sup>+</sup>).</li>
</ul>

<h4>Summary of key facts</h4>
<table class="data">
  <caption>Table 10.5 &middot; Infrared spectroscopy and mass spectrometry at a glance</caption>
  <thead>
    <tr><th scope="col">Technique</th><th scope="col">What it gives</th><th scope="col">Key points to remember</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Infrared spectroscopy</th><td>Which bonds (and so which functional groups) are present</td><td>x-axis = wavenumber / cm<sup>&minus;1</sup>, decreasing to the right; absorption = trough. O&ndash;H alcohol: broad 3200&ndash;3600; O&ndash;H acid: very broad 2500&ndash;3000; N&ndash;H: sharper 3300&ndash;3500; C&equiv;N: sharp 2200&ndash;2250; C=O: sharp, strong 1670&ndash;1740 (ester 1710&ndash;1750; amide 1640&ndash;1690); C&ndash;O: 1040&ndash;1300; C=C: 1500&ndash;1680, often weak.</td></tr>
    <tr><th scope="row">Mass spectrometry &mdash; molecular ion</th><td>Relative molecular mass, Mr</td><td>The peak at m/z = Mr. The tallest peak is the base peak and is not necessarily M<sup>+</sup>.</td></tr>
    <tr><th scope="row">Mass spectrometry &mdash; fragments</th><td>Clues to structure</td><td>M<sup>+&bull;</sup> &rarr; fragment ion + neutral radical. Only charged fragments give peaks. Loss of 15 = CH<sub>3</sub>&bull;; loss of 17 = &bull;OH; m/z 31 = CH<sub>2</sub>OH<sup>+</sup>.</td></tr>
    <tr><th scope="row">Mass spectrometry &mdash; [M + 1] peak</th><td>Number of carbon atoms</td><td>Caused mainly by <sup>13</sup>C (about 1.1 % per carbon). n = 100 &times; [M + 1] &divide; (1.1 &times; [M]).</td></tr>
    <tr><th scope="row">Mass spectrometry &mdash; [M + 2] peak</th><td>Presence of Br or Cl</td><td>One Br: M and [M + 2] about 1 : 1. One Cl: about 3 : 1. Two Br: 1 : 2 : 1. Two Cl: 9 : 6 : 1.</td></tr>
    <tr><th scope="row">Relative atomic mass</th><td>Weighted average of isotopes</td><td>A<sub>r</sub> = &Sigma;(relative abundance &times; relative isotopic mass) &divide; 100.</td></tr>
  </tbody>
</table>

<h4>Check yourself</h4>
<ol>
  <li>State the wavenumber range and appearance of the O&ndash;H absorption in (a) an alcohol, (b) a carboxylic acid.</li>
  <li>Which absorption, and in which range, shows that a compound contains a nitrile group?</li>
  <li>A compound shows a sharp, strong absorption at 1715 cm<sup>&minus;1</sup> and no broad absorption near 3300 cm<sup>&minus;1</sup>. Name two functional groups it could contain.</li>
  <li>Silicon has three isotopes: <sup>28</sup>Si (92.2 %), <sup>29</sup>Si (4.7 %) and <sup>30</sup>Si (3.1 %). Calculate its relative atomic mass.</li>
  <li>Explain why the mass spectrum of a compound containing one bromine atom shows two peaks of about equal height, two units apart.</li>
  <li>A compound with M<sup>+</sup> at m/z 60 has an [M + 1] peak with relative abundance 2.2 % (M = 100 %). How many carbon atoms does it contain?</li>
  <li>The peak at m/z 64 is about three times as tall as the peak at m/z 66. Which halogen is present?</li>
</ol>

<div class="note"><p><strong>Answers.</strong> 1. (a) 3200&ndash;3600 cm<sup>&minus;1</sup>, broad; (b) 2500&ndash;3000 cm<sup>&minus;1</sup>, very broad (overlapping the C&ndash;H absorption). 2. A sharp absorption at 2200&ndash;2250 cm<sup>&minus;1</sup> (C&equiv;N). 3. A ketone or an aldehyde (a C=O bond at 1670&ndash;1740 cm<sup>&minus;1</sup>). 4. A<sub>r</sub> = (92.2 &times; 28 + 4.7 &times; 29 + 3.1 &times; 30) &divide; 100 = 28.1. 5. Bromine is about 50 % <sup>79</sup>Br and 50 % <sup>81</sup>Br, so the molecular ion containing <sup>79</sup>Br and the ion containing <sup>81</sup>Br are almost equally abundant: [M]<sup>+</sup> and [M + 2]<sup>+</sup> have about the same height and differ by 2 mass units. 6. n = 100 &times; 2.2 &divide; (1.1 &times; 100) = 2. 7. Chlorine (the M : M+2 ratio is about 3 : 1).</p></div>
`
      }
    ]
  });
})();