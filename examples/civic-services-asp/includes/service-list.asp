<%
Dim q
q = LCase(Trim(Request.QueryString("q") & ""))

Function ShowService(hay)
  If q = "" Then
    ShowService = True
  Else
    ShowService = (InStr(1, LCase(hay), q, vbTextCompare) > 0)
  End If
End Function
%>
<ul class="riv-services-list" data-riv-service-list>
<% If ShowService("report graffiti vandalism paint public works") Then %>
  <li class="riv-services-item" data-riv-service-id="pw-report-graffiti" data-riv-department="public-works" data-riv-action="report" data-riv-provider="311" data-riv-keywords="graffiti vandalism paint tagging">
    <a class="riv-services-link" data-riv-service-link href="https://crmweb.riversideca.gov/">Report graffiti</a>
    <p class="riv-services-summary">Request graffiti removal from City property.</p>
    <p class="riv-services-meta">Public Works · report</p>
  </li>
<% End If %>
<% If ShowService("report pothole street public works") Then %>
  <li class="riv-services-item" data-riv-service-id="pw-report-pothole" data-riv-department="public-works" data-riv-action="report" data-riv-provider="311" data-riv-keywords="pothole street road pavement">
    <a class="riv-services-link" data-riv-service-link href="https://crmweb.riversideca.gov/">Report a pothole</a>
    <p class="riv-services-summary">Report a pothole or street surface problem.</p>
    <p class="riv-services-meta">Public Works · report</p>
  </li>
<% End If %>
<% If ShowService("pay electric bill utility public utilities") Then %>
  <li class="riv-services-item" data-riv-service-id="rpu-pay-bill" data-riv-department="public-utilities" data-riv-action="pay" data-riv-provider="external" data-riv-keywords="pay bill electric water utility">
    <a class="riv-services-link" data-riv-service-link href="https://www.riversidepublicutilities.com/">Pay electric bill</a>
    <p class="riv-services-summary">Pay your Riverside Public Utilities electric or water bill.</p>
    <p class="riv-services-meta">Public Utilities · pay</p>
  </li>
<% End If %>
<% If ShowService("building permit apply community economic development") Then %>
  <li class="riv-services-item" data-riv-service-id="cedd-building-permit" data-riv-department="cedd" data-riv-action="apply" data-riv-provider="department" data-riv-keywords="building permit construction">
    <a class="riv-services-link" data-riv-service-link href="https://www.riversideca.gov/building/">Apply for a building permit</a>
    <p class="riv-services-summary">Start a building permit with Community and Economic Development.</p>
    <p class="riv-services-meta">Community and Economic Development · apply</p>
  </li>
<% End If %>
<% If ShowService("parks recreation activities register programs") Then %>
  <li class="riv-services-item" data-riv-service-id="parks-programs" data-riv-department="parks" data-riv-action="register" data-riv-provider="department" data-riv-keywords="parks recreation classes programs">
    <a class="riv-services-link" data-riv-service-link href="https://www.riversideca.gov/park_rec/">Parks and Recreation activities</a>
    <p class="riv-services-summary">Find classes, sports, and community programs.</p>
    <p class="riv-services-meta">Parks and Recreation · register</p>
  </li>
<% End If %>
</ul>
