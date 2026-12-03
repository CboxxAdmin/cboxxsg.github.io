/* When an "Other" chip is picked, show a "Please specify" box under it.
   The typed text is folded into the chip's value, so it is sent as "Other: <text>". */
(function(){
function setup(cb){
  var chips=cb.closest(".ap-chips");if(!chips||chips.dataset.other)return;chips.dataset.other="1";
  var box=document.createElement("input");box.type="text";box.className="ct-other";box.hidden=true;
  box.placeholder="Please specify";box.setAttribute("aria-label","Please specify other");
  box.id=(cb.name||"x")+"-other";chips.insertAdjacentElement("afterend",box);
  function sync(){var v=box.value.trim();cb.value=v?"Other: "+v:"Other"}
  function show(){box.hidden=!cb.checked;if(cb.checked)box.focus({preventScroll:true});else{box.value="";sync()}}
  box.addEventListener("input",sync);
  chips.addEventListener("change",function(){show()});
  var f=cb.form;if(f)f.addEventListener("reset",function(){setTimeout(function(){box.value="";sync();box.hidden=true},0)});
}
var st=document.createElement("style");
st.textContent=".ct-other{margin-top:10px;width:100%;box-sizing:border-box}";
document.head.appendChild(st);
function init(){document.querySelectorAll('.ap-chips input[value="Other"]').forEach(setup)}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
