/* Seaport country picker: type to autocomplete. Usage: <input data-country name="country"> */
(function(){
var TOP=["Singapore","Malaysia","Indonesia","Philippines","Thailand","Vietnam","Brunei","Australia","New Zealand","Hong Kong","China","Taiwan","Japan","South Korea","India","United States","United Kingdom","Canada","United Arab Emirates"];
var ALL="Afghanistan|Albania|Algeria|Andorra|Angola|Antigua and Barbuda|Argentina|Armenia|Austria|Azerbaijan|Bahamas|Bahrain|Bangladesh|Barbados|Belarus|Belgium|Belize|Benin|Bhutan|Bolivia|Bosnia and Herzegovina|Botswana|Brazil|Bulgaria|Burkina Faso|Burundi|Cambodia|Cameroon|Cape Verde|Central African Republic|Chad|Chile|Colombia|Comoros|Congo|Costa Rica|Croatia|Cuba|Cyprus|Czech Republic|Democratic Republic of the Congo|Denmark|Djibouti|Dominica|Dominican Republic|Ecuador|Egypt|El Salvador|Equatorial Guinea|Eritrea|Estonia|Eswatini|Ethiopia|Fiji|Finland|France|Gabon|Gambia|Georgia|Germany|Ghana|Greece|Grenada|Guatemala|Guinea|Guinea-Bissau|Guyana|Haiti|Honduras|Hungary|Iceland|Iran|Iraq|Ireland|Israel|Italy|Ivory Coast|Jamaica|Jordan|Kazakhstan|Kenya|Kiribati|Kosovo|Kuwait|Kyrgyzstan|Laos|Latvia|Lebanon|Lesotho|Liberia|Libya|Liechtenstein|Lithuania|Luxembourg|Macau|Madagascar|Malawi|Maldives|Mali|Malta|Marshall Islands|Mauritania|Mauritius|Mexico|Micronesia|Moldova|Monaco|Mongolia|Montenegro|Morocco|Mozambique|Myanmar|Namibia|Nauru|Nepal|Netherlands|Nicaragua|Niger|Nigeria|North Korea|North Macedonia|Norway|Oman|Pakistan|Palau|Palestine|Panama|Papua New Guinea|Paraguay|Peru|Poland|Portugal|Puerto Rico|Qatar|Romania|Russia|Rwanda|Saint Kitts and Nevis|Saint Lucia|Saint Vincent and the Grenadines|Samoa|San Marino|Sao Tome and Principe|Saudi Arabia|Senegal|Serbia|Seychelles|Sierra Leone|Slovakia|Slovenia|Solomon Islands|Somalia|South Africa|South Sudan|Spain|Sri Lanka|Sudan|Suriname|Sweden|Switzerland|Syria|Tajikistan|Tanzania|Timor-Leste|Togo|Tonga|Trinidad and Tobago|Tunisia|Turkey|Turkmenistan|Tuvalu|Uganda|Ukraine|Uruguay|Uzbekistan|Vanuatu|Vatican City|Venezuela|Yemen|Zambia|Zimbabwe".split("|");
var LIST=TOP.concat(ALL.filter(function(c){return TOP.indexOf(c)<0})).sort(function(a,b){return a.localeCompare(b)});
var css=".cp-wrap{position:relative}.cp-list{position:absolute;left:0;right:0;top:calc(100% + 6px);z-index:50;margin:0;padding:6px;list-style:none;background:#fff;color:#141416;border-radius:10px;box-shadow:0 12px 32px rgba(0,0,0,.18);max-height:300px;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}.cp-list[hidden]{display:none}.cp-list li{padding:10px 12px;border-radius:7px;cursor:pointer;font-size:16px;text-transform:none;letter-spacing:0;font-weight:500}.cp-list li.on{background:#f1f1f3}.cp-list li b{color:var(--accent,#d42a20)}";
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
function match(q){q=q.trim().toLowerCase();if(!q)return LIST.slice();var a=[],b=[],c=[];
 LIST.forEach(function(n){var l=n.toLowerCase();if(l.indexOf(q)===0)a.push(n);else if((" "+l).indexOf(" "+q)>=0)b.push(n);else if(l.indexOf(q)>0)c.push(n)});
 return a.concat(b,c)}
function esc(s){return s.replace(/[&<>]/g,function(m){return{"&":"&amp;","<":"&lt;",">":"&gt;"}[m]})}
function setup(inp){
 var wrap=document.createElement("div");wrap.className="cp-wrap";inp.parentNode.insertBefore(wrap,inp);wrap.appendChild(inp);
 var ul=document.createElement("ul");ul.className="cp-list";ul.hidden=true;ul.setAttribute("role","listbox");ul.id="cp"+Math.random().toString(36).slice(2,7);wrap.appendChild(ul);
 inp.setAttribute("autocomplete","off");inp.setAttribute("role","combobox");inp.setAttribute("aria-controls",ul.id);inp.setAttribute("aria-autocomplete","both");
 if(!inp.placeholder)inp.placeholder="Start typing, e.g. Singapore";
 var items=[],idx=0,typed="";
 function render(q){items=match(q);idx=0;var ql=q.trim().toLowerCase();
  ul.innerHTML=items.map(function(n,i){var k=n.toLowerCase().indexOf(ql),h=ql&&k>=0?esc(n.slice(0,k))+"<b>"+esc(n.slice(k,k+ql.length))+"</b>"+esc(n.slice(k+ql.length)):esc(n);return '<li role="option" data-i="'+i+'"'+(i===0?' class="on"':"")+">"+h+"</li>"}).join("");
  ul.hidden=!items.length;inp.setAttribute("aria-expanded",String(!ul.hidden))}
 function hi(i){idx=(i+items.length)%items.length;[].forEach.call(ul.children,function(li,j){li.classList.toggle("on",j===idx)});var on=ul.children[idx];on&&on.scrollIntoView({block:"nearest"})}
 function pick(n){inp.value=n;ul.hidden=true;inp.setAttribute("aria-expanded","false");inp.dispatchEvent(new Event("change",{bubbles:true}))}
 function close(){ul.hidden=true;inp.setAttribute("aria-expanded","false")}
 inp.addEventListener("input",function(e){typed=inp.value;render(typed);
  // inline completion when typing forward: "si" -> "Singapore" with the rest selected
  var ins=e.inputType&&e.inputType.indexOf("insert")===0,t=typed.trim().toLowerCase();
  if(ins&&t&&items[0]&&items[0].toLowerCase().indexOf(t)===0&&inp.selectionStart===inp.value.length){var n=items[0];inp.value=n;try{inp.setSelectionRange(typed.length,n.length)}catch(_){}}});
 inp.addEventListener("click",function(){if(ul.hidden)render(inp.value&&LIST.indexOf(inp.value)<0?inp.value:"")});
 inp.addEventListener("focus",function(){render(inp.value===inp.value.trim()&&LIST.indexOf(inp.value)>=0?"":inp.value)});
 inp.addEventListener("keydown",function(e){if(ul.hidden){if(e.key==="ArrowDown"){render(inp.value);e.preventDefault()}return}
  if(e.key==="ArrowDown"){e.preventDefault();hi(idx+1)}else if(e.key==="ArrowUp"){e.preventDefault();hi(idx-1)}
  else if(e.key==="Enter"){if(items[idx]){e.preventDefault();pick(items[idx])}}
  else if(e.key==="Tab"){if(inp.value.trim()&&items[idx])pick(items[idx]);else close()}
  else if(e.key==="Escape"){close()}});
 ul.addEventListener("mousedown",function(e){e.preventDefault();var li=e.target.closest("li");if(li)pick(items[+li.dataset.i])});
 inp.addEventListener("blur",function(){setTimeout(function(){if(ul.hidden)return;var v=inp.value.trim();
  if(v&&LIST.indexOf(v)<0){var m=match(v);if(m.length)inp.value=m[0]}close()},120)});
}
function init(){[].forEach.call(document.querySelectorAll("input[data-country]"),setup)}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
