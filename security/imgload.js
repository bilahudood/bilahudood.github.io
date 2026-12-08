window.__IMG_MANIFEST={"logo.png": ["image/png", [0]], "hero.jpg": ["image/jpeg", [1, 2]], "fleet1.jpg": ["image/jpeg", [3]], "fleet2.jpg": ["image/jpeg", [4]], "fleet3.jpg": ["image/jpeg", [5]], "fleet4.jpg": ["image/jpeg", [6]], "fleet5.jpg": ["image/jpeg", [7]], "fleet6.jpg": ["image/jpeg", [8]], "partners-aviation.png": ["image/png", [9]], "partners-industrial.png": ["image/png", [10, 11]]};

(function(){
  var D=window.__IMGD||{},M=window.__IMG_MANIFEST||{};
  function uri(n){var m=M[n];if(!m)return null;var s='';for(var i=0;i<m[1].length;i++){s+=D[m[1][i]]||'';}return 'data:'+m[0]+';base64,'+s;}
  // CSS hero background
  var hero=uri('hero.jpg');
  if(hero){var st=document.createElement('style');st.textContent='.hero::before{background-image:url('+hero+') !important}';document.head.appendChild(st);}
  // favicon
  var logo=uri('logo.png');
  if(logo){var l=document.querySelector('link[rel="icon"]');if(l)l.href=logo;}
  // img tags
  document.querySelectorAll('img[data-img]').forEach(function(im){var u=uri(im.getAttribute('data-img'));if(u)im.src=u;});
})();
