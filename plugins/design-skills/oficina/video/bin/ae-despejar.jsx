// abre atendente.aep e despeja comps, camadas, keyframes e curvas em JSON
var base = ($.getenv('AE_BASE')||Folder.temp.fsName);
try{
app.beginSuppressDialogs();
app.open(new File(base + "/atendente.aep"));
function val(v){ if (v===null||v===undefined) return null; if (v instanceof Array){var a=[];for(var i=0;i<v.length;i++)a.push(Math.round(v[i]*1000)/1000);return a;} if (typeof v==="number") return Math.round(v*1000)/1000; if (typeof v==="object" && v.text!==undefined) return {text:v.text,font:v.font,size:v.fontSize,fill:v.applyFill?v.fillColor:null,track:v.tracking}; return String(v); }
function props(g, depth, out){
  for (var i=1;i<=g.numProperties;i++){
    var p=g.property(i); if(!p) continue;
    if (p.propertyType===PropertyType.PROPERTY){
      var o={n:p.name,mn:p.matchName};
      try{ if(p.expressionEnabled) o.expr=p.expression; }catch(e){}
      try{
        if(p.numKeys>0){ o.k=[];
          for(var k=1;k<=p.numKeys;k++){ var kk={t:Math.round(p.keyTime(k)*1000)/1000, v:val(p.keyValue(k))};
            try{ var ei=p.keyInTemporalEase(k), eo=p.keyOutTemporalEase(k); kk.ein=[]; kk.eout=[];
              for(var d=0;d<ei.length;d++){kk.ein.push([Math.round(ei[d].speed*100)/100,Math.round(ei[d].influence)]);kk.eout.push([Math.round(eo[d].speed*100)/100,Math.round(eo[d].influence)]);}
              kk.it=p.keyInInterpolationType(k); kk.ot=p.keyOutInterpolationType(k);}catch(e){}
            o.k.push(kk);} out.push(o);
        } else if (depth<=3 && p.isModified) { try{o.v=val(p.value);}catch(e){} out.push(o); }
      }catch(e){}
    } else { var sub=[]; props(p, depth+1, sub); if(sub.length) out.push({g:p.name,mn:p.matchName,c:sub}); }
  }
}
var R={comps:[],footage:[]};
for (var i=1;i<=app.project.numItems;i++){
  var it=app.project.item(i);
  if (it instanceof CompItem){
    var c={name:it.name,w:it.width,h:it.height,fps:it.frameRate,dur:it.duration,renderer:it.renderer,layers:[]};
    for (var j=1;j<=it.numLayers;j++){ var L=it.layer(j);
      var l={i:j,name:L.name,"in":L.inPoint,"out":L.outPoint,"start":L.startTime,en:L.enabled,src:(L.source?L.source.name:null),type:(L instanceof CameraLayer?"camera":L instanceof LightLayer?"light":L instanceof TextLayer?"text":L instanceof ShapeLayer?"shape":"av"),threeD:L.threeDLayer||false,parent:L.parent?L.parent.index:null,blend:L.blendingMode,mb:L.motionBlur||false,p:[]};
      props(L,0,l.p); c.layers.push(l);}
    R.comps.push(c);
  } else if (it instanceof FootageItem){ R.footage.push({name:it.name,file:it.file?it.file.fsName:null,w:it.width,h:it.height}); }
}
var f=new File(base+"/atendente.json"); f.encoding="UTF-8"; f.open("w");
// JSON manual (ExtendScript nao tem JSON nativo)
function js(x){ if(x===null||x===undefined) return "null"; if(typeof x==="number") return isFinite(x)?String(x):"null"; if(typeof x==="boolean") return x?"true":"false"; if(typeof x==="string") return '"'+x.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\n/g,"\\n").replace(/\r/g,"\\n")+'"';
  if(x instanceof Array){var a=[];for(var i=0;i<x.length;i++)a.push(js(x[i]));return "["+a.join(",")+"]";}
  var a=[]; for(var k in x) a.push(js(k)+":"+js(x[k])); return "{"+a.join(",")+"}"; }
f.write(js(R)); f.close();
app.project.close(CloseOptions.DO_NOT_SAVE_CHANGES);
app.endSuppressDialogs(false);
"ok";
}catch(err){var e=new File(base+"/erro.txt");e.open("w");e.write(err.toString()+" linha "+err.line);e.close();}
