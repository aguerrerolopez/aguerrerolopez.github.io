---
layout: academic
title: Publications
permalink: /publications/
---
{% comment %}This is a curated list. The PIAS 2024 symposium paper is excluded by the author.{% endcomment %}
{% assign works = site.publications | where_exp: "p", "p.parent_paper == nil" | sort: 'date' | reverse %}
<div class="page-heading">
  <h1>Publications</h1>
  <a class="text-link" href="{{ site.author.googlescholar | escape }}">Google Scholar {% include icon.html name="external" %}</a>
</div>
{% include topics.html default="all" %}
<div class="filters">
  <label class="search">{% include icon.html name="search" %}<input type="search" placeholder="Search title, author or year" aria-label="Search publications"></label>
  <select aria-label="Publication type">
    <option value="">All types</option>
    <option value="Peer-review Journals">Journal articles</option>
    <option value="Preprints">Preprints</option>
    <option value="Conference Proceedings">Conference papers</option>
    <option value="Datasets">With datasets</option>
    <option value="Misc">Theses</option>
  </select>
  <span role="status" aria-live="polite">{{ works.size }} results</span>
</div>

{% assign grouped = works | group_by_exp: 'paper', "paper.publication_year | default: paper.date | append: '' | slice: 0, 4" | sort: "name" | reverse %}
{% for group in grouped %}
<section class="year">
  <h2>{{ group.name }}</h2>
  {% for paper in group.items %}
    {% include paper.html item=paper %}
  {% endfor %}
</section>
{% endfor %}
<div id="no-results" hidden><p>No publications match this search.</p><button type="button" class="text-link" data-reset>Clear filters</button></div>
