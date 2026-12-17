---
layout: archive
title: "Search"
permalink: /search/
author_profile: false
---

<link rel="stylesheet" href="{{ '/assets/css/lab-home.css' | relative_url }}">

<div class="lab-search-page">

  <div class="lab-search-header">
    <h1>Search</h1>
    <p>나노분광학 연구실 홈페이지의 내용을 검색합니다.</p>
  </div>

  <div class="lab-search-box">
    <i class="fa-solid fa-magnifying-glass"></i>

    <input
      type="text"
      id="lab-search-input"
      placeholder="검색어를 입력하세요"
      autocomplete="off"
    >
  </div>

  <div id="lab-search-count"></div>

  <div id="lab-search-results"></div>

</div>


<script type="application/json" id="lab-search-data">
{% assign search_items = site.pages | where_exp: "item", "item.title" %}
{% if site.posts %}
  {% assign search_items = search_items | concat: site.posts %}
{% endif %}
{% if site.publications %}
  {% assign search_items = search_items | concat: site.publications %}
{% endif %}
[
{% for item in search_items %}
  {
    "title": {{ item.title | jsonify | replace: '<', '\u003c' }},
    "url": {{ item.url | relative_url | jsonify | replace: '<', '\u003c' }},
    "content": {{ item.content | strip_html | strip_newlines | jsonify | replace: '<', '\u003c' }}
  }{% unless forloop.last %},{% endunless %}
{% endfor %}
]
</script>
<script src="{{ '/assets/js/lab-search-page.js' | relative_url }}"></script>