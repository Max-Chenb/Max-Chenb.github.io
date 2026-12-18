---
layout: page
lang: zh-Hans
title: 首页
section: home
description: 陈彪，密歇根大学安娜堡分校机械工程与科学计算博士候选人。研究方向包括可解释人工智能、工业视觉检测和不确定性量化。
permalink: /zh/
---
<div class="intro">
  <div class="identity">
    <h1>陈彪 <span lang="en">Biao Chen</span></h1>
    <p class="role">机械工程与科学计算<span>博士候选人</span></p>
    <p class="university">密歇根大学安娜堡分校</p>
  </div>
  <div class="portrait">
    <img src="/BiaoChen.jpg" width="2848" height="4288" fetchpriority="high" alt="陈彪的照片">
  </div>
  <div class="bio">
    <p>我在密歇根大学<a href="https://uq.engin.umich.edu/">不确定性量化与科学机器学习课题组（UQ-SciML）</a>攻读博士学位，导师是 <a href="https://uq.engin.umich.edu/people/xun-huan/">Xun Huan 教授</a>。</p>
    <p>我主要研究可解释人工智能在工业视觉检测中的应用，关注神经网络识别表面缺陷时依赖哪些图像特征，以及如何解释这些判断。我也对工程中的不确定性量化感兴趣。</p>
    {% include contact.html %}
  </div>
</div>
<section class="block">
  <div class="heading"><h2>近期动态</h2><a class="more" href="/zh/news/">全部动态 <span aria-hidden="true">→</span></a></div>
  <ul class="timeline">
    {% for item in site.data.news limit:5 %}{% include event.html %}{% endfor %}
  </ul>
</section>
<section class="block">
  <div class="heading"><h2>代表性论文</h2><a class="more" href="/zh/publications/">全部论文 <span aria-hidden="true">→</span></a></div>
  {% include author-key.html %}
  {% assign featured = site.data.papers | where_exp: "paper", "paper.selected_order != nil" | sort: "selected_order" %}
  {% for paper in featured %}{% include paper.html %}{% endfor %}
</section>
