(function(){var K='amer-karim-timed-quiz',$=function(i){return document.getElementById(i)};
var SAMPLE='ما ناتج 12 × 12؟\n*144\n124\n132\n\nوحدة قياس القوة في النظام الدولي؟\n*نيوتن\nجول\nواط';
$('src').value=localStorage.getItem(K)||SAMPLE;var Qs,ans,timer,start,limit,pen;
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
$('start').onclick=function(){$('err').textContent='';try{var qs=Quiz.parse($('src').value);if(!qs.length)throw new Error('اكتب سؤال واحد على الأقل');localStorage.setItem(K,$('src').value);
Qs=Quiz.prepare(qs,Math.random);ans=[];limit=Math.max(1,+$('mins').value||5)*60;pen=+$('pen').value||0;start=Date.now();
$('qs').innerHTML=Qs.map(function(q,i){return '<div class="q"><b>'+(i+1)+'. '+esc(q.q)+'</b>'+q.choices.map(function(c,j){return '<label><input type="radio" name="q'+i+'" value="'+j+'"> '+esc(c)+'</label>'}).join('')+'</div>'}).join('');
$('setup').hidden=true;$('res').hidden=true;$('run').hidden=false;tick();timer=setInterval(tick,500)}catch(e){$('err').textContent='خطأ: '+e.message}};
function tick(){var r=Quiz.remaining(start,limit,Date.now());$('t').textContent=r;if(r<=0)finish()}
function finish(){if($('run').hidden)return;clearInterval(timer);Qs.forEach(function(q,i){var c=document.querySelector('input[name="q'+i+'"]:checked');ans[i]=c?+c.value:null});
var s=Quiz.score(Qs,ans,pen);$('run').hidden=true;$('res').hidden=false;
$('sum').innerHTML='<p>صح '+s.right+' | غلط '+s.wrong+' | متروك '+s.skipped+' | النقاط '+s.points+' | '+s.percent+'%</p>';
$('rev').innerHTML=Qs.map(function(q,i){var a=ans[i],good=a===q.answer;return '<div class="q"><b>'+(i+1)+'. '+esc(q.q)+'</b><div class="'+(good?'ok':'bad')+'">إجابتك: '+(a===null?'لم تجب':esc(q.choices[a]))+'</div>'+(good?'':'<div class="ok">الصحيح: '+esc(q.choices[q.answer])+'</div>')+'</div>'}).join('')}
$('fin').onclick=finish;$('again').onclick=function(){$('res').hidden=true;$('setup').hidden=false}})();
