---
layout: academic
permalink: /
title: Alejandro Guerrero-López
redirect_from: [/about/, /about.html]
description: "Alejandro Guerrero-López, Marie Skłodowska-Curie Postdoctoral Fellow at the University of Zurich. AI for health, with a focus on clinical microbiology."
---

<section class="intro" aria-labelledby="name">
  <div class="bio">
    <h1 id="name">{{ site.author.name }}</h1>
    <p class="role">Marie Skłodowska-Curie Postdoctoral Fellow</p>
    <p class="affiliation"><a href="https://www.imm.uzh.ch/">Institute of Medical Microbiology</a>, <a href="https://www.uzh.ch/en.html">University of Zurich</a></p>
    <p class="focus">My research focuses on <strong>AI for health</strong>, particularly in clinical microbiology. My goal is to improve diagnostics with machine learning methods that are explainable, trustworthy and efficient.</p>
    <nav aria-label="Contact and profiles" class="social">
      <a href="mailto:{{ site.author.email }}">{% include icon.html name="mail" %} Email</a>
      <a href="{{ site.author.googlescholar | escape }}">{% include icon.html name="scholar" %} Google Scholar</a>
      <a href="https://github.com/{{ site.author.github }}">{% include icon.html name="github" %} GitHub</a>
      <a href="{{ site.author.orcid }}">{% include icon.html name="orcid" %} ORCID</a>
      <a href="https://www.linkedin.com/in/{{ site.author.linkedin }}/">{% include icon.html name="linkedin" %} LinkedIn</a>
    </nav>
  </div>
  <img class="portrait" src="/images/profile.jpeg" width="1200" height="1600" fetchpriority="high" alt="Alejandro Guerrero-López in the microbiology lab">
</section>

<aside class="news" aria-label="Latest news">
  <div>
    <time datetime="2026-12">Dec 2026</time>
    <p>The LOOP Zurich funded <a href="/cv/#grants-obtained" title="{{ site.data.grants.microloop.title | escape }}">MicroLOOP</a>, a project on foundation models for clinical microbiology. I’m a co-PI.</p>
  </div>
  <div>
    <time datetime="2026-11">Nov 2026</time>
    <p>Our <a href="/publication/2024-03-19-Guerrero-Lopez-et-al">study of speech in Parkinson’s disease</a> appeared in <em>Engineering Applications of Artificial Intelligence</em>.</p>
  </div>
  <div>
    <time datetime="2026-10">Oct 2026</time>
    <p>We shared a <a href="/publication/2026-10-19-Guerrero-Lopez-et-al-synthetic-maldi">synthetic atlas of mass spectra</a> to help identify bacteria across hospitals.</p>
  </div>
</aside>

<section class="selected" aria-labelledby="featured">
  <div class="heading-row">
    <h2 id="featured">Publications</h2>
    <a href="/publications/" class="text-link">All publications {% include icon.html name="arrow" %}</a>
  </div>
  {% include topics.html default="selected" %}
  <span class="sr-only" role="status"></span>
  {% assign picks = site.publications | where_exp: "p", "p.featured" | sort: "featured" %}
  {% assign others = site.publications | where_exp: "p", "p.parent_paper == nil" | where_exp: "p", "p.featured == nil" | sort: "date" | reverse %}
  {% assign papers = picks | concat: others %}
  {% for paper in papers %}
    {% include paper.html item=paper home=true %}
  {% endfor %}
</section>
