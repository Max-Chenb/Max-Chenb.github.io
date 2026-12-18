---
layout: page
title: Projects
section: projects
permalink: /projects/
description: Selected projects on surface inspection, robotic grinding and mathematical modeling.
---
<div class="sheet">
  <h1>Projects</h1>
  {% for project in site.data.projects %}
  <section class="project">
    <h2>{% if project.pdf %}<a href="/mypaper/{{ project.pdf }}">{{ project.title }}</a>{% else %}{{ project.title }}{% endif %}</h2>
    <a href="/images/{{ project.figure }}"><img src="/images/{{ project.figure }}" loading="lazy" alt="View the full-size figure for {{ project.title | escape }}"></a>
  </section>
  {% endfor %}
</div>
