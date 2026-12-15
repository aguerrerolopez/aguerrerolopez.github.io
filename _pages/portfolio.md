---
layout: academic
title: "Software & Data"
permalink: /software-data/
sections:
  - { category: Datasets, heading: Datasets, first: marisma }
  - { category: Software, heading: Research software, first: synthetic-maldi-atlas }
  - { category: Teaching, heading: Teaching materials, first: orange-blood-cultures }
# Short labels for the index. The full titles and descriptions live in _portfolio.
entries:
  marisma:
    title: MARISMa
    note: 202,700 clinical mass spectra from a Spanish hospital, covering 1,148 species.
  cdifficile-ribotypes:
    title: Clostridioides difficile ribotypes
    note: MALDI-TOF spectra for ribotype identification.
  neurovoz_db:
    title: NeuroVoz
    note: Spanish speech recordings from 112 participants with and without Parkinson’s disease.
  ct_db:
    title: CT-SCOPE
    note: Sinus CT scans from six hospitals, with segmentation masks for 13 patients.
  cuco_db:
    title: CUCO
    note: Voice recordings before and after upper airway surgery.
  synthetic-maldi-atlas:
    title: Synthetic MALDI-TOF atlas
    note: Code for generating synthetic spectra and testing bacterial identification across hospitals.
  sshiba-maldi:
    title: Antibiotic resistance prediction in Klebsiella pneumoniae
    link: https://github.com/aguerrerolopez/RMPrediction
  favae:
    title: FA-VAE · Multi-view variational autoencoders
    link: https://github.com/aguerrerolopez/FA-VAE
  ksshiba:
    title: KSSHIBA · Bayesian sparse factor analysis
    link: https://github.com/sevisal/KSSHIBA
  ppms_xai:
    title: Explaining atrial fibrillation predictions from pulse signals
    link: https://github.com/cfusterbarcelo/PPM
  manually_transcriptions:
    title: Manual transcription editor
    link: https://github.com/aguerrerolopez/TranscriptionEditor
  trains_cnn:
    title: Detecting railway axle damage from accelerometer signals
    link: https://github.com/antialopezg/Crack-detection-railway-axles-deep-learning
    other: true
  eod-connector:
    title: EODConnector for MATLAB
    link: https://github.com/aguerrerolopez/EODConnector
    other: true
  gpu_mon:
    title: GPU usage monitor
    link: https://github.com/aguerrerolopez/GPU_monitoring
    other: true
  pvpc:
    title: Spanish electricity price reader
    link: https://github.com/aguerrerolopez/PVPC
    other: true
  orange-blood-cultures:
    title: Predicting negative blood cultures with Orange Data Mining
  model-selection-microbiology:
    title: Choosing a machine learning model for medical microbiology
  snntorch_intro:
    title: Introduction to spiking neural networks in PyTorch
---

<div class="page-heading">
  <h1>Software &amp; data</h1>
  <nav class="catalog-links" aria-label="Resource types">
    <a href="#datasets">Datasets</a> <a href="#software">Research software</a> <a href="#teaching">Teaching materials</a>
  </nav>
</div>

{% for section in page.sections %}
  {% assign posts = site.portfolio | where: "category", section.category %}
  {% assign rows = "" %}
  {% assign others = "" %}
  {% for post in posts %}
    {% assign key = post.path | split: "/" | last | remove: ".md" %}
    {% assign entry = page.entries[key] %}
    {% assign link = post.paperurl | default: entry.link %}
    {% capture row %}
    <article class="catalog-row">
      <div>
        <h3><a href="{{ post.url | relative_url }}">{{ entry.title | default: post.title | escape }}</a></h3>
        {% if entry.note or link %}
        <p>{{ entry.note | escape }}{% if link %}
          <a class="text-link" href="{{ link | escape }}">{% if post.resource_label contains 'access request' %}Request access{% elsif link contains 'zenodo.org' %}Zenodo{% elsif link contains 'gitlab' %}GitLab{% elsif link contains 'github.com' %}GitHub{% else %}Open resource{% endif %} {% include icon.html name="external" %}</a>
        {% endif %}</p>
        {% endif %}
      </div>
    </article>
    {% endcapture %}
    {% if key == section.first %}
      {% assign rows = rows | prepend: row %}
    {% elsif entry.other %}
      {% assign others = others | append: row %}
    {% else %}
      {% assign rows = rows | append: row %}
    {% endif %}
  {% endfor %}
  <section class="catalog-section" id="{{ section.category | slugify }}">
    <h2 id="publications-{{ section.category | slugify }}">{{ section.heading }}</h2>
    {{ rows }}
    {% if others != "" %}
    <details class="catalog-more">
      <summary>Other projects and utilities</summary>
      {{ others }}
    </details>
    {% endif %}
  </section>
{% endfor %}
