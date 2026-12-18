---
layout: page
lang: zh-Hans
title: 历年动态
section: archive
description: 陈彪的论文发表、学术活动、学习经历及获奖动态。
permalink: /zh/news/
---
<div class="sheet">
  <h1>历年动态</h1>
  {% assign last_year = '' %}
  {% for item in site.data.news %}
    {% assign year = item.month | slice: 0, 4 %}
    {% if year != last_year %}
      {% unless forloop.first %}</ul></section>{% endunless %}
      <section><h2>{{ year }} 年</h2><ul class="timeline">
      {% assign last_year = year %}
    {% endif %}
    {% include event.html %}
    {% if forloop.last %}</ul></section>{% endif %}
  {% endfor %}
</div>
