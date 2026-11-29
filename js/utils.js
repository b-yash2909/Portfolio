/* utils.js: shared math helpers (clamp, lerp, easing, min-jerk) */
(function(){
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),seg=(p,a,b)=>cl((p-a)/(b-a)),ez=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,lp=(a,b,t)=>a+(b-a)*t,lpp=(a,b,t)=>[lp(a[0],b[0],t),lp(a[1],b[1],t)],sm=x=>x*x*x*(x*(x*6-15)+10);
if(window.CanvasRenderingContext2D&&!CanvasRenderingContext2D.prototype.roundRect){CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h,r){r=Math.min(typeof r==='number'?r:((r&&r[0])||0),w/2,h/2);this.moveTo(x+r,y);this.arcTo(x+w,y,x+w,y+h,r);this.arcTo(x+w,y+h,x,y+h,r);this.arcTo(x,y+h,x,y,r);this.arcTo(x,y,x+w,y,r);this.closePath()}}
window.PF=window.PF||{};PF.u={cl,seg,ez,lp,lpp,sm,PI:Math.PI,TT:3.1};
})();
