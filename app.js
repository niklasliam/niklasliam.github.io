const $=s=>document.querySelector(s)
const base='https://github.com/niklasliam/'
const projects=[
['Feral Faith',1,'Unreal Engine 5 · C++ · Team (12)',
'Ich habe das zwölfköpfige Team geleitet und als einer von vier Programmierern unter anderem Steuerung, Schießen und Spielablauf umgesetzt. Beim Wechsel vom Splitscreen ins Duell musste das Spiel beide Spieler auch mit einer gemeinsamen Kamera auseinanderhalten.',
'I led a team of twelve and was one of four programmers. I worked on controls, shooting and match flow. When the dungeon gives way to the final duel, both players share a camera and the game still needs to know who won.',
'Production Notes','/blob/main/Production-Notes.pdf'],
['Overnight',3,'Unreal Engine 5 · C++ · Team (8)',
'Nach einer Partynacht versucht eine junge Frau, sicher nach Hause zu kommen. Für unser Horrorspiel habe ich den Player Controller, das Intro und die Menüs umgesetzt. Außerdem habe ich das Handy programmiert, über das man Nachrichten lesen, die Karte öffnen und ein Taxi rufen kann.',
'After a night out, a young woman tries to get home safely. I built the player controller, intro and menus for our horror game. I also programmed the in-game phone, which lets players read messages, check the map and call a taxi.',
'Player Controller','/blob/main/Code/Source/ProjectOvernightCharacter.cpp'],
['Fear of the Dark',4,'Unity · C# · Solo',
'Für den Wald rund ums Haus habe ich einen Terrain-Generator geschrieben. Er verteilt die Zeilen der Heightmap auf mehrere Threads. Bäume und andere Objekte konnte ich mit meinem eigenen Pinsel direkt im Unity-Editor platzieren.',
'I wrote a terrain generator for the forest around the house. It splits heightmap rows across worker threads. I also made a brush to paint trees and other objects directly in the Unity editor.',
'Mesh Generator ▶'],
['Sanctum of Silence',6,'Unity · C# · Solo',
'Mein erstes Horrorspiel. In einem verlassenen Krankenhaus führen handgeschriebene Hinweise von einem Rätsel zum nächsten. Mit einem Raycast prüfe ich, ob der Spieler eine Notiz lesen, einen Schlüssel nehmen oder ein Ventil drehen kann.',
'My first horror game takes place in an abandoned hospital. Notes lead from one puzzle to the next. I use a raycast to check whether the player can read a note, pick up a key or turn a valve.',
'Walkthrough','/blob/main/WALKTHROUGH.md']]
const clips=['Feral Faith · Trailer','Overnight · Gameplay','Fear of the Dark','Sanctum of Silence','3D Model Viewer','Terrain · Multithreading']
const modal=$('dialog'), video=$('video')
function play(i){
 video.src=i+'.mp4'
 modal.showModal()
 video.play().catch(()=>{})
}
$('#close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
modal.onclose=()=>{video.removeAttribute('src');video.load()}
let index=0
const order=[1,0,5,2,3,4], covers=[0,2,5,6,7,8]
function slide(step){
 index=(index+step+6)%6
 const i=order[index], frame=$('.reel button')
 $('strong').innerHTML='<span>0'+(index+1)+'/06</span> &nbsp; '+clips[i]
 frame.querySelector('img').src=covers[i]+'.jpg'
 frame.setAttribute('aria-label','Play '+clips[i])
 frame.onclick=()=>play(i)
}
$('#prev').onclick=()=>slide(-1)
$('#next').onclick=()=>slide(1)
let en=location.search==='?en'
function render(){
 document.documentElement.lang=en?'en':'de'
 $('#lang').textContent=en?'DE':'EN'
 for(const el of document.querySelectorAll('[data-en]')){
 el.dataset.de??=el.innerHTML
 el.innerHTML=en?el.dataset.en:el.dataset.de
 }
 $('#prev').ariaLabel=en?'Previous video':'Vorheriges Video'
 $('#next').ariaLabel=en?'Next video':'Nächstes Video'
 $('#close').ariaLabel=en?'Close':'Schließen'
 $('.grid').innerHTML=projects.map(([title,img,tech,de,eng,label,path],i)=>{
 const url=base+title.replaceAll(' ','-')
 return '<article><button class="frame" aria-label="Play '+clips[i]+'"><img loading="lazy" src="'+img+'.jpg" alt=""><b>▶</b></button><small>'+tech+'</small><h3>'+title+'</h3><p>'+(en?eng:de)+'</p><div><a href="'+url+'">GitHub ↗</a>'+(path?'<a href="'+url+path+'">'+label+' ↗</a>':'<button id="mesh">'+label+'</button>')+'</div></article>'
 }).join('')
 document.querySelectorAll('article .frame').forEach((el,i)=>el.onclick=()=>play(i))
 $('#mesh').onclick=()=>play(5)
 $('#more').innerHTML=[['3D Model Viewer','3D-ModelViewer','C++ · OpenGL · GLSL'],['Last Generator','Last-Generator','C++ · BFS'],['Unity Fundamentals','Unity-Controller-Studies','Unity · C# · 2D & 3D'],['C# Fundamentals','CSharp-Fundamentals','C# · .NET 8']].map(([title,path,tech])=>'<a href="'+base+path+'">'+title+'<small>'+tech+'</small> ↗</a>').join('')
}
$('#lang').onclick=()=>{en=!en;history.replaceState(null,'',location.pathname+(en?'?en':'')+location.hash);render()}
slide(0)
render()
