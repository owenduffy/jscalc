id='vlle.js v1.03';
    
function calc_u(){
rst();
pi=3.14;
vs=Math.abs(frmCalc.vs.value);
vgk=Math.abs(frmCalc.vgk.value);
vakmin=Math.abs(frmCalc.vakmin.value);
vkbias=Math.abs(frmCalc.vkbias.value);
po=Math.abs(frmCalc.po.value);
ne=Math.abs(frmCalc.ne.value);

switch(document.frmCalc.cl.selectedIndex){
case 0:
  iarfi=1.0;
  iadci=1.0;
  break;
case 1:
  iarfi=0.5;
  iadci=0.3183098237659502;
  break;
case 2:
  iarfi=0.39100203896629426;
  iadci=0.21799538186468387;
  break;
}
iarmsi=iarfi*Math.pow(2,-0.5);
frmCalc.iarfi.value=iarfi.toPrecision(4);
frmCalc.iadci.value=iadci.toPrecision(4);
frmCalc.iarmsi.value=iarmsi.toPrecision(4);

switch(document.frmCalc.config.selectedIndex){
case 0:
  vakdc=vs-vkbias;
  vak=vs-vakmin-vkbias;
  break;
case 1:
  vakdc=vs+vgk-vkbias;
  vak=vs+vgk-vakmin-vkbias;
  break;
}
  va=vs-vakmin-vkbias;

frmCalc.vakdc.value=vakdc.toPrecision(4);
frmCalc.vak.value=vak.toPrecision(4);
ae=(iarfi*(vakdc-vakmin)/2)/(iadci*vakdc)*100;
frmCalc.ae.value=ae.toPrecision(4);
parf=po/ne*100;
frmCalc.parf.value=parf.toPrecision(4);
padiss=parf*(1/ae*100-1);
frmCalc.padiss.value=padiss.toPrecision(4);
switch(document.frmCalc.config2.selectedIndex){

case 0:
  ia=parf*2/va/iarfi;
  iarms=ia*iarmsi;
  iarf=ia*iarfi;
  rl=(parf/Math.pow(iarms,2));
  iadc=ia*iadci;
  break;
case 1:
  ia=parf*2/(va*2)/iarfi/2*2;
  iarms=ia*iarmsi*2/2;
  iarf=ia*iarfi*2/2;
  frmCalc.rlaa.value=(parf/Math.pow(iarms,2)).toPrecision(4);
  rl=(parf/Math.pow(iarms,2)/2);
  iadc=ia*iadci*2*2/2;
  break;
}
frmCalc.ia.value=ia.toPrecision(4);
frmCalc.iarms.value=iarms.toPrecision(4);
frmCalc.iadc.value=iadc.toPrecision(4);
frmCalc.iarf.value=iarf.toPrecision(4);
frmCalc.rl.value=rl.toPrecision(4);
frmCalc.lli2.value=(0).toPrecision(4);
frmCalc.llv1.value=(0).toPrecision(4);
frmCalc.eff.value=(ae*ne/100).toPrecision(4);

switch(document.frmCalc.cl.selectedIndex){
case 0:
  frmCalc.llv2.value=(vakdc+vak).toPrecision(4);
  frmCalc.lli1.value=((vakdc+vak)/rl).toPrecision(4);
  break;
case 1:
  frmCalc.lli1.value=(vakdc/vak*ia).toPrecision(4);
  frmCalc.llv2.value=vakdc.toPrecision(4);
  break;
case 2:
  frmCalc.lli1.value=(vakdc/vak*ia).toPrecision(4);
  frmCalc.llv2.value=vakdc.toPrecision(4);
  break;
}
}

function rst(){
frmCalc.vakdc.value="";
frmCalc.vak.value="";
frmCalc.iarfi.value="";
frmCalc.iadci.value="";
frmCalc.iarmsi.value="";
frmCalc.ae.value="";
frmCalc.parf.value="";
frmCalc.padiss.value="";
frmCalc.ia.value="";
frmCalc.iarms.value="";
frmCalc.iadc.value="";
frmCalc.iarf.value="";
//frmCalc.iarfrms.value="";
//frmCalc.iarfrms2.value="";
frmCalc.rl.value="";
frmCalc.llv1.value="";
frmCalc.llv2.value="";
frmCalc.lli1.value="";
frmCalc.lli2.value="";
frmCalc.eff.value="";
frmCalc.rlaa.value="";
//frmCalc.idc.value="";
}
