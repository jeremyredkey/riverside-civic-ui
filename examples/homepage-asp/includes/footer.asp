<%
' City of Riverside — shared site footer + chrome scripts
' Sourced from riversideca.gov/default-updated.asp; links are absolute.
%>
<footer class="riv-footer" role="contentinfo">
    <div class="container">
      <div class="row g-4">
        <div class="col-12 col-lg-3">
          <div class="riv-footer-brand">
            <img src="https://www.riversideca.gov/images/corweb-homepage/cor-logo.jpg" width="72" height="72" alt="City of Riverside seal" loading="lazy" decoding="async">
            <p class="mt-2 mb-1 fw-bold">City of Riverside</p>
            <p class="mb-0">3900 Main St<br>Riverside, CA 92522</p>
            <p class="mb-0 mt-2"><a href="tel:+19518265311">(951) 826-5311</a></p>
          </div>
        </div>

        <div class="col-6 col-lg-3">
          <h3>Residents</h3>
          <ul>
            <li><a href="https://www.riversideca.gov/311">311 Non-Emergency</a></li>
            <li><a href="https://www.riversideca.gov/utilities">Public Utilities</a></li>
            <li><a href="https://www.riversideca.gov/park_rec">Parks and Recreation</a></li>
            <li><a href="https://www.riversideca.gov/library">Library</a></li>
            <li><a href="https://www.riversideca.gov/museum">Museum</a></li>
            <li><a href="https://www.riversideca.gov/readyriverside">Ready Riverside</a></li>
          </ul>
        </div>

        <div class="col-6 col-lg-3">
          <h3>Government</h3>
          <ul>
            <li><a href="https://www.riversideca.gov/mayor">Mayor</a></li>
            <li><a href="https://www.riversideca.gov/council">City Council</a></li>
            <li><a href="https://www.riversideca.gov/cityclerk/government-meetings">Meetings and Agendas</a></li>
            <li><a href="https://riversideca.gov/finance/budget.asp">City Budget</a></li>
            <li><a href="https://www.riversideca.gov/transparency">Transparency</a></li>
            <li><a href="https://www.riversideca.gov/jobs">City Jobs</a></li>
          </ul>
        </div>

        <div class="col-6 col-lg-3">
          <h3>Business and help</h3>
          <ul>
            <li><a href="https://www.riversideca.gov/finance/license.asp">Business License</a></li>
            <li><a href="https://www.riversideca.gov/cedd/building-safety/building-safety-services/permits">Building Permits</a></li>
            <li><a href="https://www.riversideca.gov/services/online-services">Online Services</a></li>
            <li><a href="https://www.riversideca.gov/who-call-city-hall">Who to Call at City Hall</a></li>
            <li><a href="https://riversideca.gov/transparency/records/">Public Records Requests</a></li>
          </ul>
        </div>
      </div>

      <div class="riv-footer-meta">
        <div class="row g-3 align-items-center">
          <div class="col-12 col-lg-7">
            <h3 class="mb-1">Language access and accessibility</h3>
            <p class="mb-0">
              Use the <strong>Translate</strong> control in the site header to read this site in another language.
              For help with an accessibility barrier, see our
              <a href="https://riversideca.gov/accessibility-statement">accessibility statement</a>
              or request an
              <a href="https://www.riversideca.gov/generalservices/commission-disabilities/request-for-accommodation">ADA accommodation</a>.
            </p>
          </div>
          <div class="col-12 col-lg-5 text-lg-end">
            <a class="btn riv-btn-gold" href="https://member.everbridge.net/index/453003085614598">
              Sign up for Riverside Alerts
              <span class="visually-hidden">(opens external site)</span>
            </a>
          </div>
        </div>
      </div>
    </div>

    <div class="riv-footer-legal">
      <div class="container">
        <p class="mb-0">
          &copy; 2026 City of Riverside. All rights reserved.
          <a class="ms-2" href="https://riversideca.gov/accessibility-statement">Accessibility</a>
          <a class="ms-2" href="https://riversideca.gov/transparency/records/">Public Records</a>
          <a class="ms-2" href="https://www.riversideca.gov/who-call-city-hall">Contact Us</a>
        </p>
      </div>
    </div>
  </footer>

  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js" integrity="sha384-ZY1qUZ4LSA/dJ6qA9NrpFuHiFAlLnBgVEBH0d/w8SC6bnVGKtLbEc5wjxJEeGEeu" crossorigin="anonymous" defer></script>

  <!-- GTranslate popup widget: matches the current live site language control -->
  <script>
    window.gtranslateSettings = {
      "default_language": "en",
      "detect_browser_language": true,
      "native_language_names": true,
      "languages": ["en", "es", "zh-CN", "ko", "vi", "tl", "ar", "hy", "fa", "ja", "pt", "ru"],
      "wrapper_selector": ".gtranslate_wrapper",
      "switcher_horizontal_position": "inline",
      "flag_style": "2d",
      "alt_flags": { "en": "usa" }
    };
  </script>
  <script src="https://cdn.gtranslate.net/widgets/latest/popup.js" defer></script>

  <script src="https://www.riversideca.gov/js/riv-home/riv-home.js" defer></script>
