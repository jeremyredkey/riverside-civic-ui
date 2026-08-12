<%@LANGUAGE="VBSCRIPT" CODEPAGE="65001"%>
<%
'==============================================================================
' City of Riverside — next-gen homepage (copy/paste drop-in)
' Folder: examples/homepage-asp/
'
' Deploy: copy this entire folder to the IIS site (e.g. web root or /homepage/).
' Header/footer match https://www.riversideca.gov (default-updated.asp chrome).
' All primary nav / footer / content links use absolute riversideca.gov URLs.
'==============================================================================
Response.Charset = "utf-8"
%>
<!DOCTYPE html>
<html lang="en">
<head>
  <!--#include file="includes/head.asp" -->
  <title>City of Riverside | City of Arts &amp; Innovation</title>
</head>
<body>
  <a class="visually-hidden-focusable" href="#main-content">Skip to main content</a>

  <!--#include file="includes/header.asp" -->

  <main id="main-content">
    <h1 class="riv-visually-hidden">Welcome to the City of Riverside</h1>

    <!-- Hero carousel (uses City riv-home carousel markup + riv-home.js) -->
    <section
      class="riv-hero"
      aria-labelledby="riv-hero-heading"
      aria-roledescription="carousel"
      aria-label="Citywide campaign highlights"
      data-riv-carousel
      data-interval="7000"
      data-autoplay="true"
    >
      <div class="riv-hero-slides">
        <div class="riv-hero-slide is-active" data-riv-slide data-media="image" data-caption="Slide 1 of 5: Slow Down — safe speeds save lives" aria-hidden="false">
          <div class="riv-hero-media">
            <img
              src="https://www.riversideca.gov/sites/all/themes/city_of_riverside/images/Header-two.jpg"
              alt=""
              width="1600"
              height="600"
              fetchpriority="high"
              decoding="async"
            >
          </div>
          <div class="riv-hero-overlay">
            <div class="container riv-hero-content">
              <p class="riv-hero-kicker">Public Works</p>
              <h2 id="riv-hero-heading" class="riv-hero-title">Slow Down — safe speeds save lives</h2>
              <p class="riv-hero-lead">Riverside is lowering speed limits on 135 roadway segments and designating 63 Safety Corridors.</p>
              <p class="riv-hero-actions">
                <a class="btn riv-btn-gold" href="https://www.riversideca.gov/publicworks/traffic/slow-down-safe-speeds-save-lives">Learn about Slow Down</a>
                <a class="btn riv-btn-navy" href="https://www.riversideca.gov/publicworks/">Public Works</a>
              </p>
            </div>
          </div>
        </div>

        <div class="riv-hero-slide" data-riv-slide data-media="image" data-caption="Slide 2 of 5: Youth Climate Action Fund" aria-hidden="true">
          <div class="riv-hero-media">
            <img
              src="https://www.riversideca.gov/sites/all/themes/city_of_riverside/images/Header-one.jpg"
              alt=""
              width="1600"
              height="600"
              loading="lazy"
              decoding="async"
            >
          </div>
          <div class="riv-hero-overlay">
            <div class="container riv-hero-content">
              <p class="riv-hero-kicker">Office of Sustainability</p>
              <h2 class="riv-hero-title">Youth Climate Action Fund</h2>
              <p class="riv-hero-lead">Ages 15–24 can lead climate projects with $1,000–$5,000 microgrants through the 2026–2027 YCAF.</p>
              <p class="riv-hero-actions">
                <a class="btn riv-btn-gold" href="https://www.riversideca.gov/sustainability/ycaf">Submit an interest form</a>
              </p>
            </div>
          </div>
        </div>

        <div class="riv-hero-slide" data-riv-slide data-media="image" data-caption="Slide 3 of 5: Explore Riverside" aria-hidden="true">
          <div class="riv-hero-media">
            <img
              src="https://www.riversideca.gov/sites/all/themes/city_of_riverside/images/Header-three.jpg"
              alt=""
              width="1600"
              height="600"
              loading="lazy"
              decoding="async"
            >
          </div>
          <div class="riv-hero-overlay">
            <div class="container riv-hero-content">
              <p class="riv-hero-kicker">Explore Riverside</p>
              <h2 class="riv-hero-title">Parks, programs, and City news</h2>
              <p class="riv-hero-lead">Explore Riverside includes the Park &amp; Recreation Activity Guide—mailed to residents and available at City facilities.</p>
              <p class="riv-hero-actions">
                <a class="btn riv-btn-gold" href="https://www.riversideca.gov/explore">Read Explore Riverside</a>
              </p>
            </div>
          </div>
        </div>

        <div class="riv-hero-slide" data-riv-slide data-media="image" data-caption="Slide 4 of 5: Pay your utility bill" aria-hidden="true">
          <div class="riv-hero-media">
            <img
              src="https://www.riversideca.gov/sites/all/themes/city_of_riverside/images/Header-five.jpg"
              alt=""
              width="1600"
              height="600"
              loading="lazy"
              decoding="async"
            >
          </div>
          <div class="riv-hero-overlay">
            <div class="container riv-hero-content">
              <p class="riv-hero-kicker">Popular service</p>
              <h2 class="riv-hero-title">Pay your Riverside utility bill</h2>
              <p class="riv-hero-lead">Secure online payment for Riverside Public Utilities.</p>
              <p class="riv-hero-actions">
                <a class="btn riv-btn-gold" href="https://www.riversidepublicutilities.com/">Pay utility bill</a>
              </p>
            </div>
          </div>
        </div>

        <div class="riv-hero-slide" data-riv-slide data-media="image" data-caption="Slide 5 of 5: Ready Riverside" aria-hidden="true">
          <div class="riv-hero-media">
            <img
              src="https://www.riversideca.gov/sites/all/themes/city_of_riverside/images/Header-two.jpg"
              alt=""
              width="1600"
              height="600"
              loading="lazy"
              decoding="async"
            >
          </div>
          <div class="riv-hero-overlay">
            <div class="container riv-hero-content">
              <p class="riv-hero-kicker">Ready Riverside</p>
              <h2 class="riv-hero-title">Be ready before an emergency</h2>
              <p class="riv-hero-lead">Preparedness guidance, cooling resources, and Riverside Alerts.</p>
              <p class="riv-hero-actions">
                <a class="btn riv-btn-gold" href="https://www.riversideca.gov/fire/readyriverside">Ready Riverside</a>
                <a class="btn riv-btn-navy" href="https://member.everbridge.net/index/892807736725496#/login">Sign up for alerts</a>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div class="riv-carousel-controls" aria-label="Carousel controls">
        <button type="button" class="riv-carousel-btn" data-riv-carousel-prev aria-label="Previous slide">
          <i class="fa-solid fa-chevron-left" aria-hidden="true"></i>
        </button>
        <div class="riv-carousel-dots" role="tablist" aria-label="Slides">
          <button type="button" class="riv-carousel-dot is-active" data-riv-carousel-dot aria-label="Show slide 1" aria-current="true"></button>
          <button type="button" class="riv-carousel-dot" data-riv-carousel-dot aria-label="Show slide 2"></button>
          <button type="button" class="riv-carousel-dot" data-riv-carousel-dot aria-label="Show slide 3"></button>
          <button type="button" class="riv-carousel-dot" data-riv-carousel-dot aria-label="Show slide 4"></button>
          <button type="button" class="riv-carousel-dot" data-riv-carousel-dot aria-label="Show slide 5"></button>
        </div>
        <button type="button" class="riv-carousel-btn" data-riv-carousel-next aria-label="Next slide">
          <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
        </button>
      </div>
    </section>

    <!-- Quick actions -->
    <nav class="riv-home-quick" aria-label="Top City actions">
      <div class="container">
        <ul class="riv-home-quick__list">
          <li>
            <div class="riv-home-quick__cell">
              <a href="https://www.riversidepublicutilities.com/"><i class="fa-solid fa-file-invoice-dollar" aria-hidden="true"></i><span>Pay your utility bill</span></a>
              <a href="https://www.riversideca.gov/cityclerk/meetings"><i class="fa-solid fa-calendar-days" aria-hidden="true"></i><span>Government meetings</span></a>
            </div>
          </li>
          <li>
            <div class="riv-home-quick__cell">
              <a href="https://www.riversideca.gov/publicworks/traffic/slow-down-safe-speeds-save-lives"><i class="fa-solid fa-gauge-high" aria-hidden="true"></i><span>Slow Down campaign</span></a>
            </div>
          </li>
          <li>
            <div class="riv-home-quick__cell">
              <a href="https://www.riversideca.gov/sustainability/ycaf"><i class="fa-solid fa-seedling" aria-hidden="true"></i><span>Youth Climate Action Fund</span></a>
            </div>
          </li>
          <li>
            <div class="riv-home-quick__cell">
              <a href="https://www.riversideca.gov/explore"><i class="fa-solid fa-compass" aria-hidden="true"></i><span>Explore Riverside</span></a>
            </div>
          </li>
          <li>
            <div class="riv-home-quick__cell">
              <a href="https://www.riversideca.gov/fire/readyriverside"><i class="fa-solid fa-shield-heart" aria-hidden="true"></i><span>Ready Riverside</span></a>
            </div>
          </li>
        </ul>
      </div>
    </nav>

    <div class="container">
      <div class="riv-alert-banner" role="status">
        <strong>Public safety notice.</strong>
        Fireworks are illegal in the City of Riverside. Report illegal fireworks through 311 or see
        <a href="https://www.riversideca.gov/fire/readyriverside">Ready Riverside</a>.
      </div>
    </div>

    <!-- Find a City service (tabs) -->
    <section id="tasks" class="riv-section riv-section--subtle" aria-labelledby="tasks-title">
      <div class="container">
        <h2 id="tasks-title">Find a City service</h2>
        <p>Browse by what you need to do—Apply, Pay, Report, and How do I.</p>

        <div class="riv-tabs riv-home-service-tabs" data-riv-tabs>
          <div class="riv-tabs__list" role="tablist" aria-label="City service tasks" data-riv-tabs-list>
            <button type="button" class="riv-tabs__tab" role="tab" id="tab-apply" aria-controls="panel-apply" aria-selected="true" tabindex="0">
              <i class="fa-solid fa-file-signature" aria-hidden="true"></i> Apply for a…
            </button>
            <button type="button" class="riv-tabs__tab" role="tab" id="tab-pay" aria-controls="panel-pay" aria-selected="false" tabindex="-1">
              <i class="fa-solid fa-credit-card" aria-hidden="true"></i> Pay my…
            </button>
            <button type="button" class="riv-tabs__tab" role="tab" id="tab-report" aria-controls="panel-report" aria-selected="false" tabindex="-1">
              <i class="fa-solid fa-flag" aria-hidden="true"></i> Report a…
            </button>
            <button type="button" class="riv-tabs__tab" role="tab" id="tab-how" aria-controls="panel-how" aria-selected="false" tabindex="-1">
              <i class="fa-solid fa-circle-question" aria-hidden="true"></i> How do I…
            </button>
          </div>

          <div class="riv-tabs__panel" role="tabpanel" id="panel-apply" aria-labelledby="tab-apply">
            <p class="riv-home-task__intro">Library cards, licenses, passports, and permits.</p>
            <ul class="riv-list-group">
              <li><a class="riv-list-group__item" href="https://www.riversideca.gov/building/">Building permit</a></li>
              <li><a class="riv-list-group__item" href="https://www.riversideca.gov/cedd/business-tax-certificate">Business license</a></li>
              <li><a class="riv-list-group__item" href="https://www.riversideca.gov/library/">Library card</a></li>
              <li><a class="riv-list-group__item" href="https://www.riversideca.gov/library/passport">Passport services</a></li>
              <li><a class="riv-list-group__item" href="https://www.governmentjobs.com/careers/cityofriversideca">City job application</a></li>
            </ul>
          </div>

          <div class="riv-tabs__panel" role="tabpanel" id="panel-pay" aria-labelledby="tab-pay" hidden>
            <p class="riv-home-task__intro">Utilities, fees, and other City payments.</p>
            <ul class="riv-list-group">
              <li><a class="riv-list-group__item" href="https://www.riversidepublicutilities.com/">Utility bill</a></li>
              <li><a class="riv-list-group__item" href="https://www.riversideca.gov/library/">Library fees</a></li>
              <li><a class="riv-list-group__item" href="https://www.riversideca.gov/cedd/business-tax-certificate">Business license renewal</a></li>
              <li><a class="riv-list-group__item" href="https://www.riversideca.gov/parking/">Parking citation</a></li>
              <li><a class="riv-list-group__item" href="https://www.riversideca.gov/park_rec/">Parks and Recreation activities</a></li>
            </ul>
          </div>

          <div class="riv-tabs__panel" role="tabpanel" id="panel-report" aria-labelledby="tab-report" hidden>
            <p class="riv-home-task__intro">Issues that need a City response.</p>
            <ul class="riv-list-group">
              <li><a class="riv-list-group__item" href="https://www.riversideca.gov/codeenforcement/">Code violation</a></li>
              <li><a class="riv-list-group__item" href="https://www.riversideca.gov/police/">Crime in progress (call 911)</a></li>
              <li><a class="riv-list-group__item" href="https://www.riversideca.gov/publicworks/">Graffiti</a></li>
              <li><a class="riv-list-group__item" href="https://www.riversideca.gov/publicworks/">Street light outage</a></li>
              <li><a class="riv-list-group__item" href="https://www.riversideca.gov/publicworks/">Pothole or street issue</a></li>
            </ul>
          </div>

          <div class="riv-tabs__panel" role="tabpanel" id="panel-how" aria-labelledby="tab-how" hidden>
            <p class="riv-home-task__intro">Common questions and civic actions.</p>
            <ul class="riv-list-group">
              <li><a class="riv-list-group__item" href="https://www.riversideca.gov/cityclerk/meetings">Find meeting agendas</a></li>
              <li><a class="riv-list-group__item" href="https://www.riversideca.gov/city-council">Contact my Councilmember</a></li>
              <li><a class="riv-list-group__item" href="https://www.riversideca.gov/mayor/">Contact the Mayor</a></li>
              <li><a class="riv-list-group__item" href="https://www.riversideca.gov/cityclerk/records">Make a public records request</a></li>
              <li><a class="riv-list-group__item" href="https://www.riversidepublicutilities.com/">Start residential utility service</a></li>
              <li><a class="riv-list-group__item" href="https://www.riversideca.gov/publicworks/">Schedule bulky item pickup</a></li>
              <li><a class="riv-list-group__item" href="https://www.riversideca.gov/park_rec/">Volunteer in Riverside</a></li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- What's happening — media cards -->
    <section class="riv-home-media" aria-labelledby="news-title">
      <div class="container">
        <h2 id="news-title" class="riv-home-media__title">What’s happening in Riverside</h2>
        <p class="riv-home-media__lead">
          Latest press releases from
          <a href="https://www.riversideca.gov/media">riversideca.gov/media</a>.
          Update <code>includes/media-cards.asp</code> when new stories publish.
        </p>

        <div class="riv-home-media__carousel" data-riv-media-carousel>
          <button type="button" class="riv-home-media__nav riv-home-media__nav--prev" data-riv-media-prev aria-controls="media-track" aria-label="Show previous articles">
            <i class="fa-solid fa-chevron-left" aria-hidden="true"></i>
          </button>
          <div class="riv-home-media__viewport">
            <ul class="riv-home-media__track" id="media-track" data-riv-media-track tabindex="0">
              <!--#include file="includes/media-cards.asp" -->
            </ul>
          </div>
          <button type="button" class="riv-home-media__nav riv-home-media__nav--next" data-riv-media-next aria-controls="media-track" aria-label="Show next articles">
            <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
          </button>
        </div>

        <p class="riv-home-media__cta">
          <a class="btn" href="https://www.riversideca.gov/media">
            <i class="fa-solid fa-newspaper" aria-hidden="true"></i>
            View all media
          </a>
        </p>
      </div>
    </section>

    <!-- Connect -->
    <section class="riv-home-connect" aria-labelledby="connect-title">
      <div class="container">
        <h2 id="connect-title">Connect with the City</h2>
        <p class="riv-home-connect__lead">
          Riverside City Hall · 3900 Main St, Riverside, CA 92522 · Non-emergency (951) 826-5311 (311)
        </p>
        <div class="row g-4 mt-2">
          <div class="col-md-4">
            <div class="riv-home-connect__item">
              <h3><i class="fa-solid fa-location-dot" aria-hidden="true"></i> Visit</h3>
              <p>Monday–Friday, 8 a.m.–5 p.m.</p>
              <a href="https://www.riversideca.gov/cityhall">City Hall location</a>
            </div>
          </div>
          <div class="col-md-4">
            <div class="riv-home-connect__item">
              <h3><i class="fa-solid fa-phone" aria-hidden="true"></i> Call</h3>
              <p>Find the right office before you dial.</p>
              <a href="https://www.riversideca.gov/who-call-city-hall">Who to call at City Hall</a>
            </div>
          </div>
          <div class="col-md-4">
            <div class="riv-home-connect__item">
              <h3><i class="fa-solid fa-laptop" aria-hidden="true"></i> Online</h3>
              <p>Services available without a trip downtown.</p>
              <a href="https://www.riversideca.gov/services">Online services</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>

  <!--#include file="includes/footer.asp" -->
  <script src="js/homepage-content.js" defer></script>
</body>
</html>
