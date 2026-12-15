---
layout: academic
title: "CV"
permalink: /cv/
redirect_from:
  - /resume
description: "Alejandro Guerrero-López’s academic appointments, research funding, awards and education."
---

<header class="print-identity">
  <h1>{{ site.author.name }}</h1>
  <p>AI for health with a focus on clinical microbiology</p>
  <div><a href="mailto:{{ site.author.email }}">{{ site.author.email }}</a> · <a href="{{ site.public_url | default: site.url }}">{{ site.public_url | default: site.url | remove: 'https://' }}</a> · <a href="{{ site.author.orcid }}">ORCID {{ site.author.orcid | remove: 'https://orcid.org/' }}</a></div>
</header>
<div class="page-heading">
  <h1>Curriculum vitae</h1>
  <div class="cv-actions">
    <a class="button" href="{{ '/output/pdf/alejandro-guerrero-lopez-one-page.pdf' | relative_url }}" download>{% include icon.html name="download" %} One-page CV (PDF)</a>
    <a class="text-link" href="{{ '/cv/full/' | relative_url }}">Detailed CV</a>
  </div>
</div>

<section class="cv-section" id="professional-history">
  <h2>Academic appointments</h2>
  <div class="cv-row">
    <time datetime="2026-07">2026–present</time>
    <div>
      <strong>Marie Skłodowska-Curie Postdoctoral Fellow</strong>
      <p>Institute of Medical Microbiology, University of Zurich</p>
    </div>
  </div>
  <div class="cv-row">
    <time datetime="2025-07">2025–2026</time>
    <div>
      <strong>Postdoctoral researcher</strong>
      <p>Institute of Medical Microbiology, University of Zurich</p>
    </div>
  </div>
  <div class="cv-row">
    <time datetime="2024">2024–2025</time>
    <div>
      <strong>Visiting professor in data science</strong>
      <p>Universidad Carlos III de Madrid</p>
    </div>
  </div>
  <div class="cv-row">
    <time datetime="2023">2023–2024</time>
    <div>
      <strong>Postdoctoral researcher in speech analysis</strong>
      <p>Universidad Politécnica de Madrid</p>
    </div>
  </div>
</section>

{% assign microloop = site.data.grants.microloop %}
<section class="cv-section" id="grants-obtained">
  <h2>Funding and awards</h2>
  <div class="cv-row">
    <time datetime="2026">2026</time>
    <div>
      <strong>{{ microloop.title | escape }}</strong>
      <p>Co-PI, The LOOP Zurich. The three-year consortium award of <strong>{{ microloop.consortium_total }}</strong> includes <strong>{{ microloop.imm_share }}</strong> allocated to the Institute of Medical Microbiology, University of Zurich.</p>
    </div>
  </div>
  <div class="cv-row">
    <time datetime="2026-07">2026–2028</time>
    <div>
      <strong>OUTBRAID</strong>
      <p>European Commission Marie Skłodowska-Curie Postdoctoral Fellowship for outbreak detection using MALDI-TOF mass spectrometry and multimodal AI.</p>
    </div>
  </div>
  <div class="cv-row" id="awards-and-recognition">
    <time datetime="2025">2025</time>
    <div>
      <strong>Best Clinical Research Paper Award</strong>
      <p>SEORL-CCC recognised our <a href="{{ '/publication/2024-07-09-Hernandez-Garcia-et-al' | relative_url }}">study of voice and speech before and after upper airway surgery</a>.</p>
    </div>
  </div>
</section>

<section class="cv-section" id="academic-background">
  <h2>Education</h2>
  <div class="cv-row">
    <time datetime="2023-05">2023</time>
    <div>
      <strong>PhD in Bayesian Machine Learning Applied to Personalised Medicine</strong>
      <p>Universidad Carlos III de Madrid</p>
    </div>
  </div>
  <div class="cv-row">
    <time datetime="2020-06">2020</time>
    <div>
      <strong>MSc in Information Health Engineering</strong>
      <p>Universidad Carlos III de Madrid</p>
    </div>
  </div>
  <div class="cv-row">
    <time datetime="2019-06">2019</time>
    <div>
      <strong>BSc in Telematic Engineering</strong>
      <p>Universitat de les Illes Balears</p>
    </div>
  </div>
</section>

<div class="print-links"><a href="{{ site.public_url | default: site.url }}/publications/">Publications</a><a href="{{ site.public_url | default: site.url }}/software-data/">Software and data</a><a href="{{ site.public_url | default: site.url }}/teaching/">Teaching</a><a href="{{ site.public_url | default: site.url }}/cv/">CV online</a></div>
<nav class="cv-links" aria-label="Academic activities">
  <a class="text-link" href="{{ '/research/' | relative_url }}">Research</a>
  <a class="text-link" href="{{ '/teaching/' | relative_url }}">Teaching and supervision</a>
  <a class="text-link" href="{{ '/talks/' | relative_url }}">Talks</a>
  <a class="text-link" id="training--career-development" href="{{ '/cv/full/' | relative_url }}#training--career-development">Training</a>
</nav>
