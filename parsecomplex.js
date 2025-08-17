/*
Copyright: 2014 Owen Duffy. All rights reserved.
*/
function parsecomplex(r,i){
if(/^\s*(.*?)\s*$/.test(r.value)){
  r.value=r.value.replace(/^\s*(.*?)\s*$/,"$1")
  }
if(/[+-]j/.test(r.value)){
  i.value=r.value.replace(/.*?([+-]j.*)/,"$1")
  r.value=r.value.replace(/(.*?)[+-]j.*/,"$1")
  }
if(/^\S+(?:\s+|,)\S+$/.test(r.value)){
  i.value=r.value.replace(/\S+(?:\s+|,)(\S+)/,"$1")
  r.value=r.value.replace(/(\S+)(?:\s+|,)\S+/,"$1")
  }
if(/[+-][\d.]*i/.test(r.value)){ //excel complex
  i.value=r.value.replace(/.*([+-])(.*)i/,"$1j$2")
  r.value=r.value.replace(/(.*)[+-].*/,"$1")
  }
if(/\(?.*[+-].*j\)?/.test(r.value)){ //python complex
  i.value=r.value.replace(/\(?.*([+-])(.*)j\)?/,"$1j$2")
  r.value=r.value.replace(/\(?(.*)[+-].*\)?/,"$1")
  }
return 0;
}
