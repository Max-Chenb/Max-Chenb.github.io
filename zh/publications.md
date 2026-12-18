---
layout: page
lang: zh-Hans
title: 论文
section: publications
description: 陈彪在工业视觉检测、表面缺陷分割和测量不确定性方面的论文与预印本。
permalink: /zh/publications/
---
<div class="sheet">
  <div class="heading"><h1>论文与预印本</h1><a class="more" href="{{ site.scholar | replace: 'hl=en', 'hl=zh-CN' | escape }}">谷歌学术 ↗</a></div>
  {% include author-key.html %}
  {% assign last_year = 0 %}
  {% for paper in site.data.papers %}
    {% if paper.year != last_year %}
      <h2>{{ paper.year }} 年</h2>
      {% assign last_year = paper.year %}
    {% endif %}
    {% include paper.html %}
  {% endfor %}
</div>
