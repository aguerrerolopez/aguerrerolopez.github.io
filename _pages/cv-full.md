---
layout: detailed-cv
title: "Detailed CV"
permalink: /cv/full/
---
{% assign base_path = site.baseurl %}

{% assign peer_reviewed = site.publications | where: "category", "Peer-review Journals" %}
{% assign accepted_papers = peer_reviewed | where: "status", "accepted" %}
{% assign published_count = peer_reviewed.size | minus: accepted_papers.size %}
{% assign under_review = site.publications | where: "category", "Preprints" %}
{% assign conference_papers = site.publications | where: "category", "Conference Proceedings" %}
{% assign scholarly_outputs = peer_reviewed | concat: under_review | concat: conference_papers %}
{% assign first_or_cofirst_count = 0 %}
{% assign senior_or_last_count = 0 %}
{% for publication in scholarly_outputs %}
  {% assign citation_lead = publication.citation | strip | slice: 0, 8 %}
  {% if citation_lead == "<strong>" or publication.citation contains "</strong>*" %}
    {% assign first_or_cofirst_count = first_or_cofirst_count | plus: 1 %}
  {% endif %}
  {% if publication.my_role == "last author" or publication.citation contains "& <strong>Guerrero-López, A.</strong> (" %}
    {% assign senior_or_last_count = senior_or_last_count | plus: 1 %}
  {% endif %}
{% endfor %}
{% assign scholar_metrics = site.data.scholar_metrics %}

I am a **Marie Skłodowska-Curie Postdoctoral Fellow** at the University of Zurich. I develop machine learning methods for clinical microbiology, with a focus on bacterial identification, antibiotic resistance and outbreak detection. My earlier work spans speech, cardiology and medical imaging.

I have **{{ scholarly_outputs.size }} papers** (**{{ published_count }} published journal articles**, **{{ accepted_papers.size }} accepted journal article{% if accepted_papers.size != 1 %}s{% endif %}**, **{{ under_review.size }} preprints**, and **{{ conference_papers.size }} conference proceedings contributions**), including **{{ first_or_cofirst_count }} first/co-first-author** and **{{ senior_or_last_count }} senior/last-author papers**. My [Google Scholar profile]({{ site.author.googlescholar }}) reports an **h-index of {{ scholar_metrics.h_index }}** and **{{ scholar_metrics.citations }} citations** (updated {{ scholar_metrics.updated_on | date: "%B %-d, %Y" }}).


<div id="cv-export-controls" class="cv-export-controls" aria-label="CV download options">
  <button type="button" id="cv-download-button" class="btn cv-export__button">{% include icon.html name="download" %} Download CV</button>
  <label class="cv-export__format" for="cv-export-profile">
    <span>Version</span>
    <select id="cv-export-profile" aria-describedby="cv-export-hint">
      <option value="full" selected>Full</option>
      <option value="short">Short (CVA)</option>
    </select>
  </label>
  <label class="cv-export__format" for="cv-export-format">
    <span>Format</span>
    <select id="cv-export-format">
      <option value="pdf" selected>PDF</option>
      <option value="html">HTML</option>
    </select>
  </label>
  <details class="cv-export__details">
    <summary>Sections</summary>
    <div class="cv-export__menu" role="group" aria-label="Optional CV sections">
      <label><input type="checkbox" value="Grants obtained" data-cv-section checked> Grants obtained</label>
      <label><input type="checkbox" value="Awards and recognition" data-cv-section checked> Awards and recognition</label>
      <label><input type="checkbox" value="Research visits & collaborations" data-cv-section checked> Research visits & collaborations</label>
      <label><input type="checkbox" value="Publications" data-cv-section checked> Publications</label>
      <label><input type="checkbox" value="Teaching" data-cv-section checked> Teaching</label>
      <label><input type="checkbox" value="Invited Talks" data-cv-section checked> Invited Talks</label>
      <label><input type="checkbox" value="Talks" data-cv-section checked> Talks</label>
      <label><input type="checkbox" value="Reviewing" data-cv-section checked> Reviewing</label>
      <label><input type="checkbox" value="Training & Career Development" data-cv-section checked> Training & Career Development</label>
      <label><input type="checkbox" value="Workshops" data-cv-section checked> Workshops</label>
      <div class="cv-export__actions">
        <button type="button" id="cv-select-all" class="cv-export__action">Select all</button>
        <button type="button" id="cv-clear-optional" class="cv-export__action">Clear optional</button>
      </div>
    </div>
  </details>
  <p id="cv-export-hint" class="cv-export__hint" aria-live="polite">Full CV with your selected sections.</p>
</div>

Academic background
===================

* Ph.D. in Bayesian Machine Learning applied to Personalised Medicine, [Universidad Carlos III de Madrid](https://www.uc3m.es/Home), May 2023
* M.Sc. in Information Health Engineering, [Universidad Carlos III de Madrid](https://www.uc3m.es/Home), June 2020
* B.Sc. in Telematic Engineering, [Universitat de les Illes Balears](https://www.uib.es/es/), June 2019

Professional history
====================

Academic experience
-------------------

* 2025–: Postdoctoral researcher

  * __Company__: University of Zurich, [Institute for Medical Microbiology](https://www.imm.uzh.ch), [Applied Microbiology Research (AMR) lab](https://appliedmicrobiologyresearch.net)
  * __Field__: Data science applied to microbiology
  * 07/2026–06/2028: Marie Skłodowska‑Curie Postdoctoral Fellow (MSCA PF)
  * 07/2025–06/2026: Postdoctoral researcher
  * __Supervisor__: [Prof. Adrian Egli](https://www.linkedin.com/in/adrian-egli-90b970b9/)
* 2024-2025: Visiting professor in data science

  * __Company__: [Universidad Carlos III de Madrid](https://www.uc3m.es/Home), Signal Theory and Communications Department
  * __Field__: Bayesian machine learning
  * **Reference**: [Prof. Pablo M. Olmos](https://olmos-pm.github.io/)
* 2023-2024: Postdoctoral researcher

  * __Company__: [Universidad Politécnica de Madrid](https://www.upm.es), [Bioengineering and Optoelectronics Group](https://www.upm.es/recursosidi/en/map/en_bioengineering-and-optoelectronics-research-group/)
  * __Field__: Bayesian machine learning applied to speech
  * __Supervisor__: [Prof. Juan Ignacio Godino Llorente](https://ssr.upm.es/en/personal-3/)
* 2020-2023: Ph.D. candidate

  * __Company__: [Universidad Carlos III de Madrid](https://www.uc3m.es/Home), Signal Theory and Communications Department and [Gregorio Marañón Health Research Institute](https://www.iisgm.com/), Microbiology and Infectious Diseases Department
  * __Field__: Bayesian machine learning and its application to microbiology
  * __Supervisors__: [Prof. Pablo M. Olmos](https://olmos-pm.github.io/) and [Dr. Vanessa Gómez-Verdejo](https://vanessa.webs.tsc.uc3m.es) at the university and [Dr. Belén Rodríguez-Sánchez](https://scholar.google.es/citations?user=W9sZbBoAAAAJ&hl=es) at the hospital.
* 2019-2020: Research Assistant

  * __Company__: [Universidad Carlos III de Madrid](https://www.uc3m.es/Home), Signal Theory and Communications Department
  * __Field__: Bayesian machine learning
  * __Supervisor__: [Prof. Pablo M. Olmos](https://olmos-pm.github.io/)
* 2017-2018: Research Assistant

  * __Company__: Universitat de les Illes Balears, [UGIVIA](http://ugivia.uib.es/membres/) group
  * __Field__: Computer Vision
  * __Supervisors__: [Prof. Francisco J. Perales](https://www.uib.es/personal/ABDMyNjY/) and [Dr. Silvia Ramis](https://www.uib.es/personal/ABjExMTI3OA/)

Industry experience
-------------------

* 2018-2019: Telecommunication Engineer

  * __Company__: [ALCORT S.L.](https://alcort.net/sobre-nosotros/)
  * __Field__: Fiber to the Home
  * __Supervisors__: [Alejandro Cortés](https://www.linkedin.com/in/alejandro-cort%C3%A9s-956a063/) and [Teresa Reus](https://www.linkedin.com/in/teresareusgelabert/)

Research visits & collaborations
================================

* November 2026: Research visit to the Max Planck Institute of Biochemistry (Prof. Karsten Borgwardt).
* August 2026: Invited research visit to the [Department of Clinical Microbiology](https://www.cmch-vellore.edu/microbiology/), Christian Medical College Vellore, India.

Grants obtained
===============

* **{{ site.data.grants.microloop.title }}**
  * Co-principal investigator (co-PI), Institute of Medical Microbiology (IMM), University of Zurich
  * The LOOP Zurich, Platform Projects (2026), 36 months
  * **{{ site.data.grants.microloop.consortium_total }}** total consortium award, including **{{ site.data.grants.microloop.imm_share }}** allocated to IMM
* Marie Skłodowska-Curie Postdoctoral Fellowship (European Commission) 01/07/2026 – 30/06/2028
  * Project: OUTBRAID — OUTBreak AI-driven Detection: Enhancing MALDI-TOF outbreak detection with multimodal AI
  * Supervisor: Prof. Adrian Egli (University of Zurich)
  * Highly competitive: 17,066 applicants, 1,610 funded (9.6% success rate)

Awards and recognition
======================

* **2025 — Best clinical research paper award**, Spanish Society of Otorhinolaryngology and Head and Neck Surgery (SEORL-CCC). Co-author of [“A voice and speech corpus of patients who underwent upper airway surgery in pre- and post-operative states”](/publication/2024-07-09-Hernandez-Garcia-et-al), *Scientific Data* 11, 746 (2024). [Award certificate (PDF)](/files/certificates/2025-seorl-ccc-best-clinical-research-paper.pdf). [Official award results](https://congreso2025.seorl.net/seorl-ccc-2025/?lang=en).

Publications
============

{% assign categories_order = "Peer-review Journals,Preprints,Conference Proceedings,Conference Abstracts,Datasets,Misc" | split: "," %}

{% for category in categories_order %}
  {% assign publications_in_category = site.publications
     | where: "category", category
     | where_exp: "p", "p.parent_paper == nil"
     | sort: "date"
     | reverse %}

  {% if publications_in_category.size > 0 %}

<h2 class="category-toggle">{{ category | capitalize }} <span class="toggle-icon">+</span></h2>
<div id="publications-{{ category | slugify }}" class="publications-section">
      {% for post in publications_in_category %}
        {% include archive-single.html %}
      {% endfor %}
</div>
  {% endif %}
{% endfor %}

Teaching
========

{% assign undergrad_courses = site.teaching | where: "type", "Undergraduate course" | size %}
{% assign master_courses = site.teaching | where: "type", "Master course" | size %}
{% assign corporate_training = site.teaching | where: "type", "Corporate training" | size %}
{% assign taught_courses = undergrad_courses | plus: master_courses | plus: corporate_training %}
{% assign thesis_bsc = site.teaching | where: "type", "Bachelor Thesis" | size %}
{% assign thesis_msc = site.teaching | where: "type", "Master Thesis" | size %}
{% assign phd_cosupervisions = site.teaching | where: "type", "PhD co-supervision" | size %}
{% assign teaching_newest_first = site.teaching | sort: "date" | reverse %}
I have contributed to {{ taught_courses }} taught courses, supervised {{ thesis_bsc }} BSc theses and {{ thesis_msc }} MSc theses, and I currently co-supervise {{ phd_cosupervisions }} PhD students.

Ongoing PhD co-supervision (in progress)
----------------------------------------

* Luis Fuertes Pina — AMR prediction based on mass spectrometry and machine learning. Universidad Complutense de Madrid. Main supervisor: Prof. Rafael Cantón.
* Janis Rogenmoser — AMR prediction based on whole-genome sequencing and deep learning. University of Zurich. Main supervisor: Prof. Adrian Egli.
* Eline Meijer — Machine learning applied to mass spectrometry. University of Zurich. Main supervisor: Prof. Adrian Egli.
* Yukino Gütlin — Virulence characterization based on mass spectrometry and machine learning. University of Zurich. Main supervisor: Prof. Adrian Egli.

Research project, internship and staff supervision
-------------------------------------------------

* **Sergio Fabbroni**, ETH Zurich Biology — main supervisor for a Projektarbeit on CP, ESBL and AmpC detection.
* **Simge Çatal**, data engineering intern — supervisor for the development of a database linking research outputs across a clinical microbiology laboratory.
* **Lars Binder**, research assistant — supervisor for the development of a database linking routine diagnostic data across a clinical microbiology laboratory.
* **Venkatesh Narasimhan**, bioinformatician at Christian Medical College, Vellore — supervisor for a three-month research visit on outbreak detection using MALDI-TOF MS.

<!-- Undergraduate Courses -->

<h3 class="section-toggle">Undergraduate Courses <span id="toggle-icon-undergraduate-section" class="toggle-icon">+</span></h3>
<div id="undergraduate-section" class="section-content">
  <ul class="cv-list">
  {% for post in teaching_newest_first %}
    {% if post.type == "Undergraduate course" %}
      {% include archive-single-cv.html %}
    {% endif %}
  {% endfor %}
  </ul>
</div>

<!-- Bachelor Theses -->

<h3 class="section-toggle">Bachelor Theses <span id="toggle-icon-bt-section" class="toggle-icon">+</span></h3>
<div id="bt-section" class="section-content">
  <ul class="cv-list">
  {% for post in teaching_newest_first %}
    {% if post.type == "Bachelor Thesis" %}
      {% include archive-single-cv.html %}
    {% endif %}
  {% endfor %}
  </ul>
</div>

<!-- Master Programs -->

<h3 class="section-toggle">Master Programs <span id="toggle-icon-master-section" class="toggle-icon">+</span></h3>
<div id="master-section" class="section-content">
  <ul class="cv-list">
  {% for post in teaching_newest_first %}
    {% if post.type == "Master course" %}
      {% include archive-single-cv.html %}
    {% endif %}
  {% endfor %}
  </ul>
</div>

<!-- Master Theses -->

<h3 class="section-toggle">Master Theses <span id="toggle-icon-mt-section" class="toggle-icon">+</span></h3>
<div id="mt-section" class="section-content">
  <ul class="cv-list">
  {% for post in teaching_newest_first %}
    {% if post.type == "Master Thesis" %}
      {% include archive-single-cv.html %}
    {% endif %}
  {% endfor %}
  </ul>
</div>

<!-- Corporate Training -->

<h3 class="section-toggle">Corporate Training <span id="toggle-icon-corporate-section" class="toggle-icon">+</span></h3>
<div id="corporate-section" class="section-content">
  <ul class="cv-list">
  {% for post in teaching_newest_first %}
    {% if post.type == "Corporate training" %}
      {% include archive-single-cv.html %}
    {% endif %}
  {% endfor %}
  </ul>
</div>

<h3>Teaching innovation projects</h3>
{% include teaching-innovation.html %}

<!-- Teaching Evaluations & Recognitions -->

<h3 class="section-toggle">Teaching evaluations & recognition <span id="toggle-icon-evaluation-section" class="toggle-icon">+</span></h3>
<div id="evaluation-section" class="section-content">
  <ul>
    <li>Average score of <strong>4.83 / 5</strong> with a standard deviation of <strong>0.29</strong> on student surveys.</li>
    <li>Recipient of multiple formal letters of recognition from Universidad Carlos III de Madrid for outstanding teaching performance.</li>
    <li><a href="/assets/felicitaciones.pdf" target="_blank">Full record of evaluations and recognition letters (PDF)</a></li>
  </ul>
</div>

Invited Talks
=============

{% assign invited_talks = site.talks | where: "invited", true | sort: 'date' | reverse %}

{% include cv-talks-by-year.html talks=invited_talks %}

Talks
=====

{% assign noninvited_talks = site.talks | where_exp: "t", "t.invited != true" | where_exp: "t", "t.workshop != true" | sort: 'date' | reverse %}

{% include cv-talks-by-year.html talks=noninvited_talks %}

Reviewing
=========

* IEEE JBHI, [certificate](https://publons.com/wos-op/review/author/ELOAqeQL/), [IEEE JBHI](https://www.embs.org/jbhi/), 2024–present
* mSystems, [certificate](https://publons.com/wos-op/review/author/BlaEXPKv/), [mSystems](https://journals.asm.org/journal/mSystems), American Society for Microbiology, 2024
* Engineering Applications of Artificial Intelligence, [certificate](/images/Certificate_EAAI_Recognised.pdf), [EAAI](https://www.sciencedirect.com/journal/engineering-applications-of-artificial-intelligence), 2023–present
* Artificial Intelligence and Statistics, [certificate](http://aistats.org/aistats2023/reviewers.html), [AISTATS](http://aistats.org/aistats2023/), 2023–present
* Clinical Microbiology and Infection, [CMI](https://www.sciencedirect.com/journal/clinical-microbiology-and-infection), 2023–present

Training & Career Development
=============================

* Leadership skills for postdocs, University of Zurich Graduate Campus, 06/11/2026, 26/11/2026 and 27/11/2026 (Instructor: Dr. Tobias Heilmann). Completed.
* Narration and storytelling for persuasive academic presentations, University of Zurich Graduate Campus, 28/09/2026 and 05/10/2026 (Instructor: Dipl. Betr. Oec FH Michael Berndonner). Completed; [certificate of participation](/files/certificates/2026-10-05-uzh-narration-storytelling.pdf).
* Grant writing workshop for postdocs, University of Zurich Graduate Campus, 04/02/2026–13/02/2026 (Instructor: Ingo Hebach, PhD)
* Project management for postdocs, University of Zurich Graduate Campus, 18/09/2025–19/09/2025 (Instructor: Dr. Carine Galli Marxer)
* [Cambridge ELLIS Machine Learning Summer School](https://ellis.eu/events/ellis-cambridge-unit-machine-learning-summer-school), University of Cambridge, Cambridge, United Kingdom, 2022
* Digital Health, the regulatory landscape, [Medidee](https://veranex.com/medidee), Lausanne, Switzerland, 2022
* Teaching trainee at [DEMOTEC](https://eps.uib.cat/seraseps/demotec/), Universitat de les Illes Balears, Palma, Spain, 2016
* Volunteer instructor at the Science Fair at the [Universitat de les Illes Balears](https://seras.uib.cat/ciencia/2016/), 2015 and 2016

Workshops
=========

{% assign workshop_talks = site.talks | where: "workshop", true | sort: 'date' | reverse %}

<div class="cv-container">
  {% for post in workshop_talks %}
    {% include archive-single-talk-cv.html %}
  {% endfor %}
</div>

{% include cv-short.html %}

<style>
.cv-export-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 0.5rem;
  margin: 1.25rem 0 1.75rem;
  padding: 0.75rem;
  border: 1px solid #d9dee3;
  border-radius: 4px;
  background: #f8f9fa;
}

.cv-export__hint { flex-basis: 100%; margin: 0; font-size: 0.85em; color: #555; }
.cv-export__details[hidden] { display: none; }

.cv-export__button {
  margin: 0;
}

.cv-export__button .fa {
  margin-right: 0.35rem;
}

.cv-export__format {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  min-height: 2.25rem;
  font-family: sans-serif;
  font-weight: 700;
}

.cv-export__format select {
  min-height: 2.25rem;
  padding: 0 0.55rem;
  border: 1px solid #c8cfd6;
  border-radius: 4px;
  background: #fff;
  font: inherit;
}

.cv-export__details {
  position: relative;
  min-width: 12rem;
  font-family: sans-serif;
}

.cv-export__details summary {
  display: inline-flex;
  align-items: center;
  min-height: 2.25rem;
  padding: 0 0.75rem;
  border: 1px solid #c8cfd6;
  border-radius: 4px;
  background: #fff;
  cursor: pointer;
  font-weight: 700;
}

.cv-export__menu {
  position: absolute;
  top: calc(100% + 0.35rem);
  left: 0;
  z-index: 20;
  width: min(19rem, calc(100vw - 2rem));
  padding: 0.75rem;
  border: 1px solid #c8cfd6;
  border-radius: 4px;
  background: #fff;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.14);
}

.cv-export__menu label {
  display: flex;
  align-items: flex-start;
  gap: 0.45rem;
  margin: 0 0 0.45rem;
  line-height: 1.3;
}

.cv-export__menu input {
  flex: 0 0 auto;
  margin-top: 0.18rem;
}

.cv-export__actions {
  display: flex;
  gap: 0.4rem;
  margin-top: 0.7rem;
  padding-top: 0.65rem;
  border-top: 1px solid #e2e6ea;
}

.cv-export__action {
  padding: 0.35rem 0.55rem;
  border: 1px solid #c8cfd6;
  border-radius: 4px;
  background: #f8f9fa;
  cursor: pointer;
  font: inherit;
  font-size: 0.85em;
}

.cv-export__action:hover {
  background: #eef1f4;
}

.section-toggle {
  cursor: pointer;
  margin-bottom: 5px;
}

.section-content {
  display: none;
  margin-bottom: 20px;
}

.toggle-icon {
  margin-left: 5px;
}

.publications-section {
  display: none;
  margin-bottom: 20px;
}

.year-content {
    display: none; /* Hide the content by default */
  }

.category-toggle {
  cursor: pointer;
}

@media (max-width: 600px) {
  .cv-export-controls {
    display: block;
  }

  .cv-export__details {
    margin-top: 0.5rem;
  }

  .cv-export__format {
    display: flex;
    margin-top: 0.5rem;
  }

  .cv-export__menu {
    position: static;
    width: auto;
    margin-top: 0.5rem;
    box-shadow: none;
  }
}
</style>
