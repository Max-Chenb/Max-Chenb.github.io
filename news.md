---
layout: page
title: News archive
section: archive
permalink: /news/
description: News, publications, awards, and milestones from Biao Chen's academic career.
---
<div class="sheet">
  <h1>News archive</h1>
  {% assign last_year = '' %}
  {% for item in site.data.news %}
    {% assign year = item.month | slice: 0, 4 %}
    {% if year != last_year %}
      {% unless forloop.first %}</ul></section>{% endunless %}
      <section><h2>{{ year }}</h2><ul class="timeline">
      {% assign last_year = year %}
    {% endif %}
    {% include event.html %}
    {% if forloop.last %}</ul></section>{% endif %}
  {% endfor %}
</div>
