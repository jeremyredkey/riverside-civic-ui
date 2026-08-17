<%
' Civic UI CDN. After docs deploy, swap the origin and pin a version folder.
' Local docs: pnpm docs:dev → http://127.0.0.1:4321
Dim rivCdn
rivCdn = "http://127.0.0.1:4321/cdn/riverside-civic-ui/latest"
%>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Find a City service · City of Riverside</title>
<link rel="stylesheet" href="<%= rivCdn %>/riv.min.css" />
