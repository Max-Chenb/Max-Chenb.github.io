---
layout: page
title: Home
section: home
permalink: /
---
<div class="intro">
  <div class="identity">
    <h1>Biao Chen <span lang="zh-Hans">陈彪</span></h1>
    <p class="role">Ph.D. Candidate in {{ site.program }}</p>
    <p class="university">University of Michigan, Ann Arbor</p>
  </div>
  <div class="portrait">
    <img src="/BiaoChen.jpg" width="2848" height="4288" fetchpriority="high" alt="Biao Chen">
  </div>
  <div class="bio">
    <p>I study how neural networks make decisions and how we can explain them. My research focuses on explainable AI and computer vision for industrial inspection, with a particular interest in how models identify surface defects.</p>
    <p>I work with <a href="https://uq.engin.umich.edu/people/xun-huan/">Prof. Xun Huan</a> in the <a href="https://uq.engin.umich.edu/">UQ-SciML Group</a>. My interests also include uncertainty quantification in engineering applications.</p>
    {% include contact.html %}
  </div>
</div>
<section class="block">
  <div class="heading"><h2>Recent news</h2><a class="more" href="/news/">News archive <span aria-hidden="true">→</span></a></div>
  <ul class="timeline">
    {% for item in site.data.news limit:5 %}{% include event.html %}{% endfor %}
  </ul>
</section>
<section class="block">
  <div class="heading"><h2>Selected publications</h2><a class="more" href="/publications/">All publications <span aria-hidden="true">→</span></a></div>
  {% include author-key.html %}
  {% assign featured = site.data.papers | where_exp: "paper", "paper.selected_order != nil" | sort: "selected_order" %}
  {% for paper in featured %}{% include paper.html %}{% endfor %}
</section>
