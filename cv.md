---
layout: page
title: Curriculum vitae
section: cv
permalink: /cv/
description: Academic CV of Biao Chen, Ph.D. candidate in Mechanical Engineering and Scientific Computing at the University of Michigan.
---
<div class="sheet">
  <div class="heading"><h1>Biao Chen</h1><button type="button" class="print" onclick="window.print()">Print / Save PDF</button></div>
  <p class="cv-intro">Ph.D. Candidate in {{ site.program }}<br>University of Michigan, Ann Arbor<br><a href="mailto:{{ site.email }}" data-email>{{ site.email }}</a> · <a href="{{ site.url }}">{{ site.url }}</a></p>
  {% include experience.html %}
  <section>
    <h2>Honors &amp; awards</h2>
    {% include honors.html %}
  </section>
  <section class="cv-papers">
    <h2>Publications &amp; preprints</h2>
    {% include author-key.html %}
    {% for paper in site.data.papers %}{% include paper.html %}{% endfor %}
  </section>
</div>
