<%
' City of Riverside — shared site header (utility + primary nav)
' Sourced from riversideca.gov/default-updated.asp chrome; links are absolute.
%>
<div class="riv-utility">
    <div class="container">
      <nav aria-label="Utility">
        <ul class="riv-utility-list">
          <li><a class="riv-util-link" href="https://www.riversideca.gov/311"><i class="fa-solid fa-phone" aria-hidden="true"></i> 311</a></li>
          <li><a class="riv-util-link" href="https://www.riversideca.gov/who-call-city-hall"><i class="fa-solid fa-envelope" aria-hidden="true"></i> Contact the City</a></li>
          <li><a class="riv-util-link" href="https://riversideca.gov/accessibility-statement"><i class="fa-solid fa-universal-access" aria-hidden="true"></i> Accessibility</a></li>
          <li class="riv-util-optional"><a class="riv-util-link" href="https://www.riversideca.gov/jobs"><i class="fa-solid fa-briefcase" aria-hidden="true"></i> City Jobs</a></li>
          <li class="riv-util-optional"><a class="riv-util-link" href="https://www.riversideca.gov/cityclerk/government-meetings"><i class="fa-solid fa-landmark" aria-hidden="true"></i> Public Meetings</a></li>
          <li><a class="riv-util-link" href="https://riversideca.gov/utilities/power-outage-information"><i class="fa-solid fa-bolt" aria-hidden="true"></i> Utility Outages</a></li>
        </ul>
      </nav>
    </div>
  </div>

  <header class="riv-site-header">
    <div class="container riv-site-header-inner">
      <a class="riv-logo-link" href="https://www.riversideca.gov/" title="City of Riverside home">
        <img src="https://www.riversideca.gov/images/corweb-homepage/cor-logo.jpg" width="100" height="102" alt="City of Riverside">
        <span class="riv-logo-text">City of Riverside <span>City of Arts &amp; Innovation</span></span>
      </a>

      <nav id="riv-primary-nav" class="riv-primary-nav" aria-label="Primary" data-riv-disclosure-nav>
        <ul class="riv-primary-nav-list">
          <li class="riv-nav-item">
            <a class="riv-nav-top" href="https://www.riversideca.gov/residents">Residents</a>
            <button type="button" class="riv-nav-top" aria-expanded="false" aria-controls="riv-panel-residents" id="riv-btn-residents">
              <span class="visually-hidden">Residents menu</span>
              <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
            </button>
            <div class="riv-nav-panel" id="riv-panel-residents" role="region" aria-labelledby="riv-btn-residents">
              <ul>
                <li><a href="https://www.riversideca.gov/utilities">Public Utilities</a></li>
                <li><a href="https://www.riversideca.gov/park_rec">Parks and Recreation</a></li>
                <li><a href="https://www.riversideca.gov/library">Library</a></li>
                <li><a href="https://www.riversideca.gov/311">311 Non-Emergency</a></li>
                <li><a href="https://www.riversideca.gov/readyriverside">Ready Riverside</a></li>
              </ul>
            </div>
          </li>
          <li class="riv-nav-item">
            <a class="riv-nav-top" href="https://www.riversideca.gov/services">Services</a>
            <button type="button" class="riv-nav-top" aria-expanded="false" aria-controls="riv-panel-services" id="riv-btn-services">
              <span class="visually-hidden">Services menu</span>
              <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
            </button>
            <div class="riv-nav-panel" id="riv-panel-services" role="region" aria-labelledby="riv-btn-services">
              <ul>
                <li><a href="https://www.riversideca.gov/services/online-services">Online Services</a></li>
                <li><a href="#riv-find-service">Find a Service</a></li>
                <li><a href="https://billpay.riversideca.gov/iwr/user/login.seam">Pay Utility Bill <span class="riv-external-indicator" aria-hidden="true"><i class="fa-solid fa-arrow-up-right-from-square"></i></span><span class="visually-hidden">(opens external site)</span></a></li>
                <li><a href="https://www.riversideca.gov/cedd/building-safety/building-safety-services/permits">Building Permits</a></li>
              </ul>
            </div>
          </li>
          <li class="riv-nav-item">
            <a class="riv-nav-top" href="https://www.riversideca.gov/government">Government</a>
            <button type="button" class="riv-nav-top" aria-expanded="false" aria-controls="riv-panel-gov" id="riv-btn-gov">
              <span class="visually-hidden">Government menu</span>
              <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
            </button>
            <div class="riv-nav-panel" id="riv-panel-gov" role="region" aria-labelledby="riv-btn-gov">
              <ul>
                <li><a href="https://www.riversideca.gov/mayor">Mayor</a></li>
                <li><a href="https://www.riversideca.gov/council">City Council</a></li>
                <li><a href="https://www.riversideca.gov/cityclerk/government-meetings">Government Meetings</a></li>
                <li><a href="https://riversideca.gov/finance/budget.asp">City Budget</a></li>
                <li><a href="https://www.riversideca.gov/transparency">Transparency</a></li>
              </ul>
            </div>
          </li>
          <li class="riv-nav-item">
            <a class="riv-nav-top" href="https://www.riversideca.gov/business">Business</a>
            <button type="button" class="riv-nav-top" aria-expanded="false" aria-controls="riv-panel-biz" id="riv-btn-biz">
              <span class="visually-hidden">Business menu</span>
              <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
            </button>
            <div class="riv-nav-panel" id="riv-panel-biz" role="region" aria-labelledby="riv-btn-biz">
              <ul>
                <li><a href="https://www.riversideca.gov/finance/license.asp">Business License</a></li>
                <li><a href="https://www.riversideca.gov/cedd/building-safety/building-safety-services/permits">Building Permits</a></li>
                <li><a href="https://www.riversideca.gov/utilities">Public Utilities for Business</a></li>
              </ul>
            </div>
          </li>
          <li class="riv-nav-item">
            <a class="riv-nav-top" href="https://www.riversideca.gov/about-riverside">Community</a>
            <button type="button" class="riv-nav-top" aria-expanded="false" aria-controls="riv-panel-community" id="riv-btn-community">
              <span class="visually-hidden">Community menu</span>
              <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
            </button>
            <div class="riv-nav-panel" id="riv-panel-community" role="region" aria-labelledby="riv-btn-community">
              <ul>
                <li><a href="https://www.riversideca.gov/about-riverside">About Riverside</a></li>
                <li><a href="https://www.riversideca.gov/museum">Museum</a></li>
                <li><a href="https://www.riversideca.gov/residents/get-involved">Get Involved</a></li>
                <li><a href="https://www.riversideca.gov/human/volunteer">Volunteer</a></li>
                <li><a href="https://www.exploreriverside.com">Explore Riverside <span class="riv-external-indicator" aria-hidden="true"><i class="fa-solid fa-arrow-up-right-from-square"></i></span><span class="visually-hidden">(opens external site)</span></a></li>
              </ul>
            </div>
          </li>
          <li class="riv-nav-item">
            <a class="riv-nav-top" href="https://www.riversideca.gov/media">News and Events</a>
            <button type="button" class="riv-nav-top" aria-expanded="false" aria-controls="riv-panel-news" id="riv-btn-news">
              <span class="visually-hidden">News and Events menu</span>
              <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
            </button>
            <div class="riv-nav-panel" id="riv-panel-news" role="region" aria-labelledby="riv-btn-news">
              <ul>
                <li><a href="https://www.riversideca.gov/media">City News</a></li>
                <li><a href="https://www.riversideca.gov/calendar">Community Calendar</a></li>
                <li><a href="https://riversideca.legistar.com/Calendar.aspx">Meeting Agendas <span class="riv-external-indicator" aria-hidden="true"><i class="fa-solid fa-arrow-up-right-from-square"></i></span><span class="visually-hidden">(opens external site)</span></a></li>
              </ul>
            </div>
          </li>
        </ul>
      </nav>

      <div class="riv-header-tools">
        <div class="riv-header-search searchTranslate">
          <div class="search-container">
            <form class="search-form riv-search-form" action="https://www.riversideca.gov/search" method="get" id="searchform" role="search" aria-label="Search site">
              <div class="form-wrapper form-group" id="edit-basic">
                <input name="t" type="hidden" value="h">
                <input type="hidden" name="form_id" value="search_form">
                <div class="search-group riv-search-combo">
                  <label for="coresearch" class="visually-hidden">Search RiversideCA.gov</label>
                  <input type="text" name="addsearch" id="coresearch" class="searchInput form-control" placeholder="Search RiversideCA.gov" data-riv-autocomplete aria-controls="coresearch-listbox">
                  <ul id="coresearch-listbox" class="riv-autocomplete-list" role="listbox" hidden></ul>
                  <button type="submit" class="btn search-btn riv-search-submit" aria-label="Search">
                    <i class="fa fa-search" aria-hidden="true"></i>
                    <span class="visually-hidden">Search</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
        <div class="riv-gt-container gt-container marginLeftTen" id="riv-translate">
          <div class="gtranslate_wrapper"></div>
        </div>
        <a class="btn riv-btn-gold d-none d-xl-inline-flex" href="https://www.riversideca.gov/311">311</a>
        <button class="btn riv-btn-navy d-lg-none" type="button" data-bs-toggle="offcanvas" data-bs-target="#riv-mobile-nav" aria-controls="riv-mobile-nav" aria-label="Open menu">
          <i class="fa-solid fa-bars" aria-hidden="true"></i>
          <span class="ms-1">Menu</span>
        </button>
      </div>
    </div>
  </header>

  <!-- Mobile offcanvas navigation -->
  <div class="offcanvas offcanvas-end riv-offcanvas" tabindex="-1" id="riv-mobile-nav" aria-labelledby="riv-mobile-nav-label">
    <div class="offcanvas-header border-bottom">
      <h2 class="offcanvas-title h5" id="riv-mobile-nav-label">City menu</h2>
      <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close menu"></button>
    </div>
    <div class="offcanvas-body">
      <ul class="list-unstyled mb-3">
        <li><a class="list-group-item" href="https://www.riversideca.gov/311">311 Non-Emergency</a></li>
        <li><a class="list-group-item" href="https://www.riversideca.gov/jobs">City Jobs</a></li>
        <li><a class="list-group-item" href="https://riversideca.gov/utilities/power-outage-information">Utility Outages</a></li>
      </ul>
      <div class="accordion" id="riv-mobile-accordion">
        <div class="accordion-item">
          <h3 class="accordion-header">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#m-residents" aria-expanded="false" aria-controls="m-residents">Residents</button>
          </h3>
          <div id="m-residents" class="accordion-collapse collapse" data-bs-parent="#riv-mobile-accordion">
            <div class="accordion-body pt-0">
              <a class="list-group-item" href="https://www.riversideca.gov/residents">Residents home</a>
              <a class="list-group-item" href="https://www.riversideca.gov/utilities">Public Utilities</a>
              <a class="list-group-item" href="https://www.riversideca.gov/park_rec">Parks and Recreation</a>
              <a class="list-group-item" href="https://www.riversideca.gov/readyriverside">Ready Riverside</a>
            </div>
          </div>
        </div>
        <div class="accordion-item">
          <h3 class="accordion-header">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#m-services" aria-expanded="false" aria-controls="m-services">Services</button>
          </h3>
          <div id="m-services" class="accordion-collapse collapse" data-bs-parent="#riv-mobile-accordion">
            <div class="accordion-body pt-0">
              <a class="list-group-item" href="https://www.riversideca.gov/services">Services home</a>
              <a class="list-group-item" href="#riv-find-service">Find a Service</a>
              <a class="list-group-item" href="https://www.riversideca.gov/services/online-services">Online Services</a>
            </div>
          </div>
        </div>
        <div class="accordion-item">
          <h3 class="accordion-header">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#m-gov" aria-expanded="false" aria-controls="m-gov">Government</button>
          </h3>
          <div id="m-gov" class="accordion-collapse collapse" data-bs-parent="#riv-mobile-accordion">
            <div class="accordion-body pt-0">
              <a class="list-group-item" href="https://www.riversideca.gov/government">Government home</a>
              <a class="list-group-item" href="https://www.riversideca.gov/mayor">Mayor</a>
              <a class="list-group-item" href="https://www.riversideca.gov/council">City Council</a>
              <a class="list-group-item" href="https://www.riversideca.gov/cityclerk/government-meetings">Government Meetings</a>
            </div>
          </div>
        </div>
        <div class="accordion-item">
          <h3 class="accordion-header">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#m-biz" aria-expanded="false" aria-controls="m-biz">Business</button>
          </h3>
          <div id="m-biz" class="accordion-collapse collapse" data-bs-parent="#riv-mobile-accordion">
            <div class="accordion-body pt-0">
              <a class="list-group-item" href="https://www.riversideca.gov/business">Business home</a>
              <a class="list-group-item" href="https://www.riversideca.gov/finance/license.asp">Business License</a>
            </div>
          </div>
        </div>
        <div class="accordion-item">
          <h3 class="accordion-header">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#m-community" aria-expanded="false" aria-controls="m-community">Community</button>
          </h3>
          <div id="m-community" class="accordion-collapse collapse" data-bs-parent="#riv-mobile-accordion">
            <div class="accordion-body pt-0">
              <a class="list-group-item" href="https://www.riversideca.gov/about-riverside">About Riverside</a>
              <a class="list-group-item" href="https://www.riversideca.gov/residents/get-involved">Get Involved</a>
              <a class="list-group-item" href="https://www.riversideca.gov/human/volunteer">Volunteer</a>
            </div>
          </div>
        </div>
        <div class="accordion-item">
          <h3 class="accordion-header">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#m-news" aria-expanded="false" aria-controls="m-news">News and Events</button>
          </h3>
          <div id="m-news" class="accordion-collapse collapse" data-bs-parent="#riv-mobile-accordion">
            <div class="accordion-body pt-0">
              <a class="list-group-item" href="https://www.riversideca.gov/media">City News</a>
              <a class="list-group-item" href="https://www.riversideca.gov/calendar">Community Calendar</a>
            </div>
          </div>
        </div>
      </div>
      <form class="mt-4 search-form" action="https://www.riversideca.gov/search" method="get" role="search" aria-label="Search site">
        <label class="form-label fw-semibold" for="riv-mobile-search">Search RiversideCA.gov</label>
        <div class="riv-search-combo">
          <input type="search" class="form-control searchInput" id="riv-mobile-search" name="addsearch" placeholder="Search RiversideCA.gov" data-riv-autocomplete aria-controls="riv-mobile-search-listbox">
          <ul id="riv-mobile-search-listbox" class="riv-autocomplete-list" role="listbox" hidden></ul>
          <input name="t" type="hidden" value="h">
          <input type="hidden" name="form_id" value="search_form">
          <button class="btn riv-btn-navy riv-search-submit" type="submit" aria-label="Search">
            <i class="fa fa-search" aria-hidden="true"></i>
          </button>
        </div>
      </form>
    </div>
  </div>
