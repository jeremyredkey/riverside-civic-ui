<%@ Language="VBScript" %>
<!DOCTYPE html>
<html lang="en">
  <head>
    <!--#include file="includes/head.asp" -->
  </head>
  <body>
    <a class="riv-skip-link" href="#main">Skip to main content</a>
    <main id="main" class="riv-container riv-section">
      <p class="riv-kicker">City of Riverside</p>
      <h1>Find a City service</h1>
      <p class="riv-lead">Search or browse. Each link opens the City system that completes the task.</p>

      <section class="riv-services" data-riv-services aria-labelledby="riv-services-heading">
        <h2 class="riv-h2" id="riv-services-heading">Services</h2>
        <form class="riv-service-search" role="search" method="get" action="" data-riv-service-search>
          <div class="riv-field">
            <label class="riv-label" for="riv-service-q">Search services</label>
            <input
              class="riv-search"
              id="riv-service-q"
              name="q"
              type="search"
              value="<%= Server.HTMLEncode(Request.QueryString("q") & "") %>"
              autocomplete="off"
              aria-describedby="riv-service-q-hint"
              data-riv-service-query
            />
            <p class="riv-hint" id="riv-service-q-hint">Without JavaScript, submit this form to filter the list on the server.</p>
          </div>
          <button class="riv-btn riv-btn--secondary" type="submit">Search</button>
        </form>
        <p class="riv-services-status" data-riv-service-status aria-live="polite"></p>
        <!--#include file="includes/service-list.asp" -->
        <p class="riv-services-empty" data-riv-service-empty hidden>No matching services. Try a different search.</p>
      </section>
    </main>
    <script src="http://127.0.0.1:4321/cdn/riverside-civic-ui/latest/riv.min.js" defer></script>
  </body>
</html>
