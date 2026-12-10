---
layout: page.njk
title: Contact
permalink: /contact/
image:
  src: /assets/images/wooden-bridge.jpg
  alt: A wooden footbridge
lede: If you want to find out more about what we have been doing and why, or simply want to make a connection, please get in touch.
---
<dl class="contact-list">
  <dt>Email</dt>
  <dd><a href="mailto:{{ site.email }}">{{ site.email }}</a></dd>
  <dt>Address</dt>
  <dd>{{ site.venue.name }}<br />{{ site.venue.lines | join("<br />") | safe }}</dd>
</dl>
