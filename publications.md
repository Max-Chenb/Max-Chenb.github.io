---
layout: page
title: Publications
section: publications
permalink: /publications/
description: Papers and preprints by Biao Chen on industrial inspection, defect segmentation and measurement uncertainty.
---
<div class="sheet">
  <div class="heading"><h1>Publications</h1><a class="more" href="{{ site.scholar | escape }}">Google Scholar ↗</a></div>
  {% include author-key.html %}
  {% assign last_year = 0 %}
  {% for paper in site.data.papers %}
    {% if paper.year != last_year %}
      <h2>{{ paper.year }}</h2>
      {% assign last_year = paper.year %}
    {% endif %}
    {% include paper.html %}
  {% endfor %}
</div>
