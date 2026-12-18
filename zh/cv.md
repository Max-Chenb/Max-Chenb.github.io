---
layout: page
lang: zh-Hans
title: 个人简历
section: cv
description: 陈彪的中文学术简历，包括教育背景、科研经历、学术服务、获奖情况和论文。
permalink: /zh/cv/
---
<div class="sheet">
  <div class="heading"><h1>陈彪</h1><button type="button" class="print" onclick="window.print()">打印或保存 PDF</button></div>
  <p class="cv-intro">机械工程与科学计算博士候选人<br>密歇根大学安娜堡分校<br><a href="mailto:{{ site.email }}" data-email>{{ site.email }}</a> · <a href="/zh/">{{ site.url }}/zh/</a></p>
  {% include experience-zh.html %}
  <section>
    <h2>荣誉与奖励</h2>
    {% include honors.html %}
  </section>
  <section class="cv-papers">
    <h2>论文与预印本</h2>
    {% include author-key.html %}
    {% for paper in site.data.papers %}{% include paper.html %}{% endfor %}
  </section>
</div>
